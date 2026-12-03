import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, TrafficMirrorTargetIdSchema } from '../components'

export const getActionDescribeTrafficMirrorTargets = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTrafficMirrorTargets',
    description: 'Information about one or more Traffic Mirror targets.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TrafficMirrorTargetId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TrafficMirrorTargetIdSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeTrafficMirrorTargets'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTrafficMirrorTargets = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTrafficMirrorTargets',
    description: 'Information about one or more Traffic Mirror targets.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeTrafficMirrorTargets'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
