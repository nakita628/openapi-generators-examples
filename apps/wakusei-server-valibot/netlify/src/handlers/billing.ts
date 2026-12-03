import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaymentMethodSchema } from '../components'

export const getBillingPaymentMethods = os
  .route({
    method: 'GET',
    path: '/billing/payment_methods',
    tags: ['paymentMethod'],
    summary: 'List payment methods',
  })
  .output(v.array(PaymentMethodSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
