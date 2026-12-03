import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateNodeRequestSchema, AssociateNodeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101AssociateNodeRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101AssociateNode: t.procedure
    .input(AssociateNodeRequestSchema)
    .output(AssociateNodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
