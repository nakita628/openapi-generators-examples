import { os } from '@orpc/server'
import * as z from 'zod'

export const postStripeWebhook = os
  .route({ method: 'POST', path: '/stripe/webhook', tags: ['Billing'], summary: 'Handle webhook' })
  .input(z.string())
  .output(z.object({ message: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
