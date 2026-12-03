import { os } from '@orpc/server'
import {
  CancelOrderRequestSchema,
  CancelOrderResponseSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
} from '../components'

export const postOrders = os
  .route({
    method: 'POST',
    path: '/orders',
    tags: ['Orders'],
    summary: 'Create an order',
    description:
      'Creates an order to be used for partial payments. Make a POST `/orders` call before making a `/payments` call when processing payments with different payment methods.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CreateOrderRequestSchema)
  .output(CreateOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersCancel = os
  .route({
    method: 'POST',
    path: '/orders/cancel',
    tags: ['Orders'],
    summary: 'Cancel an order',
    description:
      'Cancels an order. Cancellation of an order results in an automatic rollback of all payments made in the order, either by canceling or refunding the payment, depending on the type of payment method.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CancelOrderRequestSchema)
  .output(CancelOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
