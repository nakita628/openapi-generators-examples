import { os } from '@orpc/server'
import { type } from 'arktype'
import { NetworkInterfaceIdSchema } from '../components'

export const getActionDeregisterTransitGatewayMulticastGroupMembers = os
  .route({
    method: 'GET',
    path: '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    description:
      'Deregisters the specified members (network interfaces) from the transit gateway multicast group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'TransitGatewayMulticastDomainId?': type('string'),
      'GroupIpAddress?': type('string'),
      'NetworkInterfaceIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(NetworkInterfaceIdSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeregisterTransitGatewayMulticastGroupMembers'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeregisterTransitGatewayMulticastGroupMembers = os
  .route({
    method: 'POST',
    path: '/#Action=DeregisterTransitGatewayMulticastGroupMembers',
    description:
      'Deregisters the specified members (network interfaces) from the transit gateway multicast group.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DeregisterTransitGatewayMulticastGroupMembers'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
