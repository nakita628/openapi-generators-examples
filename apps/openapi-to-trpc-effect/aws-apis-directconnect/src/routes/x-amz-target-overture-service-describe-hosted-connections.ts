import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionsSchema, DescribeHostedConnectionsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeHostedConnectionsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeHostedConnections: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHostedConnectionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
