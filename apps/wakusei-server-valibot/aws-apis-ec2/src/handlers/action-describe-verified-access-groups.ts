import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, VerifiedAccessGroupIdSchema } from '../components'

export const getActionDescribeVerifiedAccessGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessGroups',
    description: 'Describe details of existing Verified Access groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessGroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([VerifiedAccessGroupIdSchema, v.any()])),
        ),
      ),
      VerifiedAccessInstanceId: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeVerifiedAccessGroups'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessGroups',
    description: 'Describe details of existing Verified Access groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeVerifiedAccessGroups'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
