import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionTerminateClientVpnConnections = os
  .route({
    method: 'GET',
    path: '/#Action=TerminateClientVpnConnections',
    description:
      'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      'ConnectionId?': type('string'),
      'Username?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'TerminateClientVpnConnections'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionTerminateClientVpnConnections = os
  .route({
    method: 'POST',
    path: '/#Action=TerminateClientVpnConnections',
    description:
      'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'TerminateClientVpnConnections'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
