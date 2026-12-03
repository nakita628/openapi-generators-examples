import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeReservedNodeExchangeStatus = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedNodeExchangeStatus',
    description:
      'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ReservedNodeId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ReservedNodeExchangeRequestId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Marker: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('DescribeReservedNodeExchangeStatus'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeReservedNodeExchangeStatus'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
