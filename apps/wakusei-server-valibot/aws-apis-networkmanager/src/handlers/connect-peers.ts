import { os } from '@orpc/server'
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

export const getConnectPeers = os
  .route({
    method: 'GET',
    path: '/connect-peers',
    description: 'Returns a list of core network Connect peers.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      coreNetworkId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^core-network-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      ),
      connectAttachmentId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^attachment-([0-9a-f]{8,17})$/),
          v.minCodePoints(0),
          v.maxCodePoints(50),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(2048)),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectPeersConnectPeerId = os
  .route({
    method: 'GET',
    path: '/connect-peers/{connectPeerId}',
    description: 'Returns information about a core network Connect peer.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectPeersConnectPeerId = os
  .route({
    method: 'DELETE',
    path: '/connect-peers/{connectPeerId}',
    description: 'Deletes a Connect peer.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
