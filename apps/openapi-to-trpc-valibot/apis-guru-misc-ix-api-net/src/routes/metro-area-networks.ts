import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetroAreaNetworkSchema } from '../components'

const t = initTRPC.create()

export const metroAreaNetworksRouter = t.router({
  getMetroAreaNetworks: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          name: v.string(),
          metro_area: v.string(),
          service_provider: v.string(),
        }),
      ),
    )
    .output(v.array(MetroAreaNetworkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetroAreaNetworksId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MetroAreaNetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
