import { os } from '@orpc/server'
import { AcceptanceTopUpLinkCreatedEventSchema } from '../components'

export const postAcceptanceTopUpLinkCreated = os
  .route({
    method: 'POST',
    path: '/acceptanceTopUpLinkCreated',
    tags: ['Top-Up Links'],
    summary: 'Top-Up Link created',
    description:
      "Triggered when the `acceptance.top_up_link.created` webhook event is emitted. Your API will receive a POST request at the webhook URL you configured. `data.topUpLink` carries the complete immutable Top-Up Link resource as created. The link expires 24 hours after creation, funds a single purchase, and is not bound to a specific payer. `data.topUpLink.customerDisplay.merchantName` contains the resolved name stored at creation, including the entity's profile-name fallback. `orderTotalAmount` and `redirectUrl` are omitted when they were not supplied at creation.",
    successDescription: 'Webhook received and processed successfully.',
  })
  .input(AcceptanceTopUpLinkCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
