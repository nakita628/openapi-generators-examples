import { initTRPC, TRPCError } from '@trpc/server'
import { AllocateHostedConnectionRequestSchema, ConnectionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAllocateHostedConnectionRouter = t.router({
  postXAmzTargetOvertureServiceAllocateHostedConnection: t.procedure
    .input(AllocateHostedConnectionRequestSchema)
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
