import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceUntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.UntagResource',
    description: 'Removes a tag from an index, FAQ, or a data source.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
