import { os } from '@orpc/server'
import { DescribeQueryRequestSchema, DescribeQueryResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeQuery',
    description:
      'Returns metadata about a query, including query run time in milliseconds, number of events scanned and matched, and query status. You must specify an ARN for <code>EventDataStore</code>, and a value for <code>QueryID</code>.',
    successDescription: 'Success',
  })
  .input(DescribeQueryRequestSchema)
  .output(DescribeQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
