import { os } from '@orpc/server'
import { DeleteImageRequestSchema, DeleteImageResultSchema } from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteImage',
    description:
      'Deletes the specified image. You cannot delete an image when it is in use. After you delete an image, you cannot provision new capacity using the image.',
    successDescription: 'Success',
  })
  .input(DeleteImageRequestSchema)
  .output(DeleteImageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
