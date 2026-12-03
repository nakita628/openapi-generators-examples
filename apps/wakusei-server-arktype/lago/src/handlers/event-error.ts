import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventErrorsObjectSchema } from '../components'

export const postEventError = os
  .route({
    method: 'POST',
    path: '/event_error',
    summary: 'An error has been detected on an event',
    description: 'An error has been detected on an event',
    deprecated: true,
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'event.error'",
      object_type: "'event_error'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      event_error: EventErrorsObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
