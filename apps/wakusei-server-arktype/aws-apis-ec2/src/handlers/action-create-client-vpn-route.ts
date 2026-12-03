import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionCreateClientVpnRoute = os
  .route({
    method: 'GET',
    path: '/#Action=CreateClientVpnRoute',
    description:
      'Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      DestinationCidrBlock: type('string'),
      TargetVpcSubnetId: type('string'),
      'Description?': type('string'),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateClientVpnRoute'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateClientVpnRoute = os
  .route({
    method: 'POST',
    path: '/#Action=CreateClientVpnRoute',
    description:
      'Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateClientVpnRoute'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
