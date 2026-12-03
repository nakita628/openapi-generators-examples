import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteIdentity = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIdentity',
    description:
      '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Identity: v.string(),
      Action: v.literal('DeleteIdentity'),
      Version: v.literal('2010-12-01'),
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
  .input(v.object({ Action: v.literal('DeleteIdentity'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
