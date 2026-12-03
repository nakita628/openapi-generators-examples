import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRemoveUserFromGroup = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveUserFromGroup',
    description: 'Removes the specified user from the specified group.',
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
      Action: type("'RemoveUserFromGroup'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveUserFromGroup = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveUserFromGroup',
    description: 'Removes the specified user from the specified group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RemoveUserFromGroup'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
