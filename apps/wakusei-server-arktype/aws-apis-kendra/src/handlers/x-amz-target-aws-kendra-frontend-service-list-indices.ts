import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListIndicesResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListIndices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListIndices',
    description: 'Lists the Amazon Kendra indexes that you created.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListIndicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
