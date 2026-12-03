import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AreaSchema,
  BoxScoreSchema,
  CompetitionDetailSchema,
  CompetitionSchema,
  DfsSlateSchema,
  GameSchema,
  MembershipSchema,
  PlayerGameSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  SeasonTeamSchema,
  StandingSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  VenueSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getFormatActiveMemberships: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAreas: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(AreaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoreGameid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), gameid: z.string() }))
    .output(BoxScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDate: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresByCompetitionCompetitionDate: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        competition: z.string(),
        date: z.string(),
      }),
    )
    .output(z.array(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaDateMinutes: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        date: z.string(),
        minutes: z.string(),
      }),
    )
    .output(z.array(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutes: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        competition: z.string(),
        date: z.string(),
        minutes: z.string(),
      }),
    )
    .output(z.array(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitionDetailsCompetition: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
    .output(CompetitionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitionHierarchy: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(AreaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitions: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(CompetitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatDfsSlatesByDateDate: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']), date: z.string() }))
    .output(z.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesByDateDate: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMemberships: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMembershipsByCompetitionCompetition: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMembershipsByTeamTeamid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatMembershipsByCompetitionCompetition: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatMembershipsByTeamTeamid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByDateDate: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(PlayerGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerGameStatsByPlayerDatePlayerid: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        date: z.string(),
        playerid: z.string(),
      }),
    )
    .output(z.array(PlayerGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsRoundid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByPlayerRoundidPlayerid: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        roundid: z.string(),
        playerid: z.string(),
      }),
    )
    .output(z.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerSeasonStatsByTeamRoundidTeam: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml'),
        roundid: z.string(),
        team: z.string(),
      }),
    )
    .output(z.array(PlayerSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayers: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayersByTeamTeamid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRecentlyChangedMembershipsDays: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), days: z.string() }))
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScheduleRoundid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSeasonTeamsSeasonid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }))
    .output(z.array(SeasonTeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStandingsRoundid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(StandingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsByDateDate: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(TeamGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamSeasonStatsRoundid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(TeamSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeams: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingDfsSlatesByCompetitionCompetitionId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']), competitionId: z.string() }))
    .output(z.array(DfsSlateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingScheduleByPlayerPlayerid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
    .output(z.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatVenues: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(VenueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
