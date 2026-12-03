import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyLocalGatewayRoute',
    description: 'Modifies the specified local gateway route.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DestinationCidrBlock: v.optional(v.string()),
      LocalGatewayRouteTableId: v.string(),
      LocalGatewayVirtualInterfaceGroupId: v.optional(v.string()),
      NetworkInterfaceId: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DestinationPrefixListId: v.optional(v.string()),
      Action: v.literal('ModifyLocalGatewayRoute'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyLocalGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyLocalGatewayRoute',
    description: 'Modifies the specified local gateway route.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ModifyLocalGatewayRoute'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
