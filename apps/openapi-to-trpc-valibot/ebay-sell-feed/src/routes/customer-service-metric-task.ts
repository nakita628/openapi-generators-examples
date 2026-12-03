import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateServiceMetricsTaskRequestSchema,
  CustomerServiceMetricTaskCollectionSchema,
  ServiceMetricsTaskSchema,
} from '../components'

const t = initTRPC.create()

export const customerServiceMetricTaskRouter = t.router({
  getCustomerServiceMetricTask: t.procedure
    .input(
      v.partial(
        v.object({
          date_range: v.string(),
          feed_type: v.string(),
          limit: v.string(),
          look_back_days: v.string(),
          offset: v.string(),
        }),
      ),
    )
    .output(CustomerServiceMetricTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomerServiceMetricTask: t.procedure
    .input(
      v.pipe(
        CreateServiceMetricsTaskRequestSchema,
        v.description('Request payload containing version, feedType, and optional filterCriteria.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomerServiceMetricTaskTaskId: t.procedure
    .input(v.object({ task_id: v.string() }))
    .output(ServiceMetricsTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
