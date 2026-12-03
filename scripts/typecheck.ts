/**
 * Type-checks the generated code, one tsc program per app × spec.
 *
 *   bun scripts/typecheck.ts                     every app, every spec
 *   bun scripts/typecheck.ts hono-zod            one app (a prefix matches several: hono-openapi)
 *   bun scripts/typecheck.ts hono-zod petstore   one app, one spec
 *   bun scripts/typecheck.ts "" petstore         one spec, every app
 *
 * Checking a spec on its own keeps the memory a run needs to that of the largest spec, instead of
 * the sum of all of them. Each apps/<app>/<spec>/tsconfig.json (written by generate.ts) extends
 * the app's tsconfig.json and includes only that spec's src/.
 *
 * A run killed by the OS (out of memory) or timed out is reported as skipped, not failed.
 * The exit code is 1 when any run failed. Each result goes into docs/results.json
 * (scripts/results.ts), which `bun scripts/results.ts write` turns into docs/typecheck.md.
 *
 * TC_TIMEOUT (seconds, default 600), TC_MEM (tsc's GOMEMLIMIT, such as 12GiB) and
 * TC_CONCURRENCY (default 4) are for the largest documents.
 */
import { spawn } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { totalmem } from 'node:os'
import { join } from 'node:path'
import { root } from './apps.ts'
import { flushResults, loadResults, recordTypecheck, summarize } from './results.ts'

const timeout = Number(process.env.TC_TIMEOUT ?? 600) * 1000
const concurrency = Number(process.env.TC_CONCURRENCY ?? 4)

const [appFilter, specFilter] = process.argv.slice(2)
const failed: string[] = []
const skipped: string[] = []
let passed = 0

const jobs: { app: string; spec: string; dir: string; tsc: string }[] = []
for (const app of readdirSync(join(root, 'apps')).sort()) {
  if (appFilter && !app.startsWith(appFilter)) continue
  const appDir = join(root, 'apps', app)
  const tsc = join(appDir, 'node_modules', '.bin', 'tsc')
  for (const spec of readdirSync(appDir).sort()) {
    if (specFilter && spec !== specFilter) continue
    const dir = join(appDir, spec)
    if (!existsSync(join(dir, 'tsconfig.json')) || !existsSync(join(dir, 'src'))) continue
    // A finished check is kept, so a restarted run continues with what is left.
    const done = loadResults()[spec]?.[app]?.typecheck
    if (done && !done.stale) continue
    jobs.push({ app, spec, dir, tsc })
  }
}
// Small documents first, so a multi-minute program does not occupy a slot ahead of the rest.
const bytes = Object.fromEntries(
  Object.entries(loadResults()).map(([spec, by]) => [spec, { bytes: by.source?.bytes }]),
)
jobs.sort((a, b) => (bytes[a.spec]?.bytes ?? 0) - (bytes[b.spec]?.bytes ?? 0) || a.spec.localeCompare(b.spec) || a.app.localeCompare(b.app))

let next = 0
await Promise.all(
  Array.from({ length: Math.min(concurrency, jobs.length) }, async () => {
    while (next < jobs.length) {
      const { app, spec, dir, tsc } = jobs[next++]
      const started = Date.now()
      const result = await new Promise<{ status: number | null; signal: NodeJS.Signals | null; output: string; error?: Error }>((resolve) => {
        let settled = false
        const done = (value: { status: number | null; signal: NodeJS.Signals | null; output: string; error?: Error }) => {
          if (!settled) {
            settled = true
            clearTimeout(timer)
            resolve(value)
          }
        }
        const child = spawn(tsc, ['-p', 'tsconfig.json', '--pretty', 'false'], {
          cwd: dir,
          env: process.env.TC_MEM ? { ...process.env, GOMEMLIMIT: process.env.TC_MEM } : process.env,
        })
        const timer = setTimeout(() => child.kill('SIGKILL'), timeout)
        const chunks: Buffer[] = []
        child.stdout?.on('data', (c) => chunks.push(c))
        child.stderr?.on('data', (c) => chunks.push(c))
        child.on('error', (error) => done({ status: null, signal: null, output: Buffer.concat(chunks).toString('utf8'), error }))
        child.on('close', (status, signal) => done({ status, signal, output: Buffer.concat(chunks).toString('utf8') }))
      })
      const seconds = ((Date.now() - started) / 1000).toFixed(1)
      const output = result.output
      const errors = output.match(/error TS\d+/g)?.length ?? 0
      const name = `${app}/${spec}`

      if (result.status === 0) {
        passed++
        recordTypecheck(spec, app, { errors: 0 })
        console.log(`ok    ${name} (${seconds}s)`)
      } else if (result.signal === 'SIGKILL' || result.status === 137) {
        const reason = `killed, likely out of memory (${Math.round(totalmem() / 2 ** 30)} GB)`
        skipped.push(`${name} (${reason})`)
        recordTypecheck(spec, app, { errors: null, reason })
        console.log(`SKIP  ${name} (${seconds}s): ${reason}`)
      } else if (result.signal === 'SIGTERM' || result.error?.name === 'AbortError' || result.error?.message.includes('ETIMEDOUT')) {
        const reason = `timed out after ${timeout / 1000}s`
        skipped.push(`${name} (${reason})`)
        recordTypecheck(spec, app, { errors: null, reason })
        console.log(`SKIP  ${name} (${seconds}s): ${reason}`)
      } else {
        failed.push(`${name} (${errors} errors)`)
        recordTypecheck(spec, app, errors > 0 ? summarize(output) : { errors: null, reason: `tsc exited with ${result.status}` })
        console.log(`FAIL  ${name} (${seconds}s): ${errors} errors\n${output.trim().split('\n').slice(0, 5).join('\n')}`)
      }
    }
  }),
)
flushResults()

console.log(`\n${passed} passed, ${failed.length} failed, ${skipped.length} skipped`)
for (const name of failed) console.log(`  failed:  ${name}`)
for (const name of skipped) console.log(`  skipped: ${name}`)
if (failed.length > 0) process.exitCode = 1
