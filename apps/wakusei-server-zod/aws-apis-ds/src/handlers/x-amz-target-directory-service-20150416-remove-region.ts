import { os } from '@orpc/server'
import { RemoveRegionRequestSchema, RemoveRegionResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416RemoveRegion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.RemoveRegion',
    description:
      'Stops all replication and removes the domain controllers from the specified Region. You cannot remove the primary Region with this operation. Instead, use the <code>DeleteDirectory</code> API.',
    successDescription: 'Success',
  })
  .input(RemoveRegionRequestSchema)
  .output(RemoveRegionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
