import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteServerRequestSchema, DeleteServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DeleteServerRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DeleteServer: t.procedure
    .input(DeleteServerRequestSchema)
    .output(DeleteServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
