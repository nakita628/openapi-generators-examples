import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateRoleDescription = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateRoleDescription',
    description:
      '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      RoleName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Description: type('string')
        .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      Action: type("'UpdateRoleDescription'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateRoleDescription = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateRoleDescription',
    description:
      '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'UpdateRoleDescription'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
