import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteUserPermissionsBoundary = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUserPermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM user.</p> <important> <p>Deleting the permissions boundary for a user might increase its permissions by allowing the user to perform all the actions granted in its permissions policies. </p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64),
      Action: z.literal('DeleteUserPermissionsBoundary'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteUserPermissionsBoundary = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteUserPermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM user.</p> <important> <p>Deleting the permissions boundary for a user might increase its permissions by allowing the user to perform all the actions granted in its permissions policies. </p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteUserPermissionsBoundary'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
