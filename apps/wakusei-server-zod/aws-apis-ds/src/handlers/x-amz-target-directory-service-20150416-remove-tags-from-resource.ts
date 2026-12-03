import { os } from '@orpc/server'
import {
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416RemoveTagsFromResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource',
    description: 'Removes tags from a directory.',
    successDescription: 'Success',
  })
  .input(RemoveTagsFromResourceRequestSchema)
  .output(RemoveTagsFromResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
