import { os } from '@orpc/server'
import { type } from 'arktype'
import { LongSchema, StringSchema, TagSpecificationSchema } from '../components'

export const getActionCreateTransitGatewayConnectPeer = os
  .route({
    method: 'GET',
    path: '/#Action=CreateTransitGatewayConnectPeer',
    description:
      '<p>Creates a Connect peer for a specified transit gateway Connect attachment between a transit gateway and an appliance.</p> <p>The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html#tgw-connect-peer">Connect peers</a> in the <i>Transit Gateways Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TransitGatewayAttachmentId: type('string'),
      'TransitGatewayAddress?': type('string'),
      PeerAddress: type('string'),
      'BgpOptions?': type({
        'PeerAsn?': type(LongSchema).and(
          type('unknown').describe('The peer Autonomous System Number (ASN).'),
        ),
      }).describe('The BGP options for the Connect attachment.'),
      InsideCidrBlocks: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateTransitGatewayConnectPeer'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateTransitGatewayConnectPeer = os
  .route({
    method: 'POST',
    path: '/#Action=CreateTransitGatewayConnectPeer',
    description:
      '<p>Creates a Connect peer for a specified transit gateway Connect attachment between a transit gateway and an appliance.</p> <p>The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/tgw/tgw-connect.html#tgw-connect-peer">Connect peers</a> in the <i>Transit Gateways Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateTransitGatewayConnectPeer'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
