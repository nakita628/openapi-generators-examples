import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RollupGetJobsRollupJobSchema,
  RollupGetRollupCapsRollupCapabilitiesSchema,
  RollupTypesFieldMetricSchema,
  RollupTypesGroupingsSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesHttpHeadersSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesTaskFailureSchema,
} from '../components'

const t = initTRPC.create()

export const rollupRouter = t.router({
  getRollupJobId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(v.object({ jobs: v.array(RollupGetJobsRollupJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRollupJobId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        cron: v.pipe(
          v.string(),
          v.description(
            'A cron string which defines the intervals when the rollup job should be executed. When the interval\ntriggers, the indexer attempts to rollup the data in the index pattern. The cron pattern is unrelated\nto the time interval of the data being rolled up. For example, you may wish to create hourly rollups\nof your document but to only run the indexer on a daily basis at midnight, as defined by the cron. The\ncron pattern is defined just like a Watcher cron schedule.',
          ),
        ),
        groups: v.pipe(
          RollupTypesGroupingsSchema,
          v.description(
            'Defines the grouping fields and aggregations that are defined for this rollup job. These fields will then be\navailable later for aggregating into buckets. These aggs and fields can be used in any combination. Think of\nthe groups configuration as defining a set of tools that can later be used in aggregations to partition the\ndata. Unlike raw data, we have to think ahead to which fields and aggregations might be used. Rollups provide\nenough flexibility that you simply need to determine which fields are needed, not in what order they are needed.',
          ),
        ),
        index_pattern: v.pipe(
          v.string(),
          v.description(
            'The index or index pattern to roll up. Supports wildcard-style patterns (`logstash-*`). The job attempts to\nrollup the entire index or index-pattern.',
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(RollupTypesFieldMetricSchema),
            v.description(
              'Defines the metrics to collect for each grouping tuple. By default, only the doc_counts are collected for each\ngroup. To make rollup useful, you will often add metrics like averages, mins, maxes, etc. Metrics are defined\non a per-field basis and for each field you configure which metric should be collected.',
            ),
          ),
        ),
        page_size: v.pipe(
          v.number(),
          v.description(
            'The number of bucket results that are processed on each iteration of the rollup indexer. A larger value tends\nto execute faster, but requires more memory during processing. This value has no effect on how the data is\nrolled up; it is merely used for tweaking the speed or memory cost of the indexer.',
          ),
        ),
        rollup_index: v.pipe(
          TypesIndexNameSchema,
          v.description(
            'The index that contains the rollup results. The index can be shared with other rollup jobs. The data is stored so that it doesn’t interfere with unrelated jobs.',
          ),
        ),
        timeout: v.pipe(
          v.optional(TypesDurationSchema, '20s'),
          v.description('Time to wait for the request to complete.'),
        ),
        headers: v.optional(TypesHttpHeadersSchema),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRollupJobId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(
      v.object({
        acknowledged: v.boolean(),
        task_failures: v.optional(v.array(TypesTaskFailureSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRollupJob: t.procedure
    .output(v.object({ jobs: v.array(RollupGetJobsRollupJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRollupDataId: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(v.record(v.string(), RollupGetRollupCapsRollupCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRollupData: t.procedure
    .output(v.record(v.string(), RollupGetRollupCapsRollupCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRollupJobIdStart: t.procedure
    .input(v.object({ id: TypesIdSchema }))
    .output(v.object({ started: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRollupJobIdStop: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ stopped: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
