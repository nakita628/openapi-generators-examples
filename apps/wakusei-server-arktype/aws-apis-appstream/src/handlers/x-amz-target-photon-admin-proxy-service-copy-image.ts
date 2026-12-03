import { os } from '@orpc/server'
import { CopyImageRequestSchema, CopyImageResponseSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCopyImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CopyImage',
    description:
      'Copies the image within the same region or to a new region within the same AWS account. Note that any tags you added to the image will not be copied.',
    successDescription: 'Success',
  })
  .input(CopyImageRequestSchema)
  .output(CopyImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
