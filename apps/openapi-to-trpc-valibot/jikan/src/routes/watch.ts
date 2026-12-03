import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WatchEpisodesSchema, WatchPromosSchema } from '../components'

const t = initTRPC.create()

export const watchRouter = t.router({
  getWatchEpisodes: t.procedure.output(WatchEpisodesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWatchEpisodesPopular: t.procedure.output(WatchEpisodesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWatchPromos: t.procedure
    .input(v.partial(v.object({ page: v.pipe(v.number(), v.integer()) })))
    .output(WatchPromosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchPromosPopular: t.procedure.output(WatchPromosSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
