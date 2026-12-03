import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteUserPermissionsBoundary = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUserPermissionsBoundary',
    description:
      '<p>Deletes the permissions boundary for the specified IAM user.</p> <important> <p>Deleting the permissions boundary for a user might increase its permissions by allowing the user to perform all the actions granted in its permissions policies. </p> </important>',
    successDescription: 'Success',
  })
  .input(
    type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: type("'DeleteUserPermissionsBoundary'"),
      Version: type("'2010-05-08'"),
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
  .input(type({ Action: type("'DeleteUserPermissionsBoundary'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
