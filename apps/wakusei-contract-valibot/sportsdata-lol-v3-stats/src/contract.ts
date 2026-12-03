import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(MembershipSchema)),
  getFormatAreas: oc
    .route({
      method: 'GET',
      path: '/{format}/Areas',
      summary: 'Areas (Countries)',
      description: 'Areas (Countries)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(AreaSchema)),
  getFormatBoxScoreGameid: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScore/{gameid}',
      summary: 'Box Score',
      description: 'Games by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), gameid: v.string() }))
    .output(v.array(BoxScoreSchema)),
  getFormatBoxScoresDate: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScores/{date}',
      summary: 'Box Scores by Date',
      description: 'Games by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(BoxScoreSchema)),
  getFormatChampions: oc
    .route({
      method: 'GET',
      path: '/{format}/Champions',
      summary: 'Champions',
      description: 'Areas (Countries)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(ChampionSchema)),
  getFormatCompetitionDetailsCompetitionid: oc
    .route({
      method: 'GET',
      path: '/{format}/CompetitionDetails/{competitionid}',
      summary: 'Competition Fixtures (League Details)',
      description: 'Competition Fixtures (League Details)',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        competitionid: v.string(),
      }),
    )
    .output(CompetitionDetailSchema),
  getFormatCompetitions: oc
    .route({
      method: 'GET',
      path: '/{format}/Competitions',
      summary: 'Competitions (Leagues)',
      description: 'Competitions (Leagues)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(CompetitionSchema)),
  getFormatGamesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/GamesByDate/{date}',
      summary: 'Games by Date',
      description: 'Games by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(GameSchema)),
  getFormatHistoricalMemberships: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMemberships',
      summary: 'Memberships (Historical)',
      description: 'Memberships (Historical)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(MembershipSchema)),
  getFormatHistoricalMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Historical)',
      description: 'Memberships by Team (Historical)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(MembershipSchema)),
  getFormatItems: oc
    .route({
      method: 'GET',
      path: '/{format}/Items',
      summary: 'Items',
      description: 'Competitions (Leagues)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(ItemSchema)),
  getFormatMembershipsByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/MembershipsByTeam/{teamid}',
      summary: 'Memberships by Team (Active)',
      description: 'Memberships by Team (Active)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(MembershipSchema)),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player',
      description: 'Player',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
    )
    .output(PlayerSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Players', description: 'Players' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(PlayerSchema)),
  getFormatPlayersByTeamTeamid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayersByTeam/{teamid}',
      summary: 'Players by Team',
      description: 'Players by Team',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
    .output(v.array(PlayerSchema)),
  getFormatScheduleRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/Schedule/{roundid}',
      summary: 'Schedule',
      description: 'Schedule',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(GameSchema)),
  getFormatSeasonTeamsSeasonid: oc
    .route({
      method: 'GET',
      path: '/{format}/SeasonTeams/{seasonid}',
      summary: 'Season Teams',
      description: 'Season Teams',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), seasonid: v.string() }),
    )
    .output(v.array(SeasonTeamSchema)),
  getFormatSpells: oc
    .route({
      method: 'GET',
      path: '/{format}/Spells',
      summary: 'Spells',
      description: 'Areas (Countries)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(SpellSchema)),
  getFormatStandingsRoundid: oc
    .route({
      method: 'GET',
      path: '/{format}/Standings/{roundid}',
      summary: 'Standings',
      description: 'Standings',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
    )
    .output(v.array(StandingSchema)),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams', description: 'Teams' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(TeamSchema)),
  getFormatVenues: oc
    .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues', description: 'Venues' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(VenueSchema)),
}
