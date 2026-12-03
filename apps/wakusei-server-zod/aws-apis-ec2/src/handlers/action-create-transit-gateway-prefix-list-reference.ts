import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateTransitGatewayPrefixListReference = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayPrefixListReference',
    description:
      'Creates a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      PrefixListId: z.string(),
      TransitGatewayAttachmentId: z.string().exactOptional(),
      Blackhole: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayPrefixListReference'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayPrefixListReference = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayPrefixListReference',
    description:
      'Creates a reference (route) to a prefix list in a specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateTransitGatewayPrefixListReference'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
