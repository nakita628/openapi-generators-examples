import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSInsightsIndexServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.UntagResource',
    description:
      "Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. ",
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
