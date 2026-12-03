import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(PlayersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerWinLossResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRecentMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdMatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          project: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerMatchesResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdHeroes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerHeroesResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdPeers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerPeersResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdPros: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerProsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerTotalsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerCountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdHistogramsField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          field: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWardmap: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerWardMapResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdWordcloud: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          win: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          patch: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          region: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          date: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lane_role: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_radiant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          included_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          excluded_account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          with_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          against_hero_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          significant: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          having: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlayerWordCloudResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRatings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerRatingsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlayersAccountIdRankings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PlayerRankingsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlayersAccountIdRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
