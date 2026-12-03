import { os } from '@orpc/server'
import {
  UpdateApiDestinationRequestSchema,
  UpdateApiDestinationResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsUpdateApiDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.UpdateApiDestination',
    description: 'Updates an API destination.',
    successDescription: 'Success',
  })
  .input(UpdateApiDestinationRequestSchema)
  .output(UpdateApiDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
