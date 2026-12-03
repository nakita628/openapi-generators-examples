import { os } from '@orpc/server'
import { type } from 'arktype'

export const getEventsEventId = os
  .route({
    method: 'GET',
    path: '/events/{eventId}',
    tags: ['events : Find events'],
    summary: 'Returns an event',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
  })
  .input(type({ eventId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
