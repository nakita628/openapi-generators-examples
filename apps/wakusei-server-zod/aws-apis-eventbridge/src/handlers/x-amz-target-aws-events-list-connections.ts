import { os } from '@orpc/server'
import { ListConnectionsRequestSchema, ListConnectionsResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListConnections',
    description: 'Retrieves a list of connections from the account.',
    successDescription: 'Success',
  })
  .input(ListConnectionsRequestSchema)
  .output(ListConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
