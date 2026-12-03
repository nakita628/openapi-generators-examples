import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateServiceMetricsTaskRequestSchema,
  CustomerServiceMetricTaskCollectionSchema,
  ServiceMetricsTaskSchema,
} from '../components'

const t = initTRPC.create()

export const customerServiceMetricTaskRouter = t.router({
  getCustomerServiceMetricTask: t.procedure
    .input(
      z.object({
        date_range: z.string().exactOptional(),
        feed_type: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        look_back_days: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(CustomerServiceMetricTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomerServiceMetricTask: t.procedure
    .input(
      CreateServiceMetricsTaskRequestSchema.meta({
        description: 'Request payload containing version, feedType, and optional filterCriteria.',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomerServiceMetricTaskTaskId: t.procedure
    .input(z.object({ task_id: z.string() }))
    .output(ServiceMetricsTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
