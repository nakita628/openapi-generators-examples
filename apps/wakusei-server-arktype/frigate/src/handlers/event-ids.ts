import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventResponseSchema } from '../components'

export const getEventIds = os
  .route({
    method: 'GET',
    path: '/event_ids',
    tags: ['Events'],
    summary: 'Get events by ids',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nGets events by a list of ids.\n    Returns a list of events.',
    successDescription: 'Successful Response',
  })
  .input(type({ ids: type('string') }))
  .output(type(EventResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
