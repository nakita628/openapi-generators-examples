import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionEnableMetricsCollectionRouter = t.router({
  getActionEnableMetricsCollection: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        Metrics: z.array(XmlStringMaxLen255Schema).exactOptional(),
        Granularity: z.string().min(1).max(255),
        Action: z.literal('EnableMetricsCollection'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableMetricsCollection: t.procedure
    .input(
      z.object({ Action: z.literal('EnableMetricsCollection'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
