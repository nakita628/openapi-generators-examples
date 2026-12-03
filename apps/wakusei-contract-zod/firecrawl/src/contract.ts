import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AgentExchangeSummarySchema,
  AgentPendingApprovalSchema,
  AgentTraceEventSchema,
  AlexandriaCallSchema,
  AlexandriaScrapeResponseSchema,
  AuditMetadataSchema,
  BatchScrapeResponseObjSchema,
  BatchScrapeStatusResponseObjSchema,
  CrawlErrorsResponseObjSchema,
  CrawlResponseSchema,
  CrawlStatusResponseObjSchema,
  DeveloperSearchResponseSchema,
  DiscoveredToolSchema,
  EndpointFeedbackRequestSchema,
  ExtractResponseSchema,
  ExtractStatusResponseSchema,
  FeedbackResponseSchema,
  GovSearchResponseSchema,
  MapResponseSchema,
  MonitorCheckDetailResponseSchema,
  MonitorCheckListResponseSchema,
  MonitorCreateRequestSchema,
  MonitorListResponseSchema,
  MonitorNotificationSchema,
  MonitorResponseSchema,
  MonitorRunResponseSchema,
  MonitorScheduleSchema,
  MonitorTargetSchema,
  MonitorWebhookSchema,
  ResearchPaperMetadataResponseSchema,
  ResearchReadPaperResponseSchema,
  ResearchSearchPapersResponseSchema,
  ResearchSimilarPapersResponseSchema,
  ScrapeOptionsSchema,
  ScrapeResponseSchema,
  SuccessResponseSchema,
  SupportAskRequestSchema,
  SupportAskResponseSchema,
  ThreatProtectionOverrideSchema,
} from './components'

export const contract = {
  getMonitor: oc
    .route({
      method: 'GET',
      path: '/monitor',
      tags: ['Monitoring'],
      summary: 'List monitors',
      successDescription: 'List of monitors',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(MonitorListResponseSchema),
  postMonitor: oc
    .route({
      method: 'POST',
      path: '/monitor',
      tags: ['Monitoring'],
      summary: 'Create a monitor',
      successDescription: 'Monitor created',
    })
    .input(MonitorCreateRequestSchema)
    .output(MonitorResponseSchema),
  getMonitorMonitorId: oc
    .route({
      method: 'GET',
      path: '/monitor/{monitorId}',
      tags: ['Monitoring'],
      summary: 'Get a monitor',
      successDescription: 'Monitor details',
    })
    .input(z.object({ monitorId: z.uuid() }))
    .output(MonitorResponseSchema),
  deleteMonitorMonitorId: oc
    .route({
      method: 'DELETE',
      path: '/monitor/{monitorId}',
      tags: ['Monitoring'],
      summary: 'Delete a monitor',
      successDescription: 'Monitor deleted',
    })
    .input(z.object({ monitorId: z.uuid() }))
    .output(SuccessResponseSchema),
  patchMonitorMonitorId: oc
    .route({
      method: 'PATCH',
      path: '/monitor/{monitorId}',
      tags: ['Monitoring'],
      summary: 'Update a monitor',
      successDescription: 'Monitor updated',
    })
    .input(
      z.object({
        monitorId: z.uuid(),
        name: z.string().max(256).exactOptional(),
        schedule: MonitorScheduleSchema.exactOptional(),
        webhook: MonitorWebhookSchema.exactOptional(),
        notification: MonitorNotificationSchema.exactOptional(),
        targets: z.array(MonitorTargetSchema).min(1).max(50).exactOptional(),
        retentionDays: z.int().min(1).max(365).exactOptional(),
        goal: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
          })
          .exactOptional(),
        judgeEnabled: z
          .boolean()
          .meta({
            description:
              'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
          })
          .exactOptional(),
        status: z.enum(['active', 'paused']).exactOptional(),
      }),
    )
    .output(MonitorResponseSchema),
  postMonitorMonitorIdRun: oc
    .route({
      method: 'POST',
      path: '/monitor/{monitorId}/run',
      tags: ['Monitoring'],
      summary: 'Run a monitor',
      successDescription: 'Monitor check queued',
    })
    .input(z.object({ monitorId: z.uuid() }))
    .output(MonitorRunResponseSchema),
  getMonitorMonitorIdChecks: oc
    .route({
      method: 'GET',
      path: '/monitor/{monitorId}/checks',
      tags: ['Monitoring'],
      summary: 'List monitor checks',
      successDescription: 'Monitor checks',
    })
    .input(
      z.object({
        monitorId: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        status: z
          .enum([
            'queued',
            'running',
            'completed',
            'failed',
            'partial',
            'skipped_overlap',
            'skipped_no_credits',
          ])
          .exactOptional(),
      }),
    )
    .output(MonitorCheckListResponseSchema),
  getMonitorMonitorIdChecksCheckId: oc
    .route({
      method: 'GET',
      path: '/monitor/{monitorId}/checks/{checkId}',
      tags: ['Monitoring'],
      summary: 'Get a monitor check',
      successDescription: 'Monitor check details',
    })
    .input(
      z.object({
        monitorId: z.uuid(),
        checkId: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        status: z.enum(['same', 'new', 'changed', 'removed', 'error']).exactOptional(),
      }),
    )
    .output(MonitorCheckDetailResponseSchema),
  postScrape: oc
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
    .output(z.xor([ScrapeResponseSchema, AlexandriaScrapeResponseSchema])),
  postScrapeJobIdInteract: oc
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
    ),
  deleteScrapeJobIdInteract: oc
    .route({
      method: 'DELETE',
      path: '/scrape/{jobId}/interact',
      tags: ['Scraping'],
      summary: 'Stop the interactive browser session associated with a scrape job',
      successDescription: 'Interactive scrape browser session stopped successfully',
    })
    .input(z.object({ jobId: z.uuid() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postParse: oc
    .route({
      method: 'POST',
      path: '/parse',
      tags: ['Scraping'],
      summary: 'Upload and parse a file',
      successDescription: 'Successful response',
    })
    .output(ScrapeResponseSchema),
  getParseFormats: oc
    .route({
      method: 'GET',
      path: '/parse/formats',
      tags: ['Scraping'],
      summary: 'List file formats supported by /parse',
      successDescription:
        'Supported formats. Responses can be cached for up to an hour (`Cache-Control: private, max-age=3600`).',
    })
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .object({
            formats: z
              .array(
                z.object({
                  format: z
                    .string()
                    .meta({
                      description:
                        'Short name of the format, the canonical extension without the dot.',
                      examples: ['docx'],
                    })
                    .exactOptional(),
                  kind: z
                    .enum(['document', 'image'])
                    .meta({
                      description:
                        "Whether the format is parsed as a document or OCR'd as an image.",
                      examples: ['document'],
                    })
                    .exactOptional(),
                  extensions: z
                    .array(z.string())
                    .meta({
                      description: 'File extensions accepted for this format, canonical first.',
                      examples: [['.docx']],
                    })
                    .exactOptional(),
                  mimeTypes: z
                    .array(z.string())
                    .meta({
                      description: 'MIME types accepted for this format.',
                      examples: [
                        ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
                      ],
                    })
                    .exactOptional(),
                  available: z
                    .boolean()
                    .meta({
                      description:
                        'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                      examples: [true],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postBatchScrape: oc
    .route({
      method: 'POST',
      path: '/batch/scrape',
      tags: ['Scraping'],
      summary: 'Scrape multiple URLs and optionally extract information using an LLM',
      successDescription: 'Successful response',
    })
    .input(
      z.intersection(
        z.intersection(
          z.object({
            urls: z.array(z.url().meta({ description: 'The URL to scrape' })),
            webhook: z
              .object({
                url: z
                  .string()
                  .meta({
                    description:
                      'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
                  }),
                headers: z
                  .record(z.string(), z.string())
                  .meta({ description: 'Headers to send to the webhook URL.' })
                  .exactOptional(),
                metadata: z
                  .any()
                  .meta({
                    description:
                      'Custom metadata that will be included in all webhook payloads for this crawl',
                  })
                  .exactOptional(),
                events: z
                  .array(z.enum(['completed', 'page', 'failed', 'started']))
                  .meta({
                    description:
                      'Type of events that should be sent to the webhook URL. (default: all)',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A webhook specification object.' })
              .exactOptional(),
            maxConcurrency: z
              .int()
              .meta({
                description:
                  "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
              })
              .exactOptional(),
            ignoreInvalidURLs: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
              })
              .exactOptional(),
          }),
          ScrapeOptionsSchema,
        ),
        z.object({
          zeroDataRetention: z
            .boolean()
            .default(false)
            .meta({
              description:
                'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(BatchScrapeResponseObjSchema),
  getBatchScrapeId: oc
    .route({
      method: 'GET',
      path: '/batch/scrape/{id}',
      tags: ['Scraping'],
      summary: 'Get the status of a batch scrape job',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(BatchScrapeStatusResponseObjSchema),
  deleteBatchScrapeId: oc
    .route({
      method: 'DELETE',
      path: '/batch/scrape/{id}',
      tags: ['Scraping'],
      summary: 'Cancel a batch scrape job',
      successDescription: 'Successful cancellation',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        status: z
          .literal('cancelled')
          .meta({ examples: ['cancelled'] })
          .exactOptional(),
      }),
    ),
  getBatchScrapeIdErrors: oc
    .route({
      method: 'GET',
      path: '/batch/scrape/{id}/errors',
      tags: ['Scraping'],
      summary: 'Get the errors of a batch scrape job',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(CrawlErrorsResponseObjSchema),
  getCrawlId: oc
    .route({
      method: 'GET',
      path: '/crawl/{id}',
      tags: ['Crawling'],
      summary: 'Get the status of a crawl job',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(CrawlStatusResponseObjSchema),
  deleteCrawlId: oc
    .route({
      method: 'DELETE',
      path: '/crawl/{id}',
      tags: ['Crawling'],
      summary: 'Cancel a crawl job',
      successDescription: 'Successful cancellation',
    })
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        status: z
          .literal('cancelled')
          .meta({ examples: ['cancelled'] })
          .exactOptional(),
      }),
    ),
  getCrawlIdErrors: oc
    .route({
      method: 'GET',
      path: '/crawl/{id}/errors',
      tags: ['Crawling'],
      summary: 'Get the errors of a crawl job',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(CrawlErrorsResponseObjSchema),
  postCrawl: oc
    .route({
      method: 'POST',
      path: '/crawl',
      tags: ['Crawling'],
      summary: 'Crawl multiple URLs based on options',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        url: z.url().meta({ description: 'The base URL to start crawling from' }),
        prompt: z
          .string()
          .meta({
            description:
              'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
          })
          .exactOptional(),
        excludePaths: z
          .array(z.string().max(2000))
          .max(1000)
          .meta({
            description:
              'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          })
          .exactOptional(),
        includePaths: z
          .array(z.string().max(2000))
          .max(1000)
          .meta({
            description:
              'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          })
          .exactOptional(),
        maxDiscoveryDepth: z
          .int()
          .meta({
            description:
              "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
          })
          .exactOptional(),
        sitemap: z
          .enum(['skip', 'include', 'only'])
          .default('include')
          .meta({
            description:
              "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
          })
          .exactOptional(),
        ignoreQueryParameters: z
          .boolean()
          .default(false)
          .meta({
            description: 'Do not re-scrape the same path with different (or none) query parameters',
          })
          .exactOptional(),
        regexOnFullURL: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
          })
          .exactOptional(),
        limit: z
          .int()
          .default(10000)
          .meta({ description: 'Maximum number of pages to crawl. Default limit is 10000.' })
          .exactOptional(),
        crawlEntireDomain: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
          })
          .exactOptional(),
        allowExternalLinks: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
          })
          .exactOptional(),
        allowSubdomains: z
          .boolean()
          .default(false)
          .meta({
            description: 'Allows the crawler to follow links to subdomains of the main domain.',
          })
          .exactOptional(),
        ignoreRobotsTxt: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
          })
          .exactOptional(),
        robotsUserAgent: z
          .string()
          .meta({
            description:
              'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
          })
          .exactOptional(),
        delay: z
          .number()
          .meta({
            description:
              'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
          })
          .exactOptional(),
        maxConcurrency: z
          .int()
          .meta({
            description:
              "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
          })
          .exactOptional(),
        webhook: z
          .object({
            url: z
              .string()
              .meta({
                description:
                  'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
              }),
            headers: z
              .record(z.string(), z.string())
              .meta({ description: 'Headers to send to the webhook URL.' })
              .exactOptional(),
            metadata: z
              .any()
              .meta({
                description:
                  'Custom metadata that will be included in all webhook payloads for this crawl',
              })
              .exactOptional(),
            events: z
              .array(z.enum(['completed', 'page', 'failed', 'started']))
              .meta({
                description:
                  'Type of events that should be sent to the webhook URL. (default: all)',
              })
              .exactOptional(),
          })
          .meta({ description: 'A webhook specification object.' })
          .exactOptional(),
        scrapeOptions: ScrapeOptionsSchema.exactOptional(),
        zeroDataRetention: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
          })
          .exactOptional(),
      }),
    )
    .output(CrawlResponseSchema),
  postCrawlParamsPreview: oc
    .route({
      method: 'POST',
      path: '/crawl/params-preview',
      tags: ['Crawling'],
      summary: 'Preview crawl parameters generated from natural language prompt',
      successDescription: 'Successful response with generated crawl parameters',
    })
    .input(
      z.object({
        url: z.url().meta({ description: 'The URL to crawl' }),
        prompt: z
          .string()
          .max(10000)
          .meta({ description: 'Natural language prompt describing what you want to crawl' }),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .object({
            url: z.url().meta({ description: 'The URL to crawl' }).exactOptional(),
            includePaths: z
              .array(z.string())
              .meta({ description: 'URL patterns to include' })
              .exactOptional(),
            excludePaths: z
              .array(z.string())
              .meta({ description: 'URL patterns to exclude' })
              .exactOptional(),
            maxDepth: z.int().meta({ description: 'Maximum crawl depth' }).exactOptional(),
            maxDiscoveryDepth: z
              .int()
              .meta({ description: 'Maximum discovery depth' })
              .exactOptional(),
            crawlEntireDomain: z
              .boolean()
              .meta({ description: 'Whether to crawl the entire domain' })
              .exactOptional(),
            allowExternalLinks: z
              .boolean()
              .meta({ description: 'Whether to allow external links' })
              .exactOptional(),
            allowSubdomains: z
              .boolean()
              .meta({ description: 'Whether to allow subdomains' })
              .exactOptional(),
            sitemap: z
              .enum(['skip', 'include'])
              .meta({ description: 'Sitemap handling strategy' })
              .exactOptional(),
            ignoreQueryParameters: z
              .boolean()
              .meta({ description: 'Whether to ignore query parameters' })
              .exactOptional(),
            ignoreRobotsTxt: z
              .boolean()
              .meta({ description: 'Whether robots.txt rules are ignored' })
              .exactOptional(),
            robotsUserAgent: z
              .string()
              .meta({ description: 'Custom User-Agent string used for robots.txt evaluation' })
              .exactOptional(),
            deduplicateSimilarURLs: z
              .boolean()
              .meta({ description: 'Whether to deduplicate similar URLs' })
              .exactOptional(),
            delay: z
              .number()
              .meta({ description: 'Delay between requests in milliseconds' })
              .exactOptional(),
            limit: z
              .int()
              .meta({ description: 'Maximum number of pages to crawl' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  postMap: oc
    .route({
      method: 'POST',
      path: '/map',
      tags: ['Mapping'],
      summary: 'Map multiple URLs based on options',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        url: z.url().meta({ description: 'The base URL to start crawling from' }),
        search: z
          .string()
          .meta({
            description:
              "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
          })
          .exactOptional(),
        sitemap: z
          .enum(['skip', 'include', 'only'])
          .default('include')
          .meta({
            description:
              "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
          })
          .exactOptional(),
        includeSubdomains: z
          .boolean()
          .default(true)
          .meta({ description: 'Include subdomains of the website' })
          .exactOptional(),
        ignoreQueryParameters: z
          .boolean()
          .default(true)
          .meta({ description: 'Do not return URLs with query parameters' })
          .exactOptional(),
        ignoreCache: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
          })
          .exactOptional(),
        limit: z
          .int()
          .max(100000)
          .default(5000)
          .meta({ description: 'Maximum number of links to return' })
          .exactOptional(),
        timeout: z
          .int()
          .meta({ description: 'Timeout in milliseconds. There is no timeout by default.' })
          .exactOptional(),
        location: z
          .object({
            country: z
              .string()
              .regex(/^[A-Z]{2}$/)
              .default('US')
              .meta({
                description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')",
              })
              .exactOptional(),
            languages: z
              .array(z.string().meta({ examples: ['en-US'] }))
              .meta({
                description:
                  'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
          })
          .exactOptional(),
        auditMetadata: AuditMetadataSchema.exactOptional(),
        threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
      }),
    )
    .output(MapResponseSchema),
  postExtract: oc
    .route({
      method: 'POST',
      path: '/extract',
      tags: ['Extraction'],
      summary: 'Extract structured data from pages using LLMs',
      successDescription: 'Successful extraction',
    })
    .input(
      z.object({
        urls: z.array(
          z
            .url()
            .meta({ description: 'The URLs to extract data from. URLs should be in glob format.' }),
        ),
        prompt: z
          .string()
          .meta({ description: 'Prompt to guide the extraction process' })
          .exactOptional(),
        schema: z
          .object({})
          .meta({
            description:
              'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
          })
          .exactOptional(),
        enableWebSearch: z
          .boolean()
          .default(false)
          .meta({
            description: 'When true, the extraction will use web search to find additional data',
          })
          .exactOptional(),
        ignoreSitemap: z
          .boolean()
          .default(false)
          .meta({
            description: 'When true, sitemap.xml files will be ignored during website scanning',
          })
          .exactOptional(),
        includeSubdomains: z
          .boolean()
          .default(true)
          .meta({ description: 'When true, subdomains of the provided URLs will also be scanned' })
          .exactOptional(),
        showSources: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, the sources used to extract the data will be included in the response as `sources` key',
          })
          .exactOptional(),
        scrapeOptions: ScrapeOptionsSchema.exactOptional(),
        ignoreInvalidURLs: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
          })
          .exactOptional(),
        threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
      }),
    )
    .output(ExtractResponseSchema),
  getExtractId: oc
    .route({
      method: 'GET',
      path: '/extract/{id}',
      tags: ['Extraction'],
      summary: 'Get the status of an extract job',
      successDescription: 'Successful response',
    })
    .input(z.object({ id: z.uuid() }))
    .output(ExtractStatusResponseSchema),
  getAgent: oc
    .route({
      method: 'GET',
      path: '/agent',
      tags: ['Agent'],
      summary: 'List agent runs',
      successDescription: 'List of agent runs, most recent first',
    })
    .input(
      z.object({
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        agents: z
          .array(
            z.object({
              id: z.uuid().exactOptional(),
              createdAt: z.iso.datetime({ offset: true }).exactOptional(),
              targetHint: z
                .string()
                .meta({
                  description: "Short hint describing the run's target (first URL or prompt)",
                })
                .exactOptional(),
              origin: z
                .string()
                .meta({ description: 'Origin of the run (e.g. "api")' })
                .exactOptional(),
              integration: z
                .string()
                .meta({ description: 'Integration identifier, if the run was started with one' })
                .exactOptional(),
              settings: z
                .object({
                  hidden: z.boolean().exactOptional(),
                  starred: z.boolean().exactOptional(),
                  label: z.string().exactOptional(),
                })
                .exactOptional(),
              status: z.enum(['processing', 'completed', 'failed']).exactOptional(),
              options: z
                .object({
                  urls: z.array(z.url()).exactOptional(),
                  prompt: z.string().exactOptional(),
                  schema: z.object({}).exactOptional(),
                  model: z
                    .enum(['spark-2', 'spark-1-pro', 'spark-1-mini'])
                    .meta({
                      description:
                        'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                    })
                    .exactOptional(),
                  effort: z
                    .enum(['low', 'medium', 'high'])
                    .meta({
                      description:
                        'Reasoning budget used for the agent run (only present for runs that set effort)',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Options the run was started with' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        next: z
          .string()
          .meta({
            description: 'Absolute URL of the next page. Only present when more pages exist.',
          })
          .exactOptional(),
      }),
    ),
  postAgent: oc
    .route({
      method: 'POST',
      path: '/agent',
      tags: ['Agent'],
      summary: 'Start an agent task for agentic data extraction',
      successDescription: 'Agent task started successfully',
    })
    .input(
      z.object({
        urls: z
          .array(z.url())
          .meta({ description: 'Optional list of URLs to constrain the agent to' })
          .exactOptional(),
        prompt: z
          .string()
          .max(10000)
          .meta({ description: 'The prompt describing what data to extract' }),
        schema: z
          .object({})
          .meta({ description: 'Optional JSON schema to structure the extracted data' })
          .exactOptional(),
        maxCredits: z
          .number()
          .meta({
            description:
              'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
          })
          .exactOptional(),
        strictConstrainToURLs: z
          .boolean()
          .meta({ description: 'If true, agent will only visit URLs provided in the urls array' })
          .exactOptional(),
        model: z
          .enum(['spark-2', 'spark-1-mini', 'spark-1-pro'])
          .default('spark-2')
          .meta({
            description:
              'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
          })
          .exactOptional(),
        effort: z
          .enum(['low', 'medium', 'high'])
          .meta({
            description:
              'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
          })
          .exactOptional(),
        webhook: z
          .object({
            url: z.url().meta({ description: 'The URL to send webhook events to.' }),
            headers: z
              .record(z.string(), z.string())
              .meta({ description: 'Headers to send to the webhook URL.' })
              .exactOptional(),
            metadata: z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Custom metadata that will be included in all webhook payloads for this agent job.',
              })
              .exactOptional(),
            events: z
              .array(z.enum(['started', 'action', 'completed', 'failed', 'cancelled']))
              .default(['started', 'action', 'completed', 'failed', 'cancelled'])
              .meta({
                description: 'The events to send to the webhook URL. Defaults to all events.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
          })
          .exactOptional(),
        auditMetadata: AuditMetadataSchema.exactOptional(),
        threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
        threadId: z
          .uuid()
          .meta({
            description:
              "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
          })
          .exactOptional(),
        mode: z
          .enum(['extract', 'chat'])
          .default('extract')
          .meta({
            description:
              "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
          })
          .exactOptional(),
        exchange: z
          .strictObject({
            enabled: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
              })
              .exactOptional(),
            toolkits: z
              .array(z.string())
              .max(5)
              .meta({
                description:
                  'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
              })
              .exactOptional(),
            maxCalls: z
              .int()
              .min(1)
              .max(30)
              .default(16)
              .meta({ description: 'Most provider calls the agent may make in this turn.' })
              .exactOptional(),
            requireApproval: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
              })
              .exactOptional(),
            approve: z
              .strictObject({
                approvalId: z.uuid().meta({ description: 'The `pendingApproval.id` to answer.' }),
                callIds: z
                  .array(z.string())
                  .meta({
                    description:
                      'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
                  })
                  .exactOptional(),
                always: z
                  .boolean()
                  .default(false)
                  .meta({
                    description:
                      'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
              })
              .exactOptional(),
            decline: z
              .strictObject({
                approvalId: z.uuid().meta({ description: 'The `pendingApproval.id` to answer.' }),
              })
              .meta({
                description:
                  'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
              })
              .exactOptional(),
            onTermsRequired: z
              .enum(['skip', 'ask'])
              .default('skip')
              .meta({
                description:
                  "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
              })
              .exactOptional(),
          })
          .meta({
            description:
              "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        id: z.uuid().exactOptional(),
        threadId: z
          .uuid()
          .meta({
            description:
              'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
          })
          .exactOptional(),
        threadTurn: z
          .int()
          .meta({ description: "This run's turn in the thread, starting at 1." })
          .exactOptional(),
      }),
    ),
  getAgentJobId: oc
    .route({
      method: 'GET',
      path: '/agent/{jobId}',
      tags: ['Agent'],
      summary: 'Get the status of an agent job',
      successDescription: 'Successful response',
    })
    .input(z.object({ jobId: z.uuid() }))
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        status: z.enum(['processing', 'completed', 'failed']).exactOptional(),
        data: z
          .object({})
          .meta({
            description:
              'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
          })
          .exactOptional(),
        partial: z
          .any()
          .meta({
            description:
              'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
          })
          .exactOptional(),
        partialSchemaValid: z
          .boolean()
          .meta({
            description:
              "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
          })
          .exactOptional(),
        stopReason: z
          .literal('credit_limit_reached')
          .meta({
            description:
              'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
          })
          .exactOptional(),
        model: z
          .enum(['spark-2', 'spark-1-pro', 'spark-1-mini'])
          .default('spark-2')
          .meta({
            description:
              'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
          })
          .exactOptional(),
        effort: z
          .enum(['low', 'medium', 'high'])
          .meta({
            description:
              'Reasoning budget used for the agent run (only present for runs that set effort)',
          })
          .exactOptional(),
        error: z
          .string()
          .meta({ description: 'Error message (only present when status is failed)' })
          .exactOptional(),
        expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
        creditsUsed: z.number().exactOptional(),
        threadId: z.uuid().meta({ description: 'The thread this run belongs to.' }).exactOptional(),
        threadTurn: z
          .int()
          .meta({ description: "This run's turn in the thread, starting at 1." })
          .exactOptional(),
        mode: z.enum(['extract', 'chat']).exactOptional(),
        suggestions: z
          .array(
            z.object({ label: z.string().exactOptional(), prompt: z.string().exactOptional() }),
          )
          .meta({ description: 'Follow-ups the agent offers for the next turn of the thread.' })
          .exactOptional(),
        pendingApproval: AgentPendingApprovalSchema.exactOptional(),
        exchange: AgentExchangeSummarySchema.exactOptional(),
      }),
    ),
  deleteAgentJobId: oc
    .route({
      method: 'DELETE',
      path: '/agent/{jobId}',
      tags: ['Agent'],
      summary: 'Cancel an agent job',
      successDescription: 'Agent job cancelled successfully',
    })
    .input(z.object({ jobId: z.uuid() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getAgentJobIdTrace: oc
    .route({
      method: 'GET',
      path: '/agent/{jobId}/trace',
      tags: ['Agent'],
      summary: 'Get the execution trace of an agent job',
      successDescription: 'Successful response',
    })
    .input(z.object({ jobId: z.uuid(), liveView: z.enum(['true', 'false']).exactOptional() }))
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        id: z.uuid().exactOptional(),
        events: z
          .array(AgentTraceEventSchema)
          .meta({
            description:
              'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
          })
          .exactOptional(),
        creditsUsed: z
          .number()
          .meta({ description: 'Credits consumed so far, capped at maxCredits if one was set.' })
          .exactOptional(),
        activeBrowserSessions: z
          .array(
            z.object({
              id: z.string().exactOptional(),
              liveViewUrl: z.string().exactOptional(),
              viewport: z
                .object({ width: z.number().exactOptional(), height: z.number().exactOptional() })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Currently active browser sessions (only present when liveView=true).',
          })
          .exactOptional(),
      }),
    ),
  getAgentJobIdSnapshotsSnapshotId: oc
    .route({
      method: 'GET',
      path: '/agent/{jobId}/snapshots/{snapshotId}',
      tags: ['Agent'],
      summary: 'Get an output snapshot of an agent job',
      successDescription: 'Successful response',
    })
    .input(z.object({ jobId: z.uuid(), snapshotId: z.uuid() }))
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        id: z.uuid().exactOptional(),
        snapshotId: z.uuid().exactOptional(),
        snapshot: z
          .string()
          .meta({
            description:
              "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
          })
          .exactOptional(),
      }),
    ),
  getCrawlActive: oc
    .route({
      method: 'GET',
      path: '/crawl/active',
      tags: ['Crawling'],
      summary: 'Get all active crawls for the authenticated team',
      successDescription: 'Successful response',
    })
    .output(
      z
        .looseObject({
          success: z.boolean().meta({ examples: [true] }),
          crawls: z
            .array(
              z
                .looseObject({
                  id: z.uuid().meta({ description: 'The unique identifier of the crawl' }),
                  teamId: z
                    .string()
                    .meta({ description: 'The ID of the team that owns the crawl' }),
                  url: z.url().meta({ description: 'The origin URL of the crawl' }),
                  options: z
                    .object({ scrapeOptions: ScrapeOptionsSchema.exactOptional() })
                    .meta({ description: 'The crawler options used for this crawl' }),
                })
                .refine((val) => ['status'].every((key) => key in val)),
            )
            .exactOptional(),
        })
        .refine((val) => ['data'].every((key) => key in val)),
    ),
  getTeamCreditUsage: oc
    .route({
      method: 'GET',
      path: '/team/credit-usage',
      tags: ['Billing'],
      summary: 'Get remaining credits for the authenticated team',
      successDescription: 'Successful response',
    })
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .object({
            remainingCredits: z
              .number()
              .meta({ description: 'Number of credits remaining for the team', examples: [1000] })
              .exactOptional(),
            planCredits: z
              .number()
              .meta({
                description:
                  'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
                examples: [500000],
              })
              .exactOptional(),
            billingPeriodStart: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description: 'Start date of the current billing period.',
                examples: ['2025-01-01T00:00:00Z'],
              })
              .exactOptional(),
            billingPeriodEnd: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description: 'End date of the current billing period.',
                examples: ['2025-01-31T23:59:59Z'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getTeamCreditUsageHistorical: oc
    .route({
      method: 'GET',
      path: '/team/credit-usage/historical',
      tags: ['Billing'],
      summary: 'Get historical credit usage for the authenticated team',
      successDescription: 'Successful response',
    })
    .input(z.object({ byApiKey: z.stringbool().default(false).exactOptional() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        periods: z
          .array(
            z.object({
              startDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Start date of the billing period',
                  examples: ['2025-01-01T00:00:00Z'],
                })
                .exactOptional(),
              endDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'End date of the billing period',
                  examples: ['2025-01-31T23:59:59Z'],
                })
                .exactOptional(),
              apiKey: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Name of the API key used for the billing period. null if byApiKey is false (default)',
                })
                .exactOptional(),
              totalCredits: z
                .int()
                .meta({
                  description: 'Total number of credits used in the billing period',
                  examples: [1000],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getTeamTokenUsage: oc
    .route({
      method: 'GET',
      path: '/team/token-usage',
      tags: ['Billing'],
      summary: 'Get remaining tokens for the authenticated team (Extract only)',
      successDescription: 'Successful response',
    })
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .object({
            remainingTokens: z
              .number()
              .meta({ description: 'Number of tokens remaining for the team', examples: [1000] })
              .exactOptional(),
            planTokens: z
              .number()
              .meta({
                description: 'Number of tokens in the plan. This does not include coupon tokens.',
                examples: [500000],
              })
              .exactOptional(),
            billingPeriodStart: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description: 'Start date of the current billing period.',
                examples: ['2025-01-01T00:00:00Z'],
              })
              .exactOptional(),
            billingPeriodEnd: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description: 'End date of the current billing period.',
                examples: ['2025-01-31T23:59:59Z'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  getTeamTokenUsageHistorical: oc
    .route({
      method: 'GET',
      path: '/team/token-usage/historical',
      tags: ['Billing'],
      summary: 'Get historical token usage for the authenticated team (Extract only)',
      successDescription: 'Successful response',
    })
    .input(z.object({ byApiKey: z.stringbool().default(false).exactOptional() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        periods: z
          .array(
            z.object({
              startDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'Start date of the billing period',
                  examples: ['2025-01-01T00:00:00Z'],
                })
                .exactOptional(),
              endDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'End date of the billing period',
                  examples: ['2025-01-31T23:59:59Z'],
                })
                .exactOptional(),
              apiKey: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Name of the API key used for the billing period. null if byApiKey is false (default)',
                })
                .exactOptional(),
              totalTokens: z
                .int()
                .meta({
                  description: 'Total number of tokens used in the billing period',
                  examples: [1000],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  getTeamQueueStatus: oc
    .route({
      method: 'GET',
      path: '/team/queue-status',
      tags: ['Miscellaneous'],
      summary: "Metrics about your team's scrape queue",
      successDescription: 'Successful response',
    })
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        jobsInQueue: z
          .number()
          .meta({ description: 'Number of jobs currently in your queue' })
          .exactOptional(),
        activeJobsInQueue: z
          .number()
          .meta({ description: 'Number of jobs currently active' })
          .exactOptional(),
        waitingJobsInQueue: z
          .number()
          .meta({ description: 'Number of jobs currently waiting' })
          .exactOptional(),
        maxConcurrency: z
          .number()
          .meta({ description: 'Maximum number of concurrent active jobs based on your plan' })
          .exactOptional(),
        mostRecentSuccess: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Timestamp of the most recent successful job' })
          .exactOptional(),
      }),
    ),
  getTeamActivity: oc
    .route({
      method: 'GET',
      path: '/team/activity',
      tags: ['Account'],
      summary: 'List recent API activity',
      description:
        "Lists your team's recent API activity from the last 24 hours. Returns metadata about each job including the job ID, which can be used with the corresponding GET endpoint (e.g. GET /crawl/{id}) to retrieve full results. Supports cursor-based pagination and filtering by endpoint.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        endpoint: z
          .enum([
            'scrape',
            'crawl',
            'batch_scrape',
            'search',
            'extract',
            'llmstxt',
            'deep_research',
            'map',
            'agent',
            'browser',
            'interact',
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .array(
            z.object({
              id: z
                .string()
                .meta({
                  description:
                    'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
                })
                .exactOptional(),
              endpoint: z
                .enum([
                  'scrape',
                  'crawl',
                  'batch_scrape',
                  'search',
                  'extract',
                  'llmstxt',
                  'deep_research',
                  'map',
                  'agent',
                  'browser',
                  'interact',
                ])
                .meta({ description: 'The endpoint used for this job' })
                .exactOptional(),
              api_version: z
                .string()
                .meta({ description: 'The API version used for this request', examples: ['v1'] })
                .exactOptional(),
              created_at: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the job was created' })
                .exactOptional(),
              target: z
                .string()
                .nullable()
                .meta({ description: 'The URL or query that was submitted' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        cursor: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to use for the next page. Null if there are no more results.',
          })
          .exactOptional(),
        has_more: z
          .boolean()
          .meta({ description: 'Whether there are more results available' })
          .exactOptional(),
      }),
    ),
  postSearch: oc
    .route({
      method: 'POST',
      path: '/search',
      tags: ['Search'],
      summary: 'Search and optionally scrape search results',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        query: z.string().max(500).meta({ description: 'The search query' }),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({
            description:
              'Maximum number of results to return (per source type when using multiple sources)',
          })
          .exactOptional(),
        sources: z
          .array(
            z.xor([
              z.object({
                type: z.literal('web'),
                tbs: z
                  .string()
                  .meta({
                    description:
                      'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                  })
                  .exactOptional(),
                location: z
                  .string()
                  .meta({ description: 'Location parameter for search results' })
                  .exactOptional(),
              }),
              z.object({ type: z.literal('images') }),
              z.object({ type: z.literal('news') }),
              z.strictObject({ type: z.literal('alexandria') }),
            ]),
          )
          .meta({
            description:
              'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
          })
          .exactOptional(),
        domainTools: z
          .boolean()
          .meta({
            description:
              'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
          })
          .exactOptional(),
        toolDetail: z
          .enum(['compact', 'summary', 'full'])
          .default('compact')
          .meta({
            description:
              'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
          })
          .exactOptional(),
        categories: z
          .array(
            z.xor([
              z.object({ type: z.literal('developer') }),
              z.object({ type: z.literal('gov') }),
              z.object({ type: z.literal('research') }),
              z.object({ type: z.literal('pdf') }),
            ]),
          )
          .meta({
            description:
              'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
          })
          .exactOptional(),
        includeDomains: z
          .array(z.hostname())
          .meta({
            description:
              'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
          })
          .exactOptional(),
        excludeDomains: z
          .array(z.hostname())
          .meta({
            description:
              'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
          })
          .exactOptional(),
        tbs: z
          .string()
          .meta({
            description:
              'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
          })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
          })
          .exactOptional(),
        country: z
          .string()
          .default('US')
          .meta({
            description:
              'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
          })
          .exactOptional(),
        safe: z
          .boolean()
          .meta({
            description:
              'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
          })
          .exactOptional(),
        timeout: z
          .int()
          .default(60000)
          .meta({ description: 'Timeout in milliseconds' })
          .exactOptional(),
        ignoreInvalidURLs: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
          })
          .exactOptional(),
        highlights: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
          })
          .exactOptional(),
        enterprise: z
          .array(z.enum(['anon', 'zdr']))
          .meta({
            description:
              'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
          })
          .exactOptional(),
        scrapeOptions: ScrapeOptionsSchema.default({})
          .meta({ description: 'Options for scraping search results' })
          .exactOptional(),
        threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        data: z
          .object({
            web: z
              .array(
                z.object({
                  title: z
                    .string()
                    .meta({ description: 'Title from search result' })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Description from search result' })
                    .exactOptional(),
                  url: z.string().meta({ description: 'URL of the search result' }).exactOptional(),
                  markdown: z
                    .string()
                    .nullable()
                    .meta({ description: 'Markdown content if scraping was requested' })
                    .exactOptional(),
                  html: z
                    .string()
                    .nullable()
                    .meta({ description: 'HTML content if requested in formats' })
                    .exactOptional(),
                  rawHtml: z
                    .string()
                    .nullable()
                    .meta({ description: 'Raw HTML content if requested in formats' })
                    .exactOptional(),
                  links: z
                    .array(z.string())
                    .meta({ description: 'Links found if requested in formats' })
                    .exactOptional(),
                  screenshot: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                    })
                    .exactOptional(),
                  audio: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                    })
                    .exactOptional(),
                  video: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                    })
                    .exactOptional(),
                  metadata: z
                    .object({
                      title: z.string().exactOptional(),
                      description: z.string().exactOptional(),
                      sourceURL: z
                        .string()
                        .meta({
                          description:
                            "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The final URL of the page after all redirects have been followed.',
                        })
                        .exactOptional(),
                      statusCode: z.int().exactOptional(),
                      numPages: z
                        .int()
                        .meta({
                          description:
                            'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                        })
                        .exactOptional(),
                      totalPages: z
                        .int()
                        .meta({
                          description:
                            "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                        })
                        .exactOptional(),
                      error: z.string().nullable().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            images: z
              .array(
                z.object({
                  title: z
                    .string()
                    .meta({ description: 'Title from search result' })
                    .exactOptional(),
                  imageUrl: z.string().meta({ description: 'URL of the image' }).exactOptional(),
                  imageWidth: z.int().meta({ description: 'Width of the image' }).exactOptional(),
                  imageHeight: z.int().meta({ description: 'Height of the image' }).exactOptional(),
                  url: z.string().meta({ description: 'URL of the search result' }).exactOptional(),
                  position: z
                    .int()
                    .meta({ description: 'Position of the search result' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            news: z
              .array(
                z.object({
                  title: z.string().meta({ description: 'Title of the article' }).exactOptional(),
                  snippet: z
                    .string()
                    .meta({ description: 'Snippet from the article' })
                    .exactOptional(),
                  url: z.string().meta({ description: 'URL of the article' }).exactOptional(),
                  date: z.string().meta({ description: 'Date of the article' }).exactOptional(),
                  imageUrl: z
                    .string()
                    .meta({ description: 'Image URL of the article' })
                    .exactOptional(),
                  position: z
                    .int()
                    .meta({ description: 'Position of the article' })
                    .exactOptional(),
                  markdown: z
                    .string()
                    .nullable()
                    .meta({ description: 'Markdown content if scraping was requested' })
                    .exactOptional(),
                  html: z
                    .string()
                    .nullable()
                    .meta({ description: 'HTML content if requested in formats' })
                    .exactOptional(),
                  rawHtml: z
                    .string()
                    .nullable()
                    .meta({ description: 'Raw HTML content if requested in formats' })
                    .exactOptional(),
                  links: z
                    .array(z.string())
                    .meta({ description: 'Links found if requested in formats' })
                    .exactOptional(),
                  screenshot: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                    })
                    .exactOptional(),
                  audio: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                    })
                    .exactOptional(),
                  video: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                    })
                    .exactOptional(),
                  metadata: z
                    .object({
                      title: z.string().exactOptional(),
                      description: z.string().exactOptional(),
                      sourceURL: z
                        .string()
                        .meta({
                          description:
                            "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The final URL of the page after all redirects have been followed.',
                        })
                        .exactOptional(),
                      statusCode: z.int().exactOptional(),
                      numPages: z
                        .int()
                        .meta({
                          description:
                            'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                        })
                        .exactOptional(),
                      totalPages: z
                        .int()
                        .meta({
                          description:
                            "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                        })
                        .exactOptional(),
                      error: z.string().nullable().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            tools: z
              .array(DiscoveredToolSchema)
              .meta({
                description:
                  'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
          })
          .exactOptional(),
        warning: z
          .string()
          .nullable()
          .meta({
            description:
              'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the search job' }).exactOptional(),
        creditsUsed: z
          .int()
          .meta({ description: 'The number of credits used for the search' })
          .exactOptional(),
      }),
    ),
  getInteract: oc
    .route({
      method: 'GET',
      path: '/interact',
      tags: ['Interact'],
      summary: 'List interact sessions',
      successDescription: 'List of interact sessions',
    })
    .input(z.object({ status: z.enum(['active', 'destroyed']).exactOptional() }))
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        sessions: z
          .array(
            z.object({
              id: z.string().exactOptional(),
              status: z.enum(['active', 'destroyed']).exactOptional(),
              cdpUrl: z.string().exactOptional(),
              liveViewUrl: z.string().exactOptional(),
              interactiveLiveViewUrl: z
                .string()
                .meta({
                  description:
                    'URL to interact with the interact session in real time (click, type, scroll)',
                })
                .exactOptional(),
              streamWebView: z.boolean().exactOptional(),
              createdAt: z.iso.datetime({ offset: true }).exactOptional(),
              lastActivity: z.iso.datetime({ offset: true }).exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  postInteract: oc
    .route({
      method: 'POST',
      path: '/interact',
      tags: ['Interact'],
      summary: 'Create an interact session',
      successDescription: 'Interact session created successfully',
    })
    .input(
      z.object({
        ttl: z
          .int()
          .min(30)
          .max(3600)
          .default(300)
          .meta({ description: 'Total time-to-live in seconds for the interact session' })
          .exactOptional(),
        activityTtl: z
          .int()
          .min(10)
          .max(3600)
          .meta({
            description: 'Time in seconds before the session is destroyed due to inactivity',
          })
          .exactOptional(),
        streamWebView: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to stream a live view of the browser' })
          .exactOptional(),
        blockAds: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
          })
          .exactOptional(),
        profile: z
          .object({
            name: z
              .string()
              .min(1)
              .max(128)
              .meta({
                description: 'A name for the profile. Sessions with the same name share storage.',
              }),
            saveChanges: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
          })
          .exactOptional(),
        location: z
          .strictObject({
            country: z
              .string()
              .meta({
                description:
                  'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                examples: ['GB'],
              }),
          })
          .meta({
            description:
              "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        id: z.string().meta({ description: 'The unique session identifier' }).exactOptional(),
        cdpUrl: z
          .string()
          .meta({ description: 'WebSocket URL for Chrome DevTools Protocol access' })
          .exactOptional(),
        liveViewUrl: z
          .string()
          .meta({ description: 'URL to view the interact session in real time' })
          .exactOptional(),
        interactiveLiveViewUrl: z
          .string()
          .meta({
            description:
              'URL to interact with the interact session in real time (click, type, scroll)',
          })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the session will expire based on TTL' })
          .exactOptional(),
      }),
    ),
  postInteractSessionIdExecute: oc
    .route({
      method: 'POST',
      path: '/interact/{sessionId}/execute',
      tags: ['Interact'],
      summary: 'Execute code in an interact session',
      successDescription: 'Code executed successfully',
    })
    .input(
      z.object({
        sessionId: z.string(),
        code: z
          .string()
          .min(1)
          .max(100000)
          .meta({ description: 'Code to execute in the browser sandbox' }),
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
          .meta({ description: 'Execution timeout in seconds' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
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
    ),
  deleteInteractSessionId: oc
    .route({
      method: 'DELETE',
      path: '/interact/{sessionId}',
      tags: ['Interact'],
      summary: 'Delete an interact session',
      successDescription: 'Interact session deleted successfully',
    })
    .input(z.object({ sessionId: z.string() }))
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        sessionDurationMs: z
          .int()
          .meta({ description: 'Total session duration in milliseconds' })
          .exactOptional(),
        creditsBilled: z
          .number()
          .meta({ description: 'Number of credits billed for the session' })
          .exactOptional(),
      }),
    ),
  getScrapeJobId: oc
    .route({
      method: 'GET',
      path: '/scrape/{jobId}',
      tags: ['Scraping'],
      summary: 'Get the status of a scrape job',
      successDescription: 'Scrape job status',
    })
    .input(z.object({ jobId: z.uuid() }))
    .output(ScrapeResponseSchema),
  postSearchJobIdFeedback: oc
    .route({
      method: 'POST',
      path: '/search/{jobId}/feedback',
      tags: ['Search', 'Feedback'],
      summary: 'Submit feedback for a search job',
      successDescription: 'Feedback recorded',
    })
    .input(
      z.object({
        jobId: z.uuid(),
        rating: z.enum(['good', 'partial', 'bad']),
        valuableSources: z
          .array(z.object({ url: z.url(), reason: z.string().max(1000).exactOptional() }))
          .max(50)
          .exactOptional(),
        missingContent: z
          .array(
            z.object({
              topic: z.string().min(1).max(200),
              description: z.string().max(2000).exactOptional(),
            }),
          )
          .max(20)
          .exactOptional(),
        querySuggestions: z.string().max(2000).exactOptional(),
        origin: z.string().default('api').exactOptional(),
        integration: z.string().nullable().exactOptional(),
      }),
    )
    .output(FeedbackResponseSchema),
  postSupportAsk: oc
    .route({
      method: 'POST',
      path: '/support/ask',
      tags: ['Support'],
      summary: 'Ask the Firecrawl support agent',
      description:
        'Diagnose Firecrawl job, account, and API usage issues with an AI support agent.',
      successDescription: 'Support agent answer',
    })
    .input(SupportAskRequestSchema)
    .output(SupportAskResponseSchema),
  getSearchResearchPapers: oc
    .route({
      method: 'GET',
      path: '/search/research/papers',
      tags: ['Research'],
      summary: 'Search papers',
      successDescription: 'Ranked paper results.',
    })
    .input(
      z.object({
        query: z.string().min(1),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(40)
          .exactOptional(),
        authors: z.string().exactOptional(),
        categories: z.string().exactOptional(),
        from: z.iso.date().exactOptional(),
        to: z.iso.date().exactOptional(),
      }),
    )
    .output(ResearchSearchPapersResponseSchema),
  getSearchResearchPapersId: oc
    .route({
      method: 'GET',
      path: '/search/research/papers/{id}',
      tags: ['Research'],
      summary: 'Inspect or read a paper',
      successDescription: 'Paper metadata or read-mode passages.',
    })
    .input(
      z.object({
        id: z.string(),
        query: z.string().min(1).exactOptional(),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(4)
          .exactOptional(),
      }),
    )
    .output(z.xor([ResearchPaperMetadataResponseSchema, ResearchReadPaperResponseSchema])),
  getSearchResearchPapersIdSimilar: oc
    .route({
      method: 'GET',
      path: '/search/research/papers/{id}/similar',
      tags: ['Research'],
      summary: 'Find related papers',
      successDescription: 'Ranked related papers.',
    })
    .input(
      z.object({
        id: z.string(),
        intent: z.string().min(1),
        mode: z.enum(['similar', 'citers', 'references']).default('similar').exactOptional(),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(40)
          .exactOptional(),
        rerank: z.stringbool().exactOptional(),
        anchor: z.string().exactOptional(),
      }),
    )
    .output(ResearchSimilarPapersResponseSchema),
  getSearchDeveloper: oc
    .route({
      method: 'GET',
      path: '/search/developer',
      tags: ['Developer'],
      summary: 'Search the developer index',
      successDescription: 'Ranked developer results with matched passages.',
    })
    .input(
      z.object({
        query: z.string().min(1),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['doc', 'issue', 'pull_request', 'readme'])),
          )
          .exactOptional(),
        repos: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1).max(512)).max(20),
          )
          .exactOptional(),
        skills: z.literal('only').exactOptional(),
        passages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(5),
          )
          .default(1)
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['Rust'] })
          .exactOptional(),
        topic: z
          .string()
          .meta({ examples: ['async'] })
          .exactOptional(),
        license: z
          .string()
          .meta({ examples: ['MIT'] })
          .exactOptional(),
        min_stars: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        max_stars: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        archived: z.stringbool().exactOptional(),
        fork: z.stringbool().exactOptional(),
      }),
    )
    .output(DeveloperSearchResponseSchema),
  postSearchDeveloper: oc
    .route({
      method: 'POST',
      path: '/search/developer',
      tags: ['Developer'],
      summary: 'Search the developer index',
      successDescription: 'Ranked developer results with matched passages.',
    })
    .input(
      z.object({
        query: z.string().min(1),
        k: z.int().min(1).max(100).default(10).exactOptional(),
        types: z.array(z.enum(['doc', 'issue', 'pull_request', 'readme'])).exactOptional(),
        repos: z
          .array(z.string())
          .meta({
            description:
              'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
          })
          .exactOptional(),
        sources: z
          .array(z.string().min(1).max(512))
          .max(20)
          .meta({
            description:
              'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
          })
          .exactOptional(),
        skills: z
          .literal('only')
          .meta({ description: 'Set to `only` to limit the search to indexed agent-skill files.' })
          .exactOptional(),
        passages: z.int().min(1).max(5).default(1).exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
            examples: ['Rust'],
          })
          .exactOptional(),
        topic: z
          .string()
          .meta({
            description:
              'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            examples: ['async'],
          })
          .exactOptional(),
        license: z
          .string()
          .meta({
            description:
              'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            examples: ['MIT'],
          })
          .exactOptional(),
        min_stars: z
          .int()
          .min(0)
          .meta({
            description:
              'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          })
          .exactOptional(),
        max_stars: z
          .int()
          .min(0)
          .meta({
            description:
              'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          })
          .exactOptional(),
        fork: z
          .boolean()
          .meta({
            description:
              'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          })
          .exactOptional(),
      }),
    )
    .output(DeveloperSearchResponseSchema),
  getSearchGov: oc
    .route({
      method: 'GET',
      path: '/search/gov',
      tags: ['Government'],
      summary: 'Search the Government Index',
      successDescription: 'Ranked Government Index results in the `web` group.',
    })
    .input(
      z.object({
        query: z.string().min(1),
        k: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        jurisdiction: z
          .string()
          .regex(/^us(-[a-zA-Z]{2})?$/)
          .exactOptional(),
        court: z.string().min(1).exactOptional(),
        courtType: z
          .enum([
            'federal-supreme',
            'federal-appellate',
            'federal-district',
            'federal-bankruptcy',
            'federal-special',
            'military',
            'state-supreme',
            'state-appellate',
            'state-trial',
            'state-special',
            'state-attorney-general',
          ])
          .exactOptional(),
        cites: z.string().min(1).exactOptional(),
        domain: z.string().min(1).exactOptional(),
      }),
    )
    .output(GovSearchResponseSchema),
  postSearchGov: oc
    .route({
      method: 'POST',
      path: '/search/gov',
      tags: ['Government'],
      summary: 'Search the Government Index',
      successDescription: 'Ranked Government Index results in the `web` group.',
    })
    .input(
      z.strictObject({
        query: z
          .string()
          .min(1)
          .meta({ description: 'Natural-language question or search phrase.' }),
        k: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ description: 'Number of results to return.' })
          .exactOptional(),
        jurisdiction: z
          .string()
          .regex(/^us(-[a-zA-Z]{2})?$/)
          .meta({
            description:
              'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
          })
          .exactOptional(),
        court: z
          .string()
          .min(1)
          .meta({
            description:
              'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
          })
          .exactOptional(),
        courtType: z
          .enum([
            'federal-supreme',
            'federal-appellate',
            'federal-district',
            'federal-bankruptcy',
            'federal-special',
            'military',
            'state-supreme',
            'state-appellate',
            'state-trial',
            'state-special',
            'state-attorney-general',
          ])
          .meta({
            description:
              'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
          })
          .exactOptional(),
        cites: z
          .string()
          .min(1)
          .meta({
            description:
              'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
          })
          .exactOptional(),
        domain: z
          .string()
          .min(1)
          .meta({ description: 'Keep only pages from one site, such as `irs.gov`.' })
          .exactOptional(),
      }),
    )
    .output(GovSearchResponseSchema),
  postFeedback: oc
    .route({
      method: 'POST',
      path: '/feedback',
      tags: ['Feedback'],
      summary: 'Submit feedback for a v2 job',
      successDescription: 'Feedback recorded',
    })
    .input(EndpointFeedbackRequestSchema)
    .output(FeedbackResponseSchema),
  getTeamThreatProtection: oc
    .route({
      method: 'GET',
      path: '/team/threat-protection',
      tags: ['Threat Protection'],
      summary: "Get the team's threat protection policy",
      successDescription: "Effective threat protection policy for the team's organization.",
    })
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .object({
            mode: z
              .enum(['off', 'normal'])
              .meta({
                description:
                  'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                examples: ['normal'],
              })
              .exactOptional(),
            riskScoreThreshold: z
              .int()
              .min(0)
              .max(100)
              .meta({
                description:
                  'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                examples: [75],
              })
              .exactOptional(),
            blacklist: z
              .array(z.string())
              .meta({
                description:
                  'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                examples: [['*.risky.example']],
              })
              .exactOptional(),
            whitelist: z
              .array(z.string())
              .meta({
                description: 'Exact domains or globs always allowed. Wins over every other rule.',
                examples: [['*.trusted.example']],
              })
              .exactOptional(),
            blockedTlds: z
              .array(z.string())
              .meta({
                description:
                  'Top-level domains to block outright, lowercase without a leading dot.',
                examples: [['zip']],
              })
              .exactOptional(),
            failurePolicy: z
              .enum(['open', 'closed'])
              .meta({
                description:
                  'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                examples: ['closed'],
              })
              .exactOptional(),
            allowRequestOverrides: z
              .boolean()
              .meta({
                description:
                  'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                examples: [true],
              })
              .exactOptional(),
            configured: z
              .boolean()
              .meta({
                description: 'Whether the organization has saved a policy (vs. serving defaults).',
                examples: [true],
              })
              .exactOptional(),
            updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
  putTeamThreatProtection: oc
    .route({
      method: 'PUT',
      path: '/team/threat-protection',
      tags: ['Threat Protection'],
      summary: "Update the team's threat protection policy",
      description:
        'Full-document update. Unspecified fields reset to defaults. Enterprise feature, team admins only.',
      successDescription: "Effective threat protection policy for the team's organization.",
    })
    .input(
      z.object({
        mode: z
          .enum(['off', 'normal'])
          .meta({
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            examples: ['normal'],
          }),
        riskScoreThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            examples: [75],
          })
          .exactOptional(),
        blacklist: z
          .array(z.string())
          .meta({
            description:
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            examples: [['*.risky.example']],
          })
          .exactOptional(),
        whitelist: z
          .array(z.string())
          .meta({
            description: 'Exact domains or globs always allowed. Wins over every other rule.',
            examples: [['*.trusted.example']],
          })
          .exactOptional(),
        blockedTlds: z
          .array(z.string())
          .meta({
            description: 'Top-level domains to block outright, lowercase without a leading dot.',
            examples: [['zip']],
          })
          .exactOptional(),
        failurePolicy: z
          .enum(['open', 'closed'])
          .meta({
            description:
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            examples: ['closed'],
          })
          .exactOptional(),
        allowRequestOverrides: z
          .boolean()
          .meta({
            description:
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .object({
            mode: z
              .enum(['off', 'normal'])
              .meta({
                description:
                  'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                examples: ['normal'],
              })
              .exactOptional(),
            riskScoreThreshold: z
              .int()
              .min(0)
              .max(100)
              .meta({
                description:
                  'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                examples: [75],
              })
              .exactOptional(),
            blacklist: z
              .array(z.string())
              .meta({
                description:
                  'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                examples: [['*.risky.example']],
              })
              .exactOptional(),
            whitelist: z
              .array(z.string())
              .meta({
                description: 'Exact domains or globs always allowed. Wins over every other rule.',
                examples: [['*.trusted.example']],
              })
              .exactOptional(),
            blockedTlds: z
              .array(z.string())
              .meta({
                description:
                  'Top-level domains to block outright, lowercase without a leading dot.',
                examples: [['zip']],
              })
              .exactOptional(),
            failurePolicy: z
              .enum(['open', 'closed'])
              .meta({
                description:
                  'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                examples: ['closed'],
              })
              .exactOptional(),
            allowRequestOverrides: z
              .boolean()
              .meta({
                description:
                  'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                examples: [true],
              })
              .exactOptional(),
            configured: z
              .boolean()
              .meta({
                description: 'Whether the organization has saved a policy (vs. serving defaults).',
                examples: [true],
              })
              .exactOptional(),
            updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          })
          .exactOptional(),
      }),
    ),
}
