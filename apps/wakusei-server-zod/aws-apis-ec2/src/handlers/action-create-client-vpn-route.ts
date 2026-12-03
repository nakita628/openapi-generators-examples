import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateClientVpnRoute = os
  .route({
    method: 'GET',
    path: '/#Action=CreateClientVpnRoute',
    description:
      'Adds a route to a network to a Client VPN endpoint. Each Client VPN endpoint has a route table that describes the available destination network routes. Each route in the route table specifies the path for traﬃc to speciﬁc resources or networks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      DestinationCidrBlock: z.string(),
      TargetVpcSubnetId: z.string(),
      Description: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateClientVpnRoute'),
      Version: z.literal('2016-11-15'),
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
  .input(z.object({ Action: z.literal('CreateClientVpnRoute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
