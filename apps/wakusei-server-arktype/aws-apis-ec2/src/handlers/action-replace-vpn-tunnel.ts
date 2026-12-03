import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionReplaceVpnTunnel = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceVpnTunnel',
    description: 'Trigger replacement of specified VPN tunnel.',
    successDescription: 'Success',
  })
  .input(
    type({
      VpnConnectionId: type('string'),
      VpnTunnelOutsideIpAddress: type('string'),
      'ApplyPendingMaintenance?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ReplaceVpnTunnel'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceVpnTunnel = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceVpnTunnel',
    description: 'Trigger replacement of specified VPN tunnel.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ReplaceVpnTunnel'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
