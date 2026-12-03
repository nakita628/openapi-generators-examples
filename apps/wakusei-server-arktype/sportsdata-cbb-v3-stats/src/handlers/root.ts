import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BoxScoreSchema,
  ConferenceSchema,
  GameSchema,
  PlayerGameProjectionSchema,
  PlayerGameSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  SeasonSchema,
  StadiumSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  TournamentSchema,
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

export const getFormatInjuredPlayers = os
  .route({
    method: 'GET',
    path: '/{format}/InjuredPlayers',
    summary: 'Injured Players',
    description:
      'This endpoint provides all currently injured college basketball players, along with injury details.',
  })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(PlayerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLeagueHierarchy = os
  .route({ method: 'GET', path: '/{format}/LeagueHierarchy', summary: 'League Hierarchy' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(ConferenceSchema).array())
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

export const getFormatPlayerGameProjectionStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
    summary: 'Projected Player Game Stats by Date',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
  .output(type(PlayerGameProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
    summary: 'Projected Player Game Stats by Player',
  })
  .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), playerid: type('string') }))
  .output(PlayerGameProjectionSchema)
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
      format: type("'XML' | 'JSON'"),
      season: type('string'),
      playerid: type('string'),
      numberofgames: type('string'),
    }),
  )
  .output(type(PlayerGameSchema).array())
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

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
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

export const getFormatTournamentSeason = os
  .route({ method: 'GET', path: '/{format}/Tournament/{season}', summary: 'Tournament Hierarchy' })
  .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
  .output(TournamentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/teams', summary: 'Teams' })
  .input(type({ format: type("'XML' | 'JSON'") }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
