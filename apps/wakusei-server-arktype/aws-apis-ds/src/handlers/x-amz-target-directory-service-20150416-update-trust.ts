import { os } from '@orpc/server'
import { UpdateTrustRequestSchema, UpdateTrustResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416UpdateTrust = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.UpdateTrust',
    description:
      'Updates the trust that has been set up between your Managed Microsoft AD directory and an self-managed Active Directory.',
    successDescription: 'Success',
  })
  .input(UpdateTrustRequestSchema)
  .output(UpdateTrustResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
