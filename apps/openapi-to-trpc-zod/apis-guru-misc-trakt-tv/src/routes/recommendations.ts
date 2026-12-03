import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsMovies: t.procedure
    .input(
      z.object({
        ignore_collected: z.enum(['true', 'false']).exactOptional(),
        ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsMoviesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecommendationsShows: t.procedure
    .input(
      z.object({
        ignore_collected: z.enum(['true', 'false']).exactOptional(),
        ignore_watchlisted: z.enum(['true', 'false']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsShowsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
