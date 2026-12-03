import { os } from '@orpc/server'
import { GetMessagingSessionEndpointResponseSchema } from '../components'

export const getEndpointsMessagingSession = os
  .route({
    method: 'GET',
    path: '/endpoints/messaging-session',
    description: 'The details of the endpoint for the messaging session.',
    successDescription: 'Success',
  })
  .output(GetMessagingSessionEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
