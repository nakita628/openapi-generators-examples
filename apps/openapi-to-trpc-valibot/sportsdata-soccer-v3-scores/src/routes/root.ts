import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AreaSchema,
  CanceledMembershipSchema,
  CompetitionDetailSchema,
  CompetitionSchema,
  GameSchema,
  MembershipSchema,
  PlayerSchema,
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
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatAreas: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(AreaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCanceledMemberships: t.procedure
    .input(v.object({ format: v.picklist(['xml', 'json']) }))
    .output(CanceledMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitionDetailsCompetition: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    )
    .output(CompetitionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitionHierarchy: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(AreaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitions: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(CompetitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatGamesByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMemberships: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMembershipsByCompetitionCompetition: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    )
    .output(v.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatHistoricalMembershipsByTeamTeamid: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatMembershipsByCompetitionCompetition: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    )
    .output(v.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatMembershipsByTeamTeamid: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayerPlayerid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    )
    .output(PlayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayers: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatPlayersByTeamTeamid: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatRecentlyChangedMembershipsDays: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), days: v.string() }))
    .output(v.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatScheduleRoundid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatSeasonTeamsSeasonid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), seasonid: v.string() }),
    )
    .output(v.array(SeasonTeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStandingsRoundid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(StandingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamGameStatsByDateDate: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(TeamGameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeamSeasonStatsRoundid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(TeamSeasonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeams: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatUpcomingScheduleByPlayerPlayerid: t.procedure
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    )
    .output(v.array(GameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatVenues: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(VenueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
