import { os } from '@orpc/server'
import { type } from 'arktype'
import { VpcEndpointIdSchema } from '../components'

export const getActionRejectVpcEndpointConnections = os
  .route({
    method: 'GET',
    path: '/#Action=RejectVpcEndpointConnections',
    description: 'Rejects VPC endpoint connection requests to your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ServiceId: type('string'),
      VpcEndpointId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VpcEndpointIdSchema).and('unknown')).array(),
      ),
      Action: type("'RejectVpcEndpointConnections'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRejectVpcEndpointConnections = os
  .route({
    method: 'POST',
    path: '/#Action=RejectVpcEndpointConnections',
    description: 'Rejects VPC endpoint connection requests to your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RejectVpcEndpointConnections'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
