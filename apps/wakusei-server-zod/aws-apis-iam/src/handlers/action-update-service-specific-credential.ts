import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionUpdateServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateServiceSpecificCredential',
    description:
      "Sets the status of a service-specific credential to <code>Active</code> or <code>Inactive</code>. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.",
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
      Status: z.enum(['Active', 'Inactive']),
      Action: z.literal('UpdateServiceSpecificCredential'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateServiceSpecificCredential = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateServiceSpecificCredential',
    description:
      "Sets the status of a service-specific credential to <code>Active</code> or <code>Inactive</code>. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('UpdateServiceSpecificCredential'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
