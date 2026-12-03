import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionExportClientVpnClientCertificateRevocationList = os
  .route({
    method: 'GET',
    path: '/#Action=ExportClientVpnClientCertificateRevocationList',
    description:
      'Downloads the client certificate revocation list for the specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ExportClientVpnClientCertificateRevocationList'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionExportClientVpnClientCertificateRevocationList = os
  .route({
    method: 'POST',
    path: '/#Action=ExportClientVpnClientCertificateRevocationList',
    description:
      'Downloads the client certificate revocation list for the specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'ExportClientVpnClientCertificateRevocationList'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
