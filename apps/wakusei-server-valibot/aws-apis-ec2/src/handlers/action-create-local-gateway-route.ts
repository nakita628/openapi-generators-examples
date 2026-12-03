import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionCreateLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLocalGatewayRoute',
    description:
      '<p>Creates a static route for the specified local gateway route table. You must specify one of the following targets: </p> <ul> <li> <p> <code>LocalGatewayVirtualInterfaceGroupId</code> </p> </li> <li> <p> <code>NetworkInterfaceId</code> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DestinationCidrBlock: v.optional(v.string()),
      LocalGatewayRouteTableId: v.string(),
      LocalGatewayVirtualInterfaceGroupId: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NetworkInterfaceId: v.optional(v.string()),
      DestinationPrefixListId: v.optional(v.string()),
      Action: v.literal('CreateLocalGatewayRoute'),
      Version: v.literal('2016-11-15'),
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
    v.object({ Action: v.literal('CreateLocalGatewayRoute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
