import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetricStreamNameSchema } from '../components'

const t = initTRPC.create()

export const ActionStopMetricStreamsRouter = t.router({
  getActionStopMetricStreams: t.procedure
    .input(
      v.object({
        Names: v.array(MetricStreamNameSchema),
        Action: v.literal('StopMetricStreams'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopMetricStreams: t.procedure
    .input(v.object({ Action: v.literal('StopMetricStreams'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
