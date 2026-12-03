import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const showsRouter = t.router({
  getShowsAnticipated: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsCollectedPeriod: t.procedure
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsPlayedPeriod: t.procedure
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsRecommendedPeriod: t.procedure
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsUpdatesIdStartDate: t.procedure.input(z.object({ start_date: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsUpdatesStartDate: t.procedure.input(z.object({ start_date: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsWatchedPeriod: t.procedure
    .input(z.object({ period: z.enum(['daily', 'weekly', 'monthly', 'yearly', 'all']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdAliases: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdCertifications: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdCommentsSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        sort: z.enum([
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
  getShowsIdLastEpisode: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdListsTypeSort: t.procedure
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
  getShowsIdNextEpisode: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdPeople: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdProgressCollection: t.procedure
    .input(
      z.object({
        id: z.string(),
        hidden: z.string().exactOptional(),
        specials: z.string().exactOptional(),
        count_specials: z.string().exactOptional(),
        body: z.enum(['aired', 'collected']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdProgressWatched: t.procedure
    .input(
      z.object({
        id: z.string(),
        hidden: z.string().exactOptional(),
        specials: z.string().exactOptional(),
        count_specials: z.string().exactOptional(),
        body: z.enum(['aired', 'watched']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShowsIdProgressWatchedReset: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteShowsIdProgressWatchedReset: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdRatings: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdRelated: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdSeasons: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdSeasonsSeason: t.procedure
    .input(z.object({ id: z.string(), season: z.int(), translations: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonCommentsSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        season: z.int(),
        sort: z.enum([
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
    .input(z.object({ id: z.string(), season: z.int(), episode: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        season: z.int(),
        episode: z.int(),
        sort: z.enum(['newest', 'oldest', 'likes', 'replies', 'highest', 'lowest', 'plays']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        season: z.int(),
        episode: z.int(),
        type: z.enum(['all', 'personal', 'official', 'watchlists']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodePeople: t.procedure
    .input(z.object({ id: z.string(), season: z.int(), episode: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeRatings: t.procedure
    .input(z.object({ id: z.string(), season: z.int(), episode: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeStats: t.procedure
    .input(z.object({ id: z.string(), season: z.int(), episode: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage: t.procedure
    .input(z.object({ id: z.string(), season: z.int(), episode: z.int(), language: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeWatching: t.procedure
    .input(z.object({ id: z.string(), season: z.int(), episode: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonListsTypeSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        season: z.int(),
        type: z.enum(['all', 'personal', 'official', 'watchlists']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonPeople: t.procedure
    .input(z.object({ id: z.string(), season: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonRatings: t.procedure
    .input(z.object({ id: z.string(), season: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonStats: t.procedure
    .input(z.object({ id: z.string(), season: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonTranslationsLanguage: t.procedure
    .input(z.object({ id: z.string(), season: z.int(), language: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonWatching: t.procedure
    .input(z.object({ id: z.string(), season: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdStats: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdStudios: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdTranslationsLanguage: t.procedure
    .input(z.object({ id: z.string(), language: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdWatching: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
