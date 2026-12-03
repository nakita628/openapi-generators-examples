import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLagRequestSchema, LagSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteLagRouter = t.router({
  postXAmzTargetOvertureServiceDeleteLag: t.procedure
    .input(DeleteLagRequestSchema)
    .output(LagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
