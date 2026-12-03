import { os } from '@orpc/server'
import {
  DeauthorizeConnectionRequestSchema,
  DeauthorizeConnectionResponseSchema,
} from '../components'

export const postXAmzTargetAWSEventsDeauthorizeConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DeauthorizeConnection',
    description:
      'Removes all authorization parameters from the connection. This lets you remove the secret from the connection so you can reuse it without having to create a new connection.',
    successDescription: 'Success',
  })
  .input(DeauthorizeConnectionRequestSchema)
  .output(DeauthorizeConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
