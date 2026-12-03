import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchMonitorsRequestSchema,
  BatchMonitorsResponseSchema,
  CreateSearchMonitorParametersSchema,
  CreateSearchMonitorResponseSchema,
  ListSearchMonitorRunsResponseSchema,
  ListSearchMonitorsResponseSchema,
  SearchMonitorContentsSchema,
  SearchMonitorOutputSchemaSchema,
  SearchMonitorRunSchema,
  SearchMonitorSchema,
  TriggerSearchMonitorResponseSchema,
} from '../components'

export const getMonitors = os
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
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({ '[string]': 'string' }).describe(
          'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
        ),
      ),
    }),
  )
  .output(ListSearchMonitorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMonitors = os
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
  .output(CreateSearchMonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMonitorsBatch = os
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
  .output(BatchMonitorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMonitorsId = os
  .route({
    method: 'GET',
    path: '/monitors/{id}',
    tags: ['Monitors'],
    summary: 'Get a monitor',
    description: 'Retrieves a single monitor by its ID.',
    successDescription: 'The monitor',
  })
  .input(type({ id: type('string').describe('The monitor ID') }))
  .output(SearchMonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMonitorsId = os
  .route({
    method: 'DELETE',
    path: '/monitors/{id}',
    tags: ['Monitors'],
    summary: 'Delete a monitor',
    description: 'Deletes a monitor. This cannot be undone.',
    successDescription: 'The deleted monitor',
  })
  .input(type({ id: type('string').describe('The monitor ID') }))
  .output(SearchMonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMonitorsId = os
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
        'excludeDomains?': type('string[]').describe('Exclude these domains from search results.'),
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
  .output(SearchMonitorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMonitorsIdTrigger = os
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
  .output(TriggerSearchMonitorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMonitorsIdRuns = os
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
  .output(ListSearchMonitorRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMonitorsIdRunsRunId = os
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
  .output(SearchMonitorRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
