import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSessionForgotPasswordJson = os
  .route({
    method: 'POST',
    path: '/session/forgot_password.json',
    tags: ['Users'],
    summary: 'Send password reset email',
    successDescription: 'success response',
  })
  .input(v.strictObject({ login: v.string() }))
  .output(v.strictObject({ success: v.string(), user_found: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
