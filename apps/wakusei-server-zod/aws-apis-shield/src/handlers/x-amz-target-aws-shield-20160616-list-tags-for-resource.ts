import { os } from '@orpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.ListTagsForResource',
    description:
      'Gets information about Amazon Web Services tags for a specified Amazon Resource Name (ARN) in Shield.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceRequestSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
