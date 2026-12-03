import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayConnectPeer = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayConnectPeer',
    description: 'Deletes the specified Connect peer.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayConnectPeerId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayConnectPeer'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayConnectPeer = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayConnectPeer',
    description: 'Deletes the specified Connect peer.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTransitGatewayConnectPeer'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
