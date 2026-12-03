import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ConstrainedStringSchema,
  CreateConnectPeerResponseSchema,
  DeleteConnectPeerResponseSchema,
  GetConnectPeerResponseSchema,
  ListConnectPeersResponseSchema,
  LongSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const connectPeersRouter = t.router({
  getConnectPeers: t.procedure
    .input(
      v.partial(
        v.object({
          coreNetworkId: v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          connectAttachmentId: v.pipe(
            v.string(),
            v.regex(/^attachment-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(0),
            v.maxCodePoints(2048),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListConnectPeersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectPeers: t.procedure
    .input(
      v.object({
        ConnectAttachmentId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^attachment-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          v.description('The ID of the connection attachment.'),
        ),
        CoreNetworkAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('A Connect peer core network address.'),
          ),
        ),
        PeerAddress: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The Connect peer address.'),
        ),
        BgpOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                PeerAsn: v.intersect([
                  LongSchema,
                  v.pipe(v.any(), v.description('The Peer ASN of the BGP.')),
                ]),
              }),
            ),
            v.description('Describes the BGP options.'),
          ),
        ),
        InsideCidrBlocks: v.pipe(
          v.array(ConstrainedStringSchema),
          v.description('The inside IP addresses used for BGP peering.'),
        ),
        Tags: v.optional(
          v.pipe(v.array(TagSchema), v.description('The tags associated with the peer request.')),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(256)),
            v.description('The client token associated with the request.'),
          ),
        ),
      }),
    )
    .output(CreateConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectPeersConnectPeerId: t.procedure
    .input(
      v.object({
        connectPeerId: v.pipe(
          v.string(),
          v.regex(/^connect-peer-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(GetConnectPeerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectPeersConnectPeerId: t.procedure
    .input(
      v.object({
        connectPeerId: v.pipe(
          v.string(),
          v.regex(/^connect-peer-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      }),
    )
    .output(DeleteConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
