import { os } from '@orpc/server'
import * as z from 'zod'
import { EgressOnlyInternetGatewayIdSchema, FilterSchema } from '../components'

export const getActionDescribeEgressOnlyInternetGateways = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEgressOnlyInternetGateways',
    description: 'Describes one or more of your egress-only internet gateways.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      EgressOnlyInternetGatewayId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(EgressOnlyInternetGatewayIdSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(255),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('DescribeEgressOnlyInternetGateways'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEgressOnlyInternetGateways = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEgressOnlyInternetGateways',
    description: 'Describes one or more of your egress-only internet gateways.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeEgressOnlyInternetGateways'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
