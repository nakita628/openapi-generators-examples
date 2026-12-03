import { os } from '@orpc/server'
import * as z from 'zod'
import { ResourceNameSchema, XmlStringMaxLen64Schema } from '../components'

export const getActionDescribePolicies = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePolicies',
    description: 'Gets information about the scaling policies in the account and Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoScalingGroupName: z.string().min(1).max(255).exactOptional(),
      PolicyNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ResourceNameSchema),
        )
        .exactOptional(),
      PolicyTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(XmlStringMaxLen64Schema),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('DescribePolicies'),
      Version: z.literal('2011-01-01'),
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribePolicies'),
      Version: z.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
