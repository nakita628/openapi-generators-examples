import { os } from '@orpc/server'
import {
  DeleteDirectConnectGatewayAssociationProposalRequestSchema,
  DeleteDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationProposal = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociationProposal',
    description:
      'Deletes the association proposal request between the specified Direct Connect gateway and virtual private gateway or transit gateway.',
    successDescription: 'Success',
  })
  .input(DeleteDirectConnectGatewayAssociationProposalRequestSchema)
  .output(DeleteDirectConnectGatewayAssociationProposalResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
