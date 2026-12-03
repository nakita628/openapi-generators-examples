import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnimeCharactersSchema,
  AnimeEpisodeSchema,
  AnimeEpisodesSchema,
  AnimeFullSchema,
  AnimeNewsSchema,
  AnimeReviewsSchema,
  AnimeSchema,
  AnimeSearchQueryOrderbySchema,
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryStatusSchema,
  AnimeSearchQueryTypeSchema,
  AnimeSearchSchema,
  AnimeStaffSchema,
  AnimeStatisticsSchema,
  AnimeThemesSchema,
  AnimeUserupdatesSchema,
  AnimeVideosEpisodesSchema,
  AnimeVideosSchema,
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  MoreinfoSchema,
  PicturesVariantsSchema,
  RelationSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const animeRouter = t.router({
  getAnimeIdFull: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: AnimeFullSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: AnimeSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdCharacters: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AnimeCharactersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStaff: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AnimeStaffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdEpisodes: t.procedure
    .input(z.object({ id: z.int(), page: z.int().exactOptional() }))
    .output(AnimeEpisodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdEpisodesEpisode: t.procedure
    .input(z.object({ id: z.int(), episode: z.int() }))
    .output(z.object({ data: AnimeEpisodeSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdNews: t.procedure
    .input(z.object({ id: z.int(), page: z.int().exactOptional() }))
    .output(AnimeNewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdForum: t.procedure
    .input(z.object({ id: z.int(), filter: z.enum(['all', 'episode', 'other']).exactOptional() }))
    .output(ForumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdVideos: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AnimeVideosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdVideosEpisodes: t.procedure
    .input(z.object({ id: z.int(), page: z.int().exactOptional() }))
    .output(AnimeVideosEpisodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdPictures: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PicturesVariantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStatistics: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AnimeStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdMoreinfo: t.procedure
    .input(z.object({ id: z.int() }))
    .output(MoreinfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdRecommendations: t.procedure
    .input(z.object({ id: z.int() }))
    .output(EntryRecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdUserupdates: t.procedure
    .input(z.object({ id: z.int(), page: z.int().exactOptional() }))
    .output(AnimeUserupdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdReviews: t.procedure
    .input(
      z.object({
        id: z.int(),
        page: z.int().exactOptional(),
        preliminary: z.boolean().exactOptional(),
        spoilers: z.boolean().exactOptional(),
      }),
    )
    .output(AnimeReviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdRelations: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.array(RelationSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdThemes: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AnimeThemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdExternal: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStreaming: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnime: t.procedure
    .input(
      z.object({
        unapproved: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
        type: AnimeSearchQueryTypeSchema.exactOptional(),
        score: z.number().exactOptional(),
        min_score: z.number().exactOptional(),
        max_score: z.number().exactOptional(),
        status: AnimeSearchQueryStatusSchema.exactOptional(),
        rating: AnimeSearchQueryRatingSchema.exactOptional(),
        sfw: z.boolean().exactOptional(),
        genres: z.string().exactOptional(),
        genres_exclude: z.string().exactOptional(),
        order_by: AnimeSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
        producers: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
