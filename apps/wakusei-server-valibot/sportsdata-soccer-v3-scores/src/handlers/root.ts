import { os } from '@orpc/server'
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
} from '../components'

export const getFormatActiveMemberships = os
  .route({ method: 'GET', path: '/{format}/ActiveMemberships', summary: 'Memberships (Active)' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatAreas = os
  .route({ method: 'GET', path: '/{format}/Areas', summary: 'Areas (Countries)' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(AreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCanceledMemberships = os
  .route({ method: 'GET', path: '/{format}/CanceledMemberships', summary: 'Canceled Memberships' })
  .input(v.object({ format: v.picklist(['xml', 'json']) }))
  .output(CanceledMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitionDetailsCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/CompetitionDetails/{competition}',
    summary: 'Competition Fixtures (League Details)',
  })
  .input(
    v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
  )
  .output(CompetitionDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitionHierarchy = os
  .route({
    method: 'GET',
    path: '/{format}/CompetitionHierarchy',
    summary: 'Competition Hierarchy (League Hierarchy)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(AreaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCompetitions = os
  .route({ method: 'GET', path: '/{format}/Competitions', summary: 'Competitions (Leagues)' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(CompetitionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByDateDate = os
  .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMemberships = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMemberships',
    summary: 'Memberships (Historical)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMembershipsByCompetitionCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMembershipsByCompetition/{competition}',
    summary: 'Memberships by Competition (Historical)',
  })
  .input(
    v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
  )
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatHistoricalMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/HistoricalMembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Historical)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatMembershipsByCompetitionCompetition = os
  .route({
    method: 'GET',
    path: '/{format}/MembershipsByCompetition/{competition}',
    summary: 'Memberships by Competition (Active)',
  })
  .input(
    v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
  )
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatMembershipsByTeamTeamid = os
  .route({
    method: 'GET',
    path: '/{format}/MembershipsByTeam/{teamid}',
    summary: 'Memberships by Team (Active)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersByTeamTeamid = os
  .route({ method: 'GET', path: '/{format}/PlayersByTeam/{teamid}', summary: 'Players by Team' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRecentlyChangedMembershipsDays = os
  .route({
    method: 'GET',
    path: '/{format}/RecentlyChangedMemberships/{days}',
    summary: 'Memberships (Recently Changed)',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), days: v.string() }))
  .output(v.array(MembershipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatScheduleRoundid = os
  .route({ method: 'GET', path: '/{format}/Schedule/{roundid}', summary: 'Schedule' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }))
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeasonTeamsSeasonid = os
  .route({ method: 'GET', path: '/{format}/SeasonTeams/{seasonid}', summary: 'Season Teams' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), seasonid: v.string() }))
  .output(v.array(SeasonTeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsRoundid = os
  .route({ method: 'GET', path: '/{format}/Standings/{roundid}', summary: 'Standings' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }))
  .output(v.array(StandingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsByDate/{date}',
    summary: 'Team Game Stats by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
  .output(v.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamSeasonStatsRoundid = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{roundid}',
    summary: 'Team Season Stats',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }))
  .output(v.array(TeamSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingScheduleByPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingScheduleByPlayer/{playerid}',
    summary: 'Upcoming Schedule By Player',
  })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }))
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatVenues = os
  .route({ method: 'GET', path: '/{format}/Venues', summary: 'Venues' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(VenueSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
