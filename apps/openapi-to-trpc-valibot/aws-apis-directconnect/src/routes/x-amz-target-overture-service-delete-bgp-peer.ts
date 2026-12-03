import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBGPPeerRequestSchema, DeleteBGPPeerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteBGPPeerRouter = t.router({
  postXAmzTargetOvertureServiceDeleteBGPPeer: t.procedure
    .input(DeleteBGPPeerRequestSchema)
    .output(DeleteBGPPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
