import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCustomerServiceMetricResponseSchema } from '../components'

const t = initTRPC.create()

export const customerServiceMetricRouter = t.router({
  getCustomerServiceMetricCustomerServiceMetricTypeEvaluationType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_service_metric_type: Schema.String,
          evaluation_marketplace_id: Schema.String,
          evaluation_type: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCustomerServiceMetricResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
