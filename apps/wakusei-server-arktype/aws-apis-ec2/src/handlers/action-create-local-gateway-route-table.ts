import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionCreateLocalGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRouteTable',
    description: ' Creates a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(
    type({
      LocalGatewayId: type('string'),
      'Mode?': type("'direct-vpc-routing' | 'coip'"),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateLocalGatewayRouteTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLocalGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLocalGatewayRouteTable',
    description: ' Creates a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateLocalGatewayRouteTable'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
