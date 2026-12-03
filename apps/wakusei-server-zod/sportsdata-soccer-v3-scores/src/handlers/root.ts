import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getFormatActiveMemberships = os
  .route({ method: 'GET', path: '/{format}/ActiveMemberships', summary: 'Memberships (Active)' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatAreas = os
  .route({ method: 'GET', path: '/{format}/Areas', summary: 'Areas (Countries)' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(AreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCanceledMemberships = os
  .route({ method: 'GET', path: '/{format}/CanceledMemberships', summary: 'Canceled Memberships' })
  .input(z.object({ format: z.enum(['xml', 'json']) }))
  .output(CanceledMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitionDetailsCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/CompetitionDetails/{competition}',
    summary: 'Competition Fixtures (League Details)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
  .output(CompetitionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitionHierarchy = os
  .route({
    method: 'GET',
    path: '/{format}/CompetitionHierarchy',
    summary: 'Competition Hierarchy (League Hierarchy)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(AreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitions = os
  .route({ method: 'GET', path: '/{format}/Competitions', summary: 'Competitions (Leagues)' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(CompetitionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByDateDate = os
  .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
  .output(z.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMemberships = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMemberships',
    summary: 'Memberships (Historical)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMembershipsByCompetitionCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMembershipsByCompetition/{competition}',
    summary: 'Memberships by Competition (Historical)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
  .output(z.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Historical)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
  .output(z.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatMembershipsByCompetitionCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/MembershipsByCompetition/{competition}',
    summary: 'Memberships by Competition (Active)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
  .output(z.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/MembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Active)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
  .output(z.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersByTeamTeamid = os
  .route({ method: 'GET', path: '/{format}/PlayersByTeam/{teamid}', summary: 'Players by Team' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
  .output(z.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRecentlyChangedMembershipsDays = os
  .route({
    method: 'GET',
    path: '/{format}/RecentlyChangedMemberships/{days}',
    summary: 'Memberships (Recently Changed)',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), days: z.string() }))
  .output(z.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScheduleRoundid = os
  .route({ method: 'GET', path: '/{format}/Schedule/{roundid}', summary: 'Schedule' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
  .output(z.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeasonTeamsSeasonid = os
  .route({ method: 'GET', path: '/{format}/SeasonTeams/{seasonid}', summary: 'Season Teams' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }))
  .output(z.array(SeasonTeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsRoundid = os
  .route({ method: 'GET', path: '/{format}/Standings/{roundid}', summary: 'Standings' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
  .output(z.array(StandingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsByDate/{date}',
    summary: 'Team Game Stats by Date',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
  .output(z.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamSeasonStatsRoundid = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{roundid}',
    summary: 'Team Season Stats',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
  .output(z.array(TeamSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingScheduleByPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingScheduleByPlayer/{playerid}',
    summary: 'Upcoming Schedule By Player',
  })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
  .output(z.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatVenues = os
  .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(VenueSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
