import { os } from '@orpc/server'
import {
  CreateDirectoryConfigRequestSchema,
  CreateDirectoryConfigResultSchema,
} from '../components'

export const postXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig',
    description:
      'Creates a Directory Config object in AppStream 2.0. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
    successDescription: 'Success',
  })
  .input(CreateDirectoryConfigRequestSchema)
  .output(CreateDirectoryConfigResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
