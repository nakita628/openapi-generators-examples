import { os } from '@orpc/server'
import { type } from 'arktype'
import { UsernameSchema } from '../components'

export const postReset = os
  .route({
    method: 'POST',
    path: '/reset/',
    tags: ['Password Reset'],
    summary: 'Send reset password email',
    successDescription: 'Success',
  })
  .input(type({ email: UsernameSchema }))
  .output(type({ 'message?': type('string').describe('Message') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
