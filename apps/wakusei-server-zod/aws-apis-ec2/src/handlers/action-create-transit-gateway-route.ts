import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionCreateTransitGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayRoute',
    description: 'Creates a static route for the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DestinationCidrBlock: z.string(),
      TransitGatewayRouteTableId: z.string(),
      TransitGatewayAttachmentId: z.string().exactOptional(),
      Blackhole: z.stringbool().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayRoute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayRoute',
    description: 'Creates a static route for the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('CreateTransitGatewayRoute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
