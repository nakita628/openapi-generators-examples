import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteLocalGatewayRouteTableVpcAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    description: 'Deletes the specified association between a VPC and local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LocalGatewayRouteTableVpcAssociationId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DeleteLocalGatewayRouteTableVpcAssociation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
