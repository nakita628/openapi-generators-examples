import { os } from '@orpc/server'
import { StopImageBuilderRequestSchema, StopImageBuilderResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceStopImageBuilder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
    description: 'Stops the specified image builder.',
    successDescription: 'Success',
  })
  .input(StopImageBuilderRequestSchema)
  .output(StopImageBuilderResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
