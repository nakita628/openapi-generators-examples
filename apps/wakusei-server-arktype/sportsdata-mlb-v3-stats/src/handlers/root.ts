import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BoxScoreSchema,
  DfsSlateSchema,
  GameSchema,
  NewsSchema,
  PlayerGameSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  SeasonSchema,
  StadiumSchema,
  StandingSchema,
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

export const getFormatBoxScoreGameid = os
  .route({ method: 'GET', path: '/{format}/BoxScore/{gameid}', summary: 'Box Score' })
  .input(type({ format: type("'XML' | 'JSON'"), gameid: type('string') }))
  .output(BoxScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDate = os
  .route({ method: 'GET', path: '/{format}/BoxScores/{date}', summary: 'Box Scores by Date' })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(BoxScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDeltaDateMinutes = os
  .route({
    method: 'GET',
    path: '/{format}/BoxScoresDelta/{date}/{minutes}',
    summary: 'Box Scores by Date Delta',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), minutes: type('string') }))
  .output(type(BoxScoreSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeason = os
  .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'DFS Slates by Date' })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(DfsSlateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFreeAgents = os
  .route({ method: 'GET', path: '/{format}/FreeAgents', summary: 'Player Details by Free Agents' })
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

export const getFormatHitterVsPitcherHitteridPitcherid = os
  .route({
    method: 'GET',
    path: '/{format}/HitterVsPitcher/{hitterid}/{pitcherid}',
    summary: 'Batter vs. Pitcher Stats',
  })
  .input(
    type({ format: type("'XML' | 'JSON'"), hitterid: type('string'), pitcherid: type('string') }),
  )
  .output(type(PlayerSeasonSchema).array())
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

export const getFormatPlayerGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameStatsByDate/{date}',
    summary: 'Player Game Stats by Date',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(PlayerGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByPlayerDatePlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameStatsByPlayer/{date}/{playerid}',
    summary: 'Player Game Stats by Player',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), playerid: type('string') }))
  .output(PlayerGameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameStatsBySeason/{season}/{playerid}/{numberofgames}',
    summary: 'Player Game Logs By Season',
  })
  .input(
    type({
      format: type("'JSON' | 'XML'"),
      season: type('string'),
      playerid: type('string'),
      numberofgames: type('string'),
    }),
  )
  .output(type(PlayerGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonAwayStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonAwayStats/{season}',
    summary: 'Player Season Away Stats',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonHomeStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonHomeStats/{season}',
    summary: 'Player Season Home Stats',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonSplitStatsSeasonSplit = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonSplitStats/{season}/{split}',
    summary: 'Player Season Split Stats',
  })
  .input(
    type({
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      split: type("'L' | 'R' | 'S'"),
    }),
  )
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStats/{season}',
    summary: 'Player Season Stats',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsByPlayerSeasonPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStatsByPlayer/{season}/{playerid}',
    summary: 'Player Season Stats By Player',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), playerid: type('string') }))
  .output(PlayerSeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsByTeamSeasonTeam = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStatsByTeam/{season}/{team}',
    summary: 'Player Season Stats by Team',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), team: type('string') }))
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsSplitByTeamSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStatsSplitByTeam/{season}',
    summary: 'Player Season Stats Split By Team',
  })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(type(PlayerSeasonSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersTeam = os
  .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Players by Team' })
  .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
  .output(type(PlayerSchema).array())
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
      format: type("'JSON' | 'XML'"),
      season: type('string'),
      teamid: type('string'),
      numberofgames: type('string'),
    }),
  )
  .output(type(TeamGameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamHittersVsPitcherGameidTeam = os
  .route({
    method: 'GET',
    path: '/{format}/TeamHittersVsPitcher/{gameid}/{team}',
    summary: 'Team Hitting vs. Starting Pitcher',
  })
  .input(type({ format: type("'XML' | 'JSON'"), gameid: type('string'), team: type('string') }))
  .output(type(PlayerSeasonSchema).array())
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
