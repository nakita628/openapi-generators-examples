import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteGroup',
    description:
      'Deletes the specified IAM group. The group must not contain any users or have any attached policies.',
    successDescription: 'Success',
  })
  .input(
    type({
      GroupName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'DeleteGroup'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteGroup',
    description:
      'Deletes the specified IAM group. The group must not contain any users or have any attached policies.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteGroup'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
