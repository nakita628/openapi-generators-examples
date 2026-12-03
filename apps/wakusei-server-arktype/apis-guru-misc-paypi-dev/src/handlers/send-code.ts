import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSendCode = os
  .route({
    method: 'POST',
    path: '/sendCode',
    summary: 'Send verification code',
    description:
      "This request send's a code to the given email address, which should be returned to check it is correct.",
    successDescription: 'Success - Email sent',
  })
  .input(type({ 'email?': 'string' }))
  .output(type({ 'message?': 'boolean', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
