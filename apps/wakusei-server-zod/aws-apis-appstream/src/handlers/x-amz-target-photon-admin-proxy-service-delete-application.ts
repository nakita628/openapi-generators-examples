import { os } from '@orpc/server'
import { DeleteApplicationRequestSchema, DeleteApplicationResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteApplication',
    description: 'Deletes an application.',
    successDescription: 'Success',
  })
  .input(DeleteApplicationRequestSchema)
  .output(DeleteApplicationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
