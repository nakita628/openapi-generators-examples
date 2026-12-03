import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetVpnTunnelReplacementStatus = os
  .route({
    method: 'GET',
    path: '/#Action=GetVpnTunnelReplacementStatus',
    description: 'Get details of available tunnel endpoint maintenance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpnConnectionId: z.string(),
      VpnTunnelOutsideIpAddress: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetVpnTunnelReplacementStatus'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetVpnTunnelReplacementStatus = os
  .route({
    method: 'POST',
    path: '/#Action=GetVpnTunnelReplacementStatus',
    description: 'Get details of available tunnel endpoint maintenance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetVpnTunnelReplacementStatus'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
