import { os } from '@orpc/server'
import { UntagProjectRequestSchema, UntagProjectResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419UntagProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.UntagProject',
    description: 'Removes tags from a project.',
    successDescription: 'Success',
  })
  .input(UntagProjectRequestSchema)
  .output(UntagProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
