import { os } from '@orpc/server'
import { UpdateApplicationRequestSchema, UpdateApplicationResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceUpdateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateApplication',
    description: 'Updates the specified application.',
    successDescription: 'Success',
  })
  .input(UpdateApplicationRequestSchema)
  .output(UpdateApplicationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
