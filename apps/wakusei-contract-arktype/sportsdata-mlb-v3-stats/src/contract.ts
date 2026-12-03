import { oc } from '@orpc/contract'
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
  getFormatBoxScoreGameid: oc
    .route({ method: 'GET', path: '/{format}/BoxScore/{gameid}', summary: 'Box Score' })
    .input(type({ format: type("'XML' | 'JSON'"), gameid: type('string') }))
    .output(BoxScoreSchema),
  getFormatBoxScoresDate: oc
    .route({ method: 'GET', path: '/{format}/BoxScores/{date}', summary: 'Box Scores by Date' })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(BoxScoreSchema).array()),
  getFormatBoxScoresDeltaDateMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDelta/{date}/{minutes}',
      summary: 'Box Scores by Date Delta',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), minutes: type('string') }))
    .output(type(BoxScoreSchema).array()),
  getFormatCurrentSeason: oc
    .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(SeasonSchema),
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'DFS Slates by Date',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(DfsSlateSchema).array()),
  getFormatFreeAgents: oc
    .route({
      method: 'GET',
      path: '/{format}/FreeAgents',
      summary: 'Player Details by Free Agents',
    })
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
  getFormatHitterVsPitcherHitteridPitcherid: oc
    .route({
      method: 'GET',
      path: '/{format}/HitterVsPitcher/{hitterid}/{pitcherid}',
      summary: 'Batter vs. Pitcher Stats',
    })
    .input(
      type({ format: type("'XML' | 'JSON'"), hitterid: type('string'), pitcherid: type('string') }),
    )
    .output(type(PlayerSeasonSchema).array()),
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
  getFormatPlayerGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByDate/{date}',
      summary: 'Player Game Stats by Date',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(PlayerGameSchema).array()),
  getFormatPlayerGameStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByPlayer/{date}/{playerid}',
      summary: 'Player Game Stats by Player',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string'), playerid: type('string') }))
    .output(PlayerGameSchema),
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames: oc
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
    .output(type(PlayerGameSchema).array()),
  getFormatPlayerSeasonAwayStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonAwayStats/{season}',
      summary: 'Player Season Away Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerSeasonHomeStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonHomeStats/{season}',
      summary: 'Player Season Home Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerSeasonSplitStatsSeasonSplit: oc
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
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{season}',
      summary: 'Player Season Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerSeasonStatsByPlayerSeasonPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByPlayer/{season}/{playerid}',
      summary: 'Player Season Stats By Player',
    })
    .input(
      type({ format: type("'XML' | 'JSON'"), season: type('string'), playerid: type('string') }),
    )
    .output(PlayerSeasonSchema),
  getFormatPlayerSeasonStatsByTeamSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByTeam/{season}/{team}',
      summary: 'Player Season Stats by Team',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), team: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerSeasonStatsSplitByTeamSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsSplitByTeam/{season}',
      summary: 'Player Season Stats Split By Team',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatPlayersTeam: oc
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Players by Team' })
    .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
    .output(type(PlayerSchema).array()),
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
        format: type("'JSON' | 'XML'"),
        season: type('string'),
        teamid: type('string'),
        numberofgames: type('string'),
      }),
    )
    .output(type(TeamGameSchema).array()),
  getFormatTeamHittersVsPitcherGameidTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamHittersVsPitcher/{gameid}/{team}',
      summary: 'Team Hitting vs. Starting Pitcher',
    })
    .input(type({ format: type("'XML' | 'JSON'"), gameid: type('string'), team: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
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
