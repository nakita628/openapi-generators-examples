import { os } from '@orpc/server'
import { GetSnapshotLimitsRequestSchema, GetSnapshotLimitsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416GetSnapshotLimits = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.GetSnapshotLimits',
    description: 'Obtains the manual snapshot limits for a directory.',
    successDescription: 'Success',
  })
  .input(GetSnapshotLimitsRequestSchema)
  .output(GetSnapshotLimitsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
