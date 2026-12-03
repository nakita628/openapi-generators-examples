import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getFormatActiveMemberships: oc
    .route({ method: 'GET', path: '/{format}/ActiveMemberships', summary: 'Memberships (Active)' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(MembershipSchema)),
  getFormatAreas: oc
    .route({ method: 'GET', path: '/{format}/Areas', summary: 'Areas (Countries)' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(AreaSchema)),
  getFormatCanceledMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/CanceledMemberships',
      summary: 'Canceled Memberships',
    })
    .input(v.object({ format: v.picklist(['xml', 'json']) }))
    .output(CanceledMembershipSchema),
  getFormatCompetitionDetailsCompetition: oc
    .route({
      method: 'GET',
      path: '/{format}/CompetitionDetails/{competition}',
      summary: 'Competition Fixtures (League Details)',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    )
    .output(CompetitionDetailSchema),
  getFormatCompetitionHierarchy: oc
    .route({
      method: 'GET',
      path: '/{format}/CompetitionHierarchy',
      summary: 'Competition Hierarchy (League Hierarchy)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(AreaSchema)),
  getFormatCompetitions: oc
    .route({ method: 'GET', path: '/{format}/Competitions', summary: 'Competitions (Leagues)' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(CompetitionSchema)),
  getFormatGamesByDateDate: oc
    .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(GameSchema)),
  getFormatHistoricalMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMemberships',
      summary: 'Memberships (Historical)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(MembershipSchema)),
  getFormatHistoricalMembershipsByCompetitionCompetition: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMembershipsByCompetition/{competition}',
      summary: 'Memberships by Competition (Historical)',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    )
    .output(v.array(MembershipSchema)),
  getFormatHistoricalMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Historical)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(MembershipSchema)),
  getFormatMembershipsByCompetitionCompetition: oc
    .route({
      method: 'GET',
      path: '/{format}/MembershipsByCompetition/{competition}',
      summary: 'Memberships by Competition (Active)',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    )
    .output(v.array(MembershipSchema)),
  getFormatMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/MembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Active)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(MembershipSchema)),
  getFormatPlayerPlayerid: oc
    .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    )
    .output(PlayerSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(PlayerSchema)),
  getFormatPlayersByTeamTeamid: oc
    .route({ method: 'GET', path: '/{format}/PlayersByTeam/{teamid}', summary: 'Players by Team' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(PlayerSchema)),
  getFormatRecentlyChangedMembershipsDays: oc
    .route({
      method: 'GET',
      path: '/{format}/RecentlyChangedMemberships/{days}',
      summary: 'Memberships (Recently Changed)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), days: v.string() }))
    .output(v.array(MembershipSchema)),
  getFormatScheduleRoundid: oc
    .route({ method: 'GET', path: '/{format}/Schedule/{roundid}', summary: 'Schedule' })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(GameSchema)),
  getFormatSeasonTeamsSeasonid: oc
    .route({ method: 'GET', path: '/{format}/SeasonTeams/{seasonid}', summary: 'Season Teams' })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), seasonid: v.string() }),
    )
    .output(v.array(SeasonTeamSchema)),
  getFormatStandingsRoundid: oc
    .route({ method: 'GET', path: '/{format}/Standings/{roundid}', summary: 'Standings' })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(StandingSchema)),
  getFormatTeamGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsByDate/{date}',
      summary: 'Team Game Stats by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(TeamGameSchema)),
  getFormatTeamSeasonStatsRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{roundid}',
      summary: 'Team Season Stats',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(TeamSeasonSchema)),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(TeamSchema)),
  getFormatUpcomingScheduleByPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingScheduleByPlayer/{playerid}',
      summary: 'Upcoming Schedule By Player',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    )
    .output(v.array(GameSchema)),
  getFormatVenues: oc
    .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(VenueSchema)),
}
