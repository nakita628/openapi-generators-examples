import { os } from '@orpc/server'
import { CheckoutForwardRequestSchema, CheckoutForwardResponseSchema } from '../components'

export const postForward = os
  .route({
    method: 'POST',
    path: '/forward',
    tags: ['Recurring'],
    summary: 'Forward stored payment details',
    description:
      'Forwards the payment details you stored with Adyen to a third-party that you specify and returns the response from the third-party. Supports forwarding stored card details or [network tokens](https://docs.adyen.com/online-payments/network-tokenization). For more information, see [Forward stored payment details](https://docs.adyen.com/online-payments/tokenization/forward-payment-details).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CheckoutForwardRequestSchema)
  .output(CheckoutForwardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
