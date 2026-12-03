import { os } from '@orpc/server'
import { NotifyShopperRequestSchema, NotifyShopperResultSchema } from '../components'

export const postNotifyShopper = os
  .route({
    method: 'POST',
    path: '/notifyShopper',
    tags: ['General'],
    summary: 'Ask issuer to notify the shopper',
    description:
      'Sends a request to the issuer so they can inform the shopper about the upcoming recurring payment. This endpoint is used only for local acquiring in India. For more information, refer to [Recurring card payments in India](https://docs.adyen.com/payment-methods/cards/cards-recurring-india).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(NotifyShopperRequestSchema)
  .output(NotifyShopperResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
