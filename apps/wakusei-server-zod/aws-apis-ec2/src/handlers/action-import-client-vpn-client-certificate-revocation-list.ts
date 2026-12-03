import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionImportClientVpnClientCertificateRevocationList = os
  .route({
    method: 'GET',
    path: '/#Action=ImportClientVpnClientCertificateRevocationList',
    description:
      '<p>Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list.</p> <p>Uploading a client certificate revocation list resets existing client connections.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      CertificateRevocationList: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ImportClientVpnClientCertificateRevocationList'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ImportClientVpnClientCertificateRevocationList'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
