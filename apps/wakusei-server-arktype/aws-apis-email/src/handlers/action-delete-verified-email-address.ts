import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteVerifiedEmailAddress = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedEmailAddress',
    description:
      'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
    successDescription: 'Success',
  })
  .input(
    type({
      EmailAddress: type('string'),
      Action: type("'DeleteVerifiedEmailAddress'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVerifiedEmailAddress = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVerifiedEmailAddress',
    description:
      'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteVerifiedEmailAddress'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
