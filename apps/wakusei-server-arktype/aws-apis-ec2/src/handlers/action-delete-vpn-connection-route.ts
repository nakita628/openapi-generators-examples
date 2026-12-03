import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteVpnConnectionRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpnConnectionRoute',
    description:
      'Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.',
    successDescription: 'Success',
  })
  .input(
    type({
      DestinationCidrBlock: type('string'),
      VpnConnectionId: type('string'),
      Action: type("'DeleteVpnConnectionRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVpnConnectionRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVpnConnectionRoute',
    description:
      'Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteVpnConnectionRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
