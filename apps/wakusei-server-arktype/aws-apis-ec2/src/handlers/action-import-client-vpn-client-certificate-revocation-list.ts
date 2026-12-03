import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionImportClientVpnClientCertificateRevocationList = os
  .route({
    method: 'GET',
    path: '/#Action=ImportClientVpnClientCertificateRevocationList',
    description:
      '<p>Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list.</p> <p>Uploading a client certificate revocation list resets existing client connections.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      CertificateRevocationList: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ImportClientVpnClientCertificateRevocationList'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionImportClientVpnClientCertificateRevocationList = os
  .route({
    method: 'POST',
    path: '/#Action=ImportClientVpnClientCertificateRevocationList',
    description:
      '<p>Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list.</p> <p>Uploading a client certificate revocation list resets existing client connections.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'ImportClientVpnClientCertificateRevocationList'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
