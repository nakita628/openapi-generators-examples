import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  MangaCharactersSchema,
  MangaFullSchema,
  MangaNewsSchema,
  MangaPicturesSchema,
  MangaReviewsSchema,
  MangaSchema,
  MangaSearchQueryOrderbySchema,
  MangaSearchQueryStatusSchema,
  MangaSearchQueryTypeSchema,
  MangaSearchSchema,
  MangaStatisticsSchema,
  MangaUserupdatesSchema,
  MoreinfoSchema,
  RelationSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const mangaRouter = t.router({
  getMangaIdFull: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(MangaFullSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(MangaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdCharacters: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(MangaCharactersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdNews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MangaNewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdForum: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          filter: Schema.optionalKey(Schema.Literals(['all', 'episode', 'other'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ForumSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdPictures: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(MangaPicturesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdStatistics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(MangaStatisticsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdMoreinfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(MoreinfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdRecommendations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(EntryRecommendationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdUserupdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MangaUserupdatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          preliminary: Schema.optionalKey(Schema.Boolean),
          spoilers: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MangaReviewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdRelations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(RelationSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdExternal: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ExternalLinksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManga: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unapproved: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          q: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(MangaSearchQueryTypeSchema),
          score: Schema.optionalKey(Schema.Number),
          min_score: Schema.optionalKey(Schema.Number),
          max_score: Schema.optionalKey(Schema.Number),
          status: Schema.optionalKey(MangaSearchQueryStatusSchema),
          sfw: Schema.optionalKey(Schema.Boolean),
          genres: Schema.optionalKey(Schema.String),
          genres_exclude: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(MangaSearchQueryOrderbySchema),
          sort: Schema.optionalKey(SearchQuerySortSchema),
          letter: Schema.optionalKey(Schema.String),
          magazines: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MangaSearchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
