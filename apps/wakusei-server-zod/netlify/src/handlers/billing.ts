import { os } from '@orpc/server'
import * as z from 'zod'
import { PaymentMethodSchema } from '../components'

export const getBillingPaymentMethods = os
  .route({
    method: 'GET',
    path: '/billing/payment_methods',
    tags: ['paymentMethod'],
    summary: 'List payment methods',
  })
  .output(z.array(PaymentMethodSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
