import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionEnableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'GET',
    path: '/#Action=EnableTransitGatewayRouteTablePropagation',
    description:
      'Enables the specified attachment to propagate routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableId: z.string(),
      TransitGatewayAttachmentId: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      TransitGatewayRouteTableAnnouncementId: z.string().exactOptional(),
      Action: z.literal('EnableTransitGatewayRouteTablePropagation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableTransitGatewayRouteTablePropagation = os
  .route({
    method: 'POST',
    path: '/#Action=EnableTransitGatewayRouteTablePropagation',
    description:
      'Enables the specified attachment to propagate routes to the specified propagation route table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('EnableTransitGatewayRouteTablePropagation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
