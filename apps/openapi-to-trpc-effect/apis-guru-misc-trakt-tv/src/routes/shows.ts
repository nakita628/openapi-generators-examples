import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const showsRouter = t.router({
  getShowsAnticipated: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsCollectedPeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsPlayedPeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsRecommendedPeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsUpdatesIdStartDate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsUpdatesStartDate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsWatchedPeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdAliases: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdCertifications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdCommentsSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          sort: Schema.Literals([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdLastEpisode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdListsTypeSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: Schema.Literals(['all', 'personal', 'official', 'watchlists', 'recommendations']),
          sort: Schema.Literals(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdNextEpisode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdPeople: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdProgressCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          hidden: Schema.optionalKey(Schema.String),
          specials: Schema.optionalKey(Schema.String),
          count_specials: Schema.optionalKey(Schema.String),
          body: Schema.Literals(['aired', 'collected']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdProgressWatched: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          hidden: Schema.optionalKey(Schema.String),
          specials: Schema.optionalKey(Schema.String),
          count_specials: Schema.optionalKey(Schema.String),
          body: Schema.Literals(['aired', 'watched']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShowsIdProgressWatchedReset: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShowsIdProgressWatchedReset: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdRatings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdRelated: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeason: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          translations: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonCommentsSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          sort: Schema.Literals([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          episode: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          episode: Schema.Number.check(Schema.isInt()),
          sort: Schema.Literals([
            'newest',
            'oldest',
            'likes',
            'replies',
            'highest',
            'lowest',
            'plays',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          episode: Schema.Number.check(Schema.isInt()),
          type: Schema.Literals(['all', 'personal', 'official', 'watchlists']),
          sort: Schema.Literals(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodePeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          episode: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          episode: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          episode: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          episode: Schema.Number.check(Schema.isInt()),
          language: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeWatching: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          episode: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonListsTypeSort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          type: Schema.Literals(['all', 'personal', 'official', 'watchlists']),
          sort: Schema.Literals(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonPeople: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, season: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, season: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, season: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonTranslationsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          season: Schema.Number.check(Schema.isInt()),
          language: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonWatching: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, season: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdStudios: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdTranslationsLanguage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, language: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdWatching: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
