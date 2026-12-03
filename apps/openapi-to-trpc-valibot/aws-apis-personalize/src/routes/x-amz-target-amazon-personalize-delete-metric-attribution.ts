import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteMetricAttributionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteMetricAttributionRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteMetricAttribution: t.procedure
    .input(DeleteMetricAttributionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
