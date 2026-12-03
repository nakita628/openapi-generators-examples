import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AlexandriaCallSchema,
  AlexandriaScrapeResponseSchema,
  ScrapeOptionsSchema,
  ScrapeResponseSchema,
} from '../components'

export const postScrape = os
  .route({
    method: 'POST',
    path: '/scrape',
    tags: ['Scraping'],
    summary: 'Scrape a single URL and optionally extract information using an LLM',
    successDescription: 'Successful response',
  })
  .input(
    type(
      type(
        type(type({ url: type('string.url').describe('The URL to scrape') })).and(
          ScrapeOptionsSchema,
        ),
      ).and(
        type({
          'zeroDataRetention?': type('boolean').describe(
            'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
          ),
        }),
      ),
    ).and(
      type({
        'alexandria?': type(AlexandriaCallSchema)
          .or(type(type(AlexandriaCallSchema).array()).and(type('1 <= unknown[] <= 10')))
          .describe(
            'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
          ),
        'domainTools?': type('boolean').describe(
          "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
        ),
        'toolDetail?': type("'compact' | 'summary' | 'full'").describe(
          'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
        ),
      }),
    ),
  )
  .output(type(ScrapeResponseSchema).or(AlexandriaScrapeResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScrapeJobIdInteract = os
  .route({
    method: 'POST',
    path: '/scrape/{jobId}/interact',
    tags: ['Scraping'],
    summary: 'Interact with the browser session associated with a scrape job',
    successDescription: 'Code executed successfully',
  })
  .input(
    type({
      jobId: type('string.uuid'),
      code: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe('Code to execute in the scrape-bound browser sandbox'),
      'language?': type("'python' | 'node' | 'bash'").describe(
        'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
      ),
      'timeout?': type('number.integer >= 1 & number.integer <= 300').describe(
        'Execution timeout in seconds',
      ),
      'origin?': type('string').describe('Optional origin label used for execution telemetry'),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'cdpUrl?': type('string | null').describe(
        'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
      ),
      'liveViewUrl?': type('string | null').describe(
        'Read-only live view URL for the browser session',
      ),
      'interactiveLiveViewUrl?': type('string | null').describe(
        'Interactive live view URL (viewers can control the browser)',
      ),
      'output?': type('string | null').describe(
        "AI agent's final response (only present when using prompt)",
      ),
      'stdout?': type('string | null').describe('Standard output from the code execution'),
      'result?': type('string | null').describe('Standard output (alias for stdout)'),
      'stderr?': type('string | null').describe('Standard error output from the code execution'),
      'exitCode?': type('number.integer | null').describe('Exit code of the executed process'),
      'killed?': type('boolean').describe('Whether the process was killed due to timeout'),
      'error?': type('string | null').describe('Error message if the code raised an exception'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScrapeJobIdInteract = os
  .route({
    method: 'DELETE',
    path: '/scrape/{jobId}/interact',
    tags: ['Scraping'],
    summary: 'Stop the interactive browser session associated with a scrape job',
    successDescription: 'Interactive scrape browser session stopped successfully',
  })
  .input(type({ jobId: type('string.uuid') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapeJobId = os
  .route({
    method: 'GET',
    path: '/scrape/{jobId}',
    tags: ['Scraping'],
    summary: 'Get the status of a scrape job',
    successDescription: 'Scrape job status',
  })
  .input(type({ jobId: type('string.uuid') }))
  .output(ScrapeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
