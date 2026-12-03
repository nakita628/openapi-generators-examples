import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRouteTable',
    description:
      'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayRouteTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayRouteTable',
    description:
      'Deletes the specified transit gateway route table. You must disassociate the route table from any transit gateway route tables before you can delete it.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTransitGatewayRouteTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
