import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AlexandriaCallSchema,
  AlexandriaScrapeResponseSchema,
  ScrapeOptionsSchema,
  ScrapeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scrapeRouter = t.router({
  postScrape: t.procedure
    .input(
      v.intersect([
        v.object({ url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to scrape')) }),
        ScrapeOptionsSchema,
        v.object({
          zeroDataRetention: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
            ),
          ),
        }),
        v.object({
          alexandria: v.optional(
            v.pipe(
              v.union([
                AlexandriaCallSchema,
                v.pipe(v.array(AlexandriaCallSchema), v.minLength(1), v.maxLength(10)),
              ]),
              v.description(
                'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
              ),
            ),
          ),
          domainTools: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
            ),
          ),
          toolDetail: v.optional(
            v.pipe(
              v.picklist(['compact', 'summary', 'full']),
              v.description(
                'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
              ),
            ),
          ),
        }),
      ]),
    )
    .output(v.union([ScrapeResponseSchema, AlexandriaScrapeResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapeJobIdInteract: t.procedure
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
          v.description('Code to execute in the scrape-bound browser sandbox'),
        ),
        language: v.pipe(
          v.optional(v.picklist(['python', 'node', 'bash']), 'node'),
          v.description(
            'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
          ),
        ),
        timeout: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)), 30),
          v.description('Execution timeout in seconds'),
        ),
        origin: v.optional(
          v.pipe(v.string(), v.description('Optional origin label used for execution telemetry')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          cdpUrl: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
            ),
          ),
          liveViewUrl: v.pipe(
            v.nullable(v.string()),
            v.description('Read-only live view URL for the browser session'),
          ),
          interactiveLiveViewUrl: v.pipe(
            v.nullable(v.string()),
            v.description('Interactive live view URL (viewers can control the browser)'),
          ),
          output: v.pipe(
            v.nullable(v.string()),
            v.description("AI agent's final response (only present when using prompt)"),
          ),
          stdout: v.pipe(
            v.nullable(v.string()),
            v.description('Standard output from the code execution'),
          ),
          result: v.pipe(
            v.nullable(v.string()),
            v.description('Standard output (alias for stdout)'),
          ),
          stderr: v.pipe(
            v.nullable(v.string()),
            v.description('Standard error output from the code execution'),
          ),
          exitCode: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Exit code of the executed process'),
          ),
          killed: v.pipe(
            v.boolean(),
            v.description('Whether the process was killed due to timeout'),
          ),
          error: v.pipe(
            v.nullable(v.string()),
            v.description('Error message if the code raised an exception'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapeJobIdInteract: t.procedure
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapeJobId: t.procedure
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ScrapeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
