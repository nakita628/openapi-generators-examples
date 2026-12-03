import { os } from '@orpc/server'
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

export const getConnectPeers = os
  .route({
    method: 'GET',
    path: '/connect-peers',
    description: 'Returns a list of core network Connect peers.',
    successDescription: 'Success',
  })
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectPeers = os
  .route({
    method: 'POST',
    path: '/connect-peers',
    description:
      'Creates a core network Connect peer for a specified core network connect attachment between a core network and an appliance. The peer address and transit gateway address must be the same IP address family (IPv4 or IPv6).',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectPeersConnectPeerId = os
  .route({
    method: 'GET',
    path: '/connect-peers/{connectPeerId}',
    description: 'Returns information about a core network Connect peer.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectPeersConnectPeerId = os
  .route({
    method: 'DELETE',
    path: '/connect-peers/{connectPeerId}',
    description: 'Deletes a Connect peer.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
