import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, TransitGatewayMulticastDomainIdSchema } from '../components'

export const getActionDescribeTransitGatewayMulticastDomains = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTransitGatewayMulticastDomains',
    description: 'Describes one or more transit gateway multicast domains.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayMulticastDomainIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TransitGatewayMulticastDomainIdSchema, z.any())),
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
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeTransitGatewayMulticastDomains'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTransitGatewayMulticastDomains = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTransitGatewayMulticastDomains',
    description: 'Describes one or more transit gateway multicast domains.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeTransitGatewayMulticastDomains'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
