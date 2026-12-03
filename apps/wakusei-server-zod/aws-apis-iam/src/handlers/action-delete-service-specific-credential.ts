import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteServiceSpecificCredential',
    description: 'Deletes the specified service-specific credential.',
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
      Action: z.literal('DeleteServiceSpecificCredential'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteServiceSpecificCredential = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteServiceSpecificCredential',
    description: 'Deletes the specified service-specific credential.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteServiceSpecificCredential'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
