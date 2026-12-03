import { os } from '@orpc/server'
import {
  CreateDirectConnectGatewayAssociationRequestSchema,
  CreateDirectConnectGatewayAssociationResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.CreateDirectConnectGatewayAssociation',
    description:
      'Creates an association between a Direct Connect gateway and a virtual private gateway. The virtual private gateway must be attached to a VPC and must not be associated with another Direct Connect gateway.',
    successDescription: 'Success',
  })
  .input(CreateDirectConnectGatewayAssociationRequestSchema)
  .output(CreateDirectConnectGatewayAssociationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
