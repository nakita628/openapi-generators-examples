import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDisableMetricsCollectionRouter = t.router({
  getActionDisableMetricsCollection: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        Metrics: z.array(XmlStringMaxLen255Schema).exactOptional(),
        Action: z.literal('DisableMetricsCollection'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableMetricsCollection: t.procedure
    .input(
      z.object({ Action: z.literal('DisableMetricsCollection'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
