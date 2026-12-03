import { os } from '@orpc/server'
import {
  DescribeMetricAttributionRequestSchema,
  DescribeMetricAttributionResponseSchema,
} from '../components'

export const postXAmzTargetAmazonPersonalizeDescribeMetricAttribution = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DescribeMetricAttribution',
    description: 'Describes a metric attribution.',
    successDescription: 'Success',
  })
  .input(DescribeMetricAttributionRequestSchema)
  .output(DescribeMetricAttributionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
