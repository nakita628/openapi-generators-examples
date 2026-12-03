import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeDataSharesForConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDataSharesForConsumer',
    description:
      'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ConsumerArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Status: v.optional(v.picklist(['ACTIVE', 'AVAILABLE'])),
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
      Action: v.literal('DescribeDataSharesForConsumer'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeDataSharesForConsumer'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
