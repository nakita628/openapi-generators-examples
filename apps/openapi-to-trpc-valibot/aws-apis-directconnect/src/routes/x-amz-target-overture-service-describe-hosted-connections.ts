import { initTRPC, TRPCError } from '@trpc/server'
import { ConnectionsSchema, DescribeHostedConnectionsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeHostedConnectionsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeHostedConnections: t.procedure
    .input(DescribeHostedConnectionsRequestSchema)
    .output(ConnectionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
