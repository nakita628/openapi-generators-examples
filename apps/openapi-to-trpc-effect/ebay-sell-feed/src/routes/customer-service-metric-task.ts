import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateServiceMetricsTaskRequestSchema,
  CustomerServiceMetricTaskCollectionSchema,
  ServiceMetricsTaskSchema,
} from '../components'

const t = initTRPC.create()

export const customerServiceMetricTaskRouter = t.router({
  getCustomerServiceMetricTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_range: Schema.optionalKey(Schema.String),
          feed_type: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          look_back_days: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomerServiceMetricTaskCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomerServiceMetricTask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateServiceMetricsTaskRequestSchema.annotate({
          description: 'Request payload containing version, feedType, and optional filterCriteria.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomerServiceMetricTaskTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ServiceMetricsTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
