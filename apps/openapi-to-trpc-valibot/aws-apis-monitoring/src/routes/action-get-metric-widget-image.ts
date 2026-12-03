import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetMetricWidgetImageRouter = t.router({
  getActionGetMetricWidgetImage: t.procedure
    .input(
      v.object({
        MetricWidget: v.string(),
        OutputFormat: v.optional(v.string()),
        Action: v.literal('GetMetricWidgetImage'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMetricWidgetImage: t.procedure
    .input(
      v.object({ Action: v.literal('GetMetricWidgetImage'), Version: v.literal('2010-08-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
