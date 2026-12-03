import { os } from '@orpc/server'
import { CancelRequestSchema, ModificationResultSchema } from '../components'

export const postCancel = os
  .route({
    method: 'POST',
    path: '/cancel',
    tags: ['Modifications'],
    summary: 'Cancel an authorisation',
    description:
      'Cancels the authorisation hold on a payment, returning a unique reference for this request. You can cancel payments after authorisation only for payment methods that support distinct authorisations and captures.\n\nFor more information, refer to [Cancel](https://docs.adyen.com/online-payments/classic-integrations/modify-payments/cancel).\n\n> This endpoint is [inactive](https://docs.adyen.com/online-payments/upgrade-your-integration#checkout-api-lifecycle) and is no longer supported for new integrations.\n> * If you are building a new integration, use the Checkout API [`/payments/{paymentPspReference}/cancels`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments/(paymentPspReference)/cancels) endpoint instead.\n> * If you have an existing integration using this endpoint, reach out to your Adyen contact and [migrate to the Checkout API](https://docs.adyen.com/online-payments/upgrade-your-integration/migrate-to-checkout-api).\n\n> The Checkout API enables your [online payments](https://docs.adyen.com/online-payments) integration to accept all supported payment methods, use the latest features, and access more benefits.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CancelRequestSchema)
  .output(ModificationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
