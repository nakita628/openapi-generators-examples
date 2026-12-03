import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteVerifiedEmailAddress = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedEmailAddress',
    description:
      'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EmailAddress: v.string(),
      Action: v.literal('DeleteVerifiedEmailAddress'),
      Version: v.literal('2010-12-01'),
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
  .input(
    v.object({ Action: v.literal('DeleteVerifiedEmailAddress'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
