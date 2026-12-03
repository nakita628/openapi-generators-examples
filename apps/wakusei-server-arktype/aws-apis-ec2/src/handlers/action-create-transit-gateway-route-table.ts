import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayRouteTable',
    description: 'Creates a route table for the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayId: type('string'),
      'TagSpecifications?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayRouteTable'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayRouteTable',
    description: 'Creates a route table for the specified transit gateway.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateTransitGatewayRouteTable'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
