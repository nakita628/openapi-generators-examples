import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeLoggingStatus = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoggingStatus',
    description:
      'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DescribeLoggingStatus'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLoggingStatus = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLoggingStatus',
    description:
      'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeLoggingStatus'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
