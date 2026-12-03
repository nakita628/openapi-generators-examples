import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResourceNameSchema, XmlStringMaxLen64Schema } from '../components'

export const getActionDescribePolicies = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePolicies',
    description: 'Gets information about the scaling policies in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AutoScalingGroupName: v.optional(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      ),
      PolicyNames: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ResourceNameSchema),
        ),
      ),
      PolicyTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XmlStringMaxLen64Schema),
        ),
      ),
      NextToken: v.optional(v.string()),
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
      Action: v.literal('DescribePolicies'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePolicies = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePolicies',
    description: 'Gets information about the scaling policies in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribePolicies'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
