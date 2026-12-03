import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(type(ApplicationApprovedEventSchema).and({ event_type: "'application_approved'" })).or(
      type(ApplicationDeniedEventSchema).and({ event_type: "'application_denied'" }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
