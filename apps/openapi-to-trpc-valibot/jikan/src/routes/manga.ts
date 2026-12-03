import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: MangaFullSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: MangaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdCharacters: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(MangaCharactersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdNews: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(MangaNewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdForum: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        filter: v.optional(v.picklist(['all', 'episode', 'other'])),
      }),
    )
    .output(ForumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdPictures: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(MangaPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdStatistics: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(MangaStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdMoreinfo: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(MoreinfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdRecommendations: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(EntryRecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdUserupdates: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(MangaUserupdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdReviews: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        preliminary: v.optional(v.boolean()),
        spoilers: v.optional(v.boolean()),
      }),
    )
    .output(MangaReviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdRelations: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.array(RelationSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdExternal: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManga: t.procedure
    .input(
      v.partial(
        v.object({
          unapproved: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          q: v.string(),
          type: MangaSearchQueryTypeSchema,
          score: v.number(),
          min_score: v.number(),
          max_score: v.number(),
          status: MangaSearchQueryStatusSchema,
          sfw: v.boolean(),
          genres: v.string(),
          genres_exclude: v.string(),
          order_by: MangaSearchQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
          magazines: v.string(),
          start_date: v.string(),
          end_date: v.string(),
        }),
      ),
    )
    .output(MangaSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
