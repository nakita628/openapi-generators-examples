import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAssociateTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateTransitGatewayRouteTable',
    description:
      'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('AssociateTransitGatewayRouteTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateTransitGatewayRouteTable',
    description:
      'Associates the specified attachment with the specified transit gateway route table. You can associate only one route table with an attachment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('AssociateTransitGatewayRouteTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
