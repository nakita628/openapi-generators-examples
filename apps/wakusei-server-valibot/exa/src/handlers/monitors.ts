import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'paused', 'disabled']),
          v.description('Filter monitors by status'),
        ),
      ),
      cursor: v.optional(
        v.pipe(v.string(), v.description('Pagination cursor from a previous response')),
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
          v.description('Number of results per page'),
          v.metadata({ default: 50 }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(250)),
          v.description('Filter monitors by name (case-insensitive substring match)'),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
            const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : input
          }),
          v.record(v.string(), v.string()),
          v.description(
            'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
          ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('The monitor ID')),
      name: v.optional(
        v.pipe(v.union([v.string(), v.null()]), v.description('Update the monitor name')),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['active', 'paused']),
          v.description('Update the monitor status (can only set to `active` or `paused`)'),
        ),
      ),
      search: v.optional(
        v.pipe(
          v.object({
            query: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('The query string for the search.'),
              ),
            ),
            numResults: v.pipe(
              v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
              v.description(
                'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
              ),
            ),
            includeDomains: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('Restrict search results to these domains.'),
              ),
            ),
            excludeDomains: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('Exclude these domains from search results.'),
              ),
            ),
            contents: v.optional(SearchMonitorContentsSchema),
          }),
          v.description('Partial search params to merge. All fields are optional for updates.'),
        ),
      ),
      trigger: v.optional(
        v.pipe(
          v.union([
            v.object({
              type: v.pipe(
                v.optional(v.literal('interval'), 'interval'),
                v.description('The type of trigger. Currently only `interval` is supported.'),
              ),
              period: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
                  ),
                ),
              ),
            }),
            v.null(),
          ]),
          v.description('Update the schedule. Set to null to remove the schedule.'),
        ),
      ),
      outputSchema: v.optional(SearchMonitorOutputSchemaSchema),
      metadata: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Caller-provided key-value metadata for your own tracking.'),
            ),
            v.null(),
          ]),
          v.description(
            'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
          ),
        ),
      ),
      webhook: v.optional(
        v.pipe(
          v.partial(
            v.object({
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
                ),
              ),
              events: v.pipe(
                v.array(
                  v.picklist([
                    'monitor.created',
                    'monitor.updated',
                    'monitor.deleted',
                    'monitor.run.created',
                    'monitor.run.completed',
                  ]),
                ),
                v.description(
                  'Which events to subscribe to. Defaults to all events if not specified.',
                ),
              ),
            }),
          ),
          v.description('Partial webhook params to merge. All fields are optional for updates.'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('The monitor ID')),
      cursor: v.optional(
        v.pipe(v.string(), v.description('Pagination cursor from a previous response')),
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
          v.description('Number of results per page'),
          v.metadata({ default: 50 }),
        ),
      ),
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
    v.object({
      id: v.pipe(v.string(), v.description('The monitor ID')),
      runId: v.pipe(v.string(), v.description('The run ID')),
    }),
  )
  .output(SearchMonitorRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
