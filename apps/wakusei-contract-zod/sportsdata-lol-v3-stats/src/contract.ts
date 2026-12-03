import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getFormatActiveMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/ActiveMemberships',
      summary: 'Memberships (Active)',
      description: 'Memberships (Active)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(MembershipSchema)),
  getFormatAreas: oc
    .route({
      method: 'GET',
      path: '/{format}/Areas',
      summary: 'Areas (Countries)',
      description: 'Areas (Countries)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(AreaSchema)),
  getFormatBoxScoreGameid: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScore/{gameid}',
      summary: 'Box Score',
      description: 'Games by Date',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), gameid: z.string() }))
    .output(z.array(BoxScoreSchema)),
  getFormatBoxScoresDate: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScores/{date}',
      summary: 'Box Scores by Date',
      description: 'Games by Date',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(BoxScoreSchema)),
  getFormatChampions: oc
    .route({
      method: 'GET',
      path: '/{format}/Champions',
      summary: 'Champions',
      description: 'Areas (Countries)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(ChampionSchema)),
  getFormatCompetitionDetailsCompetitionid: oc
    .route({
      method: 'GET',
      path: '/{format}/CompetitionDetails/{competitionid}',
      summary: 'Competition Fixtures (League Details)',
      description: 'Competition Fixtures (League Details)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), competitionid: z.string() }))
    .output(CompetitionDetailSchema),
  getFormatCompetitions: oc
    .route({
      method: 'GET',
      path: '/{format}/Competitions',
      summary: 'Competitions (Leagues)',
      description: 'Competitions (Leagues)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(CompetitionSchema)),
  getFormatGamesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/GamesByDate/{date}',
      summary: 'Games by Date',
      description: 'Games by Date',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }))
    .output(z.array(GameSchema)),
  getFormatHistoricalMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMemberships',
      summary: 'Memberships (Historical)',
      description: 'Memberships (Historical)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(MembershipSchema)),
  getFormatHistoricalMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Historical)',
      description: 'Memberships by Team (Historical)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(MembershipSchema)),
  getFormatItems: oc
    .route({
      method: 'GET',
      path: '/{format}/Items',
      summary: 'Items',
      description: 'Competitions (Leagues)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(ItemSchema)),
  getFormatMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/MembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Active)',
      description: 'Memberships by Team (Active)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(MembershipSchema)),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player',
      description: 'Player',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }))
    .output(PlayerSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Players', description: 'Players' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(PlayerSchema)),
  getFormatPlayersByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayersByTeam/{teamid}',
      summary: 'Players by Team',
      description: 'Players by Team',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }))
    .output(z.array(PlayerSchema)),
  getFormatScheduleRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/Schedule/{roundid}',
      summary: 'Schedule',
      description: 'Schedule',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(GameSchema)),
  getFormatSeasonTeamsSeasonid: oc
    .route({
      method: 'GET',
      path: '/{format}/SeasonTeams/{seasonid}',
      summary: 'Season Teams',
      description: 'Season Teams',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }))
    .output(z.array(SeasonTeamSchema)),
  getFormatSpells: oc
    .route({
      method: 'GET',
      path: '/{format}/Spells',
      summary: 'Spells',
      description: 'Areas (Countries)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(SpellSchema)),
  getFormatStandingsRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/Standings/{roundid}',
      summary: 'Standings',
      description: 'Standings',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }))
    .output(z.array(StandingSchema)),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams', description: 'Teams' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(TeamSchema)),
  getFormatVenues: oc
    .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues', description: 'Venues' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(VenueSchema)),
}
