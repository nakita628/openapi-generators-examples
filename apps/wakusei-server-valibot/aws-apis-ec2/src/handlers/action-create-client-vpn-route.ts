import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCreateClientVpnRoute = os
  .route({
    method: 'GET',
    path: '/#Action=CreateClientVpnRoute',
    description:
      'Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClientVpnEndpointId: v.string(),
      DestinationCidrBlock: v.string(),
      TargetVpcSubnetId: v.string(),
      Description: v.optional(v.string()),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateClientVpnRoute'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('CreateClientVpnRoute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
