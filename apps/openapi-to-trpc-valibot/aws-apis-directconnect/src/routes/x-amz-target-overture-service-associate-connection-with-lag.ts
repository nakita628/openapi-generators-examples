import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateConnectionWithLagRequestSchema, ConnectionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAssociateConnectionWithLagRouter = t.router({
  postXAmzTargetOvertureServiceAssociateConnectionWithLag: t.procedure
    .input(AssociateConnectionWithLagRequestSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
