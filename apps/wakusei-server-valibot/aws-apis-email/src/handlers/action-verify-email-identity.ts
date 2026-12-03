import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionVerifyEmailIdentity = os
  .route({
    method: 'GET',
    path: '/#Action=VerifyEmailIdentity',
    description:
      '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EmailAddress: v.string(),
      Action: v.literal('VerifyEmailIdentity'),
      Version: v.literal('2010-12-01'),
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
  .input(v.object({ Action: v.literal('VerifyEmailIdentity'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
