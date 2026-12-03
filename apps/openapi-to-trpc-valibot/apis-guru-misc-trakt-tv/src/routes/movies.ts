import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const moviesRouter = t.router({
  getMoviesAnticipated: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesBoxoffice: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesCollectedPeriod: t.procedure
    .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesPlayedPeriod: t.procedure
    .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesRecommendedPeriod: t.procedure
    .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesUpdatesIdStartDate: t.procedure.input(v.object({ start_date: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesUpdatesStartDate: t.procedure.input(v.object({ start_date: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesWatchedPeriod: t.procedure
    .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdAliases: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdCommentsSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        sort: v.picklist(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdListsTypeSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist(['all', 'personal', 'official', 'watchlists', 'recommendations']),
        sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdPeople: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdRatings: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdRelated: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdReleasesCountry: t.procedure
    .input(v.object({ id: v.string(), country: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdStats: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdStudios: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdTranslationsLanguage: t.procedure
    .input(v.object({ id: v.string(), language: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdWatching: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
