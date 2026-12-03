import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventsErrorsObjectSchema } from '../components'

export const postEventsErrors = os
  .route({
    method: 'POST',
    path: '/events_errors',
    summary: 'Errors were encountered while post-processing some events',
    description: 'Errors were encountered while post-processing some events',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'events.errors'",
      object_type: "'events_errors'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      events_errors: EventsErrorsObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
