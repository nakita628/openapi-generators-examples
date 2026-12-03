import { os } from '@orpc/server'
import { ConsentEventsGetRequestSchema, ConsentEventsGetResponseSchema } from '../components'

export const postConsentEventsGet = os
  .route({
    method: 'POST',
    path: '/consent/events/get',
    tags: ['plaid'],
    summary: 'List a historical log of item consent events',
    description:
      'List a historical log of Item consent events. Consent logs are only available for events occurring on or after November 7, 2024. Extremely recent events (occurring within the past 12 hours) may not be available via this endpoint. Up to three years of consent logs will be available via the endpoint.',
  })
  .input(ConsentEventsGetRequestSchema)
  .output(ConsentEventsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
