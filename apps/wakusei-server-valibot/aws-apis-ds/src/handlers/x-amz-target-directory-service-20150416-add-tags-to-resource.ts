import { os } from '@orpc/server'
import { AddTagsToResourceRequestSchema, AddTagsToResourceResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416AddTagsToResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.AddTagsToResource',
    description:
      'Adds or overwrites one or more tags for the specified directory. Each directory can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique to each resource.',
    successDescription: 'Success',
  })
  .input(AddTagsToResourceRequestSchema)
  .output(AddTagsToResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
