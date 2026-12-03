import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionCreateLocalGatewayRouteTableVpcAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRouteTableVpcAssociation',
    description: 'Associates the specified VPC with the specified local gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      LocalGatewayRouteTableId: type('string'),
      VpcId: type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateLocalGatewayRouteTableVpcAssociation'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'CreateLocalGatewayRouteTableVpcAssociation'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
