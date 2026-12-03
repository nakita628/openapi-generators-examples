import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteTransitGatewayRouteTableAnnouncement = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRouteTableAnnouncement',
    description: 'Advertises to the transit gateway that a transit gateway route table is deleted.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TransitGatewayRouteTableAnnouncementId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteTransitGatewayRouteTableAnnouncement'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DeleteTransitGatewayRouteTableAnnouncement'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
