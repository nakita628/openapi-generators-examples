import { os } from '@orpc/server'
import { StartFleetRequestSchema, StartFleetResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceStartFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.StartFleet',
    description: 'Starts the specified fleet.',
    successDescription: 'Success',
  })
  .input(StartFleetRequestSchema)
  .output(StartFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
