import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    description: ' Deletes a local gateway route table virtual interface group association. ',
    successDescription: 'Success',
  })
  .input(
    type({
      LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    description: ' Deletes a local gateway route table virtual interface group association. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
