import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NetworkFeatureSchema } from '../components'

const t = initTRPC.create()

export const networkFeaturesRouter = t.router({
  getNetworkFeatures: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        type: z.literal('route_server').exactOptional(),
        required: z.string().exactOptional(),
        network_service: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(z.array(NetworkFeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkFeaturesId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(NetworkFeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
