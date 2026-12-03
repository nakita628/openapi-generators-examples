import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: AnimeFullSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: AnimeSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdCharacters: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AnimeCharactersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStaff: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AnimeStaffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdEpisodes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AnimeEpisodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdEpisodesEpisode: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), episode: v.pipe(v.number(), v.integer()) }),
    )
    .output(v.partial(v.object({ data: AnimeEpisodeSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdNews: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AnimeNewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdForum: t.procedure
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
  getAnimeIdVideos: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AnimeVideosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdVideosEpisodes: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AnimeVideosEpisodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdPictures: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PicturesVariantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStatistics: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AnimeStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdMoreinfo: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(MoreinfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdRecommendations: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(EntryRecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdUserupdates: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(AnimeUserupdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdReviews: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        preliminary: v.optional(v.boolean()),
        spoilers: v.optional(v.boolean()),
      }),
    )
    .output(AnimeReviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdRelations: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.array(RelationSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdThemes: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AnimeThemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdExternal: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStreaming: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnime: t.procedure
    .input(
      v.partial(
        v.object({
          unapproved: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          q: v.string(),
          type: AnimeSearchQueryTypeSchema,
          score: v.number(),
          min_score: v.number(),
          max_score: v.number(),
          status: AnimeSearchQueryStatusSchema,
          rating: AnimeSearchQueryRatingSchema,
          sfw: v.boolean(),
          genres: v.string(),
          genres_exclude: v.string(),
          order_by: AnimeSearchQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
          producers: v.string(),
          start_date: v.string(),
          end_date: v.string(),
        }),
      ),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
