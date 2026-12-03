import { os } from '@orpc/server'
import { PaypalUpdateOrderRequestSchema, PaypalUpdateOrderResponseSchema } from '../components'

export const postPaypalUpdateOrder = os
  .route({
    method: 'POST',
    path: '/paypal/updateOrder',
    tags: ['Utility'],
    summary: 'Updates the order for PayPal Express Checkout',
    description:
      'Updates the order for PayPal Express Checkout. This can be used to update the PayPal lightbox with an updated amount and delivery methods based on the delivery address.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(PaypalUpdateOrderRequestSchema)
  .output(PaypalUpdateOrderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
