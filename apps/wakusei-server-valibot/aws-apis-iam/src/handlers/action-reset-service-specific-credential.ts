import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionResetServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=ResetServiceSpecificCredential',
    description:
      'Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserName: v.optional(
        v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      ),
      ServiceSpecificCredentialId: v.pipe(
        v.string(),
        v.regex(/[\w]+/),
        v.minCodePoints(20),
        v.maxCodePoints(128),
      ),
      Action: v.literal('ResetServiceSpecificCredential'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetServiceSpecificCredential = os
  .route({
    method: 'POST',
    path: '/#Action=ResetServiceSpecificCredential',
    description:
      'Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ResetServiceSpecificCredential'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
