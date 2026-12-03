import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteIdentity = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIdentity',
    description:
      '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Identity: type('string'),
      Action: type("'DeleteIdentity'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteIdentity = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteIdentity',
    description:
      '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteIdentity'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
