import { os } from '@orpc/server'
import { DeleteImageBuilderRequestSchema, DeleteImageBuilderResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteImageBuilder = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder',
    description: 'Deletes the specified image builder and releases the capacity.',
    successDescription: 'Success',
  })
  .input(DeleteImageBuilderRequestSchema)
  .output(DeleteImageBuilderResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
