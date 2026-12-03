import { os } from '@orpc/server'
import * as v from 'valibot'

export const getEventsEventId = os
  .route({
    method: 'GET',
    path: '/events/{eventId}',
    tags: ['events : Find events'],
    summary: 'Returns an event',
    description:
      '- Results are returned for the market provided within the basic authentication credentials\n',
  })
  .input(v.object({ eventId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
