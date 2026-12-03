import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDirectConnectGatewayAssociationProposalsRequestSchema,
  DescribeDirectConnectGatewayAssociationProposalsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsRouter =
  t.router({
    postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposals: t.procedure
      .input(DescribeDirectConnectGatewayAssociationProposalsRequestSchema)
      .output(DescribeDirectConnectGatewayAssociationProposalsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
