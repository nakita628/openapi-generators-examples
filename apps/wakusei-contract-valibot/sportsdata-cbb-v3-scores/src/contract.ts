import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.boolean()),
  getFormatCurrentSeason: oc
    .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(SeasonSchema),
  getFormatGamesSeason: oc
    .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(GameSchema)),
  getFormatGamesByDateDate: oc
    .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(GameSchema)),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured college basketball players, along with injury details.',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(PlayerSchema)),
  getFormatLeagueHierarchy: oc
    .route({ method: 'GET', path: '/{format}/LeagueHierarchy', summary: 'League Hierarchy' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(ConferenceSchema)),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player Details by Player',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    )
    .output(PlayerSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(PlayerSchema)),
  getFormatPlayersTeam: oc
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }))
    .output(v.array(PlayerSchema)),
  getFormatStadiums: oc
    .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(StadiumSchema)),
  getFormatTeamGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsByDate/{date}',
      summary: 'Team Game Stats by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(TeamGameSchema)),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsBySeason/{season}/{teamid}/{numberofgames}',
      summary: 'Team Game Logs By Season',
      description: 'Game by game log of total team statistics.',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        teamid: v.string(),
        numberofgames: v.string(),
      }),
    )
    .output(v.array(TeamGameSchema)),
  getFormatTeamScheduleSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSchedule/{season}/{team}',
      summary: 'Team Schedule',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(GameSchema)),
  getFormatTeamSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{season}',
      summary: 'Team Season Stats',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(TeamSeasonSchema)),
  getFormatTournamentSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Tournament/{season}',
      summary: 'Tournament Hierarchy',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(TournamentSchema),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/teams', summary: 'Teams' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(TeamSchema)),
}
