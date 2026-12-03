import { os } from '@orpc/server'
import { GetDirectoryLimitsRequestSchema, GetDirectoryLimitsResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416GetDirectoryLimits = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.GetDirectoryLimits',
    description: 'Obtains directory limit information for the current Region.',
    successDescription: 'Success',
  })
  .input(GetDirectoryLimitsRequestSchema)
  .output(GetDirectoryLimitsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
