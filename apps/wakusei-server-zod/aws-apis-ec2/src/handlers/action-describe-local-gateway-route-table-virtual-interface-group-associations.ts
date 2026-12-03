import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FilterSchema,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
} from '../components'

export const getActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
    description:
      'Describes the associations between virtual interface groups and local gateway route tables.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.intersection(LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema, z.any()),
          ),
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
      Action: z.literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
    description:
      'Describes the associations between virtual interface groups and local gateway route tables.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
