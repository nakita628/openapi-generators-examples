import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDeliveryChannelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteDeliveryChannelRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteDeliveryChannel: t.procedure
    .input(DeleteDeliveryChannelRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
