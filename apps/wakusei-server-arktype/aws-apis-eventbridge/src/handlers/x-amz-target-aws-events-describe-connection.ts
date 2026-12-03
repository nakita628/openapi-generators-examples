import { os } from '@orpc/server'
import { DescribeConnectionRequestSchema, DescribeConnectionResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDescribeConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DescribeConnection',
    description: 'Retrieves details about a connection.',
    successDescription: 'Success',
  })
  .input(DescribeConnectionRequestSchema)
  .output(DescribeConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
