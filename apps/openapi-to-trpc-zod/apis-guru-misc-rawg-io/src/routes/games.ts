import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GamePersonListSchema,
  GameSchema,
  GameSingleSchema,
  GameStoreFullSchema,
  MovieSchema,
  ParentAchievementSchema,
  RedditSchema,
  ScreenShotSchema,
  TwitchSchema,
  YoutubeSchema,
} from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGames: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        search_precise: z.boolean().exactOptional(),
        search_exact: z.boolean().exactOptional(),
        parent_platforms: z.string().exactOptional(),
        platforms: z.string().exactOptional(),
        stores: z.string().exactOptional(),
        developers: z.string().exactOptional(),
        publishers: z.string().exactOptional(),
        genres: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        creators: z.string().exactOptional(),
        dates: z.string().exactOptional(),
        updated: z.string().exactOptional(),
        platforms_count: z.int().exactOptional(),
        metacritic: z.string().exactOptional(),
        exclude_collection: z.int().exactOptional(),
        exclude_additions: z.boolean().exactOptional(),
        exclude_parents: z.boolean().exactOptional(),
        exclude_game_series: z.boolean().exactOptional(),
        exclude_stores: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(GameSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkAdditions: t.procedure
    .input(
      z.object({
        game_pk: z.string(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(GameSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkDevelopmentTeam: t.procedure
    .input(
      z.object({
        game_pk: z.string(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(GamePersonListSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkGameSeries: t.procedure
    .input(
      z.object({
        game_pk: z.string(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(GameSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkParentGames: t.procedure
    .input(
      z.object({
        game_pk: z.string(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(GameSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkScreenshots: t.procedure
    .input(
      z.object({
        game_pk: z.string(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(ScreenShotSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesGamePkStores: t.procedure
    .input(
      z.object({
        game_pk: z.string(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(GameStoreFullSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GameSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdAchievements: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ParentAchievementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdMovies: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MovieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdReddit: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RedditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdSuggested: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GameSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdTwitch: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TwitchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesIdYoutube: t.procedure
    .input(z.object({ id: z.string() }))
    .output(YoutubeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
