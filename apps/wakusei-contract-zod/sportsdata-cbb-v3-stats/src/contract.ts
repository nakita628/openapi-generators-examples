import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.boolean()),
  getFormatBoxScoreGameid: oc
    .route({ method: 'GET', path: '/{format}/BoxScore/{gameid}', summary: 'Box Score' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), gameid: z.string() }))
    .output(BoxScoreSchema),
  getFormatBoxScoresDate: oc
    .route({ method: 'GET', path: '/{format}/BoxScores/{date}', summary: 'Box Scores by Date' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(BoxScoreSchema)),
  getFormatBoxScoresDeltaDateMinutes: oc
    .route({
      method: 'GET',
      path: '/{format}/BoxScoresDelta/{date}/{minutes}',
      summary: 'Box Scores by Date Delta',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        date: z.string(),
        minutes: z.string(),
      }),
    )
    .output(z.array(BoxScoreSchema)),
  getFormatCurrentSeason: oc
    .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(SeasonSchema),
  getFormatGamesSeason: oc
    .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(GameSchema)),
  getFormatGamesByDateDate: oc
    .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(GameSchema)),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured college basketball players, along with injury details.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema)),
  getFormatLeagueHierarchy: oc
    .route({ method: 'GET', path: '/{format}/LeagueHierarchy', summary: 'League Hierarchy' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(ConferenceSchema)),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player Details by Player',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
    .output(PlayerSchema),
  getFormatPlayerGameProjectionStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
      summary: 'Projected Player Game Stats by Date',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(PlayerGameProjectionSchema)),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
      summary: 'Projected Player Game Stats by Player',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        date: z.string(),
        playerid: z.string(),
      }),
    )
    .output(PlayerGameProjectionSchema),
  getFormatPlayerGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByDate/{date}',
      summary: 'Player Game Stats by Date',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(PlayerGameSchema)),
  getFormatPlayerGameStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameStatsByPlayer/{date}/{playerid}',
      summary: 'Player Game Stats by Player',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        date: z.string(),
        playerid: z.string(),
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
      z.object({
        format: z.enum(['XML', 'JSON']),
        season: z.string(),
        playerid: z.string(),
        numberofgames: z.string(),
      }),
    )
    .output(z.array(PlayerGameSchema)),
  getFormatPlayerSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{season}',
      summary: 'Player Season Stats',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerSeasonSchema)),
  getFormatPlayerSeasonStatsByPlayerSeasonPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStatsByPlayer/{season}/{playerid}',
      summary: 'Player Season Stats By Player',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        playerid: z.string(),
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
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        team: z.string(),
      }),
    )
    .output(z.array(PlayerSeasonSchema)),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema)),
  getFormatPlayersTeam: oc
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }))
    .output(z.array(PlayerSchema)),
  getFormatStadiums: oc
    .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(StadiumSchema)),
  getFormatTeamGameStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsByDate/{date}',
      summary: 'Team Game Stats by Date',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(TeamGameSchema)),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsBySeason/{season}/{teamid}/{numberofgames}',
      summary: 'Team Game Logs By Season',
      description: 'Game by game log of total team statistics.',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']),
        season: z.string(),
        teamid: z.string(),
        numberofgames: z.string(),
      }),
    )
    .output(z.array(TeamGameSchema)),
  getFormatTeamSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{season}',
      summary: 'Team Season Stats',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(TeamSeasonSchema)),
  getFormatTournamentSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/Tournament/{season}',
      summary: 'Tournament Hierarchy',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(TournamentSchema),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/teams', summary: 'Teams' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(TeamSchema)),
}
