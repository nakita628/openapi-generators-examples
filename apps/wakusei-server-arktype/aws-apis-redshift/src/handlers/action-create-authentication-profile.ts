import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCreateAuthenticationProfile = os
  .route({
    method: 'GET',
    path: '/#Action=CreateAuthenticationProfile',
    description: 'Creates an authentication profile with the specified parameters.',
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
      Action: type("'CreateAuthenticationProfile'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateAuthenticationProfile = os
  .route({
    method: 'POST',
    path: '/#Action=CreateAuthenticationProfile',
    description: 'Creates an authentication profile with the specified parameters.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateAuthenticationProfile'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
