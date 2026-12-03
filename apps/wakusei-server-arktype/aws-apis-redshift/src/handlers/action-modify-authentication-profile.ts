import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyAuthenticationProfile = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyAuthenticationProfile',
    description: 'Modifies an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      AuthenticationProfileName: type('string')
        .and(/^[a-zA-Z0-9\-]+$/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      AuthenticationProfileContent: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'ModifyAuthenticationProfile'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyAuthenticationProfile = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyAuthenticationProfile',
    description: 'Modifies an authentication profile.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyAuthenticationProfile'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
