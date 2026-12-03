import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeEnvironmentManagedActions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironmentManagedActions',
    description: "Lists an environment's upcoming and in-progress managed actions.",
    successDescription: 'Success',
  })
  .input(
    type({
      'EnvironmentName?': type('string'),
      'EnvironmentId?': type('string'),
      'Status?': type("'Scheduled' | 'Pending' | 'Running' | 'Unknown'"),
      Action: type("'DescribeEnvironmentManagedActions'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEnvironmentManagedActions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEnvironmentManagedActions',
    description: "Lists an environment's upcoming and in-progress managed actions.",
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DescribeEnvironmentManagedActions'"), Version: type("'2010-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
