import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeDataShares = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeDataShares',
    description:
      'Shows the status of any inbound or outbound datashares available in the specified account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DataShareArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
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
      Action: v.literal('DescribeDataShares'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeDataShares'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
