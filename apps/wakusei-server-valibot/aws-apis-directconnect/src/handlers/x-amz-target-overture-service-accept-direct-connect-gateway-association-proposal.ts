import { os } from '@orpc/server'
import {
  AcceptDirectConnectGatewayAssociationProposalRequestSchema,
  AcceptDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceAcceptDirectConnectGatewayAssociationProposal = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.AcceptDirectConnectGatewayAssociationProposal',
    description:
      'Accepts a proposal request to attach a virtual private gateway or transit gateway to a Direct Connect gateway.',
    successDescription: 'Success',
  })
  .input(AcceptDirectConnectGatewayAssociationProposalRequestSchema)
  .output(AcceptDirectConnectGatewayAssociationProposalResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
