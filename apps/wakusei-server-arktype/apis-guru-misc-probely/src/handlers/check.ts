import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmailTokenSchema } from '../components'

export const postCheck = os
  .route({
    method: 'POST',
    path: '/check/',
    tags: ['Password Reset'],
    summary: 'Check validity of password reset token',
    successDescription: 'Success',
  })
  .input(type({ token: EmailTokenSchema }))
  .output(type({ 'message?': type('string').describe('Message') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
