import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionVerifyEmailAddress = os
  .route({
    method: 'GET',
    path: '/#Action=VerifyEmailAddress',
    description:
      'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EmailAddress: v.string(),
      Action: v.literal('VerifyEmailAddress'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionVerifyEmailAddress = os
  .route({
    method: 'POST',
    path: '/#Action=VerifyEmailAddress',
    description:
      'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('VerifyEmailAddress'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
