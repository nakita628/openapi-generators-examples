import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteClientVpnEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClientVpnEndpoint',
    description:
      'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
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
      Action: v.literal('DeleteClientVpnEndpoint'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('DeleteClientVpnEndpoint'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
