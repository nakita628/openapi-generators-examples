import { os } from '@orpc/server'
import { type } from 'arktype'

export const postLogin = os
  .route({
    method: 'POST',
    path: '/login',
    tags: ['Authentication'],
    summary: 'Login',
    description:
      'User login by email and password. Used only on Sinao API. CloudAccounting API needs a different API key',
    successDescription: 'Successful Operation',
  })
  .input(type({ email: type('string.email'), password: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
