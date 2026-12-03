import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectionsSchema, DescribeConnectionsOnInterconnectRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeConnectionsOnInterconnectRouter = t.router({
  postXAmzTargetOvertureServiceDescribeConnectionsOnInterconnect: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConnectionsOnInterconnectRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
