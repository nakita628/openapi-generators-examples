import { os } from '@orpc/server'
import * as z from 'zod'

export const postResendWebhook = os
  .route({
    method: 'POST',
    path: '/resend/webhook',
    tags: ['Email'],
    summary: 'Handle Resend webhook',
  })
  .input(z.string())
  .output(z.object({ message: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
