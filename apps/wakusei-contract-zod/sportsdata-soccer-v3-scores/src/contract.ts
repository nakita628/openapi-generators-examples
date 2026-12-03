import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getFormatActiveMemberships: oc
    .route({ method: 'GET', path: '/{format}/ActiveMemberships', summary: 'Memberships (Active)' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(MembershipSchema)),
  getFormatAreas: oc
    .route({ method: 'GET', path: '/{format}/Areas', summary: 'Areas (Countries)' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(AreaSchema)),
  getFormatCanceledMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/CanceledMemberships',
      summary: 'Canceled Memberships',
    })
    .input(z.object({ format: z.enum(['xml', 'json']) }))
    .output(CanceledMembershipSchema),
  getFormatCompetitionDetailsCompetition: oc
    .route({
      method: 'GET',
      path: '/{format}/CompetitionDetails/{competition}',
      summary: 'Competition Fixtures (League Details)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
    .output(CompetitionDetailSchema),
  getFormatCompetitionHierarchy: oc
    .route({
      method: 'GET',
      path: '/{format}/CompetitionHierarchy',
      summary: 'Competition Hierarchy (League Hierarchy)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(AreaSchema)),
  getFormatCompetitions: oc
    .route({ method: 'GET', path: '/{format}/Competitions', summary: 'Competitions (Leagues)' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(CompetitionSchema)),
  getFormatGamesByDateDate: oc
    .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(GameSchema)),
  getFormatHistoricalMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMemberships',
      summary: 'Memberships (Historical)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(MembershipSchema)),
  getFormatHistoricalMembershipsByCompetitionCompetition: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMembershipsByCompetition/{competition}',
      summary: 'Memberships by Competition (Historical)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
    .output(z.array(MembershipSchema)),
  getFormatHistoricalMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Historical)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(MembershipSchema)),
  getFormatMembershipsByCompetitionCompetition: oc
    .route({
      method: 'GET',
      path: '/{format}/MembershipsByCompetition/{competition}',
      summary: 'Memberships by Competition (Active)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }))
    .output(z.array(MembershipSchema)),
  getFormatMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/MembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Active)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(MembershipSchema)),
  getFormatPlayerPlayerid: oc
    .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
    .output(PlayerSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(PlayerSchema)),
  getFormatPlayersByTeamTeamid: oc
    .route({ method: 'GET', path: '/{format}/PlayersByTeam/{teamid}', summary: 'Players by Team' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(PlayerSchema)),
  getFormatRecentlyChangedMembershipsDays: oc
    .route({
      method: 'GET',
      path: '/{format}/RecentlyChangedMemberships/{days}',
      summary: 'Memberships (Recently Changed)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), days: z.string() }))
    .output(z.array(MembershipSchema)),
  getFormatScheduleRoundid: oc
    .route({ method: 'GET', path: '/{format}/Schedule/{roundid}', summary: 'Schedule' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(GameSchema)),
  getFormatSeasonTeamsSeasonid: oc
    .route({ method: 'GET', path: '/{format}/SeasonTeams/{seasonid}', summary: 'Season Teams' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }))
    .output(z.array(SeasonTeamSchema)),
  getFormatStandingsRoundid: oc
    .route({ method: 'GET', path: '/{format}/Standings/{roundid}', summary: 'Standings' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(StandingSchema)),
  getFormatTeamGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsByDate/{date}',
      summary: 'Team Game Stats by Date',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(TeamGameSchema)),
  getFormatTeamSeasonStatsRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{roundid}',
      summary: 'Team Season Stats',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(TeamSeasonSchema)),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(TeamSchema)),
  getFormatUpcomingScheduleByPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingScheduleByPlayer/{playerid}',
      summary: 'Upcoming Schedule By Player',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
    .output(z.array(GameSchema)),
  getFormatVenues: oc
    .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(VenueSchema)),
}
