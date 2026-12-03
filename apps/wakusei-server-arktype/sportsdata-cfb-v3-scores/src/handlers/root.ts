import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConferenceSchema,
  GameSchema,
  PlayerSchema,
  SeasonSchema,
  StadiumSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
} from '../components'

export const getFormatAreAnyGamesInProgress = os
  .route({
    method: 'GET',
    path: '/{format}/AreAnyGamesInProgress',
    summary: 'Are Games In Progress',
    description:
      'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeason = os
  .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type('number.integer'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeasonDetails = os
  .route({
    method: 'GET',
    path: '/{format}/CurrentSeasonDetails',
    summary: 'Current Season Details',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeasonType = os
  .route({ method: 'GET', path: '/{format}/CurrentSeasonType', summary: 'Current SeasonType' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type('string | null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentWeek = os
  .route({ method: 'GET', path: '/{format}/CurrentWeek', summary: 'Current Week' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type('number.integer | null'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesSeason = os
  .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByDateDate = os
  .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByWeekSeasonWeek = os
  .route({ method: 'GET', path: '/{format}/GamesByWeek/{season}/{week}', summary: 'Games by Week' })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
  .output(type(GameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuredPlayers = os
  .route({
    method: 'GET',
    path: '/{format}/InjuredPlayers',
    summary: 'Injured Players',
    description:
      'This endpoint provides all currently injured college football players, along with injury details.',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLeagueHierarchy = os
  .route({
    method: 'GET',
    path: '/{format}/LeagueHierarchy',
    summary: 'Conference Hierarchy (with Teams)',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(ConferenceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player Details By Player',
  })
  .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details By Active' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersTeam = os
  .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
  .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStadiums = os
  .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(StadiumSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsBySeason/{season}/{teamid}/{numberofgames}',
    summary: 'Team Game Logs By Season',
    description: 'Game by game log of total team statistics.',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      teamid: type('string'),
      numberofgames: type('string'),
    }),
  )
  .output(type(TeamGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsByWeekSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsByWeek/{season}/{week}',
    summary: 'Team Game Stats by Week',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
  .output(type(TeamGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{season}',
    summary: 'Team Season Stats & Standings',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(TeamSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
