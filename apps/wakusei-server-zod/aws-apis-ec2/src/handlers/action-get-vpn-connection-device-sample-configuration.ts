import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetVpnConnectionDeviceSampleConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=GetVpnConnectionDeviceSampleConfiguration',
    description:
      'Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VpnConnectionId: z.string(),
      VpnConnectionDeviceTypeId: z.string(),
      InternetKeyExchangeVersion: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetVpnConnectionDeviceSampleConfiguration'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('GetVpnConnectionDeviceSampleConfiguration'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
