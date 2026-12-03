import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateTransitGatewayRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateTransitGatewayRouteTable',
    description: 'Disassociates a resource attachment from a transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      TransitGatewayAttachmentId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisassociateTransitGatewayRouteTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateTransitGatewayRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateTransitGatewayRouteTable',
    description: 'Disassociates a resource attachment from a transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DisassociateTransitGatewayRouteTable'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
