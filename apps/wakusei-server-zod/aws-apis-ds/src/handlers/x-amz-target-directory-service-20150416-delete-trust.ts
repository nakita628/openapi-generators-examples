import { os } from '@orpc/server'
import { DeleteTrustRequestSchema, DeleteTrustResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DeleteTrust = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DeleteTrust',
    description:
      'Deletes an existing trust relationship between your Managed Microsoft AD directory and an external domain.',
    successDescription: 'Success',
  })
  .input(DeleteTrustRequestSchema)
  .output(DeleteTrustResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
