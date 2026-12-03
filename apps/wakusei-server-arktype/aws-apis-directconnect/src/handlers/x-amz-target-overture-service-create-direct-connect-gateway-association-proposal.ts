import { os } from '@orpc/server'
import {
  CreateDirectConnectGatewayAssociationProposalRequestSchema,
  CreateDirectConnectGatewayAssociationProposalResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationProposal = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociationProposal',
    description:
      '<p>Creates a proposal to associate the specified virtual private gateway or transit gateway with the specified Direct Connect gateway.</p> <p>You can associate a Direct Connect gateway and virtual private gateway or transit gateway that is owned by any Amazon Web Services account. </p>',
    successDescription: 'Success',
  })
  .input(CreateDirectConnectGatewayAssociationProposalRequestSchema)
  .output(CreateDirectConnectGatewayAssociationProposalResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
