import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeDataShares = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDataShares',
    description:
      'Shows the status of any inbound or outbound datashares available in the specified account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DataShareArn?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DescribeDataShares'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDataShares = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDataShares',
    description:
      'Shows the status of any inbound or outbound datashares available in the specified account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeDataShares'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
