import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionReplaceVpnTunnel = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceVpnTunnel',
    description: 'Trigger replacement of specified VPN tunnel.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VpnConnectionId: v.string(),
      VpnTunnelOutsideIpAddress: v.string(),
      ApplyPendingMaintenance: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ReplaceVpnTunnel'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('ReplaceVpnTunnel'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
