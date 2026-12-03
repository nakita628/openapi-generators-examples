import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionEnableMetricsCollectionRouter = t.router({
  getActionEnableMetricsCollection: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Metrics: v.optional(v.array(XmlStringMaxLen255Schema)),
        Granularity: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Action: v.literal('EnableMetricsCollection'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableMetricsCollection: t.procedure
    .input(
      v.object({ Action: v.literal('EnableMetricsCollection'), Version: v.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
