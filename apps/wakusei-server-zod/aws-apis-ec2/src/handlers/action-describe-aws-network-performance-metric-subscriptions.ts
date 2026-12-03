import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeAwsNetworkPerformanceMetricSubscriptions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeAwsNetworkPerformanceMetricSubscriptions',
    description: 'Describes the current Infrastructure Performance metric subscriptions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeAwsNetworkPerformanceMetricSubscriptions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeAwsNetworkPerformanceMetricSubscriptions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeAwsNetworkPerformanceMetricSubscriptions',
    description: 'Describes the current Infrastructure Performance metric subscriptions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeAwsNetworkPerformanceMetricSubscriptions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
