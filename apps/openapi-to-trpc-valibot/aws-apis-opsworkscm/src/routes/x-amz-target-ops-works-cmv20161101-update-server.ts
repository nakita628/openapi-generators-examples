import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateServerRequestSchema, UpdateServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101UpdateServerRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101UpdateServer: t.procedure
    .input(UpdateServerRequestSchema)
    .output(UpdateServerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
