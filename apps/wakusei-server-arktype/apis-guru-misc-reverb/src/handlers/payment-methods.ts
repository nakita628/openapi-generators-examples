import { os } from '@orpc/server'

export const getPaymentMethods = os
  .route({
    method: 'GET',
    path: '/payment_methods',
    tags: ['payment_methods'],
    summary: 'Get list of payment methods',
    description: 'Get list of payment methods',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
