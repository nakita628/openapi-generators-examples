import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getFormatActiveMemberships = os
  .route({ method: 'GET', path: '/{format}/ActiveMemberships', summary: 'Memberships (Active)' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatAreas = os
  .route({ method: 'GET', path: '/{format}/Areas', summary: 'Areas (Countries)' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(AreaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoreGameid = os
  .route({ method: 'GET', path: '/{format}/BoxScore/{gameid}', summary: 'Box Score' })
  .input(type({ format: type("'xml' | 'json'"), gameid: type('string') }))
  .output(BoxScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDate = os
  .route({ method: 'GET', path: '/{format}/BoxScores/{date}', summary: 'Box Scores by Date' })
  .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
  .output(type(BoxScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresByCompetitionCompetitionDate = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScoresByCompetition/{competition}/{date}',
    summary: 'Box Scores by Date by Competition',
  })
  .input(
    type({ format: type("'xml' | 'json'"), competition: type('string'), date: type('string') }),
  )
  .output(type(BoxScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDeltaDateMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScoresDelta/{date}/{minutes}',
    summary: 'Box Scores by Date Delta',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string'), minutes: type('string') }))
  .output(type(BoxScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScoresDeltaByCompetition/{competition}/{date}/{minutes}',
    summary: 'Box Scores Delta by Date by Competition',
  })
  .input(
    type({
      format: type("'xml' | 'json'"),
      competition: type('string'),
      date: type('string'),
      minutes: type('string'),
    }),
  )
  .output(type(BoxScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitionDetailsCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/CompetitionDetails/{competition}',
    summary: 'Competition Fixtures (League Details)',
  })
  .input(type({ format: type("'xml' | 'json'"), competition: type('string') }))
  .output(CompetitionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitionHierarchy = os
  .route({
    method: 'GET',
    path: '/{format}/CompetitionHierarchy',
    summary: 'Competition Hierarchy (League Hierarchy)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(AreaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitions = os
  .route({ method: 'GET', path: '/{format}/Competitions', summary: 'Competitions (Leagues)' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(CompetitionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'Dfs Slates By Date' })
  .input(type({ format: type("'json' | 'xml'"), date: type('string') }))
  .output(type(DfsSlateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByDateDate = os
  .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
  .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMemberships = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMemberships',
    summary: 'Memberships (Historical)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMembershipsByCompetitionCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMembershipsByCompetition/{competition}',
    summary: 'Memberships by Competition (Historical)',
  })
  .input(type({ format: type("'xml' | 'json'"), competition: type('string') }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Historical)',
  })
  .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatMembershipsByCompetitionCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/MembershipsByCompetition/{competition}',
    summary: 'Memberships by Competition (Active)',
  })
  .input(type({ format: type("'xml' | 'json'"), competition: type('string') }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/MembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Active)',
  })
  .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
  .input(type({ format: type("'xml' | 'json'"), playerid: type('string') }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameStatsByDate/{date}',
    summary: 'Player Game Stats by Date',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
  .output(type(PlayerGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByPlayerDatePlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameStatsByPlayer/{date}/{playerid}',
    summary: 'Player Game Stats by Player',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string'), playerid: type('string') }))
  .output(type(PlayerGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsRoundid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStats/{roundid}',
    summary: 'Player Season Stats',
  })
  .input(type({ format: type("'xml' | 'json'"), roundid: type('string') }))
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsByPlayerRoundidPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStatsByPlayer/{roundid}/{playerid}',
    summary: 'Player Season Stats by Player',
  })
  .input(
    type({ format: type("'xml' | 'json'"), roundid: type('string'), playerid: type('string') }),
  )
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsByTeamRoundidTeam = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStatsByTeam/{roundid}/{team}',
    summary: 'Player Season Stats by Team',
  })
  .input(type({ format: type("'xml' | 'json'"), roundid: type('string'), team: type('string') }))
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersByTeamTeamid = os
  .route({ method: 'GET', path: '/{format}/PlayersByTeam/{teamid}', summary: 'Players by Team' })
  .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRecentlyChangedMembershipsDays = os
  .route({
    method: 'GET',
    path: '/{format}/RecentlyChangedMemberships/{days}',
    summary: 'Memberships (Recently Changed)',
  })
  .input(type({ format: type("'xml' | 'json'"), days: type('string') }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScheduleRoundid = os
  .route({ method: 'GET', path: '/{format}/Schedule/{roundid}', summary: 'Schedule' })
  .input(type({ format: type("'xml' | 'json'"), roundid: type('string') }))
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeasonTeamsSeasonid = os
  .route({ method: 'GET', path: '/{format}/SeasonTeams/{seasonid}', summary: 'Season Teams' })
  .input(type({ format: type("'xml' | 'json'"), seasonid: type('string') }))
  .output(type(SeasonTeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsRoundid = os
  .route({ method: 'GET', path: '/{format}/Standings/{roundid}', summary: 'Standings' })
  .input(type({ format: type("'xml' | 'json'"), roundid: type('string') }))
  .output(type(StandingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsByDate/{date}',
    summary: 'Team Game Stats by Date',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
  .output(type(TeamGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamSeasonStatsRoundid = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{roundid}',
    summary: 'Team Season Stats',
  })
  .input(type({ format: type("'xml' | 'json'"), roundid: type('string') }))
  .output(type(TeamSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingDfsSlatesByCompetitionCompetitionId = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingDfsSlatesByCompetition/{competitionId}',
    summary: 'Upcoming Dfs Slates By Competition',
  })
  .input(type({ format: type("'json' | 'xml'"), competitionId: type('string') }))
  .output(type(DfsSlateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingScheduleByPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingScheduleByPlayer/{playerid}',
    summary: 'Upcoming Schedule By Player',
  })
  .input(type({ format: type("'xml' | 'json'"), playerid: type('string') }))
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatVenues = os
  .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(VenueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
