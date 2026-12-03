import { os } from '@orpc/server'
import { StartImageBuilderRequestSchema, StartImageBuilderResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceStartImageBuilder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
    description: 'Starts the specified image builder.',
    successDescription: 'Success',
  })
  .input(StartImageBuilderRequestSchema)
  .output(StartImageBuilderResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
