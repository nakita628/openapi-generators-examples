import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteRolePermissionsBoundary = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteRolePermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM role. </p> <p>You cannot set the boundary for a service-linked role.</p> <important> <p>Deleting the permissions boundary for a role might increase its permissions. For example, it might allow anyone who assumes the role to perform all the actions granted in its permissions policies.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: type("'DeleteRolePermissionsBoundary'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'DeleteRolePermissionsBoundary'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
