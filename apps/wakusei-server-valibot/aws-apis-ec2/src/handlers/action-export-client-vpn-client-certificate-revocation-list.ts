import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionExportClientVpnClientCertificateRevocationList = os
  .route({
    method: 'GET',
    path: '/#Action=ExportClientVpnClientCertificateRevocationList',
    description:
      'Downloads the client certificate revocation list for the specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClientVpnEndpointId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ExportClientVpnClientCertificateRevocationList'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ExportClientVpnClientCertificateRevocationList'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
