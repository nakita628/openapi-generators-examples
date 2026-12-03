import { initTRPC, TRPCError } from '@trpc/server'
import { LagSchema, UpdateLagRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateLagRouter = t.router({
  postXAmzTargetOvertureServiceUpdateLag: t.procedure
    .input(UpdateLagRequestSchema)
    .output(LagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
