import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const monitorsRouter = t.router({
  getMonitors: t.procedure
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
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
          v.description('Number of results per page'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(250)),
            v.description('Filter monitors by name (case-insensitive substring match)'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
            ),
          ),
        ),
      }),
    )
    .output(ListSearchMonitorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitors: t.procedure
    .input(CreateSearchMonitorParametersSchema)
    .output(CreateSearchMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsBatch: t.procedure
    .input(BatchMonitorsRequestSchema)
    .output(BatchMonitorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) }))
    .output(SearchMonitorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) }))
    .output(SearchMonitorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMonitorsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsIdTrigger: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('The monitor ID')) }))
    .output(TriggerSearchMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsIdRuns: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The monitor ID')),
        cursor: v.optional(
          v.pipe(v.string(), v.description('Pagination cursor from a previous response')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
          v.description('Number of results per page'),
        ),
      }),
    )
    .output(ListSearchMonitorRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsIdRunsRunId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('The monitor ID')),
        runId: v.pipe(v.string(), v.description('The run ID')),
      }),
    )
    .output(SearchMonitorRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
