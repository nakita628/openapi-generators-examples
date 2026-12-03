import { os } from '@orpc/server'
import { PaymentRequest3dSchema, PaymentResultSchema } from '../components'

export const postAuthorise3d = os
  .route({
    method: 'POST',
    path: '/authorise3d',
    tags: ['Payments'],
    summary: 'Complete a 3DS authorisation',
    description:
      'For an authenticated 3D Secure session, completes the payment authorisation. This endpoint must receive the `md` and `paResponse` parameters that you get from the card issuer after a shopper pays via 3D Secure.\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/details`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/details) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PaymentRequest3dSchema)
  .output(PaymentResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
