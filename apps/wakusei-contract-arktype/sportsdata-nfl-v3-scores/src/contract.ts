import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ByeSchema,
  GameSchema,
  NewsSchema,
  PlayerDetailSchema,
  PlayerSchema,
  RefereeSchema,
  ScheduleSchema,
  ScoreSchema,
  StadiumSchema,
  StandingSchema,
  TeamDepthChartSchema,
  TeamGameSchema,
  TeamSchema,
  TeamSeasonSchema,
  TimeframeSchema,
} from './components'

export const contract = {
  getFormatAllTeams: oc
    .route({
      method: 'GET',
      path: '/{format}/AllTeams',
      summary: 'Teams (All)',
      description: 'Gets all teams, including pro bowl teams.',
    })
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
  getFormatByesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Byes/{season}',
      summary: 'Bye Weeks',
      description: 'Get bye weeks for the teams during a specified NFL season. ',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(ByeSchema).array()),
  getFormatCurrentSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/CurrentSeason',
      summary: 'Season Current',
      description:
        'Year of the current NFL season. This value changes at the start of the new NFL league year. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('number.integer | null')),
  getFormatCurrentWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/CurrentWeek',
      summary: 'Week Current',
      description:
        'Number of the current week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('number.integer | null')),
  getFormatDepthCharts: oc
    .route({
      method: 'GET',
      path: '/{format}/DepthCharts',
      summary: 'Depth Charts',
      description:
        'Depth charts for all NFL teams split by offensive, defensive, and special teams position groupings.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TeamDepthChartSchema).array()),
  getFormatFreeAgents: oc
    .route({
      method: 'GET',
      path: '/{format}/FreeAgents',
      summary: 'Player Details by Free Agents',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatGameStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/GameStats/{season}',
      summary: 'Game Stats by Season (Deprecated, use Team Game Stats instead)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(GameSchema).array()),
  getFormatGameStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/GameStatsByWeek/{season}/{week}',
      summary: 'Game Stats by Week (Deprecated, use Team Game Stats instead)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(GameSchema).array()),
  getFormatLastCompletedSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/LastCompletedSeason',
      summary: 'Season Last Completed',
      description:
        'Year of the most recently completed season. this value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('number.integer | null')),
  getFormatLastCompletedWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/LastCompletedWeek',
      summary: 'Week Last Completed',
      description:
        'Number of the last completed week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('number.integer | null')),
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
  getFormatNewsByTeamTeam: oc
    .route({ method: 'GET', path: '/{format}/NewsByTeam/{team}', summary: 'News by Team' })
    .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatPingSeconds: oc
    .route({
      method: 'GET',
      path: '/{format}/Ping/{seconds}',
      summary: 'X Ping',
      description: 'Ping NFL API',
    })
    .input(type({ format: type("'XML' | 'JSON'"), seconds: type('string') }))
    .output(type('unknown | null')),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player Details by Player',
    })
    .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
    .output(PlayerDetailSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Available' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatPlayersTeam: oc
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
    .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
    .output(type(PlayerDetailSchema).array()),
  getFormatReferees: oc
    .route({
      method: 'GET',
      path: '/{format}/Referees',
      summary: 'Referees',
      description: 'Returns full list of NFL Referees',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(RefereeSchema).array()),
  getFormatRookiesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Rookies/{season}',
      summary: 'Player Details by Rookie Draft Year',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSchema).array()),
  getFormatSchedulesSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Schedules/{season}',
      summary: 'Schedule',
      description: 'Game schedule for a specified season.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(ScheduleSchema).array()),
  getFormatScoresSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Scores/{season}',
      summary: 'Scores by Season ',
      description: 'Game scores for a specified season.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(ScoreSchema).array()),
  getFormatScoresByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/ScoresByDate/{date}',
      summary: 'Scores by Date',
      description: 'Get game scores for a specified week of a season.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(ScoreSchema).array()),
  getFormatScoresByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/ScoresByWeek/{season}/{week}',
      summary: 'Scores by Week',
      description: 'Get game scores for a specified week of a season.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(ScoreSchema).array()),
  getFormatSimulatedScoresNumberofplays: oc
    .route({
      method: 'GET',
      path: '/{format}/SimulatedScores/{numberofplays}',
      summary: 'Scores by Week Simulation',
      description:
        'Gets simulated live scores of NFL games, covering the Conference Championship games on January 21, 2018.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), numberofplays: type('string') }))
    .output(type(ScoreSchema).array()),
  getFormatStadiums: oc
    .route({
      method: 'GET',
      path: '/{format}/Stadiums',
      summary: 'Stadiums',
      description: 'This method returns all stadiums.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(StadiumSchema).array()),
  getFormatStandingsSeason: oc
    .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(StandingSchema).array()),
  getFormatTeamGameStatsSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStats/{season}/{week}',
      summary: 'Team Game Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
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
    .route({
      method: 'GET',
      path: '/{format}/Teams',
      summary: 'Teams (Active)',
      description: 'Gets all active teams.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TeamSchema).array()),
  getFormatTeamsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Teams/{season}',
      summary: 'Teams by Season',
      description: 'List of teams playing in a specified season.',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(TeamSchema).array()),
  getFormatTimeframesType: oc
    .route({
      method: 'GET',
      path: '/{format}/Timeframes/{type}',
      summary: 'Timeframes',
      description: 'Get detailed information about past, present, and future timeframes.',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        type: type("'current' | 'upcoming' | 'completed' | 'recent' | 'all'"),
      }),
    )
    .output(type(TimeframeSchema).array()),
  getFormatUpcomingSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingSeason',
      summary: 'Season Upcoming',
      description:
        'Year of the current NFL season, if we are in the mid-season. If we are in the off-season, then year of the next upcoming season. This value changes immediately after the Super Bowl. The earliest season for Fantasy data is 2001. The earliest season for Team data is 1985.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('number.integer | null')),
  getFormatUpcomingWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingWeek',
      summary: 'Week Upcoming',
      description:
        'Number of the upcoming week of the NFL season. This value usually changes on Tuesday nights or Wednesday mornings at midnight ET.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('number.integer | null')),
}
