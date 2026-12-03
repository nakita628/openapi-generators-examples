import { os } from '@orpc/server'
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
} from '../components'

export const getFormatActiveMemberships = os
  .route({
    method: 'GET',
    path: '/{format}/ActiveMemberships',
    summary: 'Memberships (Active)',
    description: 'Memberships (Active)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatAreas = os
  .route({
    method: 'GET',
    path: '/{format}/Areas',
    summary: 'Areas (Countries)',
    description: 'Areas (Countries)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(AreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoreGameid = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScore/{gameid}',
    summary: 'Box Score',
    description: 'Games by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), gameid: v.string() }))
  .output(v.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDate = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScores/{date}',
    summary: 'Box Scores by Date',
    description: 'Games by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
  .output(v.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatChampions = os
  .route({
    method: 'GET',
    path: '/{format}/Champions',
    summary: 'Champions',
    description: 'Areas (Countries)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(ChampionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitionDetailsCompetitionid = os
  .route({
    method: 'GET',
    path: '/{format}/CompetitionDetails/{competitionid}',
    summary: 'Competition Fixtures (League Details)',
    description: 'Competition Fixtures (League Details)',
  })
  .input(
    v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competitionid: v.string() }),
  )
  .output(CompetitionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitions = os
  .route({
    method: 'GET',
    path: '/{format}/Competitions',
    summary: 'Competitions (Leagues)',
    description: 'Competitions (Leagues)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(CompetitionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/GamesByDate/{date}',
    summary: 'Games by Date',
    description: 'Games by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMemberships = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMemberships',
    summary: 'Memberships (Historical)',
    description: 'Memberships (Historical)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Historical)',
    description: 'Memberships by Team (Historical)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatItems = os
  .route({
    method: 'GET',
    path: '/{format}/Items',
    summary: 'Items',
    description: 'Competitions (Leagues)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(ItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/MembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Active)',
    description: 'Memberships by Team (Active)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player',
    description: 'Player',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Players', description: 'Players' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayersByTeam/{teamid}',
    summary: 'Players by Team',
    description: 'Players by Team',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScheduleRoundid = os
  .route({
    method: 'GET',
    path: '/{format}/Schedule/{roundid}',
    summary: 'Schedule',
    description: 'Schedule',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }))
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeasonTeamsSeasonid = os
  .route({
    method: 'GET',
    path: '/{format}/SeasonTeams/{seasonid}',
    summary: 'Season Teams',
    description: 'Season Teams',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), seasonid: v.string() }))
  .output(v.array(SeasonTeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSpells = os
  .route({
    method: 'GET',
    path: '/{format}/Spells',
    summary: 'Spells',
    description: 'Areas (Countries)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(SpellSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsRoundid = os
  .route({
    method: 'GET',
    path: '/{format}/Standings/{roundid}',
    summary: 'Standings',
    description: 'Standings',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }))
  .output(v.array(StandingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams', description: 'Teams' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatVenues = os
  .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues', description: 'Venues' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(VenueSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
