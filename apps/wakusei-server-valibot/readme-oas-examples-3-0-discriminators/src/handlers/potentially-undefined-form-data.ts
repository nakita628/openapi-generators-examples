import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.union([
      v.intersect([
        ApplicationApprovedEventSchema,
        v.object({ event_type: v.literal('application_approved') }),
      ]),
      v.intersect([
        ApplicationDeniedEventSchema,
        v.object({ event_type: v.literal('application_denied') }),
      ]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
