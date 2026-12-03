import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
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
    .output(type('number.integer')),
  getFormatCurrentSeasonDetails: oc
    .route({
      method: 'GET',
      path: '/{format}/CurrentSeasonDetails',
      summary: 'Current Season Details',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(SeasonSchema),
  getFormatCurrentSeasonType: oc
    .route({ method: 'GET', path: '/{format}/CurrentSeasonType', summary: 'Current SeasonType' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('string | null')),
  getFormatCurrentWeek: oc
    .route({ method: 'GET', path: '/{format}/CurrentWeek', summary: 'Current Week' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type('number.integer | null')),
  getFormatGamesSeason: oc
    .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(GameSchema).array()),
  getFormatGamesByDateDate: oc
    .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(GameSchema).array()),
  getFormatGamesByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/GamesByWeek/{season}/{week}',
      summary: 'Games by Week',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(GameSchema).array()),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured college football players, along with injury details.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatLeagueHierarchy: oc
    .route({
      method: 'GET',
      path: '/{format}/LeagueHierarchy',
      summary: 'Conference Hierarchy (with Teams)',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(ConferenceSchema).array()),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player Details By Player',
    })
    .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
    .output(type(PlayerSchema).array()),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details By Active' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatPlayersTeam: oc
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
    .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
    .output(type(PlayerSchema).array()),
  getFormatStadiums: oc
    .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(StadiumSchema).array()),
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
  getFormatTeamGameStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsByWeek/{season}/{week}',
      summary: 'Team Game Stats by Week',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), week: type('string') }))
    .output(type(TeamGameSchema).array()),
  getFormatTeamSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{season}',
      summary: 'Team Season Stats & Standings',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(TeamSeasonSchema).array()),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TeamSchema).array()),
}
