import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, VerifiedAccessInstanceIdSchema } from '../components'

export const getActionDescribeVerifiedAccessInstanceLoggingConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    description:
      'Describes the current logging configuration for the Amazon Web Services Verified Access instances.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessInstanceId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([VerifiedAccessInstanceIdSchema, v.any()])),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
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
      Action: v.literal('DescribeVerifiedAccessInstanceLoggingConfigurations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessInstanceLoggingConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    description:
      'Describes the current logging configuration for the Amazon Web Services Verified Access instances.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeVerifiedAccessInstanceLoggingConfigurations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
