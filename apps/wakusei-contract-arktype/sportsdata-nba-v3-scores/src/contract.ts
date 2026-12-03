import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getFormatAllTeams: oc
    .route({ method: 'GET', path: '/{format}/AllTeams', summary: 'Teams (All)' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TeamSchema).array()),
  getFormatAreAnyGamesInProgress: oc
    .route({
      method: 'GET',
      path: '/{format}/AreAnyGamesInProgress',
      summary: 'Are Games In Progress',
      description:
        'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('boolean')),
  getFormatCurrentSeason: oc
    .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(SeasonSchema),
  getFormatDepthCharts: oc
    .route({
      method: 'GET',
      path: '/{format}/DepthCharts',
      summary: 'Depth Charts',
      description: 'Returns the full list of NBA Referees.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TeamDepthChartSchema).array()),
  getFormatFreeAgents: oc
    .route({ method: 'GET', path: '/{format}/FreeAgents', summary: 'Player Details by Free Agent' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatGamesSeason: oc
    .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(GameSchema).array()),
  getFormatGamesByDateDate: oc
    .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(GameSchema).array()),
  getFormatNews: oc
    .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(NewsSchema).array()),
  getFormatNewsByDateDate: oc
    .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/NewsByPlayerID/{playerid}',
      summary: 'News by Player',
    })
    .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player Details by Player',
    })
    .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
    .output(PlayerSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatPlayersTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/Players/{team}',
      summary: 'Players by Team',
      description: 'This endpoint provides active player details by team.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
    .output(type(PlayerSchema).array()),
  getFormatReferees: oc
    .route({
      method: 'GET',
      path: '/{format}/Referees',
      summary: 'Referees',
      description: 'Returns the full list of NBA Referees.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(RefereeSchema).array()),
  getFormatStadiums: oc
    .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(StadiumSchema).array()),
  getFormatStandingsSeason: oc
    .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(StandingSchema).array()),
  getFormatTeamGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsByDate/{date}',
      summary: 'Team Game Stats by Date',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(TeamGameSchema).array()),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: oc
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
    .output(type(TeamGameSchema).array()),
  getFormatTeamSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{season}',
      summary: 'Team Season Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(TeamSeasonSchema).array()),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/teams', summary: 'Teams (Active)' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TeamSchema).array()),
}
