import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBGPPeerRequestSchema, DeleteBGPPeerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteBGPPeerRouter = t.router({
  postXAmzTargetOvertureServiceDeleteBGPPeer: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBGPPeerRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBGPPeerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
