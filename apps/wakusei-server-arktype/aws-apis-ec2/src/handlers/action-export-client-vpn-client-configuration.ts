import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionExportClientVpnClientConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=ExportClientVpnClientConfiguration',
    description:
      'Downloads the contents of the Client VPN endpoint configuration file for the specified Client VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and certificate information clients need to establish a connection with the Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ExportClientVpnClientConfiguration'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionExportClientVpnClientConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=ExportClientVpnClientConfiguration',
    description:
      'Downloads the contents of the Client VPN endpoint configuration file for the specified Client VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and certificate information clients need to establish a connection with the Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'ExportClientVpnClientConfiguration'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
