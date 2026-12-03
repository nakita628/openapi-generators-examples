import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBGPPeerRequestSchema, CreateBGPPeerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateBGPPeerRouter = t.router({
  postXAmzTargetOvertureServiceCreateBGPPeer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBGPPeerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBGPPeerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
