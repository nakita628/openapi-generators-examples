import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteRolePermissionsBoundary = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRolePermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM role. </p> <p>You cannot set the boundary for a service-linked role.</p> <important> <p>Deleting the permissions boundary for a role might increase its permissions. For example, it might allow anyone who assumes the role to perform all the actions granted in its permissions policies.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      RoleName: v.pipe(v.string(), v.regex(/[\w+=,.@-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      Action: v.literal('DeleteRolePermissionsBoundary'),
      Version: v.literal('2010-05-08'),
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
    v.object({
      Action: v.literal('DeleteRolePermissionsBoundary'),
      Version: v.literal('2010-05-08'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
