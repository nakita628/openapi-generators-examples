import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDirectConnectGatewayAssociationProposalRequestSchema,
  CreateDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposalRouter =
  t.router({
    postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposal: t.procedure
      .input(CreateDirectConnectGatewayAssociationProposalRequestSchema)
      .output(CreateDirectConnectGatewayAssociationProposalResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
