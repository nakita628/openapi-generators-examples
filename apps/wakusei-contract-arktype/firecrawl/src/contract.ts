import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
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
    .input(type({ monitorId: type('string.uuid') }))
    .output(MonitorResponseSchema),
  deleteMonitorMonitorId: oc
    .route({
      method: 'DELETE',
      path: '/monitor/{monitorId}',
      tags: ['Monitoring'],
      summary: 'Delete a monitor',
      successDescription: 'Monitor deleted',
    })
    .input(type({ monitorId: type('string.uuid') }))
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
      type({
        monitorId: type('string.uuid'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'schedule?': MonitorScheduleSchema,
        'webhook?': MonitorWebhookSchema,
        'notification?': MonitorNotificationSchema,
        'targets?': type(type(MonitorTargetSchema).array()).and(type('1 <= unknown[] <= 50')),
        'retentionDays?': type('number.integer >= 1 & number.integer <= 365'),
        'goal?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
          ),
        'judgeEnabled?': type('boolean').describe(
          'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
        ),
        'status?': type("'active' | 'paused'"),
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
    .input(type({ monitorId: type('string.uuid') }))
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
      type({
        monitorId: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'status?': type(
          "'queued' | 'running' | 'completed' | 'failed' | 'partial' | 'skipped_overlap' | 'skipped_no_credits'",
        ),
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
      type({
        monitorId: type('string.uuid'),
        checkId: type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'status?': type("'same' | 'new' | 'changed' | 'removed' | 'error'"),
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
    .output(type(ScrapeResponseSchema).or(AlexandriaScrapeResponseSchema)),
  postScrapeJobIdInteract: oc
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
    ),
  deleteScrapeJobIdInteract: oc
    .route({
      method: 'DELETE',
      path: '/scrape/{jobId}/interact',
      tags: ['Scraping'],
      summary: 'Stop the interactive browser session associated with a scrape job',
      successDescription: 'Interactive scrape browser session stopped successfully',
    })
    .input(type({ jobId: type('string.uuid') }))
    .output(type({ 'success?': 'boolean' })),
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
      type({
        'success?': 'boolean',
        'data?': type({
          'formats?': type(
            type({
              'format?': type('string').describe(
                'Short name of the format, the canonical extension without the dot.',
              ),
              'kind?': type("'document' | 'image'").describe(
                "Whether the format is parsed as a document or OCR'd as an image.",
              ),
              'extensions?': type('string[]').describe(
                'File extensions accepted for this format, canonical first.',
              ),
              'mimeTypes?': type('string[]').describe('MIME types accepted for this format.'),
              'available?': type('boolean').describe(
                'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
              ),
            }),
          ).array(),
        }),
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
      type(
        type(
          type({
            urls: type(type('string.url').describe('The URL to scrape')).array(),
            'webhook?': type({
              url: type('string').describe(
                'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
              ),
              'headers?': type({ '[string]': 'string' }).describe(
                'Headers to send to the webhook URL.',
              ),
              'metadata?': type('unknown').describe(
                'Custom metadata that will be included in all webhook payloads for this crawl',
              ),
              'events?': type("'completed' | 'page' | 'failed' | 'started'")
                .array()
                .describe('Type of events that should be sent to the webhook URL. (default: all)'),
            }).describe('A webhook specification object.'),
            'maxConcurrency?': type('number.integer').describe(
              "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
            ),
            'ignoreInvalidURLs?': type('boolean').describe(
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
            ),
          }),
        ).and(ScrapeOptionsSchema),
      ).and(
        type({
          'zeroDataRetention?': type('boolean').describe(
            'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
          ),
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
    .input(type({ id: type('string.uuid') }))
    .output(BatchScrapeStatusResponseObjSchema),
  deleteBatchScrapeId: oc
    .route({
      method: 'DELETE',
      path: '/batch/scrape/{id}',
      tags: ['Scraping'],
      summary: 'Cancel a batch scrape job',
      successDescription: 'Successful cancellation',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'status?': "'cancelled'" })),
  getBatchScrapeIdErrors: oc
    .route({
      method: 'GET',
      path: '/batch/scrape/{id}/errors',
      tags: ['Scraping'],
      summary: 'Get the errors of a batch scrape job',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(CrawlErrorsResponseObjSchema),
  getCrawlId: oc
    .route({
      method: 'GET',
      path: '/crawl/{id}',
      tags: ['Crawling'],
      summary: 'Get the status of a crawl job',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
    .output(CrawlStatusResponseObjSchema),
  deleteCrawlId: oc
    .route({
      method: 'DELETE',
      path: '/crawl/{id}',
      tags: ['Crawling'],
      summary: 'Cancel a crawl job',
      successDescription: 'Successful cancellation',
    })
    .input(type({ id: type('string.uuid') }))
    .output(type({ 'status?': "'cancelled'" })),
  getCrawlIdErrors: oc
    .route({
      method: 'GET',
      path: '/crawl/{id}/errors',
      tags: ['Crawling'],
      summary: 'Get the errors of a crawl job',
      successDescription: 'Successful response',
    })
    .input(type({ id: type('string.uuid') }))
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
      type({
        url: type('string.url').describe('The base URL to start crawling from'),
        'prompt?': type('string').describe(
          'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
        ),
        'excludePaths?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 1000'))
          .describe(
            'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          ),
        'includePaths?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 1000'))
          .describe(
            'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          ),
        'maxDiscoveryDepth?': type('number.integer').describe(
          "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
        ),
        'sitemap?': type("'skip' | 'include' | 'only'").describe(
          "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
        ),
        'ignoreQueryParameters?': type('boolean').describe(
          'Do not re-scrape the same path with different (or none) query parameters',
        ),
        'regexOnFullURL?': type('boolean').describe(
          'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
        ),
        'limit?': type('number.integer').describe(
          'Maximum number of pages to crawl. Default limit is 10000.',
        ),
        'crawlEntireDomain?': type('boolean').describe(
          "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
        ),
        'allowExternalLinks?': type('boolean').describe(
          "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
        ),
        'allowSubdomains?': type('boolean').describe(
          'Allows the crawler to follow links to subdomains of the main domain.',
        ),
        'ignoreRobotsTxt?': type('boolean').describe(
          "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
        ),
        'robotsUserAgent?': type('string').describe(
          'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
        ),
        'delay?': type('number').describe(
          'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
        ),
        'maxConcurrency?': type('number.integer').describe(
          "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
        ),
        'webhook?': type({
          url: type('string').describe(
            'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
          ),
          'headers?': type({ '[string]': 'string' }).describe(
            'Headers to send to the webhook URL.',
          ),
          'metadata?': type('unknown').describe(
            'Custom metadata that will be included in all webhook payloads for this crawl',
          ),
          'events?': type("'completed' | 'page' | 'failed' | 'started'")
            .array()
            .describe('Type of events that should be sent to the webhook URL. (default: all)'),
        }).describe('A webhook specification object.'),
        'scrapeOptions?': ScrapeOptionsSchema,
        'zeroDataRetention?': type('boolean').describe(
          'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
        ),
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
      type({
        url: type('string.url').describe('The URL to crawl'),
        prompt: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('Natural language prompt describing what you want to crawl'),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'data?': type({
          'url?': type('string.url').describe('The URL to crawl'),
          'includePaths?': type('string[]').describe('URL patterns to include'),
          'excludePaths?': type('string[]').describe('URL patterns to exclude'),
          'maxDepth?': type('number.integer').describe('Maximum crawl depth'),
          'maxDiscoveryDepth?': type('number.integer').describe('Maximum discovery depth'),
          'crawlEntireDomain?': type('boolean').describe('Whether to crawl the entire domain'),
          'allowExternalLinks?': type('boolean').describe('Whether to allow external links'),
          'allowSubdomains?': type('boolean').describe('Whether to allow subdomains'),
          'sitemap?': type("'skip' | 'include'").describe('Sitemap handling strategy'),
          'ignoreQueryParameters?': type('boolean').describe('Whether to ignore query parameters'),
          'ignoreRobotsTxt?': type('boolean').describe('Whether robots.txt rules are ignored'),
          'robotsUserAgent?': type('string').describe(
            'Custom User-Agent string used for robots.txt evaluation',
          ),
          'deduplicateSimilarURLs?': type('boolean').describe(
            'Whether to deduplicate similar URLs',
          ),
          'delay?': type('number').describe('Delay between requests in milliseconds'),
          'limit?': type('number.integer').describe('Maximum number of pages to crawl'),
        }),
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
      type({
        url: type('string.url').describe('The base URL to start crawling from'),
        'search?': type('string').describe(
          "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
        ),
        'sitemap?': type("'skip' | 'include' | 'only'").describe(
          "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
        ),
        'includeSubdomains?': type('boolean').describe('Include subdomains of the website'),
        'ignoreQueryParameters?': type('boolean').describe(
          'Do not return URLs with query parameters',
        ),
        'ignoreCache?': type('boolean').describe(
          'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
        ),
        'limit?': type('number.integer <= 100000').describe('Maximum number of links to return'),
        'timeout?': type('number.integer').describe(
          'Timeout in milliseconds. There is no timeout by default.',
        ),
        'location?': type({
          'country?': type('string')
            .and(/^[A-Z]{2}$/)
            .describe("ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')"),
          'languages?': type('string[]').describe(
            'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
          ),
        }).describe(
          "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
        ),
        'auditMetadata?': AuditMetadataSchema,
        'threatProtection?': ThreatProtectionOverrideSchema,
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
      type({
        urls: type(
          type('string.url').describe(
            'The URLs to extract data from. URLs should be in glob format.',
          ),
        ).array(),
        'prompt?': type('string').describe('Prompt to guide the extraction process'),
        'schema?': type({}).describe(
          'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
        ),
        'enableWebSearch?': type('boolean').describe(
          'When true, the extraction will use web search to find additional data',
        ),
        'ignoreSitemap?': type('boolean').describe(
          'When true, sitemap.xml files will be ignored during website scanning',
        ),
        'includeSubdomains?': type('boolean').describe(
          'When true, subdomains of the provided URLs will also be scanned',
        ),
        'showSources?': type('boolean').describe(
          'When true, the sources used to extract the data will be included in the response as `sources` key',
        ),
        'scrapeOptions?': ScrapeOptionsSchema,
        'ignoreInvalidURLs?': type('boolean').describe(
          'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
        ),
        'threatProtection?': ThreatProtectionOverrideSchema,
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
    .input(type({ id: type('string.uuid') }))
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
      type({
        'before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'agents?': type(
          type({
            'id?': 'string.uuid',
            'createdAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'targetHint?': type('string').describe(
              "Short hint describing the run's target (first URL or prompt)",
            ),
            'origin?': type('string').describe('Origin of the run (e.g. "api")'),
            'integration?': type('string').describe(
              'Integration identifier, if the run was started with one',
            ),
            'settings?': type({ 'hidden?': 'boolean', 'starred?': 'boolean', 'label?': 'string' }),
            'status?': "'processing' | 'completed' | 'failed'",
            'options?': type({
              'urls?': 'string.url[]',
              'prompt?': 'string',
              'schema?': type({}),
              'model?': type("'spark-2' | 'spark-1-pro' | 'spark-1-mini'").describe(
                'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
              ),
              'effort?': type("'low' | 'medium' | 'high'").describe(
                'Reasoning budget used for the agent run (only present for runs that set effort)',
              ),
            }).describe('Options the run was started with'),
          }),
        ).array(),
        'next?': type('string').describe(
          'Absolute URL of the next page. Only present when more pages exist.',
        ),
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
      type({
        'urls?': type('string.url[]').describe('Optional list of URLs to constrain the agent to'),
        prompt: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The prompt describing what data to extract'),
        'schema?': type({}).describe('Optional JSON schema to structure the extracted data'),
        'maxCredits?': type('number').describe(
          'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
        ),
        'strictConstrainToURLs?': type('boolean').describe(
          'If true, agent will only visit URLs provided in the urls array',
        ),
        'model?': type("'spark-2' | 'spark-1-mini' | 'spark-1-pro'").describe(
          'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
        ),
        'effort?': type("'low' | 'medium' | 'high'").describe(
          'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
        ),
        'webhook?': type({
          url: type('string.url').describe('The URL to send webhook events to.'),
          'headers?': type({ '[string]': 'string' }).describe(
            'Headers to send to the webhook URL.',
          ),
          'metadata?': type({ '[string]': 'string' }).describe(
            'Custom metadata that will be included in all webhook payloads for this agent job.',
          ),
          'events?': type("'started' | 'action' | 'completed' | 'failed' | 'cancelled'")
            .array()
            .describe('The events to send to the webhook URL. Defaults to all events.'),
        }).describe(
          'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
        ),
        'auditMetadata?': AuditMetadataSchema,
        'threatProtection?': ThreatProtectionOverrideSchema,
        'threadId?': type('string.uuid').describe(
          "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
        ),
        'mode?': type("'extract' | 'chat'").describe(
          "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
        ),
        'exchange?': type({
          'enabled?': type('boolean').describe(
            'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
          ),
          'toolkits?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe(
              'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
            ),
          'maxCalls?': type('number.integer >= 1 & number.integer <= 30').describe(
            'Most provider calls the agent may make in this turn.',
          ),
          'requireApproval?': type('boolean').describe(
            'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
          ),
          'approve?': type({
            approvalId: type('string.uuid').describe('The `pendingApproval.id` to answer.'),
            'callIds?': type('string[]').describe(
              'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
            ),
            'always?': type('boolean').describe(
              'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
            ),
            '+': 'reject',
          }).describe(
            'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
          ),
          'decline?': type({
            approvalId: type('string.uuid').describe('The `pendingApproval.id` to answer.'),
            '+': 'reject',
          }).describe(
            'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
          ),
          'onTermsRequired?': type("'skip' | 'ask'").describe(
            "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
          ),
          '+': 'reject',
        }).describe(
          "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
        ),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'id?': 'string.uuid',
        'threadId?': type('string.uuid').describe(
          'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
        ),
        'threadTurn?': type('number.integer').describe(
          "This run's turn in the thread, starting at 1.",
        ),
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
    .input(type({ jobId: type('string.uuid') }))
    .output(
      type({
        'success?': 'boolean',
        'status?': "'processing' | 'completed' | 'failed'",
        'data?': type({}).describe(
          'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
        ),
        'partial?': type('unknown').describe(
          'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
        ),
        'partialSchemaValid?': type('boolean').describe(
          "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
        ),
        'stopReason?': type("'credit_limit_reached'").describe(
          'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
        ),
        'message?': type('string').describe(
          'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
        ),
        'model?': type("'spark-2' | 'spark-1-pro' | 'spark-1-mini'").describe(
          'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
        ),
        'effort?': type("'low' | 'medium' | 'high'").describe(
          'Reasoning budget used for the agent run (only present for runs that set effort)',
        ),
        'error?': type('string').describe('Error message (only present when status is failed)'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'creditsUsed?': 'number',
        'threadId?': type('string.uuid').describe('The thread this run belongs to.'),
        'threadTurn?': type('number.integer').describe(
          "This run's turn in the thread, starting at 1.",
        ),
        'mode?': "'extract' | 'chat'",
        'suggestions?': type(type({ 'label?': 'string', 'prompt?': 'string' }))
          .array()
          .describe('Follow-ups the agent offers for the next turn of the thread.'),
        'pendingApproval?': AgentPendingApprovalSchema,
        'exchange?': AgentExchangeSummarySchema,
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
    .input(type({ jobId: type('string.uuid') }))
    .output(type({ 'success?': 'boolean' })),
  getAgentJobIdTrace: oc
    .route({
      method: 'GET',
      path: '/agent/{jobId}/trace',
      tags: ['Agent'],
      summary: 'Get the execution trace of an agent job',
      successDescription: 'Successful response',
    })
    .input(type({ jobId: type('string.uuid'), 'liveView?': type("'true' | 'false'") }))
    .output(
      type({
        'success?': 'boolean',
        'id?': 'string.uuid',
        'events?': type(AgentTraceEventSchema)
          .array()
          .describe(
            'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
          ),
        'creditsUsed?': type('number').describe(
          'Credits consumed so far, capped at maxCredits if one was set.',
        ),
        'activeBrowserSessions?': type(
          type({
            'id?': 'string',
            'liveViewUrl?': 'string',
            'viewport?': type({ 'width?': 'number', 'height?': 'number' }),
          }),
        )
          .array()
          .describe('Currently active browser sessions (only present when liveView=true).'),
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
    .input(type({ jobId: type('string.uuid'), snapshotId: type('string.uuid') }))
    .output(
      type({
        'success?': 'boolean',
        'id?': 'string.uuid',
        'snapshotId?': 'string.uuid',
        'snapshot?': type('string').describe(
          "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
        ),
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
      type({
        success: 'boolean',
        'crawls?': type(
          type({
            id: type('string.uuid').describe('The unique identifier of the crawl'),
            teamId: type('string').describe('The ID of the team that owns the crawl'),
            url: type('string.url').describe('The origin URL of the crawl'),
            options: type({ 'scrapeOptions?': ScrapeOptionsSchema }).describe(
              'The crawler options used for this crawl',
            ),
            status: 'unknown',
          }),
        ).array(),
        data: 'unknown',
      }),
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
      type({
        'success?': 'boolean',
        'data?': type({
          'remainingCredits?': type('number').describe('Number of credits remaining for the team'),
          'planCredits?': type('number').describe(
            'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
          ),
          'billingPeriodStart?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Start date of the current billing period.'),
          'billingPeriodEnd?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('End date of the current billing period.'),
        }),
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
    .input(
      type({
        'byApiKey?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'periods?': type(
          type({
            'startDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Start date of the billing period'),
            'endDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('End date of the billing period'),
            'apiKey?': type('string | null').describe(
              'Name of the API key used for the billing period. null if byApiKey is false (default)',
            ),
            'totalCredits?': type('number.integer').describe(
              'Total number of credits used in the billing period',
            ),
          }),
        ).array(),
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
      type({
        'success?': 'boolean',
        'data?': type({
          'remainingTokens?': type('number').describe('Number of tokens remaining for the team'),
          'planTokens?': type('number').describe(
            'Number of tokens in the plan. This does not include coupon tokens.',
          ),
          'billingPeriodStart?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Start date of the current billing period.'),
          'billingPeriodEnd?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('End date of the current billing period.'),
        }),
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
    .input(
      type({
        'byApiKey?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'periods?': type(
          type({
            'startDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Start date of the billing period'),
            'endDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('End date of the billing period'),
            'apiKey?': type('string | null').describe(
              'Name of the API key used for the billing period. null if byApiKey is false (default)',
            ),
            'totalTokens?': type('number.integer').describe(
              'Total number of tokens used in the billing period',
            ),
          }),
        ).array(),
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
      type({
        'success?': 'boolean',
        'jobsInQueue?': type('number').describe('Number of jobs currently in your queue'),
        'activeJobsInQueue?': type('number').describe('Number of jobs currently active'),
        'waitingJobsInQueue?': type('number').describe('Number of jobs currently waiting'),
        'maxConcurrency?': type('number').describe(
          'Maximum number of concurrent active jobs based on your plan',
        ),
        'mostRecentSuccess?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Timestamp of the most recent successful job'),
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
      type({
        'endpoint?': type(
          "'scrape' | 'crawl' | 'batch_scrape' | 'search' | 'extract' | 'llmstxt' | 'deep_research' | 'map' | 'agent' | 'browser' | 'interact'",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': type('string'),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'data?': type(
          type({
            'id?': type('string').describe(
              'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
            ),
            'endpoint?': type(
              "'scrape' | 'crawl' | 'batch_scrape' | 'search' | 'extract' | 'llmstxt' | 'deep_research' | 'map' | 'agent' | 'browser' | 'interact'",
            ).describe('The endpoint used for this job'),
            'api_version?': type('string').describe('The API version used for this request'),
            'created_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the job was created'),
            'target?': type('string | null').describe('The URL or query that was submitted'),
          }),
        ).array(),
        'cursor?': type('string | null').describe(
          'Cursor to use for the next page. Null if there are no more results.',
        ),
        'has_more?': type('boolean').describe('Whether there are more results available'),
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
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('The search query'),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of results to return (per source type when using multiple sources)',
        ),
        'sources?': type(
          type(
            type(
              type(
                type({
                  type: "'web'",
                  'tbs?': type('string').describe(
                    'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                  ),
                  'location?': type('string').describe('Location parameter for search results'),
                }),
              ).or(type({ type: "'images'" })),
            ).or(type({ type: "'news'" })),
          ).or(type({ type: "'alexandria'", '+': 'reject' })),
        )
          .array()
          .describe(
            'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
          ),
        'domainTools?': type('boolean').describe(
          'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
        ),
        'toolDetail?': type("'compact' | 'summary' | 'full'").describe(
          'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
        ),
        'categories?': type(
          type(
            type(type(type({ type: "'developer'" })).or(type({ type: "'gov'" }))).or(
              type({ type: "'research'" }),
            ),
          ).or(type({ type: "'pdf'" })),
        )
          .array()
          .describe(
            'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
          ),
        'includeDomains?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .array()
          .describe(
            'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
          ),
        'excludeDomains?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .array()
          .describe(
            'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
          ),
        'tbs?': type('string').describe(
          'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
        ),
        'location?': type('string').describe(
          'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
        ),
        'country?': type('string').describe(
          'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
        ),
        'safe?': type('boolean').describe(
          'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
        ),
        'timeout?': type('number.integer').describe('Timeout in milliseconds'),
        'ignoreInvalidURLs?': type('boolean').describe(
          'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
        ),
        'highlights?': type('boolean').describe(
          'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
        ),
        'enterprise?': type("'anon' | 'zdr'")
          .array()
          .describe(
            'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
          ),
        'scrapeOptions?': ScrapeOptionsSchema.describe('Options for scraping search results'),
        'threatProtection?': ThreatProtectionOverrideSchema,
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'data?': type({
          'web?': type(
            type({
              'title?': type('string').describe('Title from search result'),
              'description?': type('string').describe('Description from search result'),
              'url?': type('string').describe('URL of the search result'),
              'markdown?': type('string | null').describe(
                'Markdown content if scraping was requested',
              ),
              'html?': type('string | null').describe('HTML content if requested in formats'),
              'rawHtml?': type('string | null').describe(
                'Raw HTML content if requested in formats',
              ),
              'links?': type('string[]').describe('Links found if requested in formats'),
              'screenshot?': type('string | null').describe(
                'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
              ),
              'audio?': type('string | null').describe(
                'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
              ),
              'video?': type('string | null').describe(
                'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
              ),
              'metadata?': type({
                'title?': 'string',
                'description?': 'string',
                'sourceURL?': type('string').describe(
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                ),
                'url?': type('string').describe(
                  'The final URL of the page after all redirects have been followed.',
                ),
                'statusCode?': 'number.integer',
                'numPages?': type('number.integer').describe(
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                ),
                'totalPages?': type('number.integer').describe(
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                ),
                'error?': 'string | null',
              }),
            }),
          ).array(),
          'images?': type(
            type({
              'title?': type('string').describe('Title from search result'),
              'imageUrl?': type('string').describe('URL of the image'),
              'imageWidth?': type('number.integer').describe('Width of the image'),
              'imageHeight?': type('number.integer').describe('Height of the image'),
              'url?': type('string').describe('URL of the search result'),
              'position?': type('number.integer').describe('Position of the search result'),
            }),
          ).array(),
          'news?': type(
            type({
              'title?': type('string').describe('Title of the article'),
              'snippet?': type('string').describe('Snippet from the article'),
              'url?': type('string').describe('URL of the article'),
              'date?': type('string').describe('Date of the article'),
              'imageUrl?': type('string').describe('Image URL of the article'),
              'position?': type('number.integer').describe('Position of the article'),
              'markdown?': type('string | null').describe(
                'Markdown content if scraping was requested',
              ),
              'html?': type('string | null').describe('HTML content if requested in formats'),
              'rawHtml?': type('string | null').describe(
                'Raw HTML content if requested in formats',
              ),
              'links?': type('string[]').describe('Links found if requested in formats'),
              'screenshot?': type('string | null').describe(
                'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
              ),
              'audio?': type('string | null').describe(
                'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
              ),
              'video?': type('string | null').describe(
                'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
              ),
              'metadata?': type({
                'title?': 'string',
                'description?': 'string',
                'sourceURL?': type('string').describe(
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                ),
                'url?': type('string').describe(
                  'The final URL of the page after all redirects have been followed.',
                ),
                'statusCode?': 'number.integer',
                'numPages?': type('number.integer').describe(
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                ),
                'totalPages?': type('number.integer').describe(
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                ),
                'error?': 'string | null',
              }),
            }),
          ).array(),
          'tools?': type(DiscoveredToolSchema)
            .array()
            .describe(
              'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
            ),
        }).describe(
          'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
        ),
        'warning?': type('string | null').describe(
          'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
        ),
        'id?': type('string').describe('The ID of the search job'),
        'creditsUsed?': type('number.integer').describe(
          'The number of credits used for the search',
        ),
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
    .input(type({ 'status?': type("'active' | 'destroyed'") }))
    .output(
      type({
        'success?': 'boolean',
        'sessions?': type(
          type({
            'id?': 'string',
            'status?': "'active' | 'destroyed'",
            'cdpUrl?': 'string',
            'liveViewUrl?': 'string',
            'interactiveLiveViewUrl?': type('string').describe(
              'URL to interact with the interact session in real time (click, type, scroll)',
            ),
            'streamWebView?': 'boolean',
            'createdAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'lastActivity?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        ).array(),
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
      type({
        'ttl?': type('number.integer >= 30 & number.integer <= 3600').describe(
          'Total time-to-live in seconds for the interact session',
        ),
        'activityTtl?': type('number.integer >= 10 & number.integer <= 3600').describe(
          'Time in seconds before the session is destroyed due to inactivity',
        ),
        'streamWebView?': type('boolean').describe('Whether to stream a live view of the browser'),
        'blockAds?': type('boolean').describe(
          "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
        ),
        'profile?': type({
          name: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
            .describe('A name for the profile. Sessions with the same name share storage.'),
          'saveChanges?': type('boolean').describe(
            'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
          ),
        }).describe(
          'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
        ),
        'location?': type({
          country: type('string').describe(
            'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
          ),
          '+': 'reject',
        }).describe(
          "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
        ),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'id?': type('string').describe('The unique session identifier'),
        'cdpUrl?': type('string').describe('WebSocket URL for Chrome DevTools Protocol access'),
        'liveViewUrl?': type('string').describe('URL to view the interact session in real time'),
        'interactiveLiveViewUrl?': type('string').describe(
          'URL to interact with the interact session in real time (click, type, scroll)',
        ),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the session will expire based on TTL'),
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
      type({
        sessionId: type('string'),
        code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe('Code to execute in the browser sandbox'),
        'language?': type("'python' | 'node' | 'bash'").describe(
          'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        ),
        'timeout?': type('number.integer >= 1 & number.integer <= 300').describe(
          'Execution timeout in seconds',
        ),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'stdout?': type('string | null').describe('Standard output from the code execution'),
        'result?': type('string | null').describe('Standard output (alias for stdout)'),
        'stderr?': type('string | null').describe('Standard error output from the code execution'),
        'exitCode?': type('number.integer | null').describe('Exit code of the executed process'),
        'killed?': type('boolean').describe('Whether the process was killed due to timeout'),
        'error?': type('string | null').describe('Error message if the code raised an exception'),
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
    .input(type({ sessionId: type('string') }))
    .output(
      type({
        'success?': 'boolean',
        'sessionDurationMs?': type('number.integer').describe(
          'Total session duration in milliseconds',
        ),
        'creditsBilled?': type('number').describe('Number of credits billed for the session'),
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
    .input(type({ jobId: type('string.uuid') }))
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
      type({
        jobId: type('string.uuid'),
        rating: type("'good' | 'partial' | 'bad'"),
        'valuableSources?': type(
          type(
            type({
              url: 'string.url',
              'reason?': type('string').narrow(
                (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
              ),
            }),
          ).array(),
        ).and(type('unknown[] <= 50')),
        'missingContent?': type(
          type(
            type({
              topic: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                ),
              'description?': type('string').narrow(
                (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
              ),
            }),
          ).array(),
        ).and(type('unknown[] <= 20')),
        'querySuggestions?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
        'origin?': type('string'),
        'integration?': type('string | null'),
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
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'authors?': type('string'),
        'categories?': type('string'),
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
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
      type({
        id: type('string'),
        'query?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    )
    .output(type(ResearchPaperMetadataResponseSchema).or(ResearchReadPaperResponseSchema)),
  getSearchResearchPapersIdSimilar: oc
    .route({
      method: 'GET',
      path: '/search/research/papers/{id}/similar',
      tags: ['Research'],
      summary: 'Find related papers',
      successDescription: 'Ranked related papers.',
    })
    .input(
      type({
        id: type('string'),
        intent: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'mode?': type("'similar' | 'citers' | 'references'"),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'rerank?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'anchor?': type('string'),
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
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'doc' | 'issue' | 'pull_request' | 'readme'").array(),
        ),
        'repos?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                ),
            ).array(),
          ).and(type('unknown[] <= 20')),
        ),
        'skills?': type("'only'"),
        'passages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5'),
        'language?': type('string'),
        'topic?': type('string'),
        'license?': type('string'),
        'min_stars?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'max_stars?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fork?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': 'number.integer >= 1 & number.integer <= 100',
        'types?': type("'doc' | 'issue' | 'pull_request' | 'readme'").array(),
        'repos?': type('string[]').describe(
          'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
        ),
        'sources?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
              ),
          ).array(),
        )
          .and(type('unknown[] <= 20'))
          .describe(
            'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
          ),
        'skills?': type("'only'").describe(
          'Set to `only` to limit the search to indexed agent-skill files.',
        ),
        'passages?': 'number.integer >= 1 & number.integer <= 5',
        'language?': type('string').describe(
          'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
        ),
        'topic?': type('string').describe(
          'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'license?': type('string').describe(
          'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'min_stars?': type('number.integer >= 0').describe(
          'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'max_stars?': type('number.integer >= 0').describe(
          'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'archived?': type('boolean').describe(
          'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        'fork?': type('boolean').describe(
          'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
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
      type({
        query: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'k?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'jurisdiction?': type('string').and(/^us(-[a-zA-Z]{2})?$/),
        'court?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'courtType?': type(
          "'federal-supreme' | 'federal-appellate' | 'federal-district' | 'federal-bankruptcy' | 'federal-special' | 'military' | 'state-supreme' | 'state-appellate' | 'state-trial' | 'state-special' | 'state-attorney-general'",
        ),
        'cites?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'domain?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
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
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Natural-language question or search phrase.'),
        'k?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Number of results to return.',
        ),
        'jurisdiction?': type('string')
          .and(/^us(-[a-zA-Z]{2})?$/)
          .describe(
            'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
          ),
        'court?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
          ),
        'courtType?': type(
          "'federal-supreme' | 'federal-appellate' | 'federal-district' | 'federal-bankruptcy' | 'federal-special' | 'military' | 'state-supreme' | 'state-appellate' | 'state-trial' | 'state-special' | 'state-attorney-general'",
        ).describe(
          'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
        ),
        'cites?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
          ),
        'domain?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Keep only pages from one site, such as `irs.gov`.'),
        '+': 'reject',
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
      type({
        'success?': 'boolean',
        'data?': type({
          'mode?': type("'off' | 'normal'").describe(
            'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
          ),
          'riskScoreThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
            'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
          ),
          'blacklist?': type('string[]').describe(
            'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
          ),
          'whitelist?': type('string[]').describe(
            'Exact domains or globs always allowed. Wins over every other rule.',
          ),
          'blockedTlds?': type('string[]').describe(
            'Top-level domains to block outright, lowercase without a leading dot.',
          ),
          'failurePolicy?': type("'open' | 'closed'").describe(
            'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
          ),
          'allowRequestOverrides?': type('boolean').describe(
            'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
          ),
          'configured?': type('boolean').describe(
            'Whether the organization has saved a policy (vs. serving defaults).',
          ),
          'updatedAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        }),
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
      type({
        mode: type("'off' | 'normal'").describe(
          'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
        ),
        'riskScoreThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
          'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
        ),
        'blacklist?': type('string[]').describe(
          'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
        ),
        'whitelist?': type('string[]').describe(
          'Exact domains or globs always allowed. Wins over every other rule.',
        ),
        'blockedTlds?': type('string[]').describe(
          'Top-level domains to block outright, lowercase without a leading dot.',
        ),
        'failurePolicy?': type("'open' | 'closed'").describe(
          'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
        ),
        'allowRequestOverrides?': type('boolean').describe(
          'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
        ),
      }),
    )
    .output(
      type({
        'success?': 'boolean',
        'data?': type({
          'mode?': type("'off' | 'normal'").describe(
            'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
          ),
          'riskScoreThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
            'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
          ),
          'blacklist?': type('string[]').describe(
            'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
          ),
          'whitelist?': type('string[]').describe(
            'Exact domains or globs always allowed. Wins over every other rule.',
          ),
          'blockedTlds?': type('string[]').describe(
            'Top-level domains to block outright, lowercase without a leading dot.',
          ),
          'failurePolicy?': type("'open' | 'closed'").describe(
            'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
          ),
          'allowRequestOverrides?': type('boolean').describe(
            'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
          ),
          'configured?': type('boolean').describe(
            'Whether the organization has saved a policy (vs. serving defaults).',
          ),
          'updatedAt?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        }),
      }),
    ),
}
