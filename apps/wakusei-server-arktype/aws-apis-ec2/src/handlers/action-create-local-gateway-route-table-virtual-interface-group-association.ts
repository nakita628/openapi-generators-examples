import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    description: ' Creates a local gateway route table virtual interface group association. ',
    successDescription: 'Success',
  })
  .input(
    type({
      LocalGatewayRouteTableId: type('string'),
      LocalGatewayVirtualInterfaceGroupId: type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation',
    description: ' Creates a local gateway route table virtual interface group association. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'CreateLocalGatewayRouteTableVirtualInterfaceGroupAssociation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
