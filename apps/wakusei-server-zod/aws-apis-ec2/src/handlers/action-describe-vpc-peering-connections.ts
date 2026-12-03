import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, VpcPeeringConnectionIdSchema } from '../components'

export const getActionDescribeVpcPeeringConnections = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcPeeringConnections',
    description: 'Describes one or more of your VPC peering connections.',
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
      VpcPeeringConnectionId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(VpcPeeringConnectionIdSchema, z.any())),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      Action: z.literal('DescribeVpcPeeringConnections'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpcPeeringConnections = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpcPeeringConnections',
    description: 'Describes one or more of your VPC peering connections.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeVpcPeeringConnections'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
