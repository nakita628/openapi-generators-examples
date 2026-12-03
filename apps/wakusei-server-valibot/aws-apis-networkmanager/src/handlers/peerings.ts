import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeletePeeringResponseSchema, ListPeeringsResponseSchema } from '../components'

export const deletePeeringsPeeringId = os
  .route({
    method: 'DELETE',
    path: '/peerings/{peeringId}',
    description: 'Deletes an existing peering connection.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      peeringId: v.pipe(
        v.string(),
        v.regex(/^peering-([0-9a-f]{8,17})$/),
        v.minCodePoints(0),
        v.maxCodePoints(50),
      ),
    }),
  )
  .output(DeletePeeringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeerings = os
  .route({
    method: 'GET',
    path: '/peerings',
    description: 'Lists the peerings for a core network.',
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
      peeringType: v.optional(v.literal('TRANSIT_GATEWAY')),
      edgeLocation: v.optional(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(63)),
      ),
      state: v.optional(v.picklist(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING'])),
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
  .output(ListPeeringsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
