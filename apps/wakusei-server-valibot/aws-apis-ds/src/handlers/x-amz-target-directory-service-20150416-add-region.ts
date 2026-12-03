import { os } from '@orpc/server'
import { AddRegionRequestSchema, AddRegionResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416AddRegion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.AddRegion',
    description: 'Adds two domain controllers in the specified Region for the specified directory.',
    successDescription: 'Success',
  })
  .input(AddRegionRequestSchema)
  .output(AddRegionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
