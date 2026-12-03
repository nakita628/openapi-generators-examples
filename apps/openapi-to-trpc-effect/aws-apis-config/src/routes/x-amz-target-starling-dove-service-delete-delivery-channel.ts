import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDeliveryChannelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteDeliveryChannelRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteDeliveryChannel: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDeliveryChannelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
