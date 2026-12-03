import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayRouteTableAnnouncement = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayRouteTableAnnouncement',
    description: 'Advertises a new transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayRouteTableId: type('string'),
      PeeringAttachmentId: type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayRouteTableAnnouncement'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayRouteTableAnnouncement = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayRouteTableAnnouncement',
    description: 'Advertises a new transit gateway route table.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'CreateTransitGatewayRouteTableAnnouncement'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
