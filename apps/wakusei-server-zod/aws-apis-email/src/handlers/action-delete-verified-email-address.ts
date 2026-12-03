import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVerifiedEmailAddress = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVerifiedEmailAddress',
    description:
      'Deprecated. Use the <code>DeleteIdentity</code> operation to delete email addresses and domains.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EmailAddress: z.string(),
      Action: z.literal('DeleteVerifiedEmailAddress'),
      Version: z.literal('2010-12-01'),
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
    z.object({ Action: z.literal('DeleteVerifiedEmailAddress'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
