import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateMetricAttributionRequestSchema,
  UpdateMetricAttributionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeUpdateMetricAttributionRouter = t.router({
  postXAmzTargetAmazonPersonalizeUpdateMetricAttribution: t.procedure
    .input(UpdateMetricAttributionRequestSchema)
    .output(UpdateMetricAttributionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
