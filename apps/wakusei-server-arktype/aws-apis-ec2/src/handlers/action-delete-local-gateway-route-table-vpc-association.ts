import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteLocalGatewayRouteTableVpcAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRouteTableVpcAssociation',
    description: 'Deletes the specified association between a VPC and local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      LocalGatewayRouteTableVpcAssociationId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteLocalGatewayRouteTableVpcAssociation'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'DeleteLocalGatewayRouteTableVpcAssociation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
