import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutDeliveryChannelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutDeliveryChannelRouter = t.router({
  postXAmzTargetStarlingDoveServicePutDeliveryChannel: t.procedure
    .input(Schema.toStandardSchemaV1(PutDeliveryChannelRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
