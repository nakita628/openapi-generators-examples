import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDirectConnectGatewayAssociationsRequestSchema,
  DescribeDirectConnectGatewayAssociationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationsRouter = t.router({
  postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociations: t.procedure
    .input(DescribeDirectConnectGatewayAssociationsRequestSchema)
    .output(DescribeDirectConnectGatewayAssociationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
