import { os } from '@orpc/server'
import { DescribeTrailsRequestSchema, DescribeTrailsResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101DescribeTrails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeTrails',
    description:
      'Retrieves settings for one or more trails associated with the current region for your account.',
    successDescription: 'Success',
  })
  .input(DescribeTrailsRequestSchema)
  .output(DescribeTrailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
