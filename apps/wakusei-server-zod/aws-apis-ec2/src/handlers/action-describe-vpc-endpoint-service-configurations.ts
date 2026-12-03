import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, VpcEndpointServiceIdSchema } from '../components'

export const getActionDescribeVpcEndpointServiceConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcEndpointServiceConfigurations',
    description:
      'Describes the VPC endpoint service configurations in your account (your services).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ServiceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(VpcEndpointServiceIdSchema, z.any())),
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
      Action: z.literal('DescribeVpcEndpointServiceConfigurations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpcEndpointServiceConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpcEndpointServiceConfigurations',
    description:
      'Describes the VPC endpoint service configurations in your account (your services).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeVpcEndpointServiceConfigurations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
