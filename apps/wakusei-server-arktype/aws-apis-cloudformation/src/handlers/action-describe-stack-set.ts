import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeStackSet = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStackSet',
    description: 'Returns the description of the specified StackSet.',
    successDescription: 'Success',
  })
  .input(
    type({
      StackSetName: type('string'),
      'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
      Action: type("'DescribeStackSet'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStackSet = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStackSet',
    description: 'Returns the description of the specified StackSet.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeStackSet'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
