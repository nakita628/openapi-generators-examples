import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AreaSchema,
  BoxScoreSchema,
  ChampionSchema,
  CompetitionDetailSchema,
  CompetitionSchema,
  GameSchema,
  ItemSchema,
  MembershipSchema,
  PlayerSchema,
  SeasonTeamSchema,
  SpellSchema,
  StandingSchema,
  TeamSchema,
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
    .output(z.array(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatBoxScoresDate: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(BoxScoreSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatChampions: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(ChampionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitionDetailsCompetitionid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competitionid: z.string() }))
    .output(CompetitionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatCompetitions: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(CompetitionSchema))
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
  getFormatHistoricalMembershipsByTeamTeamid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(MembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatItems: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(ItemSchema))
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
  getFormatSpells: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(SpellSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatStandingsRoundid: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(StandingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormatTeams: t.procedure
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(TeamSchema))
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
