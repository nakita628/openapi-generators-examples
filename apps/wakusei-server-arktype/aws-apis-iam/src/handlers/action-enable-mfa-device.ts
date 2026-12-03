import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionEnableMFADevice = os
  .route({
    method: 'GET',
    path: '/#Action=EnableMFADevice',
    description:
      'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserName: type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      SerialNumber: type('string')
        .and(/[\w+=\/:,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      AuthenticationCode1: type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
      AuthenticationCode2: type('string')
        .and(/[\d]+/)
        .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters')),
      Action: type("'EnableMFADevice'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableMFADevice = os
  .route({
    method: 'POST',
    path: '/#Action=EnableMFADevice',
    description:
      'Enables the specified MFA device and associates it with the specified IAM user. When enabled, the MFA device is required for every subsequent login by the IAM user associated with the device.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'EnableMFADevice'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
