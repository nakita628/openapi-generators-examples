import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        coreNetworkId: z
          .string()
          .regex(/^core-network-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        connectAttachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .exactOptional(),
        maxResults: z.int().min(1).max(500).exactOptional(),
        nextToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(2048)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListConnectPeersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectPeers: t.procedure
    .input(
      z.object({
        ConnectAttachmentId: z
          .string()
          .regex(/^attachment-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50)
          .meta({ description: 'The ID of the connection attachment.' }),
        CoreNetworkAddress: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(50)
          .meta({ description: 'A Connect peer core network address.' })
          .exactOptional(),
        PeerAddress: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(50)
          .meta({ description: 'The Connect peer address.' }),
        BgpOptions: z
          .object({
            PeerAsn: z
              .intersection(LongSchema, z.any().meta({ description: 'The Peer ASN of the BGP.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes the BGP options.' })
          .exactOptional(),
        InsideCidrBlocks: z
          .array(ConstrainedStringSchema)
          .meta({ description: 'The inside IP addresses used for BGP peering.' }),
        Tags: z
          .array(TagSchema)
          .meta({ description: 'The tags associated with the peer request.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(256)
          .meta({ description: 'The client token associated with the request.' })
          .exactOptional(),
      }),
    )
    .output(CreateConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectPeersConnectPeerId: t.procedure
    .input(
      z.object({
        connectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
      }),
    )
    .output(GetConnectPeerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectPeersConnectPeerId: t.procedure
    .input(
      z.object({
        connectPeerId: z
          .string()
          .regex(/^connect-peer-([0-9a-f]{8,17})$/)
          .min(0)
          .max(50),
      }),
    )
    .output(DeleteConnectPeerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
