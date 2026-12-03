import { os } from '@orpc/server'
import {
  UpdateDirectConnectGatewayAssociationRequestSchema,
  UpdateDirectConnectGatewayAssociationResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.UpdateDirectConnectGatewayAssociation',
    description:
      '<p>Updates the specified attributes of the Direct Connect gateway association.</p> <p>Add or remove prefixes from the association.</p>',
    successDescription: 'Success',
  })
  .input(UpdateDirectConnectGatewayAssociationRequestSchema)
  .output(UpdateDirectConnectGatewayAssociationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
