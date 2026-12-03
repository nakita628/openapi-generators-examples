import { os } from '@orpc/server'
import * as z from 'zod'
import { DeletePeeringResponseSchema, ListPeeringsResponseSchema } from '../components'

export const deletePeeringsPeeringId = os
  .route({
    method: 'DELETE',
    path: '/peerings/{peeringId}',
    description: 'Deletes an existing peering connection.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      peeringId: z
        .string()
        .regex(/^peering-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50),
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
    z.object({
      coreNetworkId: z
        .string()
        .regex(/^core-network-([0-9a-f]{8,17})$/)
        .min(0)
        .max(50)
        .exactOptional(),
      peeringType: z.literal('TRANSIT_GATEWAY').exactOptional(),
      edgeLocation: z
        .string()
        .regex(/[\s\S]*/)
        .min(1)
        .max(63)
        .exactOptional(),
      state: z.enum(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING']).exactOptional(),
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
  .output(ListPeeringsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
