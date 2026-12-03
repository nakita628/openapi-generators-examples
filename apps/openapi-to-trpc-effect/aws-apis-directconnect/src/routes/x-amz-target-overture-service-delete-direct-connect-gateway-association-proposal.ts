import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDirectConnectGatewayAssociationProposalRequestSchema,
  DeleteDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalRouter =
  t.router({
    postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposal: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteDirectConnectGatewayAssociationProposalRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteDirectConnectGatewayAssociationProposalResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
