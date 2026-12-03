import { os } from '@orpc/server'
import { DescribeThesaurusRequestSchema, DescribeThesaurusResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeThesaurus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus',
    description: 'Gets information about an existing Amazon Kendra thesaurus.',
    successDescription: 'Success',
  })
  .input(DescribeThesaurusRequestSchema)
  .output(DescribeThesaurusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
