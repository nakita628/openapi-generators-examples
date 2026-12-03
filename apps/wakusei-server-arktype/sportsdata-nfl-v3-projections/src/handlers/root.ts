import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  DfsSlateWithOwnershipProjectionSchema,
  FantasyDefenseGameProjectionSchema,
  FantasyDefenseSeasonProjectionSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
} from '../components'

export const getFormatDfsSlateOwnershipProjectionsBySlateIDSlateId = os
  .route({
    method: 'GET',
    path: '/{format}/DfsSlateOwnershipProjectionsBySlateID/{slateId}',
    summary: 'DFS Slate Ownership Projections by SlateID',
    description:
      'Slate Ownership Projections for a specific slate. Projections are for GPP format ownership. Will return an empty list if the slate is not yet projected or not a slate we have projections for.',
  })
  .input(type({ format: type("'XML' | 'JSON'"), slateId: type('string') }))
  .output(DfsSlateWithOwnershipProjectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'DFS Slates by Date' })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(DfsSlateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByWeekSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/DfsSlatesByWeek/{season}/{week}',
    summary: 'DFS Slates by Week',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
  .output(type(DfsSlateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFantasyDefenseProjectionsByGameSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/FantasyDefenseProjectionsByGame/{season}/{week}',
    summary: 'Projected Fantasy Defense Game Stats (w/ DFS Salaries)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
  .output(type(FantasyDefenseGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFantasyDefenseProjectionsBySeasonSeason = os
  .route({
    method: 'GET',
    path: '/{format}/FantasyDefenseProjectionsBySeason/{season}',
    summary: 'Projected Fantasy Defense Season Stats (w/ ADP)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(FantasyDefenseSeasonProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/IdpPlayerGameProjectionStatsByPlayerID/{season}/{week}/{playerid}',
    summary: 'IDP Projected Player Game Stats by Player (w/ Injuries, Lineups, DFS Salaries)',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      week: type('string'),
      playerid: type('string'),
    }),
  )
  .output(PlayerGameProjectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeam = os
  .route({
    method: 'GET',
    path: '/{format}/IdpPlayerGameProjectionStatsByTeam/{season}/{week}/{team}',
    summary: 'IDP Projected Player Game Stats by Team (w/ Injuries, Lineups, DFS Salaries)',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      week: type('string'),
      team: type('string'),
    }),
  )
  .output(type(PlayerGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/IdpPlayerGameProjectionStatsByWeek/{season}/{week}',
    summary: 'IDP Projected Player Game Stats by Week (w/ Injuries, Lineups, DFS Salaries)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
  .output(type(PlayerGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuredPlayers = os
  .route({
    method: 'GET',
    path: '/{format}/InjuredPlayers',
    summary: 'Injured Players',
    description:
      'This endpoint provides all currently injured NFL players, along with injury details.',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByPlayerID/{season}/{week}/{playerid}',
    summary: 'Projected Player Game Stats by Player (w/ Injuries, Lineups, DFS Salaries)',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      week: type('string'),
      playerid: type('string'),
    }),
  )
  .output(PlayerGameProjectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeam = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByTeam/{season}/{week}/{team}',
    summary: 'Projected Player Game Stats by Team (w/ Injuries, Lineups, DFS Salaries)',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      week: type('string'),
      team: type('string'),
    }),
  )
  .output(type(PlayerGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByWeekSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByWeek/{season}/{week}',
    summary: 'Projected Player Game Stats by Week (w/ Injuries, Lineups, DFS Salaries)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
  .output(type(PlayerGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonProjectionStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonProjectionStats/{season}',
    summary: 'Projected Player Season Stats (w/ ADP)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(PlayerSeasonProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonProjectionStatsByPlayerID/{season}/{playerid}',
    summary: 'Projected Player Season Stats by Player (w/ ADP)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), playerid: type('string') }))
  .output(PlayerSeasonProjectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonProjectionStatsByTeamSeasonTeam = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonProjectionStatsByTeam/{season}/{team}',
    summary: 'Projected Player Season Stats by Team (w/ ADP)',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), team: type('string') }))
  .output(type(PlayerSeasonProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatUpcomingDfsSlateOwnershipProjections = os
  .route({
    method: 'GET',
    path: '/{format}/UpcomingDfsSlateOwnershipProjections',
    summary: 'Upcoming DFS Slate Ownership Projections',
    description:
      'Grabs DFS Slates which have not yet started for which we have DFS Ownership projections. ',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(DfsSlateWithOwnershipProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
