import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ElasticGpuIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeElasticGpusRouter = t.router({
  getActionDescribeElasticGpus: t.procedure
    .input(
      v.object({
        ElasticGpuId: v.optional(v.array(v.intersect([ElasticGpuIdSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeElasticGpus'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeElasticGpus: t.procedure
    .input(v.object({ Action: v.literal('DescribeElasticGpus'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
