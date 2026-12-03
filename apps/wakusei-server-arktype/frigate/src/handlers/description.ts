import { os } from '@orpc/server'
import { EventsDescriptionBodySchema, GenericResponseSchema } from '../components'

export const postDescriptionGenerate = os
  .route({
    method: 'POST',
    path: '/description/generate',
    tags: ['Events'],
    summary: 'Generate description embedding',
    description:
      "**Access:** Admin role required.\n\nGenerates an embedding for an event's description.\n    Returns a success message or an error if the event is not found.",
    successDescription: 'Successful Response',
  })
  .input(EventsDescriptionBodySchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
