import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteRolePermissionsBoundary = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRolePermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM role. </p> <p>You cannot set the boundary for a service-linked role.</p> <important> <p>Deleting the permissions boundary for a role might increase its permissions. For example, it might allow anyone who assumes the role to perform all the actions granted in its permissions policies.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      RoleName: z
        .string()
        .regex(/[\w+=,.@-]+/)
        .min(1)
        .max(64),
      Action: z.literal('DeleteRolePermissionsBoundary'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteRolePermissionsBoundary = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteRolePermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM role. </p> <p>You cannot set the boundary for a service-linked role.</p> <important> <p>Deleting the permissions boundary for a role might increase its permissions. For example, it might allow anyone who assumes the role to perform all the actions granted in its permissions policies.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteRolePermissionsBoundary'),
      Version: z.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
