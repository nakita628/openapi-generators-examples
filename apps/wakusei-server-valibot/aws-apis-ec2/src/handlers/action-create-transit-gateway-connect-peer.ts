import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TransitGatewayAttachmentId: v.string(),
      TransitGatewayAddress: v.optional(v.string()),
      PeerAddress: v.string(),
      BgpOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              PeerAsn: v.intersect([
                LongSchema,
                v.pipe(v.any(), v.description('The peer Autonomous System Number (ASN).')),
              ]),
            }),
          ),
          v.description('The BGP options for the Connect attachment.'),
        ),
      ),
      InsideCidrBlocks: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([StringSchema, v.any()])),
      ),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateTransitGatewayConnectPeer'),
      Version: v.literal('2016-11-15'),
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
  .input(
    v.object({
      Action: v.literal('CreateTransitGatewayConnectPeer'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
