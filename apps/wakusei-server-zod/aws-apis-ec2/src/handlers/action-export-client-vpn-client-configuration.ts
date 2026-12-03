import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionExportClientVpnClientConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=ExportClientVpnClientConfiguration',
    description:
      'Downloads the contents of the Client VPN endpoint configuration file for the specified Client VPN endpoint. The Client VPN endpoint configuration file includes the Client VPN endpoint and certificate information clients need to establish a connection with the Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ExportClientVpnClientConfiguration'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ExportClientVpnClientConfiguration'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
