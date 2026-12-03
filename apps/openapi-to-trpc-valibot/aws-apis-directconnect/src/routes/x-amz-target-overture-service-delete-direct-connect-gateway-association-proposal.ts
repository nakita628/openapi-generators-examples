import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDirectConnectGatewayAssociationProposalRequestSchema,
  DeleteDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposalRouter =
  t.router({
    postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposal: t.procedure
      .input(DeleteDirectConnectGatewayAssociationProposalRequestSchema)
      .output(DeleteDirectConnectGatewayAssociationProposalResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
