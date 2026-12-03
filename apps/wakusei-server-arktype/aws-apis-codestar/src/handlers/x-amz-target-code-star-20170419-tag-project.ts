import { os } from '@orpc/server'
import { TagProjectRequestSchema, TagProjectResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419TagProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.TagProject',
    description: 'Adds tags to a project.',
    successDescription: 'Success',
  })
  .input(TagProjectRequestSchema)
  .output(TagProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
