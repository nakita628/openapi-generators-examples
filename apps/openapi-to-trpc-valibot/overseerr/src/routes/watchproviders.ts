import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../components'

const t = initTRPC.create()

export const watchprovidersRouter = t.router({
  getWatchprovidersRegions: t.procedure.output(v.array(WatchProviderRegionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWatchprovidersMovies: t.procedure
    .input(v.object({ watchRegion: v.pipe(v.string(), v.metadata({ examples: ['US'] })) }))
    .output(v.array(WatchProviderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchprovidersTv: t.procedure
    .input(v.object({ watchRegion: v.pipe(v.string(), v.metadata({ examples: ['US'] })) }))
    .output(v.array(WatchProviderDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
