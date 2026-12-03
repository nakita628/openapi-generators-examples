import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteClientVpnRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClientVpnRoute',
    description:
      'Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the <b>CreateClientVpnRoute</b> action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClientVpnEndpointId: v.string(),
      TargetVpcSubnetId: v.optional(v.string()),
      DestinationCidrBlock: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteClientVpnRoute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteClientVpnRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteClientVpnRoute',
    description:
      'Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the <b>CreateClientVpnRoute</b> action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteClientVpnRoute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
