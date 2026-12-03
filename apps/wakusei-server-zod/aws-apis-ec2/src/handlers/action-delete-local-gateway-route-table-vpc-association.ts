import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLocalGatewayRouteTableVpcAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    description: 'Deletes the specified association between a VPC and local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LocalGatewayRouteTableVpcAssociationId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRouteTableVpcAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    description: 'Deletes the specified association between a VPC and local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
