import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['active', 'paused', 'disabled']).annotate({
              description: 'Filter monitors by status',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Pagination cursor from a previous response' }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Number of results per page' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({
              description: 'Filter monitors by name (case-insensitive substring match)',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSearchMonitorsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitors: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSearchMonitorParametersSchema))
    .output(Schema.toStandardSchemaV1(CreateSearchMonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchMonitorsRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchMonitorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The monitor ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchMonitorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMonitorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The monitor ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchMonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMonitorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The monitor ID' }),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Update the monitor name',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'paused']).annotate({
              description: 'Update the monitor status (can only set to `active` or `paused`)',
            }),
          ),
          search: Schema.Struct({
            query: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The query string for the search.' }),
            ),
            numResults: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
              .annotate({
                description:
                  'Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact sales (hello@exa.ai) to discuss higher limits.',
              }),
            includeDomains: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Restrict search results to these domains.',
              }),
            ),
            excludeDomains: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Exclude these domains from search results.',
              }),
            ),
            contents: Schema.optionalKey(SearchMonitorContentsSchema),
          }).annotate({
            description: 'Partial search params to merge. All fields are optional for updates.',
          }),
          trigger: Schema.Union([
            Schema.Struct({
              type: Schema.Literal('interval')
                .pipe(Schema.withDecodingDefault(Effect.succeed('interval')))
                .annotate({
                  description: 'The type of trigger. Currently only `interval` is supported.',
                }),
              period: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour.',
                }),
              ),
            }),
            Schema.Null,
          ]).annotate({ description: 'Update the schedule. Set to null to remove the schedule.' }),
          outputSchema: Schema.optionalKey(SearchMonitorOutputSchemaSchema),
          metadata: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, Schema.String).annotate({
                description: 'Caller-provided key-value metadata for your own tracking.',
              }),
              Schema.Null,
            ]).annotate({
              description:
                'Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack.',
            }),
          ),
          webhook: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'The HTTPS URL to receive webhook events. Must not point to localhost or private IP ranges.',
                }),
              ),
              events: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
                    'monitor.created',
                    'monitor.updated',
                    'monitor.deleted',
                    'monitor.run.created',
                    'monitor.run.completed',
                  ]),
                ).annotate({
                  description:
                    'Which events to subscribe to. Defaults to all events if not specified.',
                }),
              ),
            }).annotate({
              description: 'Partial webhook params to merge. All fields are optional for updates.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchMonitorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMonitorsIdTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ description: 'The monitor ID' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerSearchMonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The monitor ID' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Pagination cursor from a previous response' }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Number of results per page' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSearchMonitorRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMonitorsIdRunsRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The monitor ID' }),
          runId: Schema.String.annotate({ description: 'The run ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchMonitorRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
