import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ page: z.int().exactOptional() }))
    .output(WatchPromosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWatchPromosPopular: t.procedure.output(WatchPromosSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
