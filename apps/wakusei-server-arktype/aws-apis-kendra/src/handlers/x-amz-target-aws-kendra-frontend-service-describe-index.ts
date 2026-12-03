import { os } from '@orpc/server'
import { DescribeIndexRequestSchema, DescribeIndexResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeIndex = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeIndex',
    description: 'Gets information about an existing Amazon Kendra index.',
    successDescription: 'Success',
  })
  .input(DescribeIndexRequestSchema)
  .output(DescribeIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
