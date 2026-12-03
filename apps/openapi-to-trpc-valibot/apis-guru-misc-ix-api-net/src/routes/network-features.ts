import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NetworkFeatureSchema } from '../components'

const t = initTRPC.create()

export const networkFeaturesRouter = t.router({
  getNetworkFeatures: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          type: v.literal('route_server'),
          required: v.string(),
          network_service: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(v.array(NetworkFeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkFeaturesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(NetworkFeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
