import { os } from '@orpc/server'
import { StopFleetRequestSchema, StopFleetResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceStopFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.StopFleet',
    description: 'Stops the specified fleet.',
    successDescription: 'Success',
  })
  .input(StopFleetRequestSchema)
  .output(StopFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
