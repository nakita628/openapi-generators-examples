import { os } from '@orpc/server'
import { DeleteConnectionRequestSchema, DeleteConnectionResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDeleteConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DeleteConnection',
    description: 'Deletes a connection.',
    successDescription: 'Success',
  })
  .input(DeleteConnectionRequestSchema)
  .output(DeleteConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
