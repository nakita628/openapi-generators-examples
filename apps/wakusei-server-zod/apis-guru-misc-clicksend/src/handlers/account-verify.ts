import { os } from '@orpc/server'
import * as z from 'zod'

export const putAccountVerifySend = os
  .route({
    method: 'PUT',
    path: '/account-verify/send',
    tags: ['Account'],
    summary: 'Send account activation token',
  })
  .input(
    z
      .object({
        country: z.string().exactOptional(),
        type: z.string().exactOptional(),
        user_phone: z.string().exactOptional(),
      })
      .meta({ examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountVerifyVerifyActivationToken = os
  .route({
    method: 'PUT',
    path: '/account-verify/verify/{activation_token}',
    tags: ['Account'],
    summary: 'Verify new account',
  })
  .input(z.object({ activation_token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
