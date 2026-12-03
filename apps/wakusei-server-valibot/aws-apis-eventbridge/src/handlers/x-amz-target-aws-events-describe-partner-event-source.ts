import { os } from '@orpc/server'
import {
  DescribePartnerEventSourceRequestSchema,
  DescribePartnerEventSourceResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsDescribePartnerEventSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
    description:
      'An SaaS partner can use this operation to list details about a partner event source that they have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web Services customers can use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_DescribeEventSource.html">DescribeEventSource</a> to see details about a partner event source that is shared with them.',
    successDescription: 'Success',
  })
  .input(DescribePartnerEventSourceRequestSchema)
  .output(DescribePartnerEventSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
