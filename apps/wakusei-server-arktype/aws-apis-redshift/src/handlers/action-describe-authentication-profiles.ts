import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeAuthenticationProfiles = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAuthenticationProfiles',
    description: 'Describes an authentication profile.',
    successDescription: 'Success',
  })
  .input(
    type({
      'AuthenticationProfileName?': type('string')
        .and(/^[a-zA-Z0-9\-]+$/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      Action: type("'DescribeAuthenticationProfiles'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAuthenticationProfiles = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAuthenticationProfiles',
    description: 'Describes an authentication profile.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeAuthenticationProfiles'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
