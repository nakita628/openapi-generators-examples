import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetVpnConnectionDeviceSampleConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=GetVpnConnectionDeviceSampleConfiguration',
    description:
      'Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection.',
    successDescription: 'Success',
  })
  .input(
    type({
      VpnConnectionId: type('string'),
      VpnConnectionDeviceTypeId: type('string'),
      'InternetKeyExchangeVersion?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'GetVpnConnectionDeviceSampleConfiguration'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'GetVpnConnectionDeviceSampleConfiguration'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
