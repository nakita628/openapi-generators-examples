import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeReservedNodeExchangeStatus = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedNodeExchangeStatus',
    description:
      'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ReservedNodeId?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'ReservedNodeExchangeRequestId?': type('string').narrow(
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
      Action: type("'DescribeReservedNodeExchangeStatus'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeReservedNodeExchangeStatus = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeReservedNodeExchangeStatus',
    description:
      'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      Action: type("'DescribeReservedNodeExchangeStatus'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
