import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AgentRunEventListSchema,
  AgentRunIdSchema,
  AgentRunListSchema,
  AgentRunSchema,
  AnswerRequestSchema,
  AnswerResponseSchema,
  BatchListSchema,
  BatchMonitorsRequestSchema,
  BatchMonitorsResponseSchema,
  BatchSchema,
  ContentsRequestSchema,
  ContentsResponseSchema,
  CreateAgentRunRequestSchema,
  CreateBatchRequestSchema,
  CreateCriterionParametersSchema,
  CreateImportParametersSchema,
  CreateImportResponseSchema,
  CreateMonitorParametersSchema,
  CreateSearchMonitorParametersSchema,
  CreateSearchMonitorResponseSchema,
  CreateWebhookParametersSchema,
  CreateWebsetParametersSchema,
  DeleteAgentRunResponseSchema,
  DeletedBatchSchema,
  EntitySchema,
  EventSchema,
  EventTypeSchema,
  FindSimilarRequestSchema,
  FindSimilarResponseSchema,
  GetWebsetResponseSchema,
  ImportSchema,
  ListEventsResponseSchema,
  ListImportsResponseSchema,
  ListMonitorRunsResponseSchema,
  ListMonitorsResponseSchema,
  ListSearchMonitorRunsResponseSchema,
  ListSearchMonitorsResponseSchema,
  ListWebhookAttemptsResponseSchema,
  ListWebhooksResponseSchema,
  ListWebsetItemResponseSchema,
  ListWebsetsResponseSchema,
  MonitorBehaviorSchema,
  MonitorCadenceSchema,
  MonitorRunSchema,
  MonitorSchema,
  PreviewWebsetResponseSchema,
  SearchMonitorContentsSchema,
  SearchMonitorOutputSchemaSchema,
  SearchMonitorRunSchema,
  SearchMonitorSchema,
  SearchRequestSchema,
  SearchResponseSchema,
  TriggerSearchMonitorResponseSchema,
  WebhookSchema,
  WebsetEnrichmentFormatSchema,
  WebsetEnrichmentSchema,
  WebsetItemSchema,
  WebsetSchema,
  WebsetSearchBehaviorSchema,
  WebsetSearchSchema,
  WebsetsTeamInfoSchema,
} from './components'

export const contract = {
  postSearch: oc
    .route({
      method: 'POST',
      path: '/search',
      summary: 'Search',
      description:
        'Perform a search with an Exa prompt-engineered query and retrieve a list of relevant results. Optionally get contents.',
    })
    .input(SearchRequestSchema)
    .output(SearchResponseSchema),
  postContents: oc
    .route({ method: 'POST', path: '/contents', summary: 'Contents' })
    .input(ContentsRequestSchema)
    .output(ContentsResponseSchema),
  postAnswer: oc
    .route({
      method: 'POST',
      path: '/answer',
      summary: 'Answer',
      description:
        'Performs a search based on the query and generates either a direct answer or a detailed summary with citations, depending on the query type.',
    })
    .input(AnswerRequestSchema)
    .output(AnswerResponseSchema),
  postFindSimilar: oc
    .route({
      method: 'POST',
      path: '/findSimilar',
      summary: 'Find similar links',
      description:
        'Find links similar to the provided URL and optionally retrieve their contents. Deprecated: prefer `/search` with a query describing the source.',
      deprecated: true,
    })
    .input(FindSimilarRequestSchema)
    .output(FindSimilarResponseSchema),
  getMonitors: oc
    .route({
      method: 'GET',
      path: '/monitors',
      tags: ['Monitors'],
      summary: 'List monitors',
      description:
        'Lists all monitors for the authenticated team. Supports filtering by status and cursor-based pagination.',
      successDescription: 'A paginated list of monitors',
    })
    .input(
      z.object({
        status: z
          .enum(['active', 'paused', 'disabled'])
          .meta({ description: 'Filter monitors by status' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        name: z
          .string()
          .max(250)
          .meta({ description: 'Filter monitors by name (case-insensitive substring match)' })
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => {
              if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
              const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : val
            },
            z
              .record(z.string(), z.string())
              .meta({
                description:
                  'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSearchMonitorsResponseSchema),
  postMonitors: oc
    .route({
      method: 'POST',
      path: '/monitors',
      tags: ['Monitors'],
      summary: 'Create a monitor',
      description:
        'Creates a Monitor that runs an Exa search on a schedule and sends new results to your webhook. Each run searches recent content and drops results that match what earlier runs already returned, so your webhook receives only new developments.\n\nThe response includes a `webhookSecret` for verifying webhook signatures. It is returned only once, so store it securely.',
      successStatus: 201,
      successDescription: 'The created monitor with webhook secret',
    })
    .input(CreateSearchMonitorParametersSchema)
    .output(CreateSearchMonitorResponseSchema),
  postMonitorsBatch: oc
    .route({
      method: 'POST',
      path: '/monitors/batch',
      tags: ['Monitors'],
      summary: 'Batch action on monitors',
      description:
        'Deletes, pauses, or unpauses the monitors that match the filter. Deletion is permanent. `dry_run` defaults to `true`, so a request only previews the affected monitors unless you set it to `false`. Repeat the request until `has_more` is `false` to process all matches.',
      successDescription: 'Batch action result',
    })
    .input(BatchMonitorsRequestSchema)
    .output(BatchMonitorsResponseSchema),
  getMonitorsId: oc
    .route({
      method: 'GET',
      path: '/monitors/{id}',
      tags: ['Monitors'],
      summary: 'Get a monitor',
      description: 'Retrieves a single monitor by its ID.',
      successDescription: 'The monitor',
    })
    .input(z.object({ id: z.string().meta({ description: 'The monitor ID' }) }))
    .output(SearchMonitorSchema),
  deleteMonitorsId: oc
    .route({
      method: 'DELETE',
      path: '/monitors/{id}',
      tags: ['Monitors'],
      summary: 'Delete a monitor',
      description: 'Deletes a monitor. This cannot be undone.',
      successDescription: 'The deleted monitor',
    })
    .input(z.object({ id: z.string().meta({ description: 'The monitor ID' }) }))
    .output(SearchMonitorSchema),
  patchMonitorsId: oc
    .route({
      method: 'PATCH',
      path: '/monitors/{id}',
      tags: ['Monitors'],
      summary: 'Update a monitor',
      description:
        'Updates an existing monitor. All fields are optional. For `search`, you can send a partial object containing only the fields you want to change. Set `trigger` to `null` to remove the schedule.',
      successDescription: 'The updated monitor',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The monitor ID' }),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Update the monitor name' })
          .exactOptional(),
        status: z
          .enum(['active', 'paused'])
          .meta({ description: 'Update the monitor status (can only set to `active` or `paused`)' })
          .exactOptional(),
        search: z
          .object({
            query: z
              .string()
              .min(1)
              .meta({ description: 'The query string for the search.' })
              .exactOptional(),
            numResults: z
              .int()
              .min(1)
              .max(100)
              .default(10)
              .meta({
                description:
                  'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
              })
              .exactOptional(),
            includeDomains: z
              .array(z.string())
              .meta({ description: 'Restrict search results to these domains.' })
              .exactOptional(),
            excludeDomains: z
              .array(z.string())
              .meta({ description: 'Exclude these domains from search results.' })
              .exactOptional(),
            contents: SearchMonitorContentsSchema.exactOptional(),
          })
          .meta({
            description: 'Partial search params to merge. All fields are optional for updates.',
          })
          .exactOptional(),
        trigger: z
          .union([
            z.object({
              type: z
                .literal('interval')
                .default('interval')
                .meta({
                  description: 'The type of trigger. Currently only `interval` is supported.',
                })
                .exactOptional(),
              period: z
                .string()
                .meta({
                  description:
                    'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
                })
                .exactOptional(),
            }),
            z.null(),
          ])
          .meta({ description: 'Update the schedule. Set to null to remove the schedule.' })
          .exactOptional(),
        outputSchema: SearchMonitorOutputSchemaSchema.exactOptional(),
        metadata: z
          .union([
            z
              .record(z.string(), z.string())
              .meta({ description: 'Caller-provided key-value metadata for your own tracking.' }),
            z.null(),
          ])
          .meta({
            description:
              'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
          })
          .exactOptional(),
        webhook: z
          .object({
            url: z
              .url()
              .meta({
                description:
                  'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
              })
              .exactOptional(),
            events: z
              .array(
                z.enum([
                  'monitor.created',
                  'monitor.updated',
                  'monitor.deleted',
                  'monitor.run.created',
                  'monitor.run.completed',
                ]),
              )
              .meta({
                description:
                  'Which events to subscribe to. Defaults to all events if not specified.',
              })
              .exactOptional(),
          })
          .meta({
            description: 'Partial webhook params to merge. All fields are optional for updates.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchMonitorSchema),
  postMonitorsIdTrigger: oc
    .route({
      method: 'POST',
      path: '/monitors/{id}/trigger',
      tags: ['Monitors'],
      summary: 'Trigger a monitor',
      description:
        'Triggers a run immediately, regardless of the schedule. Works for monitors with status `active` or `paused`.',
      successDescription: 'Whether the monitor was triggered',
    })
    .input(z.object({ id: z.string().meta({ description: 'The monitor ID' }) }))
    .output(TriggerSearchMonitorResponseSchema),
  getMonitorsIdRuns: oc
    .route({
      method: 'GET',
      path: '/monitors/{id}/runs',
      tags: ['Runs'],
      summary: 'List runs',
      description:
        'Lists all runs for a monitor with cursor-based pagination. Runs are returned in reverse chronological order.',
      successDescription: 'A paginated list of runs',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The monitor ID' }),
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
      }),
    )
    .output(ListSearchMonitorRunsResponseSchema),
  getMonitorsIdRunsRunId: oc
    .route({
      method: 'GET',
      path: '/monitors/{id}/runs/{runId}',
      tags: ['Runs'],
      summary: 'Get a run',
      description:
        'Retrieves a single run by its ID, including the full output if the run is completed.',
      successDescription: 'The run',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'The monitor ID' }),
        runId: z.string().meta({ description: 'The run ID' }),
      }),
    )
    .output(SearchMonitorRunSchema),
  getAgentRuns: oc
    .route({
      method: 'GET',
      path: '/agent/runs',
      tags: ['Agent'],
      summary: 'List runs',
      description: 'List Agent runs for your team, ordered from newest to oldest.',
      successDescription: 'Paginated Agent runs',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        cursor: AgentRunIdSchema.meta({
          description:
            'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
        }).exactOptional(),
      }),
    )
    .output(AgentRunListSchema),
  postAgentRuns: oc
    .route({
      method: 'POST',
      path: '/agent/runs',
      tags: ['Agent'],
      summary: 'Create a run',
      description:
        'Create an asynchronous Agent run. By default, the API returns the run object immediately. Set `Accept: text/event-stream` to stream run lifecycle events until the run reaches a terminal status.',
      successDescription: 'Agent run created',
    })
    .input(CreateAgentRunRequestSchema)
    .output(AgentRunSchema),
  getAgentRunsId: oc
    .route({
      method: 'GET',
      path: '/agent/runs/{id}',
      tags: ['Agent'],
      summary: 'Get a run',
      description: 'Retrieve a single Agent run by ID.',
      successDescription: 'Agent run',
    })
    .input(z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }))
    .output(AgentRunSchema),
  deleteAgentRunsId: oc
    .route({
      method: 'DELETE',
      path: '/agent/runs/{id}',
      tags: ['Agent'],
      summary: 'Delete a run',
      description: 'Delete a stored Agent run.',
      successDescription: 'Agent run deleted',
    })
    .input(z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }))
    .output(DeleteAgentRunResponseSchema),
  postAgentRunsIdCancel: oc
    .route({
      method: 'POST',
      path: '/agent/runs/{id}/cancel',
      tags: ['Agent'],
      summary: 'Cancel a run',
      description:
        'Cancel a queued or running Agent run immediately without returning any results. You are billed for usage accrued before cancellation. If the run has already reached a terminal status, the API returns the existing run.',
      successDescription: 'Agent run',
    })
    .input(z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }))
    .output(AgentRunSchema),
  postAgentRunsIdStop: oc
    .route({
      method: 'POST',
      path: '/agent/runs/{id}/stop',
      tags: ['Agent'],
      summary: 'Stop a run',
      description:
        'Complete a running Agent run early, returning the results gathered so far. You are billed for usage accrued before the stop. Currently supported only for `ultra` effort runs. If the run has already reached a terminal status, the API returns the existing run.',
      successDescription: 'Agent run',
    })
    .input(z.object({ id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }) }))
    .output(AgentRunSchema),
  getAgentRunsIdEvents: oc
    .route({
      method: 'GET',
      path: '/agent/runs/{id}/events',
      tags: ['Agent'],
      summary: 'List run events',
      description:
        'List stored events for an Agent run. Set `Accept: text/event-stream` to replay stored events as server-sent events. Use `cursor` for JSON pagination or `Last-Event-ID` for SSE replay.',
      successDescription: 'Agent run events',
    })
    .input(
      z.object({
        id: AgentRunIdSchema.meta({ description: 'Agent run ID.' }),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Number of results per page' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentRunEventListSchema),
  getBatches: oc
    .route({
      method: 'GET',
      path: '/batches',
      tags: ['Batches'],
      summary: 'List batches',
      description: 'List batches for your team, ordered from newest to oldest.',
    })
    .input(
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Pagination cursor from a previous response' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .meta({
            description:
              'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          })
          .exactOptional(),
        status: z
          .literal('completed')
          .meta({
            description:
              'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
          })
          .exactOptional(),
      }),
    )
    .output(BatchListSchema),
  postBatches: oc
    .route({
      method: 'POST',
      path: '/batches',
      tags: ['Batches'],
      summary: 'Create a batch',
      description:
        'Create a batch of requests to run asynchronously. Each request is dispatched to its target route and results are made available for download when the batch completes.',
    })
    .input(CreateBatchRequestSchema)
    .output(BatchSchema),
  getBatchesId: oc
    .route({
      method: 'GET',
      path: '/batches/{id}',
      tags: ['Batches'],
      summary: 'Get a batch',
      description: 'Retrieve a single batch by ID.',
    })
    .input(z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }))
    .output(BatchSchema),
  deleteBatchesId: oc
    .route({
      method: 'DELETE',
      path: '/batches/{id}',
      tags: ['Batches'],
      summary: 'Delete a batch',
      description: 'Soft-delete a batch in a terminal status.',
    })
    .input(z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }))
    .output(DeletedBatchSchema),
  postBatchesIdCancel: oc
    .route({
      method: 'POST',
      path: '/batches/{id}/cancel',
      tags: ['Batches'],
      summary: 'Cancel a batch',
      description:
        'Request cancellation of a batch. The batch stops scheduling new requests and drains in-flight work before settling to `cancelled`. Cancelling a batch that is already `cancelling` or `cancelled` is idempotent and returns the batch unchanged. A batch that has already reached a terminal status (`completed` or `expired`) cannot be cancelled and the request fails with a 409.',
    })
    .input(z.object({ id: z.string().min(1).meta({ description: 'Batch ID.' }) }))
    .output(BatchSchema),
  getV0TeamsMe: oc
    .route({
      method: 'GET',
      path: '/v0/teams/me',
      tags: ['Teams'],
      summary: 'Get team info',
      description:
        'Returns information about the authenticated team, including current concurrency usage and limits.',
      successDescription: 'Team information retrieved successfully',
    })
    .output(WebsetsTeamInfoSchema),
  getV0Websets: oc
    .route({
      method: 'GET',
      path: '/v0/websets',
      tags: ['Websets'],
      summary: 'List all Websets',
      description:
        'Returns a list of Websets.\n\nYou can paginate through the results using the `cursor` parameter.\n\nYou can filter results using the `search` parameter to find Websets by ID, external ID, or title.',
      successDescription: 'List of Websets',
    })
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        search: z.string().min(2).max(50).exactOptional(),
      }),
    )
    .output(ListWebsetsResponseSchema),
  postV0Websets: oc
    .route({
      method: 'POST',
      path: '/v0/websets',
      tags: ['Websets'],
      summary: 'Create a Webset',
      description:
        'Creates a new Webset with optional search, import, and enrichment configurations. The Webset will automatically begin processing once created.\n\nYou can specify an `externalId` to reference the Webset with your own identifiers for easier integration.',
      successStatus: 201,
      successDescription: 'Webset created',
    })
    .input(CreateWebsetParametersSchema)
    .output(WebsetSchema),
  getV0WebsetsId: oc
    .route({
      method: 'GET',
      path: '/v0/websets/{id}',
      tags: ['Websets'],
      summary: 'Get a Webset',
      description:
        'Returns a Webset by `id` or `externalId`, including its status, searches, imports, enrichments, and monitors.\n\nPass `expand=items` to include up to the first 100 items in the response.',
      successDescription: 'Webset',
    })
    .input(
      z.object({
        id: z.string(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('items')),
          )
          .exactOptional(),
      }),
    )
    .output(GetWebsetResponseSchema),
  postV0WebsetsId: oc
    .route({
      method: 'POST',
      path: '/v0/websets/{id}',
      tags: ['Websets'],
      summary: 'Update a Webset',
      description:
        'Updates the `title` or `metadata` of a Webset. Searches, imports, and enrichments are managed through their own endpoints.',
      successDescription: 'Webset updated',
    })
    .input(
      z.object({
        id: z.string(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .nullable()
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
        title: z
          .string()
          .min(1)
          .meta({
            description: 'Optional name that appears anywhere the Webset is displayed.',
            examples: ['Leading climate tech startups'],
          })
          .exactOptional(),
      }),
    )
    .output(WebsetSchema),
  deleteV0WebsetsId: oc
    .route({
      method: 'DELETE',
      path: '/v0/websets/{id}',
      tags: ['Websets'],
      summary: 'Delete a Webset',
      description:
        'Deletes a Webset.\n\nOnce deleted, the Webset and all its Items will no longer be available.',
      successDescription: 'Webset deleted',
    })
    .input(z.object({ id: z.string() }))
    .output(WebsetSchema),
  postV0WebsetsIdCancel: oc
    .route({
      method: 'POST',
      path: '/v0/websets/{id}/cancel',
      tags: ['Websets'],
      summary: 'Cancel a running Webset',
      description:
        'Cancels all operations being performed on a Webset.\n\nAny enrichment or search will be stopped and the Webset will be marked as `idle`.',
      successDescription: 'Webset canceled',
    })
    .input(z.object({ id: z.string() }))
    .output(WebsetSchema),
  postV0WebsetsWebsetSearches: oc
    .route({
      method: 'POST',
      path: '/v0/websets/{webset}/searches',
      tags: ['Searches'],
      summary: 'Create a Search',
      description:
        'Creates a new Search for the Webset.\n\nThe default behavior is to reuse the previous Search results and evaluate them against the new criteria.',
      successDescription: 'Webset Search created',
    })
    .input(
      z.object({
        webset: z.string(),
        count: z
          .number()
          .min(1)
          .meta({
            description:
              'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
          }),
        query: z
          .string()
          .min(1)
          .max(5000)
          .meta({
            description:
              'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
            examples: [
              'Marketing agencies based in the US, that focus on consumer products. Get brands worked with and city',
              'AI startups in Europe that raised Series A funding in 2024',
              'SaaS companies with 50-200 employees in the fintech space',
            ],
          }),
        entity: EntitySchema.exactOptional(),
        criteria: z
          .array(CreateCriterionParametersSchema)
          .min(1)
          .max(5)
          .meta({
            description:
              'Criteria every Item is evaluated against. Generated from the query when omitted.',
          })
          .exactOptional(),
        maxPeoplePerCompany: z
          .int()
          .min(1)
          .meta({
            description:
              'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
          })
          .exactOptional(),
        exclude: z
          .array(
            z.object({
              source: z.enum(['import', 'webset']),
              id: z.string().min(1).meta({ description: 'The ID of the source to exclude.' }),
            }),
          )
          .meta({
            description: "Imports or Websets whose items are left out of this search's results.",
          })
          .exactOptional(),
        scope: z
          .array(
            z.object({
              source: z.enum(['import', 'webset']),
              id: z.string().min(1).meta({ description: 'The ID of the source to search.' }),
              relationship: z
                .object({
                  definition: z
                    .string()
                    .meta({
                      description:
                        'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
                    }),
                  limit: z.number().min(1).max(10),
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
          })
          .exactOptional(),
        recall: z
          .boolean()
          .meta({
            description:
              "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
          })
          .exactOptional(),
        behavior: WebsetSearchBehaviorSchema.exactOptional(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
      }),
    )
    .output(WebsetSearchSchema),
  getV0WebsetsWebsetSearchesId: oc
    .route({
      method: 'GET',
      path: '/v0/websets/{webset}/searches/{id}',
      tags: ['Searches'],
      summary: 'Get a Search',
      description: 'Gets a Search by id',
      successDescription: 'Search retrieved',
    })
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetSearchSchema),
  postV0WebsetsWebsetSearchesIdCancel: oc
    .route({
      method: 'POST',
      path: '/v0/websets/{webset}/searches/{id}/cancel',
      tags: ['Searches'],
      summary: 'Cancel a running Search',
      description:
        'Cancels a currently running Search.\n\nYou can cancel all searches at once by using the `websets/:webset/cancel` endpoint.',
      successDescription: 'Search canceled',
    })
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetSearchSchema),
  postV0WebsetsWebsetEnrichments: oc
    .route({
      method: 'POST',
      path: '/v0/websets/{webset}/enrichments',
      tags: ['Enrichments'],
      summary: 'Create an Enrichment',
      description: 'Create an Enrichment for a Webset.',
      successDescription: 'Enrichment created',
    })
    .input(
      z.object({
        webset: z.string(),
        description: z
          .string()
          .min(1)
          .max(5000)
          .meta({
            description:
              'Provide a description of the enrichment task you want to perform to each Webset Item.',
          }),
        format: WebsetEnrichmentFormatSchema.exactOptional(),
        options: z
          .array(z.object({ label: z.string().meta({ description: 'The label of the option' }) }))
          .min(1)
          .max(150)
          .meta({
            description:
              'When the format is options, the different options for the enrichment agent to choose from.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
      }),
    )
    .output(WebsetEnrichmentSchema),
  getV0WebsetsWebsetEnrichmentsId: oc
    .route({
      method: 'GET',
      path: '/v0/websets/{webset}/enrichments/{id}',
      tags: ['Enrichments'],
      summary: 'Get an Enrichment',
      description:
        'Returns an Enrichment configured on a Webset, including its status, description, format, and options.',
      successDescription: 'Enrichment',
    })
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetEnrichmentSchema),
  deleteV0WebsetsWebsetEnrichmentsId: oc
    .route({
      method: 'DELETE',
      path: '/v0/websets/{webset}/enrichments/{id}',
      tags: ['Enrichments'],
      summary: 'Delete an Enrichment',
      description:
        'When deleting an Enrichment, any running enrichments will be canceled and all existing `enrichment_result` generated by this Enrichment will no longer be available.',
      successDescription: 'Enrichment deleted',
    })
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetEnrichmentSchema),
  patchV0WebsetsWebsetEnrichmentsId: oc
    .route({
      method: 'PATCH',
      path: '/v0/websets/{webset}/enrichments/{id}',
      tags: ['Enrichments'],
      summary: 'Update an Enrichment',
      description: 'Update an Enrichment configuration for a Webset.',
    })
    .input(
      z.object({
        webset: z.string(),
        id: z.string(),
        description: z
          .string()
          .min(1)
          .max(5000)
          .meta({
            description:
              'Provide a description of the enrichment task you want to perform to each Webset Item.',
          })
          .exactOptional(),
        format: WebsetEnrichmentFormatSchema.exactOptional(),
        options: z
          .array(z.object({ label: z.string().meta({ description: 'The label of the option' }) }))
          .min(1)
          .max(150)
          .meta({
            description:
              'When the format is options, the different options for the enrichment agent to choose from.',
          })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .nullable()
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
      }),
    ),
  postV0WebsetsWebsetEnrichmentsIdCancel: oc
    .route({
      method: 'POST',
      path: '/v0/websets/{webset}/enrichments/{id}/cancel',
      tags: ['Enrichments'],
      summary: 'Cancel a running Enrichment',
      description:
        'All running enrichments will be canceled. You can not resume an Enrichment after it has been canceled.',
      successDescription: 'Enrichment cancelled',
    })
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetEnrichmentSchema),
  getV0WebsetsWebsetItemsId: oc
    .route({
      method: 'GET',
      path: '/v0/websets/{webset}/items/{id}',
      tags: ['Items'],
      summary: 'Get an Item',
      description: 'Returns a Webset Item.',
      successDescription: 'Webset Item',
    })
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetItemSchema),
  deleteV0WebsetsWebsetItemsId: oc
    .route({
      method: 'DELETE',
      path: '/v0/websets/{webset}/items/{id}',
      tags: ['Items'],
      summary: 'Delete an Item',
      description:
        'Deletes an Item from the Webset.\n\nThis will cancel any enrichment process for it.',
      successDescription: 'Webset Item deleted',
    })
    .input(z.object({ webset: z.string(), id: z.string() }))
    .output(WebsetItemSchema),
  getV0WebsetsWebsetItems: oc
    .route({
      method: 'GET',
      path: '/v0/websets/{webset}/items',
      tags: ['Items'],
      summary: 'List all Items for a Webset',
      description:
        'Returns a list of Webset Items.\n\nYou can paginate through the Items using the `cursor` parameter.',
      successDescription: 'Webset Items',
    })
    .input(
      z.object({
        webset: z.string(),
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        sourceId: z.string().exactOptional(),
      }),
    )
    .output(ListWebsetItemResponseSchema),
  postV0WebsetsPreview: oc
    .route({
      method: 'POST',
      path: '/v0/websets/preview',
      tags: ['Websets Preview'],
      summary: 'Preview a webset',
      description:
        'Returns how a search query will be interpreted before you create a Webset, including the detected entity, generated criteria, and suggested enrichments.',
      successDescription: 'Preview of the webset',
    })
    .input(z.object({ search: z.stringbool().exactOptional() }))
    .output(PreviewWebsetResponseSchema),
  getV0Monitors: oc
    .route({
      method: 'GET',
      path: '/v0/monitors',
      tags: ['Monitors'],
      summary: 'List Monitors',
      description: 'Lists all monitors for the Webset.',
      successDescription: 'List of monitors',
    })
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
        websetId: z.string().exactOptional(),
      }),
    )
    .output(ListMonitorsResponseSchema),
  postV0Monitors: oc
    .route({
      method: 'POST',
      path: '/v0/monitors',
      tags: ['Monitors'],
      summary: 'Create a Monitor',
      description:
        'Creates a Monitor that searches for new Items for a Webset on a `cron` schedule in the given `timezone`.',
      successStatus: 201,
      successDescription: 'Monitor created successfully',
    })
    .input(CreateMonitorParametersSchema)
    .output(MonitorSchema),
  getV0MonitorsId: oc
    .route({
      method: 'GET',
      path: '/v0/monitors/{id}',
      tags: ['Monitors'],
      summary: 'Get Monitor',
      description: 'Gets a specific monitor.',
      successDescription: 'Monitor details',
    })
    .input(z.object({ id: z.string() }))
    .output(MonitorSchema),
  deleteV0MonitorsId: oc
    .route({
      method: 'DELETE',
      path: '/v0/monitors/{id}',
      tags: ['Monitors'],
      summary: 'Delete Monitor',
      description: 'Deletes a monitor.',
      successDescription: 'Monitor deleted successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(MonitorSchema),
  patchV0MonitorsId: oc
    .route({
      method: 'PATCH',
      path: '/v0/monitors/{id}',
      tags: ['Monitors'],
      summary: 'Update Monitor',
      description: 'Updates a monitor configuration.',
      successDescription: 'Monitor updated successfully',
    })
    .input(
      z.object({
        id: z.string(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'The status of the monitor.' })
          .exactOptional(),
        cadence: MonitorCadenceSchema.exactOptional(),
        behavior: MonitorBehaviorSchema.exactOptional(),
      }),
    )
    .output(MonitorSchema),
  getV0MonitorsMonitorRuns: oc
    .route({
      method: 'GET',
      path: '/v0/monitors/{monitor}/runs',
      tags: ['Monitors Runs'],
      summary: 'List Monitor Runs',
      description: 'Lists all runs for the Monitor.',
      successDescription: 'List of monitor runs',
    })
    .input(z.object({ monitor: z.string() }))
    .output(ListMonitorRunsResponseSchema),
  getV0MonitorsMonitorRunsId: oc
    .route({
      method: 'GET',
      path: '/v0/monitors/{monitor}/runs/{id}',
      tags: ['Monitors Runs'],
      summary: 'Get Monitor Run',
      description: 'Gets a specific monitor run.',
      successDescription: 'Monitor run details',
    })
    .input(z.object({ monitor: z.string(), id: z.string() }))
    .output(MonitorRunSchema),
  getV0Imports: oc
    .route({
      method: 'GET',
      path: '/v0/imports',
      tags: ['Imports'],
      summary: 'List Imports',
      description: 'Lists all imports for the Webset.',
      successDescription: 'List of imports',
    })
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(ListImportsResponseSchema),
  postV0Imports: oc
    .route({
      method: 'POST',
      path: '/v0/imports',
      tags: ['Imports'],
      summary: 'Create an Import',
      description:
        'Creates an Import for your own data. Upload the file to the returned `uploadUrl` before `uploadValidUntil`, 1 hour after creation. Use an Import to enrich its records, to search within them with `scope`, or to leave them out of searches with `exclude`.',
      successStatus: 201,
      successDescription: 'Import created successfully',
    })
    .input(CreateImportParametersSchema)
    .output(CreateImportResponseSchema),
  getV0ImportsId: oc
    .route({
      method: 'GET',
      path: '/v0/imports/{id}',
      tags: ['Imports'],
      summary: 'Get Import',
      description: 'Gets a specific import.',
      successDescription: 'Import details',
    })
    .input(z.object({ id: z.string() }))
    .output(ImportSchema),
  deleteV0ImportsId: oc
    .route({
      method: 'DELETE',
      path: '/v0/imports/{id}',
      tags: ['Imports'],
      summary: 'Delete Import',
      description: 'Deletes a import.',
      successDescription: 'Import deleted successfully',
    })
    .input(z.object({ id: z.string() }))
    .output(ImportSchema),
  patchV0ImportsId: oc
    .route({
      method: 'PATCH',
      path: '/v0/imports/{id}',
      tags: ['Imports'],
      summary: 'Update Import',
      description: 'Updates a import configuration.',
      successDescription: 'Import updated successfully',
    })
    .input(
      z.object({
        id: z.string(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(ImportSchema),
  getV0Webhooks: oc
    .route({
      method: 'GET',
      path: '/v0/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhooks',
      description:
        'Returns the active Webhooks for your team.\n\nYou can paginate through the results using the `cursor` parameter.',
      successDescription: 'List of webhooks',
    })
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(ListWebhooksResponseSchema),
  postV0Webhooks: oc
    .route({
      method: 'POST',
      path: '/v0/webhooks',
      tags: ['Webhooks'],
      summary: 'Create a Webhook',
      description:
        'Creates a Webhook that delivers the selected events to your URL as they occur.\n\nThe response includes the signing `secret` used to verify deliveries; it is only returned on creation.',
      successDescription: 'Webhook',
    })
    .input(CreateWebhookParametersSchema)
    .output(WebhookSchema),
  getV0WebhooksId: oc
    .route({
      method: 'GET',
      path: '/v0/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Get a Webhook',
      description:
        'Returns a Webhook by id, including its status, subscribed events, target URL, and metadata. The signing `secret` is not returned.',
      successDescription: 'Webhook',
    })
    .input(z.object({ id: z.string() }))
    .output(WebhookSchema),
  deleteV0WebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/v0/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Delete a Webhook',
      description:
        'Deletes a Webhook. Its status becomes `inactive`, which stops future webhook deliveries to its URL.',
      successDescription: 'Webhook',
    })
    .input(z.object({ id: z.string() }))
    .output(WebhookSchema),
  patchV0WebhooksId: oc
    .route({
      method: 'PATCH',
      path: '/v0/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Update a Webhook',
      description:
        'Updates the target URL, subscribed events, or metadata of a Webhook. Omitted fields are left unchanged.',
      successDescription: 'Webhook',
    })
    .input(
      z.object({
        id: z.string(),
        events: z
          .array(EventTypeSchema)
          .min(1)
          .max(19)
          .meta({ description: 'The events to trigger the webhook' })
          .exactOptional(),
        url: z.url().meta({ description: 'The URL to send the webhook to' }).exactOptional(),
        metadata: z
          .record(z.string(), z.string().max(1000))
          .meta({ description: 'Set of key-value pairs you want to associate with this object.' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema),
  getV0WebhooksIdAttempts: oc
    .route({
      method: 'GET',
      path: '/v0/webhooks/{id}/attempts',
      tags: ['Webhooks Attempts'],
      summary: 'List webhook attempts',
      description: 'List all attempts made by a Webhook ordered in descending order.',
      successDescription: 'List of webhook attempts',
    })
    .input(
      z.object({
        id: z.string(),
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
        eventType: EventTypeSchema.exactOptional(),
        successful: z.stringbool().exactOptional(),
      }),
    )
    .output(ListWebhookAttemptsResponseSchema),
  getV0Events: oc
    .route({
      method: 'GET',
      path: '/v0/events',
      tags: ['Events'],
      summary: 'List all Events',
      description:
        'List all events that have occurred in the system.\n\nYou can paginate through the results using the `cursor` parameter.',
      successDescription: 'List of events',
    })
    .input(
      z.object({
        cursor: z.string().min(1).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(25)
          .exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'webset.created',
                'webset.deleted',
                'webset.paused',
                'webset.idle',
                'webset.search.created',
                'webset.search.canceled',
                'webset.search.completed',
                'webset.search.updated',
                'import.created',
                'import.completed',
                'webset.item.created',
                'webset.item.enriched',
                'monitor.created',
                'monitor.updated',
                'monitor.deleted',
                'monitor.run.created',
                'monitor.run.completed',
                'webset.export.created',
                'webset.export.completed',
              ]),
            ),
          )
          .exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ListEventsResponseSchema),
  getV0EventsId: oc
    .route({
      method: 'GET',
      path: '/v0/events/{id}',
      tags: ['Events'],
      summary: 'Get an Event',
      description:
        'Get a single Event by id.\n\nYou can subscribe to Events by creating a Webhook.',
    })
    .input(z.object({ id: z.string() }))
    .output(EventSchema),
}
