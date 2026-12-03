import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyVpnTunnelCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpnTunnelCertificate',
    description: 'Modifies the VPN tunnel endpoint certificate.',
    successDescription: 'Success',
  })
  .input(
    type({
      VpnConnectionId: type('string'),
      VpnTunnelOutsideIpAddress: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyVpnTunnelCertificate'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpnTunnelCertificate = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpnTunnelCertificate',
    description: 'Modifies the VPN tunnel endpoint certificate.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyVpnTunnelCertificate'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
