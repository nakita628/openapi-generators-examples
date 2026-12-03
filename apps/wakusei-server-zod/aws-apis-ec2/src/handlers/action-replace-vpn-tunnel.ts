import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionReplaceVpnTunnel = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceVpnTunnel',
    description: 'Trigger replacement of specified VPN tunnel.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpnConnectionId: z.string(),
      VpnTunnelOutsideIpAddress: z.string(),
      ApplyPendingMaintenance: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ReplaceVpnTunnel'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('ReplaceVpnTunnel'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
