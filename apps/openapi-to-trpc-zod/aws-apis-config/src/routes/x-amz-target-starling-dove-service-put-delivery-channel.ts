import { initTRPC, TRPCError } from '@trpc/server'
import { PutDeliveryChannelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutDeliveryChannelRouter = t.router({
  postXAmzTargetStarlingDoveServicePutDeliveryChannel: t.procedure
    .input(PutDeliveryChannelRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
