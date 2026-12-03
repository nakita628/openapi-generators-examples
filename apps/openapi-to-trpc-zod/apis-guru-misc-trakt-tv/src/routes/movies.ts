import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const moviesRouter = t.router({
  getMoviesAnticipated: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesBoxoffice: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesCollectedPeriod: t.procedure
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesPlayedPeriod: t.procedure
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesRecommendedPeriod: t.procedure
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesUpdatesIdStartDate: t.procedure.input(z.object({ start_date: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesUpdatesStartDate: t.procedure.input(z.object({ start_date: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesWatchedPeriod: t.procedure
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdAliases: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdCommentsSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        sort: z.enum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdListsTypeSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['all', 'personal', 'official', 'watchlists', 'recommendations']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdPeople: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdRatings: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdRelated: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdReleasesCountry: t.procedure
    .input(z.object({ id: z.string(), country: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdStats: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdStudios: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdTranslationsLanguage: t.procedure
    .input(z.object({ id: z.string(), language: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdWatching: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
