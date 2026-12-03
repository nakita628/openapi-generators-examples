import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeDataSharesForProducer = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDataSharesForProducer',
    description:
      'Returns a list of datashares when the account identifier being called is a producer account identifier.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ProducerArn?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'Status?': type(
        "'ACTIVE' | 'AUTHORIZED' | 'PENDING_AUTHORIZATION' | 'DEAUTHORIZED' | 'REJECTED'",
      ),
      'MaxRecords?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Marker?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DescribeDataSharesForProducer'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeDataSharesForProducer = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeDataSharesForProducer',
    description:
      'Returns a list of datashares when the account identifier being called is a producer account identifier.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeDataSharesForProducer'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
