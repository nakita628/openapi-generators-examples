import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDirectConnectGatewaysRequestSchema,
  DescribeDirectConnectGatewaysResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeDirectConnectGatewaysRouter = t.router({
  postXAmzTargetOvertureServiceDescribeDirectConnectGateways: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDirectConnectGatewaysRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDirectConnectGatewaysResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
