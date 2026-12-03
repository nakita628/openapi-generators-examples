import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetricDatumSchema } from '../components'

const t = initTRPC.create()

export const ActionPutMetricDataRouter = t.router({
  getActionPutMetricData: t.procedure
    .input(
      v.object({
        Namespace: v.pipe(v.string(), v.regex(/[^:].*/), v.minCodePoints(1), v.maxCodePoints(255)),
        MetricData: v.array(MetricDatumSchema),
        Action: v.literal('PutMetricData'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricData: t.procedure
    .input(v.object({ Action: v.literal('PutMetricData'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
