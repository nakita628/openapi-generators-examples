import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyVpnConnectionOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpnConnectionOptions',
    description:
      '<p>Modifies the connection options for your Site-to-Site VPN connection.</p> <p>When you modify the VPN connection options, the VPN endpoint IP addresses on the Amazon Web Services side do not change, and the tunnel options do not change. Your VPN connection will be temporarily unavailable for a brief period while the VPN connection is updated.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpnConnectionId: z.string(),
      LocalIpv4NetworkCidr: z.string().exactOptional(),
      RemoteIpv4NetworkCidr: z.string().exactOptional(),
      LocalIpv6NetworkCidr: z.string().exactOptional(),
      RemoteIpv6NetworkCidr: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyVpnConnectionOptions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpnConnectionOptions = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpnConnectionOptions',
    description:
      '<p>Modifies the connection options for your Site-to-Site VPN connection.</p> <p>When you modify the VPN connection options, the VPN endpoint IP addresses on the Amazon Web Services side do not change, and the tunnel options do not change. Your VPN connection will be temporarily unavailable for a brief period while the VPN connection is updated.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyVpnConnectionOptions'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
