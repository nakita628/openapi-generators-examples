import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSendpassword = os
  .route({
    method: 'POST',
    path: '/sendpassword',
    tags: ['hidden'],
    summary: 'Password recover by email',
    description: 'Send a forgotten_password_token by email to recover password',
    successDescription: 'Successful Operation',
  })
  .input(type({ email: type('string.email') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
