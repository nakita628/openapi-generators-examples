import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LongSchema, StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateTransitGatewayConnectPeerRouter = t.router({
  getActionCreateTransitGatewayConnectPeer: t.procedure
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
        InsideCidrBlocks: v.array(v.intersect([StringSchema, v.any()])),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateTransitGatewayConnectPeer'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateTransitGatewayConnectPeer: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateTransitGatewayConnectPeer'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
