import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteVpnConnectionRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpnConnectionRoute',
    description:
      'Deletes the specified static route associated with a VPN connection between an existing virtual private gateway and a VPN customer gateway. The static route allows traffic to be routed from the virtual private gateway to the VPN customer gateway.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DestinationCidrBlock: v.string(),
      VpnConnectionId: v.string(),
      Action: v.literal('DeleteVpnConnectionRoute'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({ Action: v.literal('DeleteVpnConnectionRoute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
