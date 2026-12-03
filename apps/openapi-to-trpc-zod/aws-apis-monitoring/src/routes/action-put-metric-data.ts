import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetricDatumSchema } from '../components'

const t = initTRPC.create()

export const ActionPutMetricDataRouter = t.router({
  getActionPutMetricData: t.procedure
    .input(
      z.object({
        Namespace: z
          .string()
          .regex(/[^:].*/)
          .min(1)
          .max(255),
        MetricData: z.array(MetricDatumSchema),
        Action: z.literal('PutMetricData'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutMetricData: t.procedure
    .input(z.object({ Action: z.literal('PutMetricData'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
