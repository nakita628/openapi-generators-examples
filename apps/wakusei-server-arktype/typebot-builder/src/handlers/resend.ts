import { os } from '@orpc/server'
import { type } from 'arktype'

export const postResendWebhook = os
  .route({
    method: 'POST',
    path: '/resend/webhook',
    tags: ['Email'],
    summary: 'Handle Resend webhook',
  })
  .input(type('string'))
  .output(type({ message: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
