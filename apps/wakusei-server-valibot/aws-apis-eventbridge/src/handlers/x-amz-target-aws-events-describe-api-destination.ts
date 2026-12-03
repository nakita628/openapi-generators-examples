import { os } from '@orpc/server'
import {
  DescribeApiDestinationRequestSchema,
  DescribeApiDestinationResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsDescribeApiDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DescribeApiDestination',
    description: 'Retrieves details about an API destination.',
    successDescription: 'Success',
  })
  .input(DescribeApiDestinationRequestSchema)
  .output(DescribeApiDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
