import { os } from '@orpc/server'
import {
  DeleteImagePermissionsRequestSchema,
  DeleteImagePermissionsResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteImagePermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
    description:
      'Deletes permissions for the specified private image. After you delete permissions for an image, AWS accounts to which you previously granted these permissions can no longer use the image.',
    successDescription: 'Success',
  })
  .input(DeleteImagePermissionsRequestSchema)
  .output(DeleteImagePermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
