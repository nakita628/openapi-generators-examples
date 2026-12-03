import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'status?': type("'active' | 'paused' | 'disabled'").describe('Filter monitors by status'),
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('Filter monitors by name (case-insensitive substring match)'),
        'metadata?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
            const out = Object.entries(data).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : data
          },
          type({ '[string]': 'string' }).describe(
            'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
          ),
        ),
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
    .input(type({ id: type('string').describe('The monitor ID') }))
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
    .input(type({ id: type('string').describe('The monitor ID') }))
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
      type({
        id: type('string').describe('The monitor ID'),
        'name?': type('string | null').describe('Update the monitor name'),
        'status?': type("'active' | 'paused'").describe(
          'Update the monitor status (can only set to `active` or `paused`)',
        ),
        'search?': type({
          'query?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('The query string for the search.'),
          'numResults?': type('number.integer >= 1 & number.integer <= 100').describe(
            'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
          ),
          'includeDomains?': type('string[]').describe('Restrict search results to these domains.'),
          'excludeDomains?': type('string[]').describe(
            'Exclude these domains from search results.',
          ),
          'contents?': SearchMonitorContentsSchema,
        }).describe('Partial search params to merge. All fields are optional for updates.'),
        'trigger?': type(
          type({
            'type?': type("'interval'").describe(
              'The type of trigger. Currently only `interval` is supported.',
            ),
            'period?': type('string').describe(
              'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
            ),
          }),
        )
          .or('null')
          .describe('Update the schedule. Set to null to remove the schedule.'),
        'outputSchema?': SearchMonitorOutputSchemaSchema,
        'metadata?': type(
          type({ '[string]': 'string' }).describe(
            'Caller-provided key-value metadata for your own tracking.',
          ),
        )
          .or('null')
          .describe(
            'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
          ),
        'webhook?': type({
          'url?': type('string.url').describe(
            'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
          ),
          'events?': type(
            "'monitor.created' | 'monitor.updated' | 'monitor.deleted' | 'monitor.run.created' | 'monitor.run.completed'",
          )
            .array()
            .describe('Which events to subscribe to. Defaults to all events if not specified.'),
        }).describe('Partial webhook params to merge. All fields are optional for updates.'),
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
    .input(type({ id: type('string').describe('The monitor ID') }))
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
      type({
        id: type('string').describe('The monitor ID'),
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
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
      type({
        id: type('string').describe('The monitor ID'),
        runId: type('string').describe('The run ID'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
        'cursor?': AgentRunIdSchema.describe(
          'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
        ),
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
    .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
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
    .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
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
    .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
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
    .input(type({ id: AgentRunIdSchema.describe('Agent run ID.') }))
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
      type({
        id: AgentRunIdSchema.describe('Agent run ID.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
        'cursor?': type('string').describe(
          'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
        ),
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
      type({
        'cursor?': type('string').describe('Pagination cursor from a previous response'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1')
          .describe(
            'Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound.',
          ),
        'status?': type("'completed'").describe(
          'Return only completed batches, ordered by expiry. Send it on every page request when paginating.',
        ),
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
    .input(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    )
    .output(BatchSchema),
  deleteBatchesId: oc
    .route({
      method: 'DELETE',
      path: '/batches/{id}',
      tags: ['Batches'],
      summary: 'Delete a batch',
      description: 'Soft-delete a batch in a terminal status.',
    })
    .input(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Batch ID.'),
      }),
    )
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
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100'),
        'search?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      type({
        id: type('string'),
        'expand?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'items'[]"),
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
      type({
        id: type('string'),
        'metadata?': type(
          type({
            '[string]': type('string').narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
          }),
        )
          .or('null')
          .describe('Set of key-value pairs you want to associate with this object.'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Optional name that appears anywhere the Webset is displayed.'),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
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
      type({
        webset: type('string'),
        count: type('number >= 1').describe(
          'Number of Items the Search will attempt to find.\n\nThe actual number of Items found may be less than this number depending on the query complexity.',
        ),
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe(
            'Natural language search query describing what you are looking for.\n\nBe specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.\n\nAny URLs provided will be crawled and used as additional context for the search.',
          ),
        'entity?': EntitySchema,
        'criteria?': type(type(CreateCriterionParametersSchema).array())
          .and(type('1 <= unknown[] <= 5'))
          .describe(
            'Criteria every Item is evaluated against. Generated from the query when omitted.',
          ),
        'maxPeoplePerCompany?': type('number.integer >= 1').describe(
          'Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company.',
        ),
        'exclude?': type(
          type({
            source: "'import' | 'webset'",
            id: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('The ID of the source to exclude.'),
          }),
        )
          .array()
          .describe("Imports or Websets whose items are left out of this search's results."),
        'scope?': type(
          type({
            source: "'import' | 'webset'",
            id: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('The ID of the source to search.'),
            'relationship?': type({
              definition: type('string').describe(
                'What the relationship of the entities you hope to find is relative to the entities contained in the provided source.',
              ),
              limit: 'number >= 1 & number <= 10',
            }),
          }),
        )
          .array()
          .describe(
            'Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset.',
          ),
        'recall?': type('boolean').describe(
          "Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field.",
        ),
        'behavior?': WebsetSearchBehaviorSchema,
        'metadata?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        }).describe('Set of key-value pairs you want to associate with this object.'),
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
    .input(type({ webset: type('string'), id: type('string') }))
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
    .input(type({ webset: type('string'), id: type('string') }))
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
      type({
        webset: type('string'),
        description: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe(
            'Provide a description of the enrichment task you want to perform to each Webset Item.',
          ),
        'format?': WebsetEnrichmentFormatSchema,
        'options?': type(
          type(type({ label: type('string').describe('The label of the option') })).array(),
        )
          .and(type('1 <= unknown[] <= 150'))
          .describe(
            'When the format is options, the different options for the enrichment agent to choose from.',
          ),
        'metadata?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        }).describe('Set of key-value pairs you want to associate with this object.'),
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
    .input(type({ webset: type('string'), id: type('string') }))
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
    .input(type({ webset: type('string'), id: type('string') }))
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
      type({
        webset: type('string'),
        id: type('string'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))
          .describe(
            'Provide a description of the enrichment task you want to perform to each Webset Item.',
          ),
        'format?': WebsetEnrichmentFormatSchema,
        'options?': type(
          type(type({ label: type('string').describe('The label of the option') })).array(),
        )
          .and(type('1 <= unknown[] <= 150'))
          .describe(
            'When the format is options, the different options for the enrichment agent to choose from.',
          ),
        'metadata?': type(
          type({
            '[string]': type('string').narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
          }),
        )
          .or('null')
          .describe('Set of key-value pairs you want to associate with this object.'),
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
    .input(type({ webset: type('string'), id: type('string') }))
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
    .input(type({ webset: type('string'), id: type('string') }))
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
    .input(type({ webset: type('string'), id: type('string') }))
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
      type({
        webset: type('string'),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'sourceId?': type('string'),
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
    .input(
      type({
        'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'websetId?': type('string'),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'metadata?': type({ '[string]': 'string' }),
        'status?': type("'enabled' | 'disabled'").describe('The status of the monitor.'),
        'cadence?': MonitorCadenceSchema,
        'behavior?': MonitorBehaviorSchema,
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
    .input(type({ monitor: type('string') }))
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
    .input(type({ monitor: type('string'), id: type('string') }))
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
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'metadata?': type({ '[string]': 'string' }),
        'title?': type('string'),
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
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'events?': type(type(EventTypeSchema).array())
          .and(type('1 <= unknown[] <= 19'))
          .describe('The events to trigger the webhook'),
        'url?': type('string.url').describe('The URL to send the webhook to'),
        'metadata?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
          ),
        }).describe('Set of key-value pairs you want to associate with this object.'),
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
      type({
        id: type('string'),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'eventType?': EventTypeSchema,
        'successful?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
    .input(type({ id: type('string') }))
    .output(EventSchema),
}
