import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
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
    .input(
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MonitorResponseSchema),
  deleteMonitorMonitorId: oc
    .route({
      method: 'DELETE',
      path: '/monitor/{monitorId}',
      tags: ['Monitoring'],
      summary: 'Delete a monitor',
      successDescription: 'Monitor deleted',
    })
    .input(
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
        schedule: v.optional(MonitorScheduleSchema),
        webhook: v.optional(MonitorWebhookSchema),
        notification: v.optional(MonitorNotificationSchema),
        targets: v.optional(v.pipe(v.array(MonitorTargetSchema), v.minLength(1), v.maxLength(50))),
        retentionDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
        goal: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
            ),
          ),
        ),
        judgeEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
            ),
          ),
        ),
        status: v.optional(v.picklist(['active', 'paused'])),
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
    .input(
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        status: v.optional(
          v.picklist([
            'queued',
            'running',
            'completed',
            'failed',
            'partial',
            'skipped_overlap',
            'skipped_no_credits',
          ]),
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
      v.object({
        monitorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        checkId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        skip: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        status: v.optional(v.picklist(['same', 'new', 'changed', 'removed', 'error'])),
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
    .output(v.union([ScrapeResponseSchema, AlexandriaScrapeResponseSchema])),
  postScrapeJobIdInteract: oc
    .route({
      method: 'POST',
      path: '/scrape/{jobId}/interact',
      tags: ['Scraping'],
      summary: 'Interact with the browser session associated with a scrape job',
      successDescription: 'Code executed successfully',
    })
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
        language: v.optional(
          v.pipe(
            v.optional(v.picklist(['python', 'node', 'bash']), 'node'),
            v.description(
              'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)), 30),
            v.description('Execution timeout in seconds'),
          ),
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
    ),
  deleteScrapeJobIdInteract: oc
    .route({
      method: 'DELETE',
      path: '/scrape/{jobId}/interact',
      tags: ['Scraping'],
      summary: 'Stop the interactive browser session associated with a scrape job',
      successDescription: 'Interactive scrape browser session stopped successfully',
    })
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
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              formats: v.array(
                v.partial(
                  v.object({
                    format: v.pipe(
                      v.string(),
                      v.description(
                        'Short name of the format, the canonical extension without the dot.',
                      ),
                      v.metadata({ examples: ['docx'] }),
                    ),
                    kind: v.pipe(
                      v.picklist(['document', 'image']),
                      v.description(
                        "Whether the format is parsed as a document or OCR'd as an image.",
                      ),
                      v.metadata({ examples: ['document'] }),
                    ),
                    extensions: v.pipe(
                      v.array(v.string()),
                      v.description('File extensions accepted for this format, canonical first.'),
                      v.metadata({ examples: [['.docx']] }),
                    ),
                    mimeTypes: v.pipe(
                      v.array(v.string()),
                      v.description('MIME types accepted for this format.'),
                      v.metadata({
                        examples: [
                          [
                            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                          ],
                        ],
                      }),
                    ),
                    available: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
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
      v.intersect([
        v.object({
          urls: v.array(v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to scrape'))),
          webhook: v.optional(
            v.pipe(
              v.object({
                url: v.pipe(
                  v.string(),
                  v.description(
                    'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
                  ),
                ),
                headers: v.optional(
                  v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Headers to send to the webhook URL.'),
                  ),
                ),
                metadata: v.optional(
                  v.pipe(
                    v.any(),
                    v.description(
                      'Custom metadata that will be included in all webhook payloads for this crawl',
                    ),
                  ),
                ),
                events: v.optional(
                  v.pipe(
                    v.array(v.picklist(['completed', 'page', 'failed', 'started'])),
                    v.description(
                      'Type of events that should be sent to the webhook URL. (default: all)',
                    ),
                  ),
                ),
              }),
              v.description('A webhook specification object.'),
            ),
          ),
          maxConcurrency: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
              ),
            ),
          ),
          ignoreInvalidURLs: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
            ),
          ),
        }),
        ScrapeOptionsSchema,
        v.object({
          zeroDataRetention: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
            ),
          ),
        }),
      ]),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(BatchScrapeStatusResponseObjSchema),
  deleteBatchScrapeId: oc
    .route({
      method: 'DELETE',
      path: '/batch/scrape/{id}',
      tags: ['Scraping'],
      summary: 'Cancel a batch scrape job',
      successDescription: 'Successful cancellation',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.literal('cancelled'), v.metadata({ examples: ['cancelled'] })),
        }),
      ),
    ),
  getBatchScrapeIdErrors: oc
    .route({
      method: 'GET',
      path: '/batch/scrape/{id}/errors',
      tags: ['Scraping'],
      summary: 'Get the errors of a batch scrape job',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CrawlErrorsResponseObjSchema),
  getCrawlId: oc
    .route({
      method: 'GET',
      path: '/crawl/{id}',
      tags: ['Crawling'],
      summary: 'Get the status of a crawl job',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CrawlStatusResponseObjSchema),
  deleteCrawlId: oc
    .route({
      method: 'DELETE',
      path: '/crawl/{id}',
      tags: ['Crawling'],
      summary: 'Cancel a crawl job',
      successDescription: 'Successful cancellation',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.literal('cancelled'), v.metadata({ examples: ['cancelled'] })),
        }),
      ),
    ),
  getCrawlIdErrors: oc
    .route({
      method: 'GET',
      path: '/crawl/{id}/errors',
      tags: ['Crawling'],
      summary: 'Get the errors of a crawl job',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The base URL to start crawling from'),
        ),
        prompt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
            ),
          ),
        ),
        excludePaths: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(2000))), v.maxLength(1000)),
            v.description(
              'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
            ),
          ),
        ),
        includePaths: v.optional(
          v.pipe(
            v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(2000))), v.maxLength(1000)),
            v.description(
              'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
            ),
          ),
        ),
        maxDiscoveryDepth: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
            ),
          ),
        ),
        sitemap: v.pipe(
          v.optional(v.picklist(['skip', 'include', 'only']), 'include'),
          v.description(
            "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
          ),
        ),
        ignoreQueryParameters: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Do not re-scrape the same path with different (or none) query parameters'),
        ),
        regexOnFullURL: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 10000),
          v.description('Maximum number of pages to crawl. Default limit is 10000.'),
        ),
        crawlEntireDomain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
          ),
        ),
        allowExternalLinks: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
          ),
        ),
        allowSubdomains: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allows the crawler to follow links to subdomains of the main domain.'),
        ),
        ignoreRobotsTxt: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
          ),
        ),
        robotsUserAgent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
            ),
          ),
        ),
        delay: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
            ),
          ),
        ),
        maxConcurrency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
            ),
          ),
        ),
        webhook: v.optional(
          v.pipe(
            v.object({
              url: v.pipe(
                v.string(),
                v.description(
                  'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
                ),
              ),
              headers: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Headers to send to the webhook URL.'),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.any(),
                  v.description(
                    'Custom metadata that will be included in all webhook payloads for this crawl',
                  ),
                ),
              ),
              events: v.optional(
                v.pipe(
                  v.array(v.picklist(['completed', 'page', 'failed', 'started'])),
                  v.description(
                    'Type of events that should be sent to the webhook URL. (default: all)',
                  ),
                ),
              ),
            }),
            v.description('A webhook specification object.'),
          ),
        ),
        scrapeOptions: v.optional(ScrapeOptionsSchema),
        zeroDataRetention: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
          ),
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
      v.object({
        url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to crawl')),
        prompt: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10000)),
          v.description('Natural language prompt describing what you want to crawl'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to crawl')),
              includePaths: v.pipe(v.array(v.string()), v.description('URL patterns to include')),
              excludePaths: v.pipe(v.array(v.string()), v.description('URL patterns to exclude')),
              maxDepth: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Maximum crawl depth'),
              ),
              maxDiscoveryDepth: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Maximum discovery depth'),
              ),
              crawlEntireDomain: v.pipe(
                v.boolean(),
                v.description('Whether to crawl the entire domain'),
              ),
              allowExternalLinks: v.pipe(
                v.boolean(),
                v.description('Whether to allow external links'),
              ),
              allowSubdomains: v.pipe(v.boolean(), v.description('Whether to allow subdomains')),
              sitemap: v.pipe(
                v.picklist(['skip', 'include']),
                v.description('Sitemap handling strategy'),
              ),
              ignoreQueryParameters: v.pipe(
                v.boolean(),
                v.description('Whether to ignore query parameters'),
              ),
              ignoreRobotsTxt: v.pipe(
                v.boolean(),
                v.description('Whether robots.txt rules are ignored'),
              ),
              robotsUserAgent: v.pipe(
                v.string(),
                v.description('Custom User-Agent string used for robots.txt evaluation'),
              ),
              deduplicateSimilarURLs: v.pipe(
                v.boolean(),
                v.description('Whether to deduplicate similar URLs'),
              ),
              delay: v.pipe(v.number(), v.description('Delay between requests in milliseconds')),
              limit: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Maximum number of pages to crawl'),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The base URL to start crawling from'),
        ),
        search: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
            ),
          ),
        ),
        sitemap: v.pipe(
          v.optional(v.picklist(['skip', 'include', 'only']), 'include'),
          v.description(
            "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
          ),
        ),
        includeSubdomains: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Include subdomains of the website'),
        ),
        ignoreQueryParameters: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Do not return URLs with query parameters'),
        ),
        ignoreCache: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100000)), 5000),
          v.description('Maximum number of links to return'),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timeout in milliseconds. There is no timeout by default.'),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.object({
              country: v.pipe(
                v.optional(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), 'US'),
                v.description("ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')"),
              ),
              languages: v.optional(
                v.pipe(
                  v.array(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
                  v.description(
                    'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
                  ),
                ),
              ),
            }),
            v.description(
              "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
            ),
          ),
        ),
        auditMetadata: v.optional(AuditMetadataSchema),
        threatProtection: v.optional(ThreatProtectionOverrideSchema),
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
      v.object({
        urls: v.array(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URLs to extract data from. URLs should be in glob format.'),
          ),
        ),
        prompt: v.optional(
          v.pipe(v.string(), v.description('Prompt to guide the extraction process')),
        ),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
            ),
          ),
        ),
        enableWebSearch: v.pipe(
          v.optional(v.boolean(), false),
          v.description('When true, the extraction will use web search to find additional data'),
        ),
        ignoreSitemap: v.pipe(
          v.optional(v.boolean(), false),
          v.description('When true, sitemap.xml files will be ignored during website scanning'),
        ),
        includeSubdomains: v.pipe(
          v.optional(v.boolean(), true),
          v.description('When true, subdomains of the provided URLs will also be scanned'),
        ),
        showSources: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, the sources used to extract the data will be included in the response as `sources` key',
          ),
        ),
        scrapeOptions: v.optional(ScrapeOptionsSchema),
        ignoreInvalidURLs: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
          ),
        ),
        threatProtection: v.optional(ThreatProtectionOverrideSchema),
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          agents: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                createdAt: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                targetHint: v.pipe(
                  v.string(),
                  v.description("Short hint describing the run's target (first URL or prompt)"),
                ),
                origin: v.pipe(v.string(), v.description('Origin of the run (e.g. "api")')),
                integration: v.pipe(
                  v.string(),
                  v.description('Integration identifier, if the run was started with one'),
                ),
                settings: v.partial(
                  v.object({ hidden: v.boolean(), starred: v.boolean(), label: v.string() }),
                ),
                status: v.picklist(['processing', 'completed', 'failed']),
                options: v.pipe(
                  v.partial(
                    v.object({
                      urls: v.array(v.pipe(v.string(), v.url())),
                      prompt: v.string(),
                      schema: v.object({}),
                      model: v.pipe(
                        v.picklist(['spark-2', 'spark-1-pro', 'spark-1-mini']),
                        v.description(
                          'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                        ),
                      ),
                      effort: v.pipe(
                        v.picklist(['low', 'medium', 'high']),
                        v.description(
                          'Reasoning budget used for the agent run (only present for runs that set effort)',
                        ),
                      ),
                    }),
                  ),
                  v.description('Options the run was started with'),
                ),
              }),
            ),
          ),
          next: v.pipe(
            v.string(),
            v.description('Absolute URL of the next page. Only present when more pages exist.'),
          ),
        }),
      ),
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
      v.object({
        urls: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.url())),
            v.description('Optional list of URLs to constrain the agent to'),
          ),
        ),
        prompt: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10000)),
          v.description('The prompt describing what data to extract'),
        ),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description('Optional JSON schema to structure the extracted data'),
          ),
        ),
        maxCredits: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
            ),
          ),
        ),
        strictConstrainToURLs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, agent will only visit URLs provided in the urls array'),
          ),
        ),
        model: v.pipe(
          v.optional(v.picklist(['spark-2', 'spark-1-mini', 'spark-1-pro']), 'spark-2'),
          v.description(
            'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
          ),
        ),
        effort: v.optional(
          v.pipe(
            v.picklist(['low', 'medium', 'high']),
            v.description(
              'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
            ),
          ),
        ),
        webhook: v.optional(
          v.pipe(
            v.object({
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The URL to send webhook events to.'),
              ),
              headers: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Headers to send to the webhook URL.'),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Custom metadata that will be included in all webhook payloads for this agent job.',
                  ),
                ),
              ),
              events: v.pipe(
                v.optional(
                  v.array(v.picklist(['started', 'action', 'completed', 'failed', 'cancelled'])),
                  ['started', 'action', 'completed', 'failed', 'cancelled'],
                ),
                v.description('The events to send to the webhook URL. Defaults to all events.'),
              ),
            }),
            v.description(
              'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
            ),
          ),
        ),
        auditMetadata: v.optional(AuditMetadataSchema),
        threatProtection: v.optional(ThreatProtectionOverrideSchema),
        threadId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
            ),
          ),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['extract', 'chat']), 'extract'),
          v.description(
            "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
          ),
        ),
        exchange: v.optional(
          v.pipe(
            v.strictObject({
              enabled: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
                ),
              ),
              toolkits: v.optional(
                v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(5)),
                  v.description(
                    'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
                  ),
                ),
              ),
              maxCalls: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 16),
                v.description('Most provider calls the agent may make in this turn.'),
              ),
              requireApproval: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
                ),
              ),
              approve: v.optional(
                v.pipe(
                  v.strictObject({
                    approvalId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The `pendingApproval.id` to answer.'),
                    ),
                    callIds: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
                        ),
                      ),
                    ),
                    always: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description(
                        'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
                      ),
                    ),
                  }),
                  v.description(
                    'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
                  ),
                ),
              ),
              decline: v.optional(
                v.pipe(
                  v.strictObject({
                    approvalId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The `pendingApproval.id` to answer.'),
                    ),
                  }),
                  v.description(
                    'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
                  ),
                ),
              ),
              onTermsRequired: v.pipe(
                v.optional(v.picklist(['skip', 'ask']), 'skip'),
                v.description(
                  "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
                ),
              ),
            }),
            v.description(
              "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          threadId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
            ),
          ),
          threadTurn: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("This run's turn in the thread, starting at 1."),
          ),
        }),
      ),
    ),
  getAgentJobId: oc
    .route({
      method: 'GET',
      path: '/agent/{jobId}',
      tags: ['Agent'],
      summary: 'Get the status of an agent job',
      successDescription: 'Successful response',
    })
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
    .output(
      v.object({
        success: v.optional(v.boolean()),
        status: v.optional(v.picklist(['processing', 'completed', 'failed'])),
        data: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
            ),
          ),
        ),
        partial: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
            ),
          ),
        ),
        partialSchemaValid: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
            ),
          ),
        ),
        stopReason: v.optional(
          v.pipe(
            v.literal('credit_limit_reached'),
            v.description(
              'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
            ),
          ),
        ),
        model: v.pipe(
          v.optional(v.picklist(['spark-2', 'spark-1-pro', 'spark-1-mini']), 'spark-2'),
          v.description(
            'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
          ),
        ),
        effort: v.optional(
          v.pipe(
            v.picklist(['low', 'medium', 'high']),
            v.description(
              'Reasoning budget used for the agent run (only present for runs that set effort)',
            ),
          ),
        ),
        error: v.optional(
          v.pipe(v.string(), v.description('Error message (only present when status is failed)')),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        creditsUsed: v.optional(v.number()),
        threadId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The thread this run belongs to.'),
          ),
        ),
        threadTurn: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description("This run's turn in the thread, starting at 1."),
          ),
        ),
        mode: v.optional(v.picklist(['extract', 'chat'])),
        suggestions: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ label: v.string(), prompt: v.string() }))),
            v.description('Follow-ups the agent offers for the next turn of the thread.'),
          ),
        ),
        pendingApproval: v.optional(AgentPendingApprovalSchema),
        exchange: v.optional(AgentExchangeSummarySchema),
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
    .output(v.partial(v.object({ success: v.boolean() }))),
  getAgentJobIdTrace: oc
    .route({
      method: 'GET',
      path: '/agent/{jobId}/trace',
      tags: ['Agent'],
      summary: 'Get the execution trace of an agent job',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        liveView: v.optional(v.picklist(['true', 'false'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          events: v.pipe(
            v.array(AgentTraceEventSchema),
            v.description(
              'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
            ),
          ),
          creditsUsed: v.pipe(
            v.number(),
            v.description('Credits consumed so far, capped at maxCredits if one was set.'),
          ),
          activeBrowserSessions: v.pipe(
            v.array(
              v.partial(
                v.object({
                  id: v.string(),
                  liveViewUrl: v.string(),
                  viewport: v.partial(v.object({ width: v.number(), height: v.number() })),
                }),
              ),
            ),
            v.description('Currently active browser sessions (only present when liveView=true).'),
          ),
        }),
      ),
    ),
  getAgentJobIdSnapshotsSnapshotId: oc
    .route({
      method: 'GET',
      path: '/agent/{jobId}/snapshots/{snapshotId}',
      tags: ['Agent'],
      summary: 'Get an output snapshot of an agent job',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        snapshotId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          snapshotId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          snapshot: v.pipe(
            v.string(),
            v.description(
              "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
            ),
          ),
        }),
      ),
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
      v.pipe(
        v.looseObject({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          crawls: v.optional(
            v.array(
              v.pipe(
                v.looseObject({
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('The unique identifier of the crawl'),
                  ),
                  teamId: v.pipe(
                    v.string(),
                    v.description('The ID of the team that owns the crawl'),
                  ),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description('The origin URL of the crawl'),
                  ),
                  options: v.pipe(
                    v.partial(v.object({ scrapeOptions: ScrapeOptionsSchema })),
                    v.description('The crawler options used for this crawl'),
                  ),
                }),
                v.check((input) => ['status'].every((key) => key in input)),
              ),
            ),
          ),
        }),
        v.check((input) => ['data'].every((key) => key in input)),
      ),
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
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              remainingCredits: v.pipe(
                v.number(),
                v.description('Number of credits remaining for the team'),
                v.metadata({ examples: [1000] }),
              ),
              planCredits: v.pipe(
                v.number(),
                v.description(
                  'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
                ),
                v.metadata({ examples: [500000] }),
              ),
              billingPeriodStart: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('Start date of the current billing period.'),
                v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
              ),
              billingPeriodEnd: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('End date of the current billing period.'),
                v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        byApiKey: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          periods: v.array(
            v.partial(
              v.object({
                startDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Start date of the billing period'),
                  v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
                ),
                endDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('End date of the billing period'),
                  v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
                ),
                apiKey: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Name of the API key used for the billing period. null if byApiKey is false (default)',
                  ),
                ),
                totalCredits: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of credits used in the billing period'),
                  v.metadata({ examples: [1000] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              remainingTokens: v.pipe(
                v.number(),
                v.description('Number of tokens remaining for the team'),
                v.metadata({ examples: [1000] }),
              ),
              planTokens: v.pipe(
                v.number(),
                v.description('Number of tokens in the plan. This does not include coupon tokens.'),
                v.metadata({ examples: [500000] }),
              ),
              billingPeriodStart: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('Start date of the current billing period.'),
                v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
              ),
              billingPeriodEnd: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('End date of the current billing period.'),
                v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        byApiKey: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          periods: v.array(
            v.partial(
              v.object({
                startDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Start date of the billing period'),
                  v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
                ),
                endDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('End date of the billing period'),
                  v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
                ),
                apiKey: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Name of the API key used for the billing period. null if byApiKey is false (default)',
                  ),
                ),
                totalTokens: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of tokens used in the billing period'),
                  v.metadata({ examples: [1000] }),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          jobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently in your queue')),
          activeJobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently active')),
          waitingJobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently waiting')),
          maxConcurrency: v.pipe(
            v.number(),
            v.description('Maximum number of concurrent active jobs based on your plan'),
          ),
          mostRecentSuccess: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Timestamp of the most recent successful job'),
          ),
        }),
      ),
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
      v.object({
        endpoint: v.optional(
          v.picklist([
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
          ]),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
                  ),
                ),
                endpoint: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('The endpoint used for this job'),
                ),
                api_version: v.pipe(
                  v.string(),
                  v.description('The API version used for this request'),
                  v.metadata({ examples: ['v1'] }),
                ),
                created_at: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When the job was created'),
                ),
                target: v.pipe(
                  v.nullable(v.string()),
                  v.description('The URL or query that was submitted'),
                ),
              }),
            ),
          ),
          cursor: v.pipe(
            v.nullable(v.string()),
            v.description('Cursor to use for the next page. Null if there are no more results.'),
          ),
          has_more: v.pipe(v.boolean(), v.description('Whether there are more results available')),
        }),
      ),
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
      v.object({
        query: v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('The search query')),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description(
            'Maximum number of results to return (per source type when using multiple sources)',
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.object({
                  type: v.literal('web'),
                  tbs: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                      ),
                    ),
                  ),
                  location: v.optional(
                    v.pipe(v.string(), v.description('Location parameter for search results')),
                  ),
                }),
                v.object({ type: v.literal('images') }),
                v.object({ type: v.literal('news') }),
                v.strictObject({ type: v.literal('alexandria') }),
              ]),
            ),
            v.description(
              'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
            ),
          ),
        ),
        domainTools: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
            ),
          ),
        ),
        toolDetail: v.pipe(
          v.optional(v.picklist(['compact', 'summary', 'full']), 'compact'),
          v.description(
            'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.object({ type: v.literal('developer') }),
                v.object({ type: v.literal('gov') }),
                v.object({ type: v.literal('research') }),
                v.object({ type: v.literal('pdf') }),
              ]),
            ),
            v.description(
              'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
            ),
          ),
        ),
        includeDomains: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.description(
              'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
            ),
          ),
        ),
        excludeDomains: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
                ),
              ),
            ),
            v.description(
              'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
            ),
          ),
        ),
        tbs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
            ),
          ),
        ),
        country: v.pipe(
          v.optional(v.string(), 'US'),
          v.description(
            'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
          ),
        ),
        safe: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
            ),
          ),
        ),
        timeout: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 60000),
          v.description('Timeout in milliseconds'),
        ),
        ignoreInvalidURLs: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
          ),
        ),
        highlights: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
          ),
        ),
        enterprise: v.optional(
          v.pipe(
            v.array(v.picklist(['anon', 'zdr'])),
            v.description(
              'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
            ),
          ),
        ),
        scrapeOptions: v.pipe(
          v.optional(ScrapeOptionsSchema, {}),
          v.description('Options for scraping search results'),
        ),
        threatProtection: v.optional(ThreatProtectionOverrideSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          data: v.pipe(
            v.partial(
              v.object({
                web: v.array(
                  v.partial(
                    v.object({
                      title: v.pipe(v.string(), v.description('Title from search result')),
                      description: v.pipe(
                        v.string(),
                        v.description('Description from search result'),
                      ),
                      url: v.pipe(v.string(), v.description('URL of the search result')),
                      markdown: v.pipe(
                        v.nullable(v.string()),
                        v.description('Markdown content if scraping was requested'),
                      ),
                      html: v.pipe(
                        v.nullable(v.string()),
                        v.description('HTML content if requested in formats'),
                      ),
                      rawHtml: v.pipe(
                        v.nullable(v.string()),
                        v.description('Raw HTML content if requested in formats'),
                      ),
                      links: v.pipe(
                        v.array(v.string()),
                        v.description('Links found if requested in formats'),
                      ),
                      screenshot: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                        ),
                      ),
                      audio: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                        ),
                      ),
                      video: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                        ),
                      ),
                      metadata: v.partial(
                        v.object({
                          title: v.string(),
                          description: v.string(),
                          sourceURL: v.pipe(
                            v.string(),
                            v.description(
                              "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The final URL of the page after all redirects have been followed.',
                            ),
                          ),
                          statusCode: v.pipe(v.number(), v.integer()),
                          numPages: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                            ),
                          ),
                          totalPages: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                            ),
                          ),
                          error: v.nullable(v.string()),
                        }),
                      ),
                    }),
                  ),
                ),
                images: v.array(
                  v.partial(
                    v.object({
                      title: v.pipe(v.string(), v.description('Title from search result')),
                      imageUrl: v.pipe(v.string(), v.description('URL of the image')),
                      imageWidth: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Width of the image'),
                      ),
                      imageHeight: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Height of the image'),
                      ),
                      url: v.pipe(v.string(), v.description('URL of the search result')),
                      position: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Position of the search result'),
                      ),
                    }),
                  ),
                ),
                news: v.array(
                  v.partial(
                    v.object({
                      title: v.pipe(v.string(), v.description('Title of the article')),
                      snippet: v.pipe(v.string(), v.description('Snippet from the article')),
                      url: v.pipe(v.string(), v.description('URL of the article')),
                      date: v.pipe(v.string(), v.description('Date of the article')),
                      imageUrl: v.pipe(v.string(), v.description('Image URL of the article')),
                      position: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Position of the article'),
                      ),
                      markdown: v.pipe(
                        v.nullable(v.string()),
                        v.description('Markdown content if scraping was requested'),
                      ),
                      html: v.pipe(
                        v.nullable(v.string()),
                        v.description('HTML content if requested in formats'),
                      ),
                      rawHtml: v.pipe(
                        v.nullable(v.string()),
                        v.description('Raw HTML content if requested in formats'),
                      ),
                      links: v.pipe(
                        v.array(v.string()),
                        v.description('Links found if requested in formats'),
                      ),
                      screenshot: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                        ),
                      ),
                      audio: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                        ),
                      ),
                      video: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                        ),
                      ),
                      metadata: v.partial(
                        v.object({
                          title: v.string(),
                          description: v.string(),
                          sourceURL: v.pipe(
                            v.string(),
                            v.description(
                              "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The final URL of the page after all redirects have been followed.',
                            ),
                          ),
                          statusCode: v.pipe(v.number(), v.integer()),
                          numPages: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                            ),
                          ),
                          totalPages: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                            ),
                          ),
                          error: v.nullable(v.string()),
                        }),
                      ),
                    }),
                  ),
                ),
                tools: v.pipe(
                  v.array(DiscoveredToolSchema),
                  v.description(
                    'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
                  ),
                ),
              }),
            ),
            v.description(
              'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
            ),
          ),
          warning: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
            ),
          ),
          id: v.pipe(v.string(), v.description('The ID of the search job')),
          creditsUsed: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of credits used for the search'),
          ),
        }),
      ),
    ),
  getInteract: oc
    .route({
      method: 'GET',
      path: '/interact',
      tags: ['Interact'],
      summary: 'List interact sessions',
      successDescription: 'List of interact sessions',
    })
    .input(v.object({ status: v.optional(v.picklist(['active', 'destroyed'])) }))
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          sessions: v.array(
            v.partial(
              v.object({
                id: v.string(),
                status: v.picklist(['active', 'destroyed']),
                cdpUrl: v.string(),
                liveViewUrl: v.string(),
                interactiveLiveViewUrl: v.pipe(
                  v.string(),
                  v.description(
                    'URL to interact with the interact session in real time (click, type, scroll)',
                  ),
                ),
                streamWebView: v.boolean(),
                createdAt: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                lastActivity: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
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
      v.object({
        ttl: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(3600)), 300),
          v.description('Total time-to-live in seconds for the interact session'),
        ),
        activityTtl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)),
            v.description('Time in seconds before the session is destroyed due to inactivity'),
          ),
        ),
        streamWebView: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to stream a live view of the browser'),
        ),
        blockAds: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.object({
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
                v.description('A name for the profile. Sessions with the same name share storage.'),
              ),
              saveChanges: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
                ),
              ),
            }),
            v.description(
              'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.strictObject({
              country: v.pipe(
                v.string(),
                v.description(
                  'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                ),
                v.metadata({ examples: ['GB'] }),
              ),
            }),
            v.description(
              "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          id: v.pipe(v.string(), v.description('The unique session identifier')),
          cdpUrl: v.pipe(
            v.string(),
            v.description('WebSocket URL for Chrome DevTools Protocol access'),
          ),
          liveViewUrl: v.pipe(
            v.string(),
            v.description('URL to view the interact session in real time'),
          ),
          interactiveLiveViewUrl: v.pipe(
            v.string(),
            v.description(
              'URL to interact with the interact session in real time (click, type, scroll)',
            ),
          ),
          expiresAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the session will expire based on TTL'),
          ),
        }),
      ),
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
      v.object({
        sessionId: v.string(),
        code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
          v.description('Code to execute in the browser sandbox'),
        ),
        language: v.optional(
          v.pipe(
            v.optional(v.picklist(['python', 'node', 'bash']), 'node'),
            v.description(
              'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)),
            v.description('Execution timeout in seconds'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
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
    ),
  deleteInteractSessionId: oc
    .route({
      method: 'DELETE',
      path: '/interact/{sessionId}',
      tags: ['Interact'],
      summary: 'Delete an interact session',
      successDescription: 'Interact session deleted successfully',
    })
    .input(v.object({ sessionId: v.string() }))
    .output(
      v.partial(
        v.object({
          success: v.boolean(),
          sessionDurationMs: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total session duration in milliseconds'),
          ),
          creditsBilled: v.pipe(
            v.number(),
            v.description('Number of credits billed for the session'),
          ),
        }),
      ),
    ),
  getScrapeJobId: oc
    .route({
      method: 'GET',
      path: '/scrape/{jobId}',
      tags: ['Scraping'],
      summary: 'Get the status of a scrape job',
      successDescription: 'Scrape job status',
    })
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
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        rating: v.picklist(['good', 'partial', 'bad']),
        valuableSources: v.optional(
          v.pipe(
            v.array(
              v.object({
                url: v.pipe(v.string(), v.url()),
                reason: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
              }),
            ),
            v.maxLength(50),
          ),
        ),
        missingContent: v.optional(
          v.pipe(
            v.array(
              v.object({
                topic: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                description: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
              }),
            ),
            v.maxLength(20),
          ),
        ),
        querySuggestions: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
        origin: v.optional(v.optional(v.string(), 'api')),
        integration: v.optional(v.nullable(v.string())),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1)),
        k: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '40',
            ),
            v.metadata({ default: 40 }),
          ),
        ),
        authors: v.optional(v.string()),
        categories: v.optional(v.string()),
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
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
      v.object({
        id: v.string(),
        query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        k: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '4',
            ),
            v.metadata({ default: 4 }),
          ),
        ),
      }),
    )
    .output(v.union([ResearchPaperMetadataResponseSchema, ResearchReadPaperResponseSchema])),
  getSearchResearchPapersIdSimilar: oc
    .route({
      method: 'GET',
      path: '/search/research/papers/{id}/similar',
      tags: ['Research'],
      summary: 'Find related papers',
      successDescription: 'Ranked related papers.',
    })
    .input(
      v.object({
        id: v.string(),
        intent: v.pipe(v.string(), v.minCodePoints(1)),
        mode: v.optional(v.optional(v.picklist(['similar', 'citers', 'references']), 'similar')),
        k: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '40',
            ),
            v.metadata({ default: 40 }),
          ),
        ),
        rerank: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        anchor: v.optional(v.string()),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1)),
        k: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['doc', 'issue', 'pull_request', 'readme'])),
          ),
        ),
        repos: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
            v.maxLength(20),
          ),
        ),
        skills: v.optional(v.literal('only')),
        passages: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(5),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Rust'] }))),
        topic: v.optional(v.pipe(v.string(), v.metadata({ examples: ['async'] }))),
        license: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MIT'] }))),
        min_stars: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        max_stars: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fork: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1)),
        k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        types: v.optional(v.array(v.picklist(['doc', 'issue', 'pull_request', 'readme']))),
        repos: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
            ),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
              v.maxLength(20),
            ),
            v.description(
              'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
            ),
          ),
        ),
        skills: v.optional(
          v.pipe(
            v.literal('only'),
            v.description('Set to `only` to limit the search to indexed agent-skill files.'),
          ),
        ),
        passages: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), 1),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
            ),
            v.metadata({ examples: ['Rust'] }),
          ),
        ),
        topic: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
            v.metadata({ examples: ['async'] }),
          ),
        ),
        license: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
            v.metadata({ examples: ['MIT'] }),
          ),
        ),
        min_stars: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
          ),
        ),
        max_stars: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
          ),
        ),
        fork: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
            ),
          ),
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
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1)),
        k: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        jurisdiction: v.optional(v.pipe(v.string(), v.regex(/^us(-[a-zA-Z]{2})?$/))),
        court: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        courtType: v.optional(
          v.picklist([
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
          ]),
        ),
        cites: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        domain: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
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
      v.strictObject({
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Natural-language question or search phrase.'),
        ),
        k: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('Number of results to return.'),
        ),
        jurisdiction: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^us(-[a-zA-Z]{2})?$/)),
            v.description(
              'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
            ),
          ),
        ),
        court: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
            ),
          ),
        ),
        courtType: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
            ),
          ),
        ),
        cites: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
            ),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Keep only pages from one site, such as `irs.gov`.'),
          ),
        ),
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
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['off', 'normal']),
                v.description(
                  'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                ),
                v.metadata({ examples: ['normal'] }),
              ),
              riskScoreThreshold: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                ),
                v.metadata({ examples: [75] }),
              ),
              blacklist: v.pipe(
                v.array(v.string()),
                v.description(
                  'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                ),
                v.metadata({ examples: [['*.risky.example']] }),
              ),
              whitelist: v.pipe(
                v.array(v.string()),
                v.description('Exact domains or globs always allowed. Wins over every other rule.'),
                v.metadata({ examples: [['*.trusted.example']] }),
              ),
              blockedTlds: v.pipe(
                v.array(v.string()),
                v.description(
                  'Top-level domains to block outright, lowercase without a leading dot.',
                ),
                v.metadata({ examples: [['zip']] }),
              ),
              failurePolicy: v.pipe(
                v.picklist(['open', 'closed']),
                v.description(
                  'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                ),
                v.metadata({ examples: ['closed'] }),
              ),
              allowRequestOverrides: v.pipe(
                v.boolean(),
                v.description(
                  'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                ),
                v.metadata({ examples: [true] }),
              ),
              configured: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the organization has saved a policy (vs. serving defaults).',
                ),
                v.metadata({ examples: [true] }),
              ),
              updatedAt: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        mode: v.pipe(
          v.picklist(['off', 'normal']),
          v.description(
            'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
          ),
          v.metadata({ examples: ['normal'] }),
        ),
        riskScoreThreshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            ),
            v.metadata({ examples: [75] }),
          ),
        ),
        blacklist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            ),
            v.metadata({ examples: [['*.risky.example']] }),
          ),
        ),
        whitelist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Exact domains or globs always allowed. Wins over every other rule.'),
            v.metadata({ examples: [['*.trusted.example']] }),
          ),
        ),
        blockedTlds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Top-level domains to block outright, lowercase without a leading dot.'),
            v.metadata({ examples: [['zip']] }),
          ),
        ),
        failurePolicy: v.optional(
          v.pipe(
            v.picklist(['open', 'closed']),
            v.description(
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            ),
            v.metadata({ examples: ['closed'] }),
          ),
        ),
        allowRequestOverrides: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          data: v.partial(
            v.object({
              mode: v.pipe(
                v.picklist(['off', 'normal']),
                v.description(
                  'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                ),
                v.metadata({ examples: ['normal'] }),
              ),
              riskScoreThreshold: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                v.description(
                  'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                ),
                v.metadata({ examples: [75] }),
              ),
              blacklist: v.pipe(
                v.array(v.string()),
                v.description(
                  'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                ),
                v.metadata({ examples: [['*.risky.example']] }),
              ),
              whitelist: v.pipe(
                v.array(v.string()),
                v.description('Exact domains or globs always allowed. Wins over every other rule.'),
                v.metadata({ examples: [['*.trusted.example']] }),
              ),
              blockedTlds: v.pipe(
                v.array(v.string()),
                v.description(
                  'Top-level domains to block outright, lowercase without a leading dot.',
                ),
                v.metadata({ examples: [['zip']] }),
              ),
              failurePolicy: v.pipe(
                v.picklist(['open', 'closed']),
                v.description(
                  'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                ),
                v.metadata({ examples: ['closed'] }),
              ),
              allowRequestOverrides: v.pipe(
                v.boolean(),
                v.description(
                  'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                ),
                v.metadata({ examples: [true] }),
              ),
              configured: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the organization has saved a policy (vs. serving defaults).',
                ),
                v.metadata({ examples: [true] }),
              ),
              updatedAt: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            }),
          ),
        }),
      ),
    ),
}
