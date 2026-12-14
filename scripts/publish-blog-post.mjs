// Adds a blog post written in a Claude session to the site, with a generated
// cover image. Claude writes the post as a draft JSON file, runs this script,
// then commits and pushes; the deploy workflow publishes it.
//
//   node scripts/publish-blog-post.mjs <draft.json> [--at 2026-12-16T04:30:00Z]
//
// Draft fields: title, excerpt, category, body (Markdown), and optionally
// coverLabel (2–4 words on the cover), imageAlt, featured, slug.
// Without --at the post goes live on the next deploy; with --at it is saved to
// src/content/blog-scheduled/ and goes live at that time.

import sharp from "sharp"
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const CATEGORIES = ["Bookkeeping", "Tax & Compliance", "Payroll", "Business Growth", "AI & Automation"]
const root = process.cwd()
const liveDir = join(root, "src", "content", "blog")
const scheduledDir = join(root, "src", "content", "blog-scheduled")
const assetsDir = join(root, "public", "assets")

const args = process.argv.slice(2)
const draftPath = args.find((a) => !a.startsWith("--"))
const atIndex = args.indexOf("--at")
const publishAt = atIndex >= 0 ? new Date(args[atIndex + 1]) : null
if (!draftPath) {
  console.error("Usage: node scripts/publish-blog-post.mjs <draft.json> [--at ISO-time]")
  process.exit(1)
}
if (publishAt && !Number.isFinite(publishAt.getTime())) {
  console.error("--at needs an ISO 8601 time, e.g. 2026-12-16T04:30:00Z")
  process.exit(1)
}

const draft = JSON.parse(readFileSync(draftPath, "utf-8"))
for (const field of ["title", "excerpt", "category", "body"]) {
  if (!draft[field]?.trim()) {
    console.error(`The draft has no ${field}.`)
    process.exit(1)
  }
}
if (!CATEGORIES.includes(draft.category)) {
  console.error(`Category must be one of: ${CATEGORIES.join(", ")}`)
  process.exit(1)
}

function slugify(text) {
  const slug = text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
  return slug.length <= 80 ? slug : slug.slice(0, 80).replace(/-[^-]*$/, "")
}

// Slugs already used by studio posts and the original hand-coded posts.
const listSource = readFileSync(join(root, "src", "pages", "blogPostList.ts"), "utf-8")
const taken = new Set([...listSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))
for (const dir of [liveDir, scheduledDir]) {
  if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith(".json")) taken.add(f.slice(0, -5))
}
const baseSlug = draft.slug ? slugify(draft.slug) : slugify(draft.title)
let slug = baseSlug
for (let n = 2; taken.has(slug); n++) slug = `${baseSlug}-${n}`

const goLive = publishAt ?? new Date()
const isoDate = goLive.toISOString().slice(0, 10)
const words = draft.body.split(/\s+/).filter(Boolean).length

// ---------------------------------------------------------------- cover image

const escapeXml = (s) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c])

function wrap(text, maxChars) {
  const lines = []
  let line = ""
  for (const word of text.split(/\s+/)) {
    if ((line + " " + word).trim().length > maxChars && line) {
      lines.push(line)
      line = word
    } else line = (line + " " + word).trim()
  }
  if (line) lines.push(line)
  return lines
}

async function drawCover(file) {
  const W = 1600
  const H = 900
  let lines = wrap(draft.title, 28)
  if (lines.length > 4) lines = [...lines.slice(0, 3), `${lines[3]}…`]
  const fontSize = lines.length > 3 ? 58 : 66
  const title = lines
    .map((l, i) => `<text x="96" y="${330 + i * fontSize * 1.18}" font-size="${fontSize}" font-weight="700" fill="#ffffff">${escapeXml(l)}</text>`)
    .join("")
  const label = escapeXml((draft.coverLabel || draft.category).toUpperCase())
  const dateText = goLive.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="Segoe UI, DejaVu Sans, Arial, sans-serif">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f3d2e"/><stop offset="1" stop-color="#1f6b4a"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="1380" cy="140" r="260" fill="#ffffff" opacity="0.05"/>
  <circle cx="1480" cy="820" r="340" fill="#ffffff" opacity="0.04"/>
  <rect x="96" y="150" rx="26" ry="26" width="${Math.max(220, label.length * 21 + 64)}" height="52" fill="#3ddc84" opacity="0.18"/>
  <text x="128" y="185" font-size="26" font-weight="700" letter-spacing="3" fill="#8ff0b8">${label}</text>
  ${title}
  <text x="96" y="${H - 90}" font-size="30" font-weight="700" fill="#ffffff">AccountingPanda</text>
  <text x="96" y="${H - 52}" font-size="24" fill="#cfe9dc">${escapeXml(draft.category)} · ${escapeXml(dateText)}</text>
</svg>`
  const layers = []
  const panda = join(assetsDir, "panda-hero.webp")
  if (existsSync(panda)) {
    layers.push({ input: await sharp(panda).resize({ width: 560 }).toBuffer(), left: W - 600, top: H - 420 })
  }
  await sharp(Buffer.from(svg)).composite(layers).jpeg({ quality: 82, mozjpeg: true }).toFile(file)
}

mkdirSync(assetsDir, { recursive: true })
const imageName = `blog-${slug}.jpg`
await drawCover(join(assetsDir, imageName))

const post = {
  slug,
  title: draft.title.trim(),
  excerpt: draft.excerpt.trim(),
  category: draft.category,
  date: isoDate,
  readTime: `${Math.max(3, Math.round(words / 220))} min read`,
  image: `assets/${imageName}`,
  imageAlt: draft.imageAlt?.trim() || draft.title.trim(),
  featured: Boolean(draft.featured),
  body: draft.body.trim(),
  ...(publishAt ? { publishAt: publishAt.toISOString() } : {}),
}

const dir = publishAt ? scheduledDir : liveDir
mkdirSync(dir, { recursive: true })
const out = join(dir, `${slug}.json`)
writeFileSync(out, `${JSON.stringify(post, null, 2)}\n`)

console.log(`Post:  ${out}`)
console.log(`Cover: ${join(assetsDir, imageName)}`)
console.log(`${words} words · ${post.readTime} · ${publishAt ? `scheduled for ${post.publishAt}` : "live on next deploy"}`)
console.log(`URL:   https://accountingpanda.com/blog/${slug}/`)
