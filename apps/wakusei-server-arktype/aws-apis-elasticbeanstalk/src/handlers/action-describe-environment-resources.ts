import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeEnvironmentResources = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentResources',
    description: 'Returns AWS resources for this environment.',
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentId?': type('string'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      Action: type("'DescribeEnvironmentResources'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEnvironmentResources = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEnvironmentResources',
    description: 'Returns AWS resources for this environment.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeEnvironmentResources'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
