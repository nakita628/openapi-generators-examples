import { os } from '@orpc/server'
import { AcceptanceTopUpLinkFundsAddedEventSchema } from '../components'

export const postAcceptanceTopUpLinkFundsAdded = os
  .route({
    method: 'POST',
    path: '/acceptanceTopUpLinkFundsAdded',
    tags: ['Top-Up Links'],
    summary: 'Top-Up Link funds added',
    description:
      "Triggered when the `acceptance.top_up_link.funds_added` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured. The event reports the purchase that spent the link. Because a link funds a single purchase, it produces at most one funds-added event; deliveries can repeat, so deduplicate on `eventId`. `toppedUpAmount` is the actual net amount credited by that purchase, denominated in `asset`; it is never cumulative and independent of the link's suggested amounts.",
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceTopUpLinkFundsAddedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
