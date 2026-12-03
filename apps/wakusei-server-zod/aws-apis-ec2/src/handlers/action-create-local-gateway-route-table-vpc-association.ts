import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionCreateLocalGatewayRouteTableVpcAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRouteTableVpcAssociation',
    description: 'Associates the specified VPC with the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayRouteTableId: z.string(),
      VpcId: z.string(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateLocalGatewayRouteTableVpcAssociation'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('CreateLocalGatewayRouteTableVpcAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
