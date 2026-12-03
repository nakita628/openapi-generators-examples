import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsMovies: t.procedure
    .input(
      v.partial(
        v.object({
          ignore_collected: v.picklist(['true', 'false']),
          ignore_watchlisted: v.picklist(['true', 'false']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsMoviesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecommendationsShows: t.procedure
    .input(
      v.partial(
        v.object({
          ignore_collected: v.picklist(['true', 'false']),
          ignore_watchlisted: v.picklist(['true', 'false']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsShowsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
