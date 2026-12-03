import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GameSchema,
  NewsSchema,
  PlayerSchema,
  RefereeSchema,
  SeasonSchema,
  StadiumSchema,
  StandingSchema,
  TeamDepthChartSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
} from '../components'

export const getFormatAllTeams = os
  .route({ method: 'GET', path: '/{format}/AllTeams', summary: 'Teams (All)' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDepthCharts = os
  .route({
    method: 'GET',
    path: '/{format}/DepthCharts',
    summary: 'Depth Charts',
    description: 'Returns the full list of NBA Referees.',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(TeamDepthChartSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFreeAgents = os
  .route({ method: 'GET', path: '/{format}/FreeAgents', summary: 'Player Details by Free Agent' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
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

export const getFormatNews = os
  .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByDateDate = os
  .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByPlayerIDPlayerid = os
  .route({ method: 'GET', path: '/{format}/NewsByPlayerID/{playerid}', summary: 'News by Player' })
  .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
  .output(type(NewsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player Details by Player',
  })
  .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersTeam = os
  .route({
    method: 'GET',
    path: '/{format}/Players/{team}',
    summary: 'Players by Team',
    description: 'This endpoint provides active player details by team.',
  })
  .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatReferees = os
  .route({
    method: 'GET',
    path: '/{format}/Referees',
    summary: 'Referees',
    description: 'Returns the full list of NBA Referees.',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(RefereeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStadiums = os
  .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(StadiumSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsSeason = os
  .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(StandingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsByDate/{date}',
    summary: 'Team Game Stats by Date',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(TeamGameSchema).array())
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

export const getFormatTeamSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{season}',
    summary: 'Team Season Stats',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(TeamSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/teams', summary: 'Teams (Active)' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
