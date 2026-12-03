import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionImportClientVpnClientCertificateRevocationList = os
  .route({
    method: 'GET',
    path: '/#Action=ImportClientVpnClientCertificateRevocationList',
    description:
      '<p>Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list.</p> <p>Uploading a client certificate revocation list resets existing client connections.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClientVpnEndpointId: v.string(),
      CertificateRevocationList: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ImportClientVpnClientCertificateRevocationList'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ImportClientVpnClientCertificateRevocationList'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
