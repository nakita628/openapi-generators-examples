import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTransitGatewayRouteTableAnnouncement = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRouteTableAnnouncement',
    description: 'Advertises to the transit gateway that a transit gateway route table is deleted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TransitGatewayRouteTableAnnouncementId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteTransitGatewayRouteTableAnnouncement'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTransitGatewayRouteTableAnnouncement = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTransitGatewayRouteTableAnnouncement',
    description: 'Advertises to the transit gateway that a transit gateway route table is deleted.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteTransitGatewayRouteTableAnnouncement'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
