import { os } from '@orpc/server'
import {
  CreateApiDestinationRequestSchema,
  CreateApiDestinationResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsCreateApiDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.CreateApiDestination',
    description:
      'Creates an API destination, which is an HTTP invocation endpoint configured as a target for events.',
    successDescription: 'Success',
  })
  .input(CreateApiDestinationRequestSchema)
  .output(CreateApiDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
