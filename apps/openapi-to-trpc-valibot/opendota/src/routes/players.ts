import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(PlayersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWl: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(PlayerWinLossResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRecentMatches: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdMatches: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
        project: v.optional(v.string()),
      }),
    )
    .output(v.array(PlayerMatchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdHeroes: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.array(PlayerHeroesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdPeers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.array(PlayerPeersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdPros: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.array(PlayerProsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdTotals: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(v.array(PlayerTotalsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdCounts: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(PlayerCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdHistogramsField: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
        field: v.string(),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWardmap: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(PlayerWardMapResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWordcloud: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        win: v.optional(v.pipe(v.number(), v.integer())),
        patch: v.optional(v.pipe(v.number(), v.integer())),
        game_mode: v.optional(v.pipe(v.number(), v.integer())),
        lobby_type: v.optional(v.pipe(v.number(), v.integer())),
        region: v.optional(v.pipe(v.number(), v.integer())),
        date: v.optional(v.pipe(v.number(), v.integer())),
        lane_role: v.optional(v.pipe(v.number(), v.integer())),
        hero_id: v.optional(v.pipe(v.number(), v.integer())),
        is_radiant: v.optional(v.pipe(v.number(), v.integer())),
        included_account_id: v.optional(v.pipe(v.number(), v.integer())),
        excluded_account_id: v.optional(v.pipe(v.number(), v.integer())),
        with_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        against_hero_id: v.optional(v.pipe(v.number(), v.integer())),
        significant: v.optional(v.pipe(v.number(), v.integer())),
        having: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
      }),
    )
    .output(PlayerWordCloudResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRatings: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PlayerRatingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRankings: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PlayerRankingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayersAccountIdRefresh: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
