import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeDataSharesForProducer = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDataSharesForProducer',
    description:
      'Returns a list of datashares when the account identifier being called is a producer account identifier.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ProducerArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Status: v.optional(
        v.picklist(['ACTIVE', 'AUTHORIZED', 'PENDING_AUTHORIZATION', 'DEAUTHORIZED', 'REJECTED']),
      ),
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
      Action: v.literal('DescribeDataSharesForProducer'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeDataSharesForProducer'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
