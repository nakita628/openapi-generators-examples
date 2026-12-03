import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, LocalGatewayVirtualInterfaceGroupIdSchema } from '../components'

export const getActionDescribeLocalGatewayVirtualInterfaceGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLocalGatewayVirtualInterfaceGroups',
    description: 'Describes the specified local gateway virtual interface groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayVirtualInterfaceGroupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(LocalGatewayVirtualInterfaceGroupIdSchema, z.any())),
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
      Action: z.literal('DescribeLocalGatewayVirtualInterfaceGroups'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLocalGatewayVirtualInterfaceGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLocalGatewayVirtualInterfaceGroups',
    description: 'Describes the specified local gateway virtual interface groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeLocalGatewayVirtualInterfaceGroups'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
