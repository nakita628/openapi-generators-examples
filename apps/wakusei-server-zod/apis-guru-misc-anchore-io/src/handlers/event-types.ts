import { os } from '@orpc/server'
import { EventTypesListSchema } from '../components'

export const getEventTypes = os
  .route({
    method: 'GET',
    path: '/event_types',
    tags: ['Events'],
    summary: 'List Event Types',
    description: 'Returns list of event types in the category hierarchy',
    successDescription: 'List of event types',
  })
  .output(EventTypesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
