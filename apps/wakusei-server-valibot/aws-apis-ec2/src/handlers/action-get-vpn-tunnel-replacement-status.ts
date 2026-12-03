import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetVpnTunnelReplacementStatus = os
  .route({
    method: 'GET',
    path: '/#Action=GetVpnTunnelReplacementStatus',
    description: 'Get details of available tunnel endpoint maintenance.',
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
      Action: v.literal('GetVpnTunnelReplacementStatus'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('GetVpnTunnelReplacementStatus'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
