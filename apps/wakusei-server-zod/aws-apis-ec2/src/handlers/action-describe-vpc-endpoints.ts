import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, VpcEndpointIdSchema } from '../components'

export const getActionDescribeVpcEndpoints = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcEndpoints',
    description: 'Describes your VPC endpoints.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      VpcEndpointId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(VpcEndpointIdSchema, z.any())),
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
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeVpcEndpoints'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpcEndpoints = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpcEndpoints',
    description: 'Describes your VPC endpoints.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeVpcEndpoints'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
