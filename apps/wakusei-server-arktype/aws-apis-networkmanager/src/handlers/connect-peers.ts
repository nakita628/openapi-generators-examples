import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'coreNetworkId?': type('string')
        .and(/^core-network-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'connectAttachmentId?': type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'nextToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      ConnectAttachmentId: type('string')
        .and(/^attachment-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The ID of the connection attachment.'),
      'CoreNetworkAddress?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('A Connect peer core network address.'),
      PeerAddress: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The Connect peer address.'),
      'BgpOptions?': type({
        'PeerAsn?': type(LongSchema).and(type('unknown').describe('The Peer ASN of the BGP.')),
      }).describe('Describes the BGP options.'),
      InsideCidrBlocks: type(ConstrainedStringSchema)
        .array()
        .describe('The inside IP addresses used for BGP peering.'),
      'Tags?': type(TagSchema).array().describe('The tags associated with the peer request.'),
      'ClientToken?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The client token associated with the request.'),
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
    type({
      connectPeerId: type('string')
        .and(/^connect-peer-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      connectPeerId: type('string')
        .and(/^connect-peer-([0-9a-f]{8,17})$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(DeleteConnectPeerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
