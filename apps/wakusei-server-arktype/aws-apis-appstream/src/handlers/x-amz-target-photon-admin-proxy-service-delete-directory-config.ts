import { os } from '@orpc/server'
import {
  DeleteDirectoryConfigRequestSchema,
  DeleteDirectoryConfigResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
    description:
      'Deletes the specified Directory Config object from AppStream 2.0. This object includes the information required to join streaming instances to an Active Directory domain.',
    successDescription: 'Success',
  })
  .input(DeleteDirectoryConfigRequestSchema)
  .output(DeleteDirectoryConfigResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
