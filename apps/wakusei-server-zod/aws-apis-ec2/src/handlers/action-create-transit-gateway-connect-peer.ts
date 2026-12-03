import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TransitGatewayAttachmentId: z.string(),
      TransitGatewayAddress: z.string().exactOptional(),
      PeerAddress: z.string(),
      BgpOptions: z
        .object({
          PeerAsn: z
            .intersection(
              LongSchema,
              z.any().meta({ description: 'The peer Autonomous System Number (ASN).' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The BGP options for the Connect attachment.' })
        .exactOptional(),
      InsideCidrBlocks: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(StringSchema, z.any())),
      ),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateTransitGatewayConnectPeer'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('CreateTransitGatewayConnectPeer'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
