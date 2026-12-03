import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionExportClientVpnClientCertificateRevocationList = os
  .route({
    method: 'GET',
    path: '/#Action=ExportClientVpnClientCertificateRevocationList',
    description:
      'Downloads the client certificate revocation list for the specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ExportClientVpnClientCertificateRevocationList'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ExportClientVpnClientCertificateRevocationList'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
