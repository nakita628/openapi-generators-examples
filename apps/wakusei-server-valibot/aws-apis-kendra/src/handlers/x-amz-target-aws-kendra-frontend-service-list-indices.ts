import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListIndicesResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListIndices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListIndices',
    description: 'Lists the Amazon Kendra indexes that you created.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListIndicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
