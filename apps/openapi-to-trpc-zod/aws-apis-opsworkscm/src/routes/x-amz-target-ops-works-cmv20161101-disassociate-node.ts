import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateNodeRequestSchema, DisassociateNodeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DisassociateNodeRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DisassociateNode: t.procedure
    .input(DisassociateNodeRequestSchema)
    .output(DisassociateNodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
