import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
  getFormatBoxScoreGameid: oc
    .route({ method: 'GET', path: '/{format}/BoxScore/{gameid}', summary: 'Box Score' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }))
    .output(BoxScoreSchema),
  getFormatBoxScoresDate: oc
    .route({ method: 'GET', path: '/{format}/BoxScores/{date}', summary: 'Box Scores by Date' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(BoxScoreSchema)),
  getFormatBoxScoresDeltaDateMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDelta/{date}/{minutes}',
      summary: 'Box Scores by Date Delta',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        minutes: v.string(),
      }),
    )
    .output(v.array(BoxScoreSchema)),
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
  getFormatPlayerGameProjectionStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
      summary: 'Projected Player Game Stats by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(PlayerGameProjectionSchema)),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
      summary: 'Projected Player Game Stats by Player',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerGameProjectionSchema),
  getFormatPlayerGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByDate/{date}',
      summary: 'Player Game Stats by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(PlayerGameSchema)),
  getFormatPlayerGameStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByPlayer/{date}/{playerid}',
      summary: 'Player Game Stats by Player',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerGameSchema),
  getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsBySeason/{season}/{playerid}/{numberofgames}',
      summary: 'Player Game Logs By Season',
    })
    .input(
      v.object({
        format: v.picklist(['XML', 'JSON']),
        season: v.string(),
        playerid: v.string(),
        numberofgames: v.string(),
      }),
    )
    .output(v.array(PlayerGameSchema)),
  getFormatPlayerSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{season}',
      summary: 'Player Season Stats',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonSchema)),
  getFormatPlayerSeasonStatsByPlayerSeasonPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByPlayer/{season}/{playerid}',
      summary: 'Player Season Stats By Player',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerSeasonSchema),
  getFormatPlayerSeasonStatsByTeamSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByTeam/{season}/{team}',
      summary: 'Player Season Stats by Team',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(PlayerSeasonSchema)),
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
        format: v.picklist(['XML', 'JSON']),
        season: v.string(),
        teamid: v.string(),
        numberofgames: v.string(),
      }),
    )
    .output(v.array(TeamGameSchema)),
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
