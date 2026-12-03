import { os } from '@orpc/server'
import * as v from 'valibot'

export const putAccountVerifySend = os
  .route({
    method: 'PUT',
    path: '/account-verify/send',
    tags: ['Account'],
    summary: 'Send account activation token',
  })
  .input(
    v.pipe(
      v.partial(v.object({ country: v.string(), type: v.string(), user_phone: v.string() })),
      v.metadata({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountVerifyVerifyActivationToken = os
  .route({
    method: 'PUT',
    path: '/account-verify/verify/{activation_token}',
    tags: ['Account'],
    summary: 'Verify new account',
  })
  .input(v.object({ activation_token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
