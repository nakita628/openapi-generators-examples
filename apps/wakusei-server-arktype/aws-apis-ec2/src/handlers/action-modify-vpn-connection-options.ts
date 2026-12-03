import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyVpnConnectionOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpnConnectionOptions',
    description:
      '<p>Modifies the connection options for your Site-to-Site VPN connection.</p> <p>When you modify the VPN connection options, the VPN endpoint IP addresses on the Amazon Web Services side do not change, and the tunnel options do not change. Your VPN connection will be temporarily unavailable for a brief period while the VPN connection is updated.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      VpnConnectionId: type('string'),
      'LocalIpv4NetworkCidr?': type('string'),
      'RemoteIpv4NetworkCidr?': type('string'),
      'LocalIpv6NetworkCidr?': type('string'),
      'RemoteIpv6NetworkCidr?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyVpnConnectionOptions'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'ModifyVpnConnectionOptions'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
