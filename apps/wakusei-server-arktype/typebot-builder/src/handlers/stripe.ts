import { os } from '@orpc/server'
import { type } from 'arktype'

export const postStripeWebhook = os
  .route({ method: 'POST', path: '/stripe/webhook', tags: ['Billing'], summary: 'Handle webhook' })
  .input(type('string'))
  .output(type({ message: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
