import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, TransitGatewayIdSchema } from '../components'

export const getActionDescribeTransitGateways = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTransitGateways',
    description:
      'Describes one or more transit gateways. By default, all transit gateways are described. Alternatively, you can filter the results.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TransitGatewayIdSchema, z.any())),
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
      Action: z.literal('DescribeTransitGateways'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTransitGateways = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTransitGateways',
    description:
      'Describes one or more transit gateways. By default, all transit gateways are described. Alternatively, you can filter the results.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeTransitGateways'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
