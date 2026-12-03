import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateUsageLimitRouter = t.router({
  getActionCreateUsageLimit: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        FeatureType: v.picklist(['spectrum', 'concurrency-scaling', 'cross-region-datasharing']),
        LimitType: v.picklist(['time', 'data-scanned']),
        Amount: v.pipe(v.number(), v.integer()),
        Period: v.optional(v.picklist(['daily', 'weekly', 'monthly'])),
        BreachAction: v.optional(v.picklist(['log', 'emit-metric', 'disable'])),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateUsageLimit'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateUsageLimit: t.procedure
    .input(v.object({ Action: v.literal('CreateUsageLimit'), Version: v.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
