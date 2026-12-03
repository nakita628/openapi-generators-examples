import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
  getFormatBoxScoreGameid: oc
    .route({ method: 'GET', path: '/{format}/BoxScore/{gameid}', summary: 'Box Score' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), gameid: v.string() }))
    .output(BoxScoreSchema),
  getFormatBoxScoresDate: oc
    .route({ method: 'GET', path: '/{format}/BoxScores/{date}', summary: 'Box Scores by Date' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(BoxScoreSchema)),
  getFormatBoxScoresByCompetitionCompetitionDate: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresByCompetition/{competition}/{date}',
      summary: 'Box Scores by Date by Competition',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        competition: v.string(),
        date: v.string(),
      }),
    )
    .output(v.array(BoxScoreSchema)),
  getFormatBoxScoresDeltaDateMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDelta/{date}/{minutes}',
      summary: 'Box Scores by Date Delta',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        date: v.string(),
        minutes: v.string(),
      }),
    )
    .output(v.array(BoxScoreSchema)),
  getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDeltaByCompetition/{competition}/{date}/{minutes}',
      summary: 'Box Scores Delta by Date by Competition',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        competition: v.string(),
        date: v.string(),
        minutes: v.string(),
      }),
    )
    .output(v.array(BoxScoreSchema)),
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
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'Dfs Slates By Date',
    })
    .input(v.object({ format: v.picklist(['json', 'xml']), date: v.string() }))
    .output(v.array(DfsSlateSchema)),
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
  getFormatPlayerGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByDate/{date}',
      summary: 'Player Game Stats by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(PlayerGameSchema)),
  getFormatPlayerGameStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByPlayer/{date}/{playerid}',
      summary: 'Player Game Stats by Player',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        date: v.string(),
        playerid: v.string(),
      }),
    )
    .output(v.array(PlayerGameSchema)),
  getFormatPlayerSeasonStatsRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{roundid}',
      summary: 'Player Season Stats',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(PlayerSeasonSchema)),
  getFormatPlayerSeasonStatsByPlayerRoundidPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByPlayer/{roundid}/{playerid}',
      summary: 'Player Season Stats by Player',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        roundid: v.string(),
        playerid: v.string(),
      }),
    )
    .output(v.array(PlayerSeasonSchema)),
  getFormatPlayerSeasonStatsByTeamRoundidTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByTeam/{roundid}/{team}',
      summary: 'Player Season Stats by Team',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        roundid: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(PlayerSeasonSchema)),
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
  getFormatUpcomingDfsSlatesByCompetitionCompetitionId: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingDfsSlatesByCompetition/{competitionId}',
      summary: 'Upcoming Dfs Slates By Competition',
    })
    .input(v.object({ format: v.picklist(['json', 'xml']), competitionId: v.string() }))
    .output(v.array(DfsSlateSchema)),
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
