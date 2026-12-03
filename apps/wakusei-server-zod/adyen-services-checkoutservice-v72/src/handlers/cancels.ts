import { os } from '@orpc/server'
import {
  StandalonePaymentCancelRequestSchema,
  StandalonePaymentCancelResponseSchema,
} from '../components'

export const postCancels = os
  .route({
    method: 'POST',
    path: '/cancels',
    tags: ['Modifications'],
    summary: 'Cancel an authorised payment',
    description:
      'Cancels the authorisation on a payment that has not yet been [captured](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/captures), and returns a unique reference for this request. You get the outcome of the request asynchronously, in a [**TECHNICAL_CANCEL** webhook](https://docs.adyen.com/online-payments/cancel#cancellation-webhook).\n\nIf you want to cancel a payment using the [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference), use the [`/payments/{paymentPspReference}/cancels`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/cancels) endpoint instead.\n\nIf you want to cancel a payment but are not sure whether it has been captured, use the [`/payments/{paymentPspReference}/reversals`](https://docs.adyen.com/api-explorer/#/CheckoutService/latest/post/payments/{paymentPspReference}/reversals) endpoint instead.\n\nFor more information, refer to [Cancel](https://docs.adyen.com/online-payments/cancel).',
    successStatus: 201,
    successDescription:
      'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
  })
  .input(StandalonePaymentCancelRequestSchema)
  .output(StandalonePaymentCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
