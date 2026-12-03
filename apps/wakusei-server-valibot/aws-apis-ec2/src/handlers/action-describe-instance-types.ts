import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, InstanceTypeSchema } from '../components'

export const getActionDescribeInstanceTypes = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInstanceTypes',
    description:
      'Describes the details of the instance types that are offered in a location. The results can be filtered by the attributes of the instance types.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      InstanceType: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InstanceTypeSchema),
          v.minLength(0),
          v.maxLength(100),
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
          v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(100),
        ),
      ),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeInstanceTypes'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeInstanceTypes = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeInstanceTypes',
    description:
      'Describes the details of the instance types that are offered in a location. The results can be filtered by the attributes of the instance types.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeInstanceTypes'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
