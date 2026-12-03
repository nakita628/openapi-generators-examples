import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionResetServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=ResetServiceSpecificCredential',
    description:
      'Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64)
        .exactOptional(),
      ServiceSpecificCredentialId: z.string().regex(/[\w]+/).min(20).max(128),
      Action: z.literal('ResetServiceSpecificCredential'),
      Version: z.literal('2010-05-08'),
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
    z.object({
      Action: z.literal('ResetServiceSpecificCredential'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
