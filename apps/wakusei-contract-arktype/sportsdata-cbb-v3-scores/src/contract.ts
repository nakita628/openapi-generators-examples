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
  TournamentSchema,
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
    .output(SeasonSchema),
  getFormatGamesSeason: oc
    .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(GameSchema).array()),
  getFormatGamesByDateDate: oc
    .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(GameSchema).array()),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured college basketball players, along with injury details.',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatLeagueHierarchy: oc
    .route({ method: 'GET', path: '/{format}/LeagueHierarchy', summary: 'League Hierarchy' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(ConferenceSchema).array()),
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
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
    .input(type({ format: type("'XML' | 'JSON'"), team: type('string') }))
    .output(type(PlayerSchema).array()),
  getFormatStadiums: oc
    .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(StadiumSchema).array()),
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
  getFormatTeamScheduleSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSchedule/{season}/{team}',
      summary: 'Team Schedule',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string'), team: type('string') }))
    .output(type(GameSchema).array()),
  getFormatTeamSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{season}',
      summary: 'Team Season Stats',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(TeamSeasonSchema).array()),
  getFormatTournamentSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Tournament/{season}',
      summary: 'Tournament Hierarchy',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(TournamentSchema),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/teams', summary: 'Teams' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TeamSchema).array()),
}
