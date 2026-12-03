import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayMulticastDomain = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayMulticastDomain',
    description: 'Deletes the specified transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayMulticastDomainId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayMulticastDomain'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayMulticastDomain = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayMulticastDomain',
    description: 'Deletes the specified transit gateway multicast domain.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DeleteTransitGatewayMulticastDomain'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
