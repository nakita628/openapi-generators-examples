import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteClientVpnEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClientVpnEndpoint',
    description:
      'Deletes the specified Client VPN endpoint. You must disassociate all target networks before you can delete a Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteClientVpnEndpoint'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DeleteClientVpnEndpoint'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
