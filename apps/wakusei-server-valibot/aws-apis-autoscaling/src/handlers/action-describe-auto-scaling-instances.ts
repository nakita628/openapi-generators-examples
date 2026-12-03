import { os } from '@orpc/server'
import * as v from 'valibot'
import { XmlStringMaxLen19Schema } from '../components'

export const getActionDescribeAutoScalingInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAutoScalingInstances',
    description: 'Gets information about the Auto Scaling instances in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XmlStringMaxLen19Schema),
        ),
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
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeAutoScalingInstances'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAutoScalingInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAutoScalingInstances',
    description: 'Gets information about the Auto Scaling instances in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeAutoScalingInstances'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
