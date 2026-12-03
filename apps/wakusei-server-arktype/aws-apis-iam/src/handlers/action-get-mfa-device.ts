import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=GetMFADevice',
    description: 'Retrieves information about an MFA device for a specified user.',
    successDescription: 'Success',
  })
  .input(
    type({
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      Action: type("'GetMFADevice'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=GetMFADevice',
    description: 'Retrieves information about an MFA device for a specified user.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'GetMFADevice'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
