import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteLocalGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLocalGatewayRouteTable',
    description: ' Deletes a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(
    type({
      LocalGatewayRouteTableId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteLocalGatewayRouteTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLocalGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLocalGatewayRouteTable',
    description: ' Deletes a local gateway route table. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteLocalGatewayRouteTable'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
