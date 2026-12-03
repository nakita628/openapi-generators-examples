import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateMetricAttributionRequestSchema,
  CreateMetricAttributionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateMetricAttributionRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateMetricAttribution: t.procedure
    .input(CreateMetricAttributionRequestSchema)
    .output(CreateMetricAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
