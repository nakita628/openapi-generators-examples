import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyLocalGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyLocalGatewayRoute',
    description: 'Modifies the specified local gateway route.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DestinationCidrBlock: z.string().exactOptional(),
      LocalGatewayRouteTableId: z.string(),
      LocalGatewayVirtualInterfaceGroupId: z.string().exactOptional(),
      NetworkInterfaceId: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      DestinationPrefixListId: z.string().exactOptional(),
      Action: z.literal('ModifyLocalGatewayRoute'),
      Version: z.literal('2016-11-15'),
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
    z.object({ Action: z.literal('ModifyLocalGatewayRoute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
