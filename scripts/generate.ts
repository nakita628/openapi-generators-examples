/**
 * Regenerates the apps from the OpenAPI documents recorded in openapi/sources.json.
 *
 *   bun scripts/generate.ts                     every app, every spec
 *   bun scripts/generate.ts wakusei             the apps whose name starts with it
 *   bun scripts/generate.ts wakusei-server-zod petstore
 *                                               one app, one spec
 *   bun scripts/generate.ts "" petstore         one spec, every app
 *
 * Each config's `input` is the document's URL: the generators fetch and bundle it (external
 * $refs included). wakusei and takibi-hono only accept a URL whose path ends in .yaml, .json
 * or .tsp, and openapi-to-trpc also accepts .yml; any other URL is fetched once into
 * openapi/.cache and those generators run from that file. The committed config keeps the URL.
 *
 * GEN_CONCURRENCY (default 4) is how many generations run at once. Empty handler stubs are
 * filled with a placeholder (see fillStubs). When a generator fails, the previous src/ is put
 * back. Each result goes into docs/results.json.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { apps, root, specs, type Generator } from './apps.ts'
import { flushResults, recordGeneration } from './results.ts'
import { loadSources, type Source } from './sources.ts'

/** The body every empty handler stub gets. */
const PLACEHOLDER = "{ throw new Error('Not implemented') }"

/**
 * The generators leave handler bodies empty (`(c) => {}`, `async ({ input }) => {}`), and an
 * empty body returns `void`, which no typed handler accepts. This repository has no business
 * logic, so each stub gets a placeholder that throws instead: `never` fits every handler type
 * (Hono, oRPC, Elysia, defineHandler), whereas a dummy response would have to match each
 * operation's declared output. The type check then shows the generators' own problems only.
 *
 * Only the handler files are touched (src/handlers/, src/modules/), where `=> {}` is only ever
 * a stub. Returns the number of stubs filled.
 */
function fillStubs(src: string): number {
  let count = 0
  for (const sub of ['handlers', 'modules']) {
    const base = join(src, sub)
    if (!existsSync(base)) continue
    for (const file of readdirSync(base, { recursive: true, encoding: 'utf8' })) {
      if (!file.endsWith('.ts')) continue
      const path = join(base, file)
      const code = readFileSync(path, 'utf8')
      const filled = code.replace(/=>\s*\{\s*\}/g, () => {
        count++
        return `=> ${PLACEHOLDER}`
      })
      if (filled !== code) writeFileSync(path, filled)
    }
  }
  return count
}

/** The config file: `input` and the options on one line, or one property per line. */
function config(module: string, input: string, options: string | readonly string[], note: string): string {
  const head = `import { defineConfig } from '${module}'\n\n${note}`
  if (typeof options === 'string') {
    return `${head}export default defineConfig({ input: '${input}'${options ? `, ${options}` : ''} })\n`
  }
  return `${head}export default defineConfig({\n${[`input: '${input}'`, ...options].map((p) => `  ${p},\n`).join('')}})\n`
}

function noteFor(source: Source | undefined, url: string): string {
  const title = [source?.title, source?.version].filter(Boolean).join(' ')
  const where = source?.pinned ?? url
  const line = title ? `${title}, official OpenAPI spec:` : 'official OpenAPI spec:'
  return `// ${line.replace(/\s+/g, ' ')}\n// ${where}\n`
}

/**
 * Whether the generator's config schema accepts this URL as `input`. oas-truth reads any
 * http(s) URL; the config schemas are narrower, so a URL they reject is generated from a
 * fetched copy instead.
 */
function acceptsUrl(generator: Generator, url: string): boolean {
  if (generator === 'asphodelos') return true
  let path: string
  try {
    path = new URL(url).pathname
  } catch {
    return false
  }
  const extensions = generator === 'openapi-to-trpc' ? ['.yaml', '.yml', '.json', '.tsp'] : ['.yaml', '.json', '.tsp']
  return extensions.some((ext) => path.endsWith(ext))
}

/** Fetch a document the config schema will not accept, as openapi/.cache/<spec>.<ext>. */
async function materialize(spec: string, url: string): Promise<string> {
  const dir = join(root, 'openapi', '.cache')
  mkdirSync(dir, { recursive: true })
  const res = await fetch(url, { signal: AbortSignal.timeout(300_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
  const bytes = new Uint8Array(await res.arrayBuffer())
  const head = new TextDecoder().decode(bytes.slice(0, 64)).trimStart()
  const ext = head.startsWith('{') || head.startsWith('[') ? 'json' : 'yaml'
  const file = join(dir, `${spec}.${ext}`)
  writeFileSync(file, bytes)
  return `../../../openapi/.cache/${spec}.${ext}`
}

function run(command: string, args: string[], cwd: string, timeout: number): Promise<{ status: number | null; signal: NodeJS.Signals | null; output: string; error?: Error }> {
  return new Promise((resolve) => {
    let settled = false
    const done = (value: { status: number | null; signal: NodeJS.Signals | null; output: string; error?: Error }) => {
      if (!settled) {
        settled = true
        resolve(value)
      }
    }
    const child = spawn(command, args, { cwd, signal: AbortSignal.timeout(timeout) })
    const chunks: Buffer[] = []
    child.stdout?.on('data', (c) => chunks.push(c))
    child.stderr?.on('data', (c) => chunks.push(c))
    child.on('error', (error) => done({ status: null, signal: null, output: Buffer.concat(chunks).toString('utf8').trim(), error }))
    child.on('close', (status, signal) => done({ status, signal, output: Buffer.concat(chunks).toString('utf8').trim() }))
  })
}

async function pool<T>(items: T[], n: number, fn: (item: T) => Promise<void>): Promise<void> {
  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(n, items.length) }, async () => {
      while (next < items.length) await fn(items[next++])
    }),
  )
}

const sources = loadSources()
const all = specs()
const [appFilter, specFilter] = process.argv.slice(2)
const failures: string[] = []
const jobs: { name: string; spec: string; url: string }[] = []

for (const [name, app] of Object.entries(apps)) {
  if (appFilter && !name.startsWith(appFilter)) continue
  for (const [spec, url] of Object.entries(all)) {
    if (specFilter && spec !== specFilter) continue
    jobs.push({ name, spec, url })
    const dir = join(root, 'apps', name, spec)
    mkdirSync(dir, { recursive: true })
    writeFileSync(
      join(dir, `${app.generator}.config.ts`),
      config(app.configModule ?? app.generator, url, app.options, noteFor(sources[spec], url)),
    )
    writeFileSync(
      join(dir, 'tsconfig.json'),
      `${JSON.stringify({ extends: '../tsconfig.json', include: ['src/**/*.ts'] }, null, 2)}\n`,
    )
  }
}

const concurrency = Number(process.env.GEN_CONCURRENCY ?? 4)

await pool(jobs, concurrency, async ({ name, spec, url }) => {
  const app = apps[name]
  const dir = join(root, 'apps', name, spec)
  const src = join(dir, 'src')
  const previous = join(dir, '.src-previous')
  rmSync(previous, { recursive: true, force: true })
  if (existsSync(src)) renameSync(src, previous)

  const bin = join(root, 'node_modules', '.bin', app.generator)
  const [command, args] = process.versions.bun ? [process.execPath, ['--bun', bin]] : [bin, []]
  let local: string | undefined
  if (!acceptsUrl(app.generator, url)) {
    try {
      local = await materialize(spec, url)
    } catch (e) {
      if (existsSync(previous)) renameSync(previous, src)
      const reason = (e as Error).message.slice(0, 300)
      recordGeneration(spec, name, reason)
      failures.push(`${name}/${spec}`)
      console.log(`FAIL  ${name}/${spec}: ${reason}`)
      return
    }
    writeFileSync(join(dir, '.generate.config.ts'), config(app.configModule ?? app.generator, local, app.options, noteFor(sources[spec], url)))
    args.push('-c', '.generate.config.ts')
  }

  const started = Date.now()
  const result = await run(command, args, dir, 15 * 60_000)
  const seconds = ((Date.now() - started) / 1000).toFixed(1)
  rmSync(join(dir, '.generate.config.ts'), { force: true })
  if (result.status === 0 && existsSync(src)) {
    rmSync(previous, { recursive: true, force: true })
    const stubs = fillStubs(src)
    recordGeneration(spec, name)
    console.log(`ok    ${name}/${spec} (${seconds}s, ${stubs} stubs filled)${local ? ' from a local copy' : ''}`)
  } else {
    rmSync(src, { recursive: true, force: true })
    if (existsSync(previous)) renameSync(previous, src)
    const output = result.output
    const reason =
      result.error?.name === 'AbortError' || result.error?.message.includes('ETIMEDOUT') || result.signal === 'SIGTERM'
        ? 'timed out after 15 minutes'
        : (output
            .split('\n')
            .map((l) => l.trim())
            .find((l) => /error|fail|cannot|invalid|unexpected|not /i.test(l)) ??
          output.split('\n').find((l) => l.trim()) ??
          `exit code ${result.status}`)
    recordGeneration(spec, name, reason)
    failures.push(`${name}/${spec}`)
    console.log(`FAIL  ${name}/${spec} (${seconds}s)${existsSync(src) ? ', previous output kept' : ''}`)
    console.log(output.split('\n').slice(-8).join('\n'))
  }
})

flushResults()
if (failures.length > 0) {
  console.log(`\n${failures.length} failed:\n  ${failures.join('\n  ')}`)
  process.exitCode = 1
}
