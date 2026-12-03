import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetroAreaNetworkSchema } from '../components'

const t = initTRPC.create()

export const metroAreaNetworksRouter = t.router({
  getMetroAreaNetworks: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        name: z.string().exactOptional(),
        metro_area: z.string().exactOptional(),
        service_provider: z.string().exactOptional(),
      }),
    )
    .output(z.array(MetroAreaNetworkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetroAreaNetworksId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(MetroAreaNetworkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
