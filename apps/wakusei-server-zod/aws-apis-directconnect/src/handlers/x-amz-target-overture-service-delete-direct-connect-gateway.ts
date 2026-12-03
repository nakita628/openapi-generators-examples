import { os } from '@orpc/server'
import {
  DeleteDirectConnectGatewayRequestSchema,
  DeleteDirectConnectGatewayResultSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDeleteDirectConnectGateway = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DeleteDirectConnectGateway',
    description:
      'Deletes the specified Direct Connect gateway. You must first delete all virtual interfaces that are attached to the Direct Connect gateway and disassociate all virtual private gateways associated with the Direct Connect gateway.',
    successDescription: 'Success',
  })
  .input(DeleteDirectConnectGatewayRequestSchema)
  .output(DeleteDirectConnectGatewayResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
