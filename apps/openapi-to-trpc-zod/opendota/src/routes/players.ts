import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PlayerCountsResponseSchema,
  PlayerHeroesResponseSchema,
  PlayerMatchesResponseSchema,
  PlayerPeersResponseSchema,
  PlayerProsResponseSchema,
  PlayerRankingsResponseSchema,
  PlayerRatingsResponseSchema,
  PlayerTotalsResponseSchema,
  PlayerWardMapResponseSchema,
  PlayerWinLossResponseSchema,
  PlayerWordCloudResponseSchema,
  PlayersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const playersRouter = t.router({
  getPlayersAccountId: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(PlayersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWl: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PlayerWinLossResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRecentMatches: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdMatches: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        project: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayerMatchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdHeroes: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayerHeroesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdPeers: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayerPeersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdPros: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayerProsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdTotals: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(z.array(PlayerTotalsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdCounts: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PlayerCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdHistogramsField: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        field: z.string(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWardmap: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PlayerWardMapResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWordcloud: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        win: z.int().exactOptional(),
        patch: z.int().exactOptional(),
        game_mode: z.int().exactOptional(),
        lobby_type: z.int().exactOptional(),
        region: z.int().exactOptional(),
        date: z.int().exactOptional(),
        lane_role: z.int().exactOptional(),
        hero_id: z.int().exactOptional(),
        is_radiant: z.int().exactOptional(),
        included_account_id: z.int().exactOptional(),
        excluded_account_id: z.int().exactOptional(),
        with_hero_id: z.int().exactOptional(),
        against_hero_id: z.int().exactOptional(),
        significant: z.int().exactOptional(),
        having: z.int().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(PlayerWordCloudResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRatings: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(PlayerRatingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRankings: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(PlayerRankingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayersAccountIdRefresh: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
