/**
 * Where each OpenAPI document comes from. The URL is the `input` of every app config, and the
 * ETag and sha256 are the document's `source` in docs/results.json. The generators read the
 * URL themselves (oas-truth and asphodelos bundle it, external $refs included), so the document
 * is not vendored. A raw.githubusercontent.com or gitlab.com URL is pinned to the commit it was
 * taken from (`git ls-remote`). `check` asks each recorded URL with its ETag (304: unchanged),
 * else compares the bytes, and for JSON a canonical form too.
 *
 *   bun scripts/sources.ts next [<n>]            the next candidates, `<name>\t<url>`
 *   bun scripts/sources.ts probe <url>           whether a document can be added (exit codes below)
 *   bun scripts/sources.ts add <name> <url>      record it and write the URL into each config
 *   bun scripts/sources.ts sync <readme.md>      add every document in that README table
 *   bun scripts/sources.ts check [<spec> ...]    documents that changed upstream, `<spec>\t<reason>`
 *   bun scripts/sources.ts update <spec>         take the document again and record it
 *
 * probe and add exit with 0 (usable), 3 (cannot be fetched or parsed), 4 (not OpenAPI 3.x:
 * Swagger 2.0 is not read by these generators), 5 (over 25 MB) or 7 (a private key or a
 * token-like string that push protection may block).
 */
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { existsSync, mkdirSync, readFileSync, realpathSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apps, renderConfig, root, sourceComment } from './apps.ts'
import { flushResults, loadResults, saveResults } from './results.ts'

export type Fingerprint = { etag?: string; sha256: string; canonical?: string }

export type Source = {
  /** The URL the generators read. */
  url: string
  /** The same file at the commit it was taken from, for a document on GitHub or GitLab. */
  pinned?: string
  title?: string
  version?: string
  openapi?: string
  operations?: number
  /** Bytes of the root document, so a large one can be recognised without fetching it. */
  bytes?: number
  /** The date it was added, and the date it was last taken again. */
  added: string
  updated?: string
  /** The root document. */
  etag?: string
  sha256: string
  canonical?: string
  /** Files the root document references, besides itself. */
  refs?: Record<string, Fingerprint>
}

const sourcesPath = join(root, 'openapi', 'sources.json')
const candidatesPath = join(root, 'docs', 'candidates.md')
let sourceCache: Record<string, Source> | undefined
const LIMIT = 25 * 1024 * 1024
const METHODS = ['get', 'put', 'post', 'delete', 'options', 'head', 'patch', 'trace']

export function loadSources(): Record<string, Source> {
  if (sourceCache) return sourceCache
  const out: Record<string, Source> = {}
  for (const [spec, by] of Object.entries(loadResults())) {
    const source = by.source
    if (source?.url && source.sha256 && source.added) out[spec] = source as Source
  }
  sourceCache = out
  return out
}

function saveSources(sources: Record<string, Source>): void {
  const sorted = Object.fromEntries(Object.keys(sources).sort().map((k) => [k, sources[k]] as const))
  sourceCache = sorted
  const results = loadResults()
  for (const spec of Object.keys(results)) {
    if (!sorted[spec]) delete results[spec].source
  }
  for (const [spec, source] of Object.entries(sorted)) {
    ;(results[spec] ??= {}).source = source
  }
  saveResults(results)
  flushResults()
}

/** Rewrite every app config so `input` is the document URL, in the hono-takibi shape. */
export function writeConfigs(only?: string): number {
  const sources = loadSources()
  let n = 0
  for (const [name, app] of Object.entries(apps)) {
    for (const [spec, source] of Object.entries(sources)) {
      if (only && spec !== only) continue
      const dir = join(root, 'apps', name, spec)
      mkdirSync(dir, { recursive: true })
      writeFileSync(join(dir, `${app.generator}.config.ts`), renderConfig(name, source.url, sourceComment(source)))
      n++
    }
  }
  return n
}

const sha256 = (buf: Uint8Array | string) => createHash('sha256').update(buf).digest('hex')
const today = () => new Date().toISOString().slice(0, 10)
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/
function canonical(value: unknown): unknown {
  if (Array.isArray(value)) {
    const items = value.map(canonical)
    return items.every((v) => v === null || typeof v !== 'object')
      ? items
          .map((v) => JSON.stringify(v))
          .sort()
          .map((v) => JSON.parse(v))
      : items
  }
  if (value && typeof value === 'object') {
    const o = value as Record<string, unknown>
    return Object.fromEntries(
      Object.keys(o)
        .sort()
        .map((k) => [k, canonical(o[k])]),
    )
  }
  return typeof value === 'string' && DATE_TIME.test(value) ? '<date-time>' : value
}
function canonicalSha256(buf: Uint8Array): string | undefined {
  try {
    return sha256(JSON.stringify(canonical(JSON.parse(new TextDecoder().decode(buf)))))
  } catch {
    return undefined
  }
}

async function fetchRetry(url: string, init: RequestInit = {}): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { ...init, signal: AbortSignal.timeout(300_000) })
      if ((res.status === 429 || res.status >= 500) && attempt < 4) {
        await sleep(2000 * attempt)
        continue
      }
      return res
    } catch (e) {
      if (attempt >= 4) throw e
      await sleep(2000 * attempt)
    }
  }
}

class Refused extends Error {
  constructor(
    readonly code: 3 | 4 | 5 | 7,
    message: string,
  ) {
    super(message)
  }
}

/** A private key or a token-like string GitHub push protection may block once it is generated. */
function secretReason(text: string): string | undefined {
  if (/-----BEGIN (?:RSA |OPENSSH |EC |DSA |PGP )?PRIVATE KEY-----/.test(text)) {
    return 'examples contain a private key, which push protection may block'
  }
  const gh = text.match(/\b(ghp_|gho_|ghu_|ghs_|ghr_|github_pat_)/)
  if (gh) return `examples contain a token-like string (${gh[1]}…) that push protection may block`
  if (/\bglsa_[A-Za-z0-9]/.test(text)) return 'examples contain a Grafana token (glsa_) that push protection may block'
  return undefined
}

type Loaded = {
  doc: Record<string, any>
  root: Fingerprint & { bytes: number }
  refs?: Record<string, Fingerprint>
}

let parser: { bundle: (url: string, options: unknown) => Promise<unknown> } | undefined
function swagger() {
  if (parser) return parser
  const pkg = realpathSync(join(root, 'node_modules', 'asphodelos', 'package.json'))
  const loaded = createRequire(pkg)('@apidevtools/swagger-parser')
  parser = (loaded.default ?? loaded) as typeof parser
  return parser!
}

function externalRefs(doc: unknown): string[] {
  const found = new Set<string>()
  const walk = (n: unknown): void => {
    if (Array.isArray(n)) n.forEach(walk)
    else if (n && typeof n === 'object') {
      for (const [k, v] of Object.entries(n)) {
        if (k === '$ref' && typeof v === 'string' && !v.startsWith('#')) found.add(v.split('#')[0])
        else walk(v)
      }
    }
  }
  walk(doc)
  return [...found]
}

function parseBytes(bytes: Uint8Array, url: string): Record<string, any> {
  const text = new TextDecoder().decode(bytes)
  const secret = secretReason(text)
  if (secret) throw new Refused(7, secret)
  const fromPath = new URL(url).pathname.match(/\.(json|ya?ml)$/i)?.[1].toLowerCase()
  const asJson = fromPath === 'json' || (!fromPath && text.trimStart().startsWith('{'))
  try {
    const doc = asJson ? JSON.parse(text) : Bun.YAML.parse(text)
    if (!doc || typeof doc !== 'object' || Array.isArray(doc)) throw new Refused(3, 'not an object')
    return doc as Record<string, any>
  } catch (e) {
    if (e instanceof Refused) throw e
    // Bun's parser is stricter than PyYAML. A document only PyYAML reads is still a document;
    // the generators' own parser is what generation will judge.
    const doc = parseWithPyYAML(bytes)
    if (!doc) throw new Refused(3, `cannot be parsed: ${String((e as Error).message).split('\n')[0]}`)
    return doc
  }
}

/** PyYAML's reading of the bytes, as JSON. Undefined when PyYAML rejects it too. */
function parseWithPyYAML(bytes: Uint8Array): Record<string, any> | undefined {
  const file = join(tmpdir(), `oas-probe-${sha256(bytes).slice(0, 16)}`)
  writeFileSync(file, bytes)
  const out = spawnSync(
    'python3',
    ['-I', '-c', 'import json,sys,yaml; json.dump(yaml.safe_load(open(sys.argv[1])), sys.stdout)', file],
    { encoding: 'utf8', timeout: 120_000, maxBuffer: 256 * 1024 * 1024 },
  )
  rmSync(file, { force: true })
  if (out.status !== 0) return undefined
  try {
    const doc = JSON.parse(out.stdout)
    return doc && typeof doc === 'object' && !Array.isArray(doc) ? doc : undefined
  } catch {
    return undefined
  }
}

function assertOpenAPI(doc: Record<string, any>): void {
  if (doc.swagger) throw new Refused(4, `Swagger ${doc.swagger}: the generators read OpenAPI 3.x only (not a bug)`)
  if (!String(doc.openapi ?? '').startsWith('3.')) throw new Refused(4, `openapi: ${doc.openapi ?? '(missing)'}`)
}

function describe(doc: Record<string, any>) {
  const operations = Object.values<Record<string, unknown>>(doc.paths ?? {}).reduce(
    (n, item) => n + METHODS.filter((m) => item && typeof item === 'object' && item[m]).length,
    0,
  )
  return {
    title: doc.info?.title === undefined ? undefined : String(doc.info.title).split('\n')[0],
    version: doc.info?.version === undefined ? undefined : String(doc.info.version),
    openapi: String(doc.openapi),
    operations,
  }
}

const fingerprintOf = (buf: Uint8Array, etag?: string | null): Fingerprint => ({
  ...(etag ? { etag } : {}),
  sha256: sha256(buf),
  ...(canonicalSha256(buf) ? { canonical: canonicalSha256(buf)! } : {}),
})

/** Download a document, and the files it references when it has any. */
async function loadDocument(url: string): Promise<Loaded> {
  let res: Response
  try {
    res = await fetchRetry(url)
  } catch (e) {
    throw new Refused(3, `cannot be fetched: ${(e as Error).message}`)
  }
  if (!res.ok) throw new Refused(3, `HTTP ${res.status}`)
  const bytes = new Uint8Array(await res.arrayBuffer())
  if (bytes.length > LIMIT) throw new Refused(5, `${(bytes.length / 2 ** 20).toFixed(1)} MB, over ${LIMIT / 2 ** 20} MB`)
  const doc = parseBytes(bytes, url)
  assertOpenAPI(doc)
  const rootPrint = { ...fingerprintOf(bytes, res.headers.get('etag')), bytes: bytes.length }
  const external = externalRefs(doc)
  if (external.length === 0) return { doc, root: rootPrint }

  const refs: Record<string, Fingerprint> = {}
  const read = async (file: { url: string }) => {
    const got = await fetchRetry(file.url)
    if (!got.ok) throw new Error(`HTTP ${got.status} for ${file.url}`)
    const buf = new Uint8Array(await got.arrayBuffer())
    if (buf.length > LIMIT) throw new Refused(5, `${file.url} is ${(buf.length / 2 ** 20).toFixed(1)} MB, over ${LIMIT / 2 ** 20} MB`)
    const secret = secretReason(new TextDecoder().decode(buf))
    if (secret) throw new Refused(7, `${secret} (${file.url})`)
    if (file.url !== url) refs[file.url] = fingerprintOf(buf, got.headers.get('etag'))
    return Buffer.from(buf)
  }
  let bundled: Record<string, any>
  try {
    bundled = (await swagger().bundle(url, {
      resolve: { http: { order: 1, canRead: /^https?:\/\//i, read } },
    })) as Record<string, any>
  } catch (e) {
    if (e instanceof Refused) throw e
    const message = String((e as Error).message).split('\n')[0]
    // The root document is OpenAPI 3.x (asserted above). A parser that refuses the version,
    // or a referenced file it cannot read, is still a document the generators should be run on.
    if (/unsupported openapi version/i.test(message)) return { doc, root: rootPrint, ...(Object.keys(refs).length ? { refs } : {}) }
    throw new Refused(3, `cannot be parsed: ${message}`)
  }
  assertOpenAPI(bundled)
  return { doc: bundled, root: rootPrint, ...(Object.keys(refs).length ? { refs } : {}) }
}

const refCache = new Map<string, string | undefined>()
function resolveRef(remote: string, ref: string): string | undefined {
  const key = `${remote} ${ref}`
  if (refCache.has(key)) return refCache.get(key)
  if (/^[0-9a-f]{40}$/.test(ref)) {
    refCache.set(key, ref)
    return ref
  }
  const out = spawnSync('git', ['ls-remote', remote, `refs/heads/${ref}`, `refs/tags/${ref}^{}`, `refs/tags/${ref}`], {
    encoding: 'utf8',
    timeout: 60_000,
  })
  const sha = out.stdout?.split('\n')[0]?.split('\t')[0]
  const resolved = sha && /^[0-9a-f]{40}$/.test(sha) ? sha : undefined
  refCache.set(key, resolved)
  return resolved
}

/** The commit a GitHub or GitLab raw URL points at, as a blob URL. */
export function pin(url: string): string | undefined {
  const gh = url.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/(?:refs\/(?:heads|tags)\/)?([^/]+)\/(.+)$/)
  if (gh) {
    const [, owner, repo, ref, path] = gh
    const sha = resolveRef(`https://github.com/${owner}/${repo}.git`, ref)
    return sha ? `https://github.com/${owner}/${repo}/blob/${sha}/${path}` : undefined
  }
  const gl = url.match(/^https:\/\/gitlab\.com\/(.+)\/-\/raw\/([^/]+)\/(.+)$/)
  if (gl) {
    const [, project, ref, path] = gl
    const sha = resolveRef(`https://gitlab.com/${project}.git`, ref)
    return sha ? `https://gitlab.com/${project}/-/blob/${sha}/${path}` : undefined
  }
  return undefined
}

function toSource(url: string, loaded: Loaded, added: string, updated?: string): Source {
  const pinned = pin(url)
  return {
    url,
    ...(pinned ? { pinned } : {}),
    ...describe(loaded.doc),
    bytes: loaded.root.bytes,
    added,
    ...(updated ? { updated } : {}),
    ...(({ bytes: _b, ...print }) => print)(loaded.root),
    ...(loaded.refs ? { refs: loaded.refs } : {}),
  }
}

async function probe(url: string): Promise<void> {
  const loaded = await loadDocument(url)
  const d = describe(loaded.doc)
  const mb = loaded.root.bytes / 2 ** 20
  const files = 1 + Object.keys(loaded.refs ?? {}).length
  console.log(`title     : ${JSON.stringify(d.title ?? '')} ${JSON.stringify(d.version ?? '')}`)
  console.log(`openapi   : ${d.openapi}`)
  console.log(`size      : ${mb.toFixed(2)} MB, ${d.operations} operations, ${files} file(s)`)
  if (mb > 2) console.log('WARN      : over 2 MB: a large document')
  console.log('verdict   : usable')
}

async function add(name: string, url: string, added = today()): Promise<void> {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) throw new Error(`<name> must be kebab-case: ${name}`)
  const loaded = await loadDocument(url)
  // Reloaded after the fetch: several documents are added at once, and the record is shared.
  const sources = loadSources()
  if (sources[name]) throw new Error(`${name} is already recorded`)
  const taken = Object.entries(sources).find(([, s]) => s.url === url)
  if (taken) throw new Error(`${url} is already ${taken[0]}`)
  sources[name] = toSource(url, loaded, added)
  saveSources(sources)
  writeConfigs(name)
  const s = sources[name]
  console.log(`${name}: ${s.title} ${s.version} (OpenAPI ${s.openapi}, ${s.operations} operations)`)
  if (s.pinned) console.log(`pinned: ${s.pinned}`)
}

async function update(spec: string): Promise<void> {
  const sources = loadSources()
  const s = sources[spec]
  if (!s) throw new Error(`${spec} is not recorded`)
  const loaded = await loadDocument(s.url)
  const pinned = pin(s.url)
  const { etag: _e, canonical: _c, pinned: _p, refs: _r, updated: _u, ...rest } = s
  sources[spec] = {
    ...rest,
    ...(pinned ? { pinned } : {}),
    ...describe(loaded.doc),
    bytes: loaded.root.bytes,
    updated: today(),
    ...(({ bytes: _b, ...print }) => print)(loaded.root),
    ...(loaded.refs ? { refs: loaded.refs } : {}),
  }
  saveSources(sources)
  writeConfigs(spec)
  console.log(`${spec}: ${sources[spec].title} ${sources[spec].version}${pinned ? ` (${pinned})` : ''}`)
}

/** Drop vendored copies. The URL in sources.json is what the generators read. */
function unvendor(): number {
  const sources = loadSources()
  let removed = 0
  for (const s of Object.values(sources) as (Source & { file?: string })[]) {
    if (!s.file) continue
    const path = join(root, 'openapi', s.file)
    if (existsSync(path)) {
      rmSync(path)
      removed++
    }
  }
  saveSources(sources)
  return removed
}

const sameBytes = (buf: Uint8Array, rec: Fingerprint) =>
  sha256(buf) === rec.sha256 || (rec.canonical !== undefined && canonicalSha256(buf) === rec.canonical)

async function changed(url: string, rec: Fingerprint): Promise<string | undefined> {
  const res = await fetchRetry(url, rec.etag ? { headers: { 'If-None-Match': rec.etag } } : {})
  if (res.status === 304) return undefined
  if (!res.ok) {
    console.error(`HTTP ${res.status}\t${url}`)
    return undefined
  }
  const buf = new Uint8Array(await res.arrayBuffer())
  if (sameBytes(buf, rec)) return undefined
  for (let i = 0; i < 3; i++) {
    const again = await fetchRetry(url)
    if (again.ok && sameBytes(new Uint8Array(await again.arrayBuffer()), rec)) {
      console.error(`varies between requests (the recorded content came back)\t${url}`)
      return undefined
    }
  }
  return `source changed: ${url}`
}

async function check(only: string[]): Promise<void> {
  const sources = loadSources()
  const reasons = new Map<string, string>()
  await pool(
    Object.entries(sources).filter(([spec]) => only.length === 0 || only.includes(spec)),
    8,
    async ([spec, s]) => {
      try {
        const rootReason = await changed(s.url, s)
        if (rootReason) {
          reasons.set(spec, rootReason)
          return
        }
        for (const [url, rec] of Object.entries(s.refs ?? {})) {
          const reason = await changed(url, rec)
          if (reason) {
            reasons.set(spec, reason)
            return
          }
        }
      } catch (e) {
        console.error(`${spec}\t${(e as Error).message}\t${s.url}`)
      }
    },
  )
  for (const spec of Object.keys(sources).sort()) if (reasons.has(spec)) console.log(`${spec}\t${reasons.get(spec)}`)
}

const HTE_README = 'https://raw.githubusercontent.com/nakita628/hono-takibi-examples/main/README.md'

/** `<name>\t<url>` rows of the hono-takibi-examples README table, in order. */
export function readmeRows(markdown: string): { name: string; url: string }[] {
  return markdown
    .split('\n')
    .map((l) => l.match(/^\| \[([^\]]+)\]\(\.\/apps\/[^)]+\)(?: · ([^|]+?))? \| \[[^\]]*\]\(([^)]+)\) \|/))
    .filter((m): m is RegExpMatchArray => m !== null)
    .map((m) => ({
      name: [m[1], m[2]?.trim()]
        .filter(Boolean)
        .join('-')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
      url: m[3],
    }))
}

function rejected(): Set<string> {
  const md = existsSync(candidatesPath) ? readFileSync(candidatesPath, 'utf8') : ''
  const section = md.split(/^## /m).find((s) => s.startsWith('Rejected')) ?? ''
  const names = new Set<string>()
  for (const line of section.split('\n')) {
    const m = line.match(/^- ([a-z0-9-]+)/)
    if (m) names.add(m[1])
    for (const u of line.match(/https?:\/\/\S+?(?=[\s|)>]|$)/g) ?? []) names.add(u)
  }
  return names
}

function appendRejected(lines: string[]): void {
  if (lines.length === 0) return
  const md = readFileSync(candidatesPath, 'utf8')
  const extra = lines.filter((l) => !md.includes(l.split(' | ')[1] ?? l))
  if (extra.length === 0) return
  writeFileSync(candidatesPath, `${md.replace(/\n*$/, '\n')}${extra.join('\n')}\n`)
}

/** Add every document from a hono-takibi-examples README that is not recorded or rejected. */
async function sync(readmeFile: string | undefined): Promise<void> {
  const removed = unvendor()
  if (removed) console.log(`removed ${removed} vendored document(s)`)
  const markdown = readmeFile ? readFileSync(readmeFile, 'utf8') : await (await fetchRetry(HTE_README)).text()
  const rows = readmeRows(markdown)
  const sources = loadSources()
  const taken = new Set([...Object.keys(sources), ...Object.values(sources).map((s) => s.url)])
  const skip = rejected()
  const todo = rows.filter((c) => !taken.has(c.name) && !taken.has(c.url) && !skip.has(c.name) && !skip.has(c.url))
  console.log(`${rows.length} in the README, ${todo.length} to add`)
  const refused: string[] = []
  let added = 0
  await pool(todo, 6, async (c) => {
    try {
      await add(c.name, c.url)
      added++
      if (added % 25 === 0) console.log(`… ${added} added`)
    } catch (e) {
      const reason = e instanceof Refused ? e.message : (e as Error).message
      if (e instanceof Refused) {
        refused.push(`- ${c.name} | ${c.url} | ${reason}`)
        console.error(`rejected ${c.name}: ${reason}`)
      } else {
        console.error(`skip ${c.name}: ${reason}`)
      }
    }
  })
  appendRejected(refused)
  console.log(`added ${added}, rejected ${refused.length}, of ${todo.length}`)
}

async function pool<T>(items: T[], n: number, fn: (item: T) => Promise<void>): Promise<void> {
  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (next < items.length) await fn(items[next++])
    }),
  )
}

async function next(n: number): Promise<void> {
  const md = readFileSync(candidatesPath, 'utf8')
  const section = (title: string) => md.split(/^## /m).find((s) => s.startsWith(title)) ?? ''
  const item = /^- ([a-z0-9-]+) \| (\S+)/
  const pending = section('Pending')
    .split('\n')
    .map((l) => l.match(item))
    .filter((m): m is RegExpMatchArray => m !== null && /^https?:\/\//.test(m[2]))
    .map((m) => ({ name: m[1], url: m[2] }))
  const skip = rejected()
  const res = await fetchRetry(HTE_README)
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${HTE_README}`)
  const rows = readmeRows(await res.text())
  const sources = loadSources()
  const taken = new Set([...Object.keys(sources), ...Object.values(sources).map((s) => s.url)])
  const seen = new Set<string>()
  const out: string[] = []
  for (const c of [...pending, ...rows]) {
    if (out.length >= n) break
    if (taken.has(c.name) || taken.has(c.url) || skip.has(c.name) || skip.has(c.url) || seen.has(c.url)) continue
    seen.add(c.url)
    out.push(`${c.name}\t${c.url}`)
  }
  console.log(out.join('\n'))
}

if (import.meta.main) {
  const [command, ...rest] = process.argv.slice(2)
  try {
    if (command === 'next') await next(Number(rest[0] ?? 3))
    else if (command === 'probe' && rest.length === 1) await probe(rest[0])
    else if (command === 'add' && rest.length === 2) await add(rest[0], rest[1])
    else if (command === 'sync') await sync(rest[0])
    else if (command === 'check') await check(rest)
    else if (command === 'update' && rest.length === 1) await update(rest[0])
    else if (command === 'unvendor') console.log(`removed ${unvendor()} vendored document(s)`)
    else if (command === 'place') {
      if (existsSync(sourcesPath)) {
        const legacy = JSON.parse(readFileSync(sourcesPath, 'utf8')) as Record<string, Source & { file?: string }>
        const sources: Record<string, Source> = {}
        for (const [name, source] of Object.entries(legacy)) {
          const { file: _file, ...rest } = source
          sources[name] = rest
        }
        saveSources(sources)
        rmSync(sourcesPath)
        const left = existsSync(join(root, 'openapi')) ? readdirSync(join(root, 'openapi')) : []
        if (left.length === 0) rmSync(join(root, 'openapi'), { recursive: true, force: true })
      }
      console.log(`wrote ${writeConfigs()} config(s)`)
    } else {
      console.error(
        'usage: bun scripts/sources.ts next [<n>] | probe <url> | add <name> <url> | sync [<readme.md>] | check [<spec> ...] | update <spec> | place',
      )
      process.exit(2)
    }
  } catch (e) {
    console.error(`verdict   : ${(e as Error).message}`)
    process.exit(e instanceof Refused ? e.code : 1)
  }
}
