import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetVpnConnectionDeviceSampleConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=GetVpnConnectionDeviceSampleConfiguration',
    description:
      'Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VpnConnectionId: v.string(),
      VpnConnectionDeviceTypeId: v.string(),
      InternetKeyExchangeVersion: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('GetVpnConnectionDeviceSampleConfiguration'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetVpnConnectionDeviceSampleConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=GetVpnConnectionDeviceSampleConfiguration',
    description:
      'Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('GetVpnConnectionDeviceSampleConfiguration'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
