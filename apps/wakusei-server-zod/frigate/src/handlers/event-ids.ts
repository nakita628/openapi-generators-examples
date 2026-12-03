import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ ids: z.string() }))
  .output(z.array(EventResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
