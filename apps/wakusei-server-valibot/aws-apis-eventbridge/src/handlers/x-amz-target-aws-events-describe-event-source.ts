import { os } from '@orpc/server'
import { DescribeEventSourceRequestSchema, DescribeEventSourceResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDescribeEventSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DescribeEventSource',
    description:
      'This operation lists details about a partner event source that is shared with your account.',
    successDescription: 'Success',
  })
  .input(DescribeEventSourceRequestSchema)
  .output(DescribeEventSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
