import { os } from '@orpc/server'
import {
  UpdateDirectoryConfigRequestSchema,
  UpdateDirectoryConfigResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig',
    description:
      'Updates the specified Directory Config object in AppStream 2.0. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
    successDescription: 'Success',
  })
  .input(UpdateDirectoryConfigRequestSchema)
  .output(UpdateDirectoryConfigResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
