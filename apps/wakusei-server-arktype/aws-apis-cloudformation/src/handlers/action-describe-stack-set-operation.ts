import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeStackSetOperation = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackSetOperation',
    description: 'Returns the description of the specified StackSet operation.',
    successDescription: 'Success',
  })
  .input(
    type({
      StackSetName: type('string'),
      OperationId: type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'DescribeStackSetOperation'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStackSetOperation = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStackSetOperation',
    description: 'Returns the description of the specified StackSet operation.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeStackSetOperation'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
