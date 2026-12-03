import { os } from '@orpc/server'
import {
  DescribeDirectConnectGatewayAssociationProposalsRequestSchema,
  DescribeDirectConnectGatewayAssociationProposalsResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDescribeDirectConnectGatewayAssociationProposals = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeDirectConnectGatewayAssociationProposals',
    description:
      'Describes one or more association proposals for connection between a virtual private gateway or transit gateway and a Direct Connect gateway. ',
    successDescription: 'Success',
  })
  .input(DescribeDirectConnectGatewayAssociationProposalsRequestSchema)
  .output(DescribeDirectConnectGatewayAssociationProposalsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
