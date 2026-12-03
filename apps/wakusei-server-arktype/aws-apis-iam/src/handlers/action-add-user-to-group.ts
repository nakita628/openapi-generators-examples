import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAddUserToGroup = os
  .route({
    method: 'GET',
    path: '/#Action=AddUserToGroup',
    description: 'Adds the specified user to the specified group.',
    successDescription: 'Success',
  })
  .input(
    type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'AddUserToGroup'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddUserToGroup = os
  .route({
    method: 'POST',
    path: '/#Action=AddUserToGroup',
    description: 'Adds the specified user to the specified group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AddUserToGroup'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
