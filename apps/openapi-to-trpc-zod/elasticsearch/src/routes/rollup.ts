import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: TypesIdSchema }))
    .output(z.object({ jobs: z.array(RollupGetJobsRollupJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRollupJobId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        cron: z
          .string()
          .meta({
            description:
              'A cron string which defines the intervals when the rollup job should be executed. When the interval\ntriggers, the indexer attempts to rollup the data in the index pattern. The cron pattern is unrelated\nto the time interval of the data being rolled up. For example, you may wish to create hourly rollups\nof your document but to only run the indexer on a daily basis at midnight, as defined by the cron. The\ncron pattern is defined just like a Watcher cron schedule.',
          }),
        groups: RollupTypesGroupingsSchema.meta({
          description:
            'Defines the grouping fields and aggregations that are defined for this rollup job. These fields will then be\navailable later for aggregating into buckets. These aggs and fields can be used in any combination. Think of\nthe groups configuration as defining a set of tools that can later be used in aggregations to partition the\ndata. Unlike raw data, we have to think ahead to which fields and aggregations might be used. Rollups provide\nenough flexibility that you simply need to determine which fields are needed, not in what order they are needed.',
        }),
        index_pattern: z
          .string()
          .meta({
            description:
              'The index or index pattern to roll up. Supports wildcard-style patterns (`logstash-*`). The job attempts to\nrollup the entire index or index-pattern.',
          }),
        metrics: z
          .array(RollupTypesFieldMetricSchema)
          .meta({
            description:
              'Defines the metrics to collect for each grouping tuple. By default, only the doc_counts are collected for each\ngroup. To make rollup useful, you will often add metrics like averages, mins, maxes, etc. Metrics are defined\non a per-field basis and for each field you configure which metric should be collected.',
          })
          .exactOptional(),
        page_size: z
          .number()
          .meta({
            description:
              'The number of bucket results that are processed on each iteration of the rollup indexer. A larger value tends\nto execute faster, but requires more memory during processing. This value has no effect on how the data is\nrolled up; it is merely used for tweaking the speed or memory cost of the indexer.',
          }),
        rollup_index: TypesIndexNameSchema.meta({
          description:
            'The index that contains the rollup results. The index can be shared with other rollup jobs. The data is stored so that it doesn’t interfere with unrelated jobs.',
        }),
        timeout: TypesDurationSchema.default('20s')
          .meta({ description: 'Time to wait for the request to complete.' })
          .exactOptional(),
        headers: TypesHttpHeadersSchema.exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRollupJobId: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(
      z.object({
        acknowledged: z.boolean(),
        task_failures: z.array(TypesTaskFailureSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRollupJob: t.procedure
    .output(z.object({ jobs: z.array(RollupGetJobsRollupJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRollupDataId: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(z.record(z.string(), RollupGetRollupCapsRollupCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRollupData: t.procedure
    .output(z.record(z.string(), RollupGetRollupCapsRollupCapabilitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRollupJobIdStart: t.procedure
    .input(z.object({ id: TypesIdSchema }))
    .output(z.object({ started: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRollupJobIdStop: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ stopped: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
