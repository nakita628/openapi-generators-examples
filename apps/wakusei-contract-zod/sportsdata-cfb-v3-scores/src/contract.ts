import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.boolean()),
  getFormatCurrentSeason: oc
    .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.int()),
  getFormatCurrentSeasonDetails: oc
    .route({
      method: 'GET',
      path: '/{format}/CurrentSeasonDetails',
      summary: 'Current Season Details',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(SeasonSchema),
  getFormatCurrentSeasonType: oc
    .route({ method: 'GET', path: '/{format}/CurrentSeasonType', summary: 'Current SeasonType' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.string().nullable()),
  getFormatCurrentWeek: oc
    .route({ method: 'GET', path: '/{format}/CurrentWeek', summary: 'Current Week' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.int().nullable()),
  getFormatGamesSeason: oc
    .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(GameSchema)),
  getFormatGamesByDateDate: oc
    .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(GameSchema)),
  getFormatGamesByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/GamesByWeek/{season}/{week}',
      summary: 'Games by Week',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(GameSchema)),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured college football players, along with injury details.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema)),
  getFormatLeagueHierarchy: oc
    .route({
      method: 'GET',
      path: '/{format}/LeagueHierarchy',
      summary: 'Conference Hierarchy (with Teams)',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(ConferenceSchema)),
  getFormatPlayerPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/Player/{playerid}',
      summary: 'Player Details By Player',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']), playerid: z.string() }))
    .output(z.array(PlayerSchema)),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details By Active' })
    .input(z.object({ format: z.enum(['XML', 'JSON']) }))
    .output(z.array(PlayerSchema)),
  getFormatPlayersTeam: oc
    .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
    .input(z.object({ format: z.enum(['XML', 'JSON']), team: z.string() }))
    .output(z.array(PlayerSchema)),
  getFormatStadiums: oc
    .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(StadiumSchema)),
  getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsBySeason/{season}/{teamid}/{numberofgames}',
      summary: 'Team Game Logs By Season',
      description: 'Game by game log of total team statistics.',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        teamid: z.string(),
        numberofgames: z.string(),
      }),
    )
    .output(z.array(TeamGameSchema)),
  getFormatTeamGameStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamGameStatsByWeek/{season}/{week}',
      summary: 'Team Game Stats by Week',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(TeamGameSchema)),
  getFormatTeamSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/TeamSeasonStats/{season}',
      summary: 'Team Season Stats & Standings',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(TeamSeasonSchema)),
  getFormatTeams: oc
    .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(TeamSchema)),
}
