import { os } from '@orpc/server'
import { type } from 'arktype'

export const putAccountVerifySend = os
  .route({
    method: 'PUT',
    path: '/account-verify/send',
    tags: ['Account'],
    summary: 'Send account activation token',
  })
  .input(type({ 'country?': 'string', 'type?': 'string', 'user_phone?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountVerifyVerifyActivationToken = os
  .route({
    method: 'PUT',
    path: '/account-verify/verify/{activation_token}',
    tags: ['Account'],
    summary: 'Verify new account',
  })
  .input(type({ activation_token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
