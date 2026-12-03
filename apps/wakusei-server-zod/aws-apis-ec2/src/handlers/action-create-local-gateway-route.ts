import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRoute',
    description:
      '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DestinationCidrBlock: z.string().exactOptional(),
      LocalGatewayRouteTableId: z.string(),
      LocalGatewayVirtualInterfaceGroupId: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      NetworkInterfaceId: z.string().exactOptional(),
      DestinationPrefixListId: z.string().exactOptional(),
      Action: z.literal('CreateLocalGatewayRoute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLocalGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLocalGatewayRoute',
    description:
      '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
