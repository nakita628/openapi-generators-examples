import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectionSchema, DisassociateConnectionFromLagRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDisassociateConnectionFromLagRouter = t.router({
  postXAmzTargetOvertureServiceDisassociateConnectionFromLag: t.procedure
    .input(DisassociateConnectionFromLagRequestSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
