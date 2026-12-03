import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, NetworkInsightsPathIdSchema } from '../components'

export const getActionDescribeNetworkInsightsPaths = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInsightsPaths',
    description: 'Describes one or more of your paths.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NetworkInsightsPathId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([NetworkInsightsPathIdSchema, v.any()])),
        ),
      ),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeNetworkInsightsPaths'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInsightsPaths = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInsightsPaths',
    description: 'Describes one or more of your paths.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeNetworkInsightsPaths'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
