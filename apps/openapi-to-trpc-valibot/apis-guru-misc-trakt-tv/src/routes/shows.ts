import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const showsRouter = t.router({
  getShowsAnticipated: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsCollectedPeriod: t.procedure
    .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsPlayedPeriod: t.procedure
    .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsRecommendedPeriod: t.procedure
    .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsUpdatesIdStartDate: t.procedure.input(v.object({ start_date: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsUpdatesStartDate: t.procedure.input(v.object({ start_date: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsWatchedPeriod: t.procedure
    .input(v.object({ period: v.picklist(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdAliases: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdCertifications: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdCommentsSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        sort: v.picklist([
          'newest',
          'oldest',
          'likes',
          'replies',
          'highest',
          'lowest',
          'plays',
          'watched',
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdLastEpisode: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdListsTypeSort: t.procedure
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
  getShowsIdNextEpisode: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdPeople: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdProgressCollection: t.procedure
    .input(
      v.object({
        id: v.string(),
        hidden: v.optional(v.string()),
        specials: v.optional(v.string()),
        count_specials: v.optional(v.string()),
        body: v.picklist(['aired', 'collected']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdProgressWatched: t.procedure
    .input(
      v.object({
        id: v.string(),
        hidden: v.optional(v.string()),
        specials: v.optional(v.string()),
        count_specials: v.optional(v.string()),
        body: v.picklist(['aired', 'watched']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShowsIdProgressWatchedReset: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteShowsIdProgressWatchedReset: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdRatings: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdRelated: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdSeasons: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdSeasonsSeason: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        translations: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonCommentsSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        sort: v.picklist([
          'newest',
          'oldest',
          'likes',
          'replies',
          'highest',
          'lowest',
          'plays',
          'watched',
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisode: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        episode: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        episode: v.pipe(v.number(), v.integer()),
        sort: v.picklist(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        episode: v.pipe(v.number(), v.integer()),
        type: v.picklist(['all', 'personal', 'official', 'watchlists']),
        sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodePeople: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        episode: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeRatings: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        episode: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeStats: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        episode: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        episode: v.pipe(v.number(), v.integer()),
        language: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeWatching: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        episode: v.pipe(v.number(), v.integer()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonListsTypeSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        season: v.pipe(v.number(), v.integer()),
        type: v.picklist(['all', 'personal', 'official', 'watchlists']),
        sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonPeople: t.procedure
    .input(v.object({ id: v.string(), season: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonRatings: t.procedure
    .input(v.object({ id: v.string(), season: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonStats: t.procedure
    .input(v.object({ id: v.string(), season: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonTranslationsLanguage: t.procedure
    .input(
      v.object({ id: v.string(), season: v.pipe(v.number(), v.integer()), language: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonWatching: t.procedure
    .input(v.object({ id: v.string(), season: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdStats: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdStudios: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdTranslationsLanguage: t.procedure
    .input(v.object({ id: v.string(), language: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdWatching: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
