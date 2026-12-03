import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeReservedNodeExchangeStatus = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeReservedNodeExchangeStatus',
    description:
      'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReservedNodeId: z.string().max(2147483647).exactOptional(),
      ReservedNodeExchangeRequestId: z.string().max(2147483647).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      Action: z.literal('DescribeReservedNodeExchangeStatus'),
      Version: z.literal('2012-12-01'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeReservedNodeExchangeStatus'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
