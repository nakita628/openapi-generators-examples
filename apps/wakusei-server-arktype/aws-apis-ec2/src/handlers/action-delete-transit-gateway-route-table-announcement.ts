import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTransitGatewayRouteTableAnnouncement = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTransitGatewayRouteTableAnnouncement',
    description: 'Advertises to the transit gateway that a transit gateway route table is deleted.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableAnnouncementId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteTransitGatewayRouteTableAnnouncement'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'DeleteTransitGatewayRouteTableAnnouncement'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
