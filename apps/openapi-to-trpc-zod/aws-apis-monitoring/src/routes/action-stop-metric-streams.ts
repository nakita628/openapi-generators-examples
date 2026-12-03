import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetricStreamNameSchema } from '../components'

const t = initTRPC.create()

export const ActionStopMetricStreamsRouter = t.router({
  getActionStopMetricStreams: t.procedure
    .input(
      z.object({
        Names: z.array(MetricStreamNameSchema),
        Action: z.literal('StopMetricStreams'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopMetricStreams: t.procedure
    .input(z.object({ Action: z.literal('StopMetricStreams'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
