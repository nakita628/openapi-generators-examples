import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeDataSharesForConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDataSharesForConsumer',
    description:
      'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ConsumerArn: z.string().max(2147483647).exactOptional(),
      Status: z.enum(['ACTIVE', 'AVAILABLE']).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Marker: z.string().max(2147483647).exactOptional(),
      Action: z.literal('DescribeDataSharesForConsumer'),
      Version: z.literal('2012-12-01'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeDataSharesForConsumer'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
