import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeEnvironmentManagedActionHistory = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentManagedActionHistory',
    description: "Lists an environment's completed and failed managed actions.",
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentId?': type('string'),
      'EnvironmentName?': type('string')
        .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'NextToken?': type('string'),
      'MaxItems?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      Action: type("'DescribeEnvironmentManagedActionHistory'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEnvironmentManagedActionHistory = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEnvironmentManagedActionHistory',
    description: "Lists an environment's completed and failed managed actions.",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxItems?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeEnvironmentManagedActionHistory'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
