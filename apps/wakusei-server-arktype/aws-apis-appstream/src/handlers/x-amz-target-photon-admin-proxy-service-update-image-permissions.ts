import { os } from '@orpc/server'
import {
  UpdateImagePermissionsRequestSchema,
  UpdateImagePermissionsResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceUpdateImagePermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
    description: 'Adds or updates permissions for the specified private image. ',
    successDescription: 'Success',
  })
  .input(UpdateImagePermissionsRequestSchema)
  .output(UpdateImagePermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
