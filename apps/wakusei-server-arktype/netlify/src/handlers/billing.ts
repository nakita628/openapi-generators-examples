import { os } from '@orpc/server'
import { type } from 'arktype'
import { PaymentMethodSchema } from '../components'

export const getBillingPaymentMethods = os
  .route({
    method: 'GET',
    path: '/billing/payment_methods',
    tags: ['paymentMethod'],
    summary: 'List payment methods',
  })
  .output(type(PaymentMethodSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
