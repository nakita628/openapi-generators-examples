import { os } from '@orpc/server'
import { PaymentRequestSchema, PaymentResponseSchema } from '../components'

export const postPayment = os
  .route({
    method: 'POST',
    path: '/payment',
    summary: 'Payment Request',
    description:
      'Request sent to terminal to initiate payment.\nIt conveys Information related to the Payment transaction to process.\nContent of the `PaymentRequest` message.',
    successDescription:
      'It conveys Information related to the Payment transaction processed by the POI System.\nContent of the Payment Response message.',
  })
  .input(PaymentRequestSchema)
  .output(PaymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
