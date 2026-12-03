import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreatePaymentRequestSchema } from '../components'

export const postPaymentAddrequest = os
  .route({
    method: 'POST',
    path: '/payment/addrequest',
    tags: ['paymentPortal'],
    summary:
      'Creates a new payment request. Will return request id to check for transaction state and ergopay url to show the user as QR code',
  })
  .input(CreatePaymentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentStateRequestId = os
  .route({
    method: 'GET',
    path: '/payment/state/{requestId}',
    tags: ['paymentPortal'],
    summary:
      'Returns the state of a payment request. Please note that payment requests are purged after some time, so persist the state at your side when needed',
  })
  .input(type({ requestId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
