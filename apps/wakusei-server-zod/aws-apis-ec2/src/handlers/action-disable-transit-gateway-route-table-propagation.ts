import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=DisableTransitGatewayRouteTablePropagation',
    description:
      'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      TransitGatewayAttachmentId: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      TransitGatewayRouteTableAnnouncementId: z.string().exactOptional(),
      Action: z.literal('DisableTransitGatewayRouteTablePropagation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'POST',
    path: '/#Action=DisableTransitGatewayRouteTablePropagation',
    description:
      'Disables the specified resource attachment from propagating routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DisableTransitGatewayRouteTablePropagation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
