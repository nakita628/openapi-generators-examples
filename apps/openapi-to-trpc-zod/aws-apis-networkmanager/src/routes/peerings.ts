import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeletePeeringResponseSchema, ListPeeringsResponseSchema } from '../components'

const t = initTRPC.create()

export const peeringsRouter = t.router({
  deletePeeringsPeeringId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeerings: t.procedure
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
    .output(ListPeeringsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
