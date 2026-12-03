import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptDirectConnectGatewayAssociationProposalRequestSchema,
  AcceptDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposalRouter =
  t.router({
    postXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposal: t.procedure
      .input(Schema.toStandardSchemaV1(AcceptDirectConnectGatewayAssociationProposalRequestSchema))
      .output(Schema.toStandardSchemaV1(AcceptDirectConnectGatewayAssociationProposalResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
