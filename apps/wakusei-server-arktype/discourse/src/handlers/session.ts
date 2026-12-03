import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSessionForgotPasswordJson = os
  .route({
    method: 'POST',
    path: '/session/forgot_password.json',
    tags: ['Users'],
    summary: 'Send password reset email',
    successDescription: 'success response',
  })
  .input(type({ login: 'string', '+': 'reject' }))
  .output(type({ success: 'string', user_found: 'boolean', '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
