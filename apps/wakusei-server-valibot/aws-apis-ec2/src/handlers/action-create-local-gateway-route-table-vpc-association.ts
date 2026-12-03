import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

export const getActionCreateLocalGatewayRouteTableVpcAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRouteTableVpcAssociation',
    description: 'Associates the specified VPC with the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LocalGatewayRouteTableId: v.string(),
      VpcId: v.string(),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateLocalGatewayRouteTableVpcAssociation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLocalGatewayRouteTableVpcAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLocalGatewayRouteTableVpcAssociation',
    description: 'Associates the specified VPC with the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('CreateLocalGatewayRouteTableVpcAssociation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
