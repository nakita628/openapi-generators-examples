import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const moviesRouter = t.router({
  getMoviesAnticipated: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesBoxoffice: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesCollectedPeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesPlayedPeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesRecommendedPeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesUpdatesIdStartDate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesUpdatesStartDate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start_date: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesWatchedPeriod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ period: Schema.Literals(['daily', 'weekly', 'monthly', 'yearly', 'all']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdAliases: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdCommentsSort: t.procedure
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
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdListsTypeSort: t.procedure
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
  getMoviesIdPeople: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdRatings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdRelated: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdReleasesCountry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, country: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdStats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdStudios: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdTranslationsLanguage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, language: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdWatching: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
