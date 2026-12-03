import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionGetMetricWidgetImageRouter = t.router({
  getActionGetMetricWidgetImage: t.procedure
    .input(
      z.object({
        MetricWidget: z.string(),
        OutputFormat: z.string().exactOptional(),
        Action: z.literal('GetMetricWidgetImage'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMetricWidgetImage: t.procedure
    .input(
      z.object({ Action: z.literal('GetMetricWidgetImage'), Version: z.literal('2010-08-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
