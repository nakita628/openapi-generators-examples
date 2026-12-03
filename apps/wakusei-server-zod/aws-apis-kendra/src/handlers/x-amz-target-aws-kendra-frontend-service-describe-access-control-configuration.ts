import { os } from '@orpc/server'
import {
  DescribeAccessControlConfigurationRequestSchema,
  DescribeAccessControlConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeAccessControlConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeAccessControlConfiguration',
    description:
      'Gets information about an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
    successDescription: 'Success',
  })
  .input(DescribeAccessControlConfigurationRequestSchema)
  .output(DescribeAccessControlConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
