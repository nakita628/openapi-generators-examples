import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionsSchema, DescribeConnectionsRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeConnectionsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeConnections: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConnectionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
