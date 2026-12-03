import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
} from './components'

export const contract = {
  getFormatActiveMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/ActiveMemberships',
      summary: 'Memberships (Active)',
      description: 'Memberships (Active)',
    })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(MembershipSchema).array()),
  getFormatAreas: oc
    .route({
      method: 'GET',
      path: '/{format}/Areas',
      summary: 'Areas (Countries)',
      description: 'Areas (Countries)',
    })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(AreaSchema).array()),
  getFormatBoxScoreGameid: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScore/{gameid}',
      summary: 'Box Score',
      description: 'Games by Date',
    })
    .input(type({ format: type("'xml' | 'json'"), gameid: type('string') }))
    .output(type(BoxScoreSchema).array()),
  getFormatBoxScoresDate: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScores/{date}',
      summary: 'Box Scores by Date',
      description: 'Games by Date',
    })
    .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
    .output(type(BoxScoreSchema).array()),
  getFormatChampions: oc
    .route({
      method: 'GET',
      path: '/{format}/Champions',
      summary: 'Champions',
      description: 'Areas (Countries)',
    })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(ChampionSchema).array()),
  getFormatCompetitionDetailsCompetitionid: oc
    .route({
      method: 'GET',
      path: '/{format}/CompetitionDetails/{competitionid}',
      summary: 'Competition Fixtures (League Details)',
      description: 'Competition Fixtures (League Details)',
    })
    .input(type({ format: type("'xml' | 'json'"), competitionid: type('string') }))
    .output(CompetitionDetailSchema),
  getFormatCompetitions: oc
    .route({
      method: 'GET',
      path: '/{format}/Competitions',
      summary: 'Competitions (Leagues)',
      description: 'Competitions (Leagues)',
    })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(CompetitionSchema).array()),
  getFormatGamesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/GamesByDate/{date}',
      summary: 'Games by Date',
      description: 'Games by Date',
    })
    .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
    .output(type(GameSchema).array()),
  getFormatHistoricalMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMemberships',
      summary: 'Memberships (Historical)',
      description: 'Memberships (Historical)',
    })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(MembershipSchema).array()),
  getFormatHistoricalMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Historical)',
      description: 'Memberships by Team (Historical)',
    })
    .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
    .output(type(MembershipSchema).array()),
  getFormatItems: oc
    .route({
      method: 'GET',
      path: '/{format}/Items',
      summary: 'Items',
      description: 'Competitions (Leagues)',
    })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(ItemSchema).array()),
  getFormatMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/MembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Active)',
      description: 'Memberships by Team (Active)',
    })
    .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
    .output(type(MembershipSchema).array()),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player',
      description: 'Player',
    })
    .input(type({ format: type("'xml' | 'json'"), playerid: type('string') }))
    .output(PlayerSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Players', description: 'Players' })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(PlayerSchema).array()),
  getFormatPlayersByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayersByTeam/{teamid}',
      summary: 'Players by Team',
      description: 'Players by Team',
    })
    .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
    .output(type(PlayerSchema).array()),
  getFormatScheduleRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/Schedule/{roundid}',
      summary: 'Schedule',
      description: 'Schedule',
    })
    .input(type({ format: type("'xml' | 'json'"), roundid: type('string') }))
    .output(type(GameSchema).array()),
  getFormatSeasonTeamsSeasonid: oc
    .route({
      method: 'GET',
      path: '/{format}/SeasonTeams/{seasonid}',
      summary: 'Season Teams',
      description: 'Season Teams',
    })
    .input(type({ format: type("'xml' | 'json'"), seasonid: type('string') }))
    .output(type(SeasonTeamSchema).array()),
  getFormatSpells: oc
    .route({
      method: 'GET',
      path: '/{format}/Spells',
      summary: 'Spells',
      description: 'Areas (Countries)',
    })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(SpellSchema).array()),
  getFormatStandingsRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/Standings/{roundid}',
      summary: 'Standings',
      description: 'Standings',
    })
    .input(type({ format: type("'xml' | 'json'"), roundid: type('string') }))
    .output(type(StandingSchema).array()),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams', description: 'Teams' })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(TeamSchema).array()),
  getFormatVenues: oc
    .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues', description: 'Venues' })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(VenueSchema).array()),
}
