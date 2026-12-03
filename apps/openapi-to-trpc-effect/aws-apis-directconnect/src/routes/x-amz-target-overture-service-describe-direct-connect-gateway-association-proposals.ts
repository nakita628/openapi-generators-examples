import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDirectConnectGatewayAssociationProposalsRequestSchema,
  DescribeDirectConnectGatewayAssociationProposalsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposalsRouter =
  t.router({
    postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposals: t.procedure
      .input(
        Schema.toStandardSchemaV1(DescribeDirectConnectGatewayAssociationProposalsRequestSchema),
      )
      .output(
        Schema.toStandardSchemaV1(DescribeDirectConnectGatewayAssociationProposalsResultSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
