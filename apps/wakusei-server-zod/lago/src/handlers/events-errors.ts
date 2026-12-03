import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      webhook_type: z.literal('events.errors'),
      object_type: z.literal('events_errors'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      events_errors: EventsErrorsObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
