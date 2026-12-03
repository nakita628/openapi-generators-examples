import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeDataSharesForConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDataSharesForConsumer',
    description:
      'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ConsumerArn?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'Status?': type("'ACTIVE' | 'AVAILABLE'"),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DescribeDataSharesForConsumer'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDataSharesForConsumer = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDataSharesForConsumer',
    description:
      'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeDataSharesForConsumer'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
