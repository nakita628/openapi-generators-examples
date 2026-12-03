import { os } from '@orpc/server'
import {
  DeleteDirectConnectGatewayAssociationRequestSchema,
  DeleteDirectConnectGatewayAssociationResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DeleteDirectConnectGatewayAssociation',
    description:
      '<p>Deletes the association between the specified Direct Connect gateway and virtual private gateway.</p> <p>We recommend that you specify the <code>associationID</code> to delete the association. Alternatively, if you own virtual gateway and a Direct Connect gateway association, you can specify the <code>virtualGatewayId</code> and <code>directConnectGatewayId</code> to delete an association.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDirectConnectGatewayAssociationRequestSchema)
  .output(DeleteDirectConnectGatewayAssociationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
