import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayRoute = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRoute',
    description: 'Deletes the specified route from the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      DestinationCidrBlock: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayRoute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayRoute = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayRoute',
    description: 'Deletes the specified route from the specified transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteTransitGatewayRoute'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
