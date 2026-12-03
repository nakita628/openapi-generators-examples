import { os } from '@orpc/server'
import { DescribeDataSourceRequestSchema, DescribeDataSourceResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDescribeDataSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource',
    description: 'Gets information about an Amazon Kendra data source connector.',
    successDescription: 'Success',
  })
  .input(DescribeDataSourceRequestSchema)
  .output(DescribeDataSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
