import { os } from '@orpc/server'
import {
  CancelPaymentRequestSchema,
  CancelPaymentResponseSchema,
  ConfirmPaymentRequestSchema,
  ConfirmPaymentResponseSchema,
  IdealPaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
} from '../components'

export const postPaymentsCancel = os
  .route({
    method: 'POST',
    path: '/payments/cancel',
    tags: ['Payments'],
    summary: 'Cancel payment',
    description: 'Cancels the payment. Returns a URL for user redirection.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(CancelPaymentRequestSchema)
  .output(CancelPaymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsConfirm = os
  .route({
    method: 'POST',
    path: '/payments/confirm',
    tags: ['Payments'],
    summary: 'Confirm payment',
    description:
      '    Confirms the payment using Strong Customer Authentication (SCA).\n\n    To confirm a payment you must make this request two times:\n\n    1. Make this request to initiate SCA and receive the WWW-Authenticate header.\n    2. After the user completes the SCA challenge, make this request again, including the updated WWW-Authenticate header.\n\n    The second response provides a redirection URL that guides the user to a payment success or failure page.\nFor more information, see our [documentation](https://docs.adyen.com/business-accounts/send-funds-ideal-integration).',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(ConfirmPaymentRequestSchema)
  .output(ConfirmPaymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsDetails = os
  .route({
    method: 'POST',
    path: '/payments/details',
    tags: ['Payments'],
    summary: 'Retrieve payment details',
    description:
      'Returns the details of an open payment, which you must show to the user. Also provides a token required to [confirm](https://docs.adyen.com/api-explorer/a2a-payments/latest/post/payments/confirm) or [cancel](https://docs.adyen.com/api-explorer/a2a-payments/latest/post/payments/cancel) the payment.',
    successDescription: 'OK - The request has succeeded.',
  })
  .input(IdealPaymentDetailsRequestSchema)
  .output(PaymentDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
