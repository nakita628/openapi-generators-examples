import { os } from '@orpc/server'
import { ListTagsForProjectRequestSchema, ListTagsForProjectResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419ListTagsForProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.ListTagsForProject',
    description: 'Gets the tags for a project.',
    successDescription: 'Success',
  })
  .input(ListTagsForProjectRequestSchema)
  .output(ListTagsForProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
