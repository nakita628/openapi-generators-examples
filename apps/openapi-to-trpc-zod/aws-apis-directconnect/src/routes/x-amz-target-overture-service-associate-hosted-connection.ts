import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateHostedConnectionRequestSchema, ConnectionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAssociateHostedConnectionRouter = t.router({
  postXAmzTargetOvertureServiceAssociateHostedConnection: t.procedure
    .input(AssociateHostedConnectionRequestSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
