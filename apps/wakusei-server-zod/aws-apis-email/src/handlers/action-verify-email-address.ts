import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionVerifyEmailAddress = os
  .route({
    method: 'GET',
    path: '/#Action=VerifyEmailAddress',
    description:
      'Deprecated. Use the <code>VerifyEmailIdentity</code> operation to verify a new email address.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EmailAddress: z.string(),
      Action: z.literal('VerifyEmailAddress'),
      Version: z.literal('2010-12-01'),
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
  .input(z.object({ Action: z.literal('VerifyEmailAddress'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
