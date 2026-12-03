import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionReplaceTransitGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceTransitGatewayRoute',
    description: 'Replaces the specified route in the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DestinationCidrBlock: z.string(),
      TransitGatewayRouteTableId: z.string(),
      TransitGatewayAttachmentId: z.string().exactOptional(),
      Blackhole: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ReplaceTransitGatewayRoute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceTransitGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceTransitGatewayRoute',
    description: 'Replaces the specified route in the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ReplaceTransitGatewayRoute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
