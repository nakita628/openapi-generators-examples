import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DryRun: z.stringbool().exactOptional(),
      InstanceType: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(InstanceTypeSchema).min(0).max(100),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(100),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeInstanceTypes'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeInstanceTypes'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
