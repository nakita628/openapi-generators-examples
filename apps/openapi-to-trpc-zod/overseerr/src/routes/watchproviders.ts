import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../components'

const t = initTRPC.create()

export const watchprovidersRouter = t.router({
  getWatchprovidersRegions: t.procedure.output(z.array(WatchProviderRegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWatchprovidersMovies: t.procedure
    .input(z.object({ watchRegion: z.string().meta({ examples: ['US'] }) }))
    .output(z.array(WatchProviderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchprovidersTv: t.procedure
    .input(z.object({ watchRegion: z.string().meta({ examples: ['US'] }) }))
    .output(z.array(WatchProviderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
