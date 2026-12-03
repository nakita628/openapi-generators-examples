import { os } from '@orpc/server'
import { DonationRequestSchema, ModificationResultSchema } from '../components'

export const postDonate = os
  .route({
    method: 'POST',
    path: '/donate',
    tags: ['Modifications'],
    summary: 'Create a donation',
    description:
      'Schedules a new payment to be created (including a new authorisation request) for the specified donation using the payment details of the original payment.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/donations`](https://docs.adyen.com/api-explorer/Checkout/latest/post/donations) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
    deprecated: true,
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DonationRequestSchema)
  .output(ModificationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
