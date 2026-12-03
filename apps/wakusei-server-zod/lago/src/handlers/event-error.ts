import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('event.error'),
      object_type: z.literal('event_error'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      event_error: EventErrorsObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
