import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: MangaFullSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: MangaSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdCharacters: t.procedure
    .input(z.object({ id: z.int() }))
    .output(MangaCharactersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdNews: t.procedure
    .input(z.object({ id: z.int(), page: z.int().exactOptional() }))
    .output(MangaNewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdForum: t.procedure
    .input(z.object({ id: z.int(), filter: z.enum(['all', 'episode', 'other']).exactOptional() }))
    .output(ForumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdPictures: t.procedure
    .input(z.object({ id: z.int() }))
    .output(MangaPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdStatistics: t.procedure
    .input(z.object({ id: z.int() }))
    .output(MangaStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdMoreinfo: t.procedure
    .input(z.object({ id: z.int() }))
    .output(MoreinfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdRecommendations: t.procedure
    .input(z.object({ id: z.int() }))
    .output(EntryRecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdUserupdates: t.procedure
    .input(z.object({ id: z.int(), page: z.int().exactOptional() }))
    .output(MangaUserupdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdReviews: t.procedure
    .input(
      z.object({
        id: z.int(),
        page: z.int().exactOptional(),
        preliminary: z.boolean().exactOptional(),
        spoilers: z.boolean().exactOptional(),
      }),
    )
    .output(MangaReviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdRelations: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.array(RelationSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMangaIdExternal: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getManga: t.procedure
    .input(
      z.object({
        unapproved: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
        type: MangaSearchQueryTypeSchema.exactOptional(),
        score: z.number().exactOptional(),
        min_score: z.number().exactOptional(),
        max_score: z.number().exactOptional(),
        status: MangaSearchQueryStatusSchema.exactOptional(),
        sfw: z.boolean().exactOptional(),
        genres: z.string().exactOptional(),
        genres_exclude: z.string().exactOptional(),
        order_by: MangaSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
        magazines: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(MangaSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
