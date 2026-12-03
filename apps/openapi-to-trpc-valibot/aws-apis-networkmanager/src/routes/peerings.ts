import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeletePeeringResponseSchema, ListPeeringsResponseSchema } from '../components'

const t = initTRPC.create()

export const peeringsRouter = t.router({
  deletePeeringsPeeringId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeerings: t.procedure
    .input(
      v.partial(
        v.object({
          coreNetworkId: v.pipe(
            v.string(),
            v.regex(/^core-network-([0-9a-f]{8,17})$/),
            v.minCodePoints(0),
            v.maxCodePoints(50),
          ),
          peeringType: v.literal('TRANSIT_GATEWAY'),
          edgeLocation: v.pipe(
            v.string(),
            v.regex(/[\s\S]*/),
            v.minCodePoints(1),
            v.maxCodePoints(63),
          ),
          state: v.picklist(['CREATING', 'FAILED', 'AVAILABLE', 'DELETING']),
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
    .output(ListPeeringsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
