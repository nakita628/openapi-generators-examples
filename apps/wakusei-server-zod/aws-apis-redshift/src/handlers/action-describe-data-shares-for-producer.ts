import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeDataSharesForProducer = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDataSharesForProducer',
    description:
      'Returns a list of datashares when the account identifier being called is a producer account identifier.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ProducerArn: z.string().max(2147483647).exactOptional(),
      Status: z
        .enum(['ACTIVE', 'AUTHORIZED', 'PENDING_AUTHORIZATION', 'DEAUTHORIZED', 'REJECTED'])
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      Action: z.literal('DescribeDataSharesForProducer'),
      Version: z.literal('2012-12-01'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeDataSharesForProducer'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
