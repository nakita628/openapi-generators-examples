import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDirectConnectGatewayAssociationProposalRequestSchema,
  CreateDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalRouter =
  t.router({
    postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposal: t.procedure
      .input(Schema.toStandardSchemaV1(CreateDirectConnectGatewayAssociationProposalRequestSchema))
      .output(Schema.toStandardSchemaV1(CreateDirectConnectGatewayAssociationProposalResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
