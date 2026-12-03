import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteClientVpnRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClientVpnRoute',
    description:
      'Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the <b>CreateClientVpnRoute</b> action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      TargetVpcSubnetId: z.string().exactOptional(),
      DestinationCidrBlock: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteClientVpnRoute'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('DeleteClientVpnRoute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
