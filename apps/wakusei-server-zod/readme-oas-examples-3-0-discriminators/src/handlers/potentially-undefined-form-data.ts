import { os } from '@orpc/server'
import * as z from 'zod'
import { ApplicationApprovedEventSchema, ApplicationDeniedEventSchema } from '../components'

export const postPotentiallyUndefinedFormData = os
  .route({
    method: 'POST',
    path: '/potentially-undefined-formData',
    tags: ['Quirks'],
    summary: 'Handling for potentially undefined formData',
    description:
      'This operation contains a schema that at one point produced an edgecase within the form system where `formData` was `undefined`.',
  })
  .input(
    z.xor([
      z.intersection(
        ApplicationApprovedEventSchema,
        z.object({ event_type: z.literal('application_approved') }),
      ),
      z.intersection(
        ApplicationDeniedEventSchema,
        z.object({ event_type: z.literal('application_denied') }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
