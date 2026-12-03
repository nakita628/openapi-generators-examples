import { os } from '@orpc/server'
import * as v from 'valibot'

export const postResendWebhook = os
  .route({
    method: 'POST',
    path: '/resend/webhook',
    tags: ['Email'],
    summary: 'Handle Resend webhook',
  })
  .input(v.string())
  .output(v.object({ message: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
