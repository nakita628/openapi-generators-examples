import { os } from '@orpc/server'

export const postOfferEvents = os
  .route({
    method: 'POST',
    path: '/offer_events',
    tags: ['offer_events'],
    summary: 'Create an offer event',
    description:
      'The Create Offer Event API records user interactions with an offer for tracking and analytics purposes.\n\nUse this API to log user-triggered engagement events such as:\n\n* `viewed` - when an offer is displayed to the user.\n* `dismissed` - when the user closes or ignores the offer. These events are essential for accurate offer performance reporting and funnel analysis. Make sure to send them as they happen.\n\n**Note:** System-driven events like accepted and fulfilled are captured automatically by the growth system through fulfillment workflows. You do not need to post these.\n',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
