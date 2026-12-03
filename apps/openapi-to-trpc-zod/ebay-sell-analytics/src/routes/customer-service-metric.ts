import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetCustomerServiceMetricResponseSchema } from '../components'

const t = initTRPC.create()

export const customerServiceMetricRouter = t.router({
  getCustomerServiceMetricCustomerServiceMetricTypeEvaluationType: t.procedure
    .input(
      z.object({
        customer_service_metric_type: z.string(),
        evaluation_marketplace_id: z.string(),
        evaluation_type: z.string(),
      }),
    )
    .output(GetCustomerServiceMetricResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
