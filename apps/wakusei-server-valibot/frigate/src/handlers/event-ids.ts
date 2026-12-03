import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ ids: v.string() }))
  .output(v.array(EventResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
