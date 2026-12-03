import { os } from '@orpc/server'
import {
  DeleteApiDestinationRequestSchema,
  DeleteApiDestinationResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsDeleteApiDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DeleteApiDestination',
    description: 'Deletes the specified API destination.',
    successDescription: 'Success',
  })
  .input(DeleteApiDestinationRequestSchema)
  .output(DeleteApiDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
