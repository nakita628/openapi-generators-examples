import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, LocalGatewayRouteTableVpcAssociationIdSchema } from '../components'

export const getActionDescribeLocalGatewayRouteTableVpcAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLocalGatewayRouteTableVpcAssociations',
    description:
      'Describes the specified associations between VPCs and local gateway route tables.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LocalGatewayRouteTableVpcAssociationId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([LocalGatewayRouteTableVpcAssociationIdSchema, v.any()])),
        ),
      ),
      Filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 5, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(5),
          v.maxValue(1000),
        ),
      ),
      NextToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DescribeLocalGatewayRouteTableVpcAssociations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLocalGatewayRouteTableVpcAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLocalGatewayRouteTableVpcAssociations',
    description:
      'Describes the specified associations between VPCs and local gateway route tables.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Action: v.literal('DescribeLocalGatewayRouteTableVpcAssociations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
