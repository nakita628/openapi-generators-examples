import { os } from '@orpc/server'
import * as z from 'zod'

export const postSessionForgotPasswordJson = os
  .route({
    method: 'POST',
    path: '/session/forgot_password.json',
    tags: ['Users'],
    summary: 'Send password reset email',
    successDescription: 'success response',
  })
  .input(z.strictObject({ login: z.string() }))
  .output(z.strictObject({ success: z.string(), user_found: z.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
