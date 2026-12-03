import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteClientVpnEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClientVpnEndpoint',
    description:
      'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteClientVpnEndpoint'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteClientVpnEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteClientVpnEndpoint',
    description:
      'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteClientVpnEndpoint'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
