import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, VerifiedAccessEndpointIdSchema } from '../components'

export const getActionDescribeVerifiedAccessEndpoints = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessEndpoints',
    description: 'Describe Amazon Web Services Verified Access endpoints.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VerifiedAccessEndpointId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([VerifiedAccessEndpointIdSchema, v.any()])),
        ),
      ),
      VerifiedAccessInstanceId: v.optional(v.string()),
      VerifiedAccessGroupId: v.optional(v.string()),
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
      Action: v.literal('DescribeVerifiedAccessEndpoints'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessEndpoints = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessEndpoints',
    description: 'Describe Amazon Web Services Verified Access endpoints.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeVerifiedAccessEndpoints'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
