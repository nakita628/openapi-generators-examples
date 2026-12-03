import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LongSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayConnectPeerRouter = t.router({
  getActionCreateTransitGatewayConnectPeer: t.procedure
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
        InsideCidrBlocks: z.array(z.intersection(StringSchema, z.any())),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateTransitGatewayConnectPeer'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayConnectPeer: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateTransitGatewayConnectPeer'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
