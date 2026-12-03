import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteIdentity = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteIdentity',
    description:
      '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Identity: z.string(),
      Action: z.literal('DeleteIdentity'),
      Version: z.literal('2010-12-01'),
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
  .input(z.object({ Action: z.literal('DeleteIdentity'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
