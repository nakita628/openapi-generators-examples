import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, InternetGatewayIdSchema } from '../components'

export const getActionDescribeInternetGateways = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeInternetGateways',
    description: 'Describes one or more of your internet gateways.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      InternetGatewayId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(InternetGatewayIdSchema, z.any())),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      Action: z.literal('DescribeInternetGateways'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeInternetGateways = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeInternetGateways',
    description: 'Describes one or more of your internet gateways.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeInternetGateways'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
