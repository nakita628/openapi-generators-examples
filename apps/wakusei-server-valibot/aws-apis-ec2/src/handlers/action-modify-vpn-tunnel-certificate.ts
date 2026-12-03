import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyVpnTunnelCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpnTunnelCertificate',
    description: 'Modifies the VPN tunnel endpoint certificate.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VpnConnectionId: v.string(),
      VpnTunnelOutsideIpAddress: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyVpnTunnelCertificate'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({ Action: v.literal('ModifyVpnTunnelCertificate'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
