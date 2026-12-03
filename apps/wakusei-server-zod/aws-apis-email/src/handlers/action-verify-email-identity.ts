import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionVerifyEmailIdentity = os
  .route({
    method: 'GET',
    path: '/#Action=VerifyEmailIdentity',
    description:
      '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EmailAddress: z.string(),
      Action: z.literal('VerifyEmailIdentity'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionVerifyEmailIdentity = os
  .route({
    method: 'POST',
    path: '/#Action=VerifyEmailIdentity',
    description:
      '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('VerifyEmailIdentity'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
