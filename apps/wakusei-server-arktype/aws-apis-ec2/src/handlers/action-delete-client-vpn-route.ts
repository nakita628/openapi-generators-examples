import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteClientVpnRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClientVpnRoute',
    description:
      'Deletes a route from a Client VPN endpoint. You can only delete routes that you manually added using the <b>CreateClientVpnRoute</b> action. You cannot delete routes that were automatically added when associating a subnet. To remove routes that have been automatically added, disassociate the target subnet from the Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      'TargetVpcSubnetId?': type('string'),
      DestinationCidrBlock: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteClientVpnRoute'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DeleteClientVpnRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
