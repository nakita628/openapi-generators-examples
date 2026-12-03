import { os } from '@orpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

export const postXAmzTargetAppRunnerTagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.TagResource',
    description:
      'Add tags to, or update the tag values of, an App Runner resource. A tag is a key-value pair.',
    successDescription: 'Success',
  })
  .input(TagResourceRequestSchema)
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
