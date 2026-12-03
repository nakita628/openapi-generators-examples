import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      webhook_type: v.literal('event.error'),
      object_type: v.literal('event_error'),
      organization_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier of the organization, created by Lago.'),
        v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      ),
      event_error: EventErrorsObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
