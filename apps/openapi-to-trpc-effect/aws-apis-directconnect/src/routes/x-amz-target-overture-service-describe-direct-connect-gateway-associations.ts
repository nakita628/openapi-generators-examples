import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDirectConnectGatewayAssociationsRequestSchema,
  DescribeDirectConnectGatewayAssociationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociations: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDirectConnectGatewayAssociationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDirectConnectGatewayAssociationsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
