import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyTransitGatewayPrefixListReference = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTransitGatewayPrefixListReference',
    description:
      'Modifies a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      PrefixListId: z.string(),
      TransitGatewayAttachmentId: z.string().exactOptional(),
      Blackhole: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyTransitGatewayPrefixListReference'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTransitGatewayPrefixListReference = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTransitGatewayPrefixListReference',
    description:
      'Modifies a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyTransitGatewayPrefixListReference'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
