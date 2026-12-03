import { os } from '@orpc/server'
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
} from '../components'

export const getFormatActiveMemberships = os
  .route({
    method: 'GET',
    path: '/{format}/ActiveMemberships',
    summary: 'Memberships (Active)',
    description: 'Memberships (Active)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatAreas = os
  .route({
    method: 'GET',
    path: '/{format}/Areas',
    summary: 'Areas (Countries)',
    description: 'Areas (Countries)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(AreaSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoreGameid = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScore/{gameid}',
    summary: 'Box Score',
    description: 'Games by Date',
  })
  .input(type({ format: type("'xml' | 'json'"), gameid: type('string') }))
  .output(type(BoxScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDate = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScores/{date}',
    summary: 'Box Scores by Date',
    description: 'Games by Date',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
  .output(type(BoxScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatChampions = os
  .route({
    method: 'GET',
    path: '/{format}/Champions',
    summary: 'Champions',
    description: 'Areas (Countries)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(ChampionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitionDetailsCompetitionid = os
  .route({
    method: 'GET',
    path: '/{format}/CompetitionDetails/{competitionid}',
    summary: 'Competition Fixtures (League Details)',
    description: 'Competition Fixtures (League Details)',
  })
  .input(type({ format: type("'xml' | 'json'"), competitionid: type('string') }))
  .output(CompetitionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitions = os
  .route({
    method: 'GET',
    path: '/{format}/Competitions',
    summary: 'Competitions (Leagues)',
    description: 'Competitions (Leagues)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(CompetitionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/GamesByDate/{date}',
    summary: 'Games by Date',
    description: 'Games by Date',
  })
  .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMemberships = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMemberships',
    summary: 'Memberships (Historical)',
    description: 'Memberships (Historical)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Historical)',
    description: 'Memberships by Team (Historical)',
  })
  .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatItems = os
  .route({
    method: 'GET',
    path: '/{format}/Items',
    summary: 'Items',
    description: 'Competitions (Leagues)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(ItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/MembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Active)',
    description: 'Memberships by Team (Active)',
  })
  .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
  .output(type(MembershipSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player',
    description: 'Player',
  })
  .input(type({ format: type("'xml' | 'json'"), playerid: type('string') }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Players', description: 'Players' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayersByTeam/{teamid}',
    summary: 'Players by Team',
    description: 'Players by Team',
  })
  .input(type({ format: type("'xml' | 'json'"), teamid: type('string') }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScheduleRoundid = os
  .route({
    method: 'GET',
    path: '/{format}/Schedule/{roundid}',
    summary: 'Schedule',
    description: 'Schedule',
  })
  .input(type({ format: type("'xml' | 'json'"), roundid: type('string') }))
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeasonTeamsSeasonid = os
  .route({
    method: 'GET',
    path: '/{format}/SeasonTeams/{seasonid}',
    summary: 'Season Teams',
    description: 'Season Teams',
  })
  .input(type({ format: type("'xml' | 'json'"), seasonid: type('string') }))
  .output(type(SeasonTeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSpells = os
  .route({
    method: 'GET',
    path: '/{format}/Spells',
    summary: 'Spells',
    description: 'Areas (Countries)',
  })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(SpellSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsRoundid = os
  .route({
    method: 'GET',
    path: '/{format}/Standings/{roundid}',
    summary: 'Standings',
    description: 'Standings',
  })
  .input(type({ format: type("'xml' | 'json'"), roundid: type('string') }))
  .output(type(StandingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams', description: 'Teams' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatVenues = os
  .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues', description: 'Venues' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(VenueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
