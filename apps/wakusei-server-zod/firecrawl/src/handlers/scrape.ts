import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      z.intersection(
        z.intersection(
          z.object({ url: z.url().meta({ description: 'The URL to scrape' }) }),
          ScrapeOptionsSchema,
        ),
        z.object({
          zeroDataRetention: z
            .boolean()
            .default(false)
            .meta({
              description:
                'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
            })
            .exactOptional(),
        }),
      ),
      z.object({
        alexandria: z
          .xor([AlexandriaCallSchema, z.array(AlexandriaCallSchema).min(1).max(10)])
          .meta({
            description:
              'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
          })
          .exactOptional(),
        domainTools: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
          })
          .exactOptional(),
        toolDetail: z
          .enum(['compact', 'summary', 'full'])
          .meta({
            description:
              'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
          })
          .exactOptional(),
      }),
    ),
  )
  .output(z.xor([ScrapeResponseSchema, AlexandriaScrapeResponseSchema]))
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
    z.object({
      jobId: z.uuid(),
      code: z
        .string()
        .min(1)
        .max(100000)
        .meta({ description: 'Code to execute in the scrape-bound browser sandbox' }),
      language: z
        .enum(['python', 'node', 'bash'])
        .default('node')
        .meta({
          description:
            'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        })
        .exactOptional(),
      timeout: z
        .int()
        .min(1)
        .max(300)
        .default(30)
        .meta({ description: 'Execution timeout in seconds' })
        .exactOptional(),
      origin: z
        .string()
        .meta({ description: 'Optional origin label used for execution telemetry' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z.boolean().exactOptional(),
      cdpUrl: z
        .string()
        .nullable()
        .meta({
          description:
            'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
        })
        .exactOptional(),
      liveViewUrl: z
        .string()
        .nullable()
        .meta({ description: 'Read-only live view URL for the browser session' })
        .exactOptional(),
      interactiveLiveViewUrl: z
        .string()
        .nullable()
        .meta({ description: 'Interactive live view URL (viewers can control the browser)' })
        .exactOptional(),
      output: z
        .string()
        .nullable()
        .meta({ description: "AI agent's final response (only present when using prompt)" })
        .exactOptional(),
      stdout: z
        .string()
        .nullable()
        .meta({ description: 'Standard output from the code execution' })
        .exactOptional(),
      result: z
        .string()
        .nullable()
        .meta({ description: 'Standard output (alias for stdout)' })
        .exactOptional(),
      stderr: z
        .string()
        .nullable()
        .meta({ description: 'Standard error output from the code execution' })
        .exactOptional(),
      exitCode: z
        .int()
        .nullable()
        .meta({ description: 'Exit code of the executed process' })
        .exactOptional(),
      killed: z
        .boolean()
        .meta({ description: 'Whether the process was killed due to timeout' })
        .exactOptional(),
      error: z
        .string()
        .nullable()
        .meta({ description: 'Error message if the code raised an exception' })
        .exactOptional(),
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
  .input(z.object({ jobId: z.uuid() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapeJobId = os
  .route({
    method: 'GET',
    path: '/scrape/{jobId}',
    tags: ['Scraping'],
    summary: 'Get the status of a scrape job',
    successDescription: 'Scrape job status',
  })
  .input(z.object({ jobId: z.uuid() }))
  .output(ScrapeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
