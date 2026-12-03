import { os } from '@orpc/server'
import { GetTagsRequestSchema, GetTagsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTags',
    description: 'Retrieves a list of tags associated with a resource.',
    successDescription: 'Success',
  })
  .input(GetTagsRequestSchema)
  .output(GetTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
