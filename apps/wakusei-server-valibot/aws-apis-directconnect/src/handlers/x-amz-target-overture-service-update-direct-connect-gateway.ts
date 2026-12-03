import { os } from '@orpc/server'
import {
  UpdateDirectConnectGatewayRequestSchema,
  UpdateDirectConnectGatewayResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceUpdateDirectConnectGateway = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.UpdateDirectConnectGateway',
    description: 'Updates the name of a current Direct Connect gateway.',
    successDescription: 'Success',
  })
  .input(UpdateDirectConnectGatewayRequestSchema)
  .output(UpdateDirectConnectGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
