import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListMetricStreams = os
  .route({
    method: 'GET',
    path: '/#Action=ListMetricStreams',
    description: 'Returns a list of metric streams in this account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      Action: v.literal('ListMetricStreams'),
      Version: v.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListMetricStreams = os
  .route({
    method: 'POST',
    path: '/#Action=ListMetricStreams',
    description: 'Returns a list of metric streams in this account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('ListMetricStreams'),
      Version: v.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
