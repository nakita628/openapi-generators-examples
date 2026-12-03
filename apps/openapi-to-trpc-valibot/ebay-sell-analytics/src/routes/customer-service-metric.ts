import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetCustomerServiceMetricResponseSchema } from '../components'

const t = initTRPC.create()

export const customerServiceMetricRouter = t.router({
  getCustomerServiceMetricCustomerServiceMetricTypeEvaluationType: t.procedure
    .input(
      v.object({
        customer_service_metric_type: v.string(),
        evaluation_marketplace_id: v.string(),
        evaluation_type: v.string(),
      }),
    )
    .output(GetCustomerServiceMetricResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
