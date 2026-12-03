import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionVerifyEmailAddress = os
  .route({
    method: 'GET',
    path: '/#Action=VerifyEmailAddress',
    description:
      'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
    successDescription: 'Success',
  })
  .input(
    type({
      EmailAddress: type('string'),
      Action: type("'VerifyEmailAddress'"),
      Version: type("'2010-12-01'"),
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
  .input(type({ Action: type("'VerifyEmailAddress'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
