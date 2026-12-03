import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BoxScoreSchema,
  DfsSlateSchema,
  GameSchema,
  NewsSchema,
  PlayerGameSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  SeasonSchema,
  StadiumSchema,
  StandingSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatAllTeams: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAreAnyGamesInProgress: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreGameid: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }))
    .output(BoxScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaDateMinutes: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        minutes: v.string(),
      }),
    )
    .output(v.array(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCurrentSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(SeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatFreeAgents: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHitterVsPitcherHitteridPitcherid: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        hitterid: v.string(),
        pitcherid: v.string(),
      }),
    )
    .output(v.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNews: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatNewsByPlayerIDPlayerid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    )
    .output(v.array(NewsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    )
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(PlayerGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByPlayerDatePlayerid: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerGameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames: t.procedure
    .input(
      v.object({
        format: v.picklist(['JSON', 'XML']),
        season: v.string(),
        playerid: v.string(),
        numberofgames: v.string(),
      }),
    )
    .output(v.array(PlayerGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonAwayStatsSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonHomeStatsSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonSplitStatsSeasonSplit: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        split: v.optional(v.picklist(['L', 'R', 'S']), 'L'),
      }),
    )
    .output(v.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByPlayerSeasonPlayerid: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerSeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByTeamSeasonTeam: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsSplitByTeamSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayers: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayersTeam: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }))
    .output(v.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStadiums: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(StadiumSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStandingsSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(StandingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(TeamGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: t.procedure
    .input(
      v.object({
        format: v.picklist(['JSON', 'XML']),
        season: v.string(),
        teamid: v.string(),
        numberofgames: v.string(),
      }),
    )
    .output(v.array(TeamGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamHittersVsPitcherGameidTeam: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        gameid: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamSeasonStatsSeason: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(TeamSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeams: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
