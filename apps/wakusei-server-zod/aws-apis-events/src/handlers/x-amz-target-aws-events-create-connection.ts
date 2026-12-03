import { os } from '@orpc/server'
import { CreateConnectionRequestSchema, CreateConnectionResponseSchema } from '../components'

export const postXAmzTargetAWSEventsCreateConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.CreateConnection',
    description:
      'Creates a connection. A connection defines the authorization type and credentials to use for authorization with an API destination HTTP endpoint.',
    successDescription: 'Success',
  })
  .input(CreateConnectionRequestSchema)
  .output(CreateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
