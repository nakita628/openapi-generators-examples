import { os } from '@orpc/server'
import { DeleteFleetRequestSchema, DeleteFleetResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteFleet',
    description: 'Deletes the specified fleet.',
    successDescription: 'Success',
  })
  .input(DeleteFleetRequestSchema)
  .output(DeleteFleetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
