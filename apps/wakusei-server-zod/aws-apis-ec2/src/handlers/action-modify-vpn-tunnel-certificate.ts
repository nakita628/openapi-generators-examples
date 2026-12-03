import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyVpnTunnelCertificate = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpnTunnelCertificate',
    description: 'Modifies the VPN tunnel endpoint certificate.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpnConnectionId: z.string(),
      VpnTunnelOutsideIpAddress: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyVpnTunnelCertificate'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('ModifyVpnTunnelCertificate'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
