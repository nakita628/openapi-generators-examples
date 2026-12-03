import { os } from '@orpc/server'
import { type } from 'arktype'
import { DynamicRoutingValueSchema, TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayPeeringAttachment = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayPeeringAttachment',
    description:
      '<p>Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account.</p> <p>After you create the peering attachment, the owner of the accepter transit gateway must accept the attachment request.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayId: type('string'),
      PeerTransitGatewayId: type('string'),
      PeerAccountId: type('string'),
      PeerRegion: type('string'),
      'Options?': type({
        'DynamicRouting?': type(DynamicRoutingValueSchema).and(
          type('unknown').describe('Indicates whether dynamic routing is enabled or disabled.'),
        ),
      }).describe(
        'Describes whether dynamic routing is enabled or disabled for the transit gateway peering request.',
      ),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayPeeringAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayPeeringAttachment = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayPeeringAttachment',
    description:
      '<p>Requests a transit gateway peering attachment between the specified transit gateway (requester) and a peer transit gateway (accepter). The peer transit gateway can be in your account or a different Amazon Web Services account.</p> <p>After you create the peering attachment, the owner of the accepter transit gateway must accept the attachment request.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'CreateTransitGatewayPeeringAttachment'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
