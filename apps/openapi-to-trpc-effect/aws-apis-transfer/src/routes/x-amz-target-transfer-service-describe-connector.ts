import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeConnectorRequestSchema, DescribeConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDescribeConnectorRouter = t.router({
  postXAmzTargetTransferServiceDescribeConnector: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
