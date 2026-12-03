import { os } from '@orpc/server'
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
} from '../components'

export const getFormatAreAnyGamesInProgress = os
  .route({
    method: 'GET',
    path: '/{format}/AreAnyGamesInProgress',
    summary: 'Are Games In Progress',
    description:
      'Returns <code>true</code> if there is at least one game being played at the time of the request or <code>false</code> if there are none.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeason = os
  .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.pipe(v.number(), v.integer()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeasonDetails = os
  .route({
    method: 'GET',
    path: '/{format}/CurrentSeasonDetails',
    summary: 'Current Season Details',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeasonType = os
  .route({ method: 'GET', path: '/{format}/CurrentSeasonType', summary: 'Current SeasonType' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.nullable(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentWeek = os
  .route({ method: 'GET', path: '/{format}/CurrentWeek', summary: 'Current Week' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.nullable(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesSeason = os
  .route({ method: 'GET', path: '/{format}/Games/{season}', summary: 'Schedules' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByDateDate = os
  .route({ method: 'GET', path: '/{format}/GamesByDate/{date}', summary: 'Games by Date' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatGamesByWeekSeasonWeek = os
  .route({ method: 'GET', path: '/{format}/GamesByWeek/{season}/{week}', summary: 'Games by Week' })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      season: v.string(),
      week: v.string(),
    }),
  )
  .output(v.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatInjuredPlayers = os
  .route({
    method: 'GET',
    path: '/{format}/InjuredPlayers',
    summary: 'Injured Players',
    description:
      'This endpoint provides all currently injured college football players, along with injury details.',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatLeagueHierarchy = os
  .route({
    method: 'GET',
    path: '/{format}/LeagueHierarchy',
    summary: 'Conference Hierarchy (with Teams)',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(ConferenceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player Details By Player',
  })
  .input(v.object({ format: v.picklist(['XML', 'JSON']), playerid: v.string() }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details By Active' })
  .input(v.object({ format: v.picklist(['XML', 'JSON']) }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersTeam = os
  .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Player Details by Team' })
  .input(v.object({ format: v.picklist(['XML', 'JSON']), team: v.string() }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStadiums = os
  .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(StadiumSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgames = os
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
  .output(v.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsByWeekSeasonWeek = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsByWeek/{season}/{week}',
    summary: 'Team Game Stats by Week',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      season: v.string(),
      week: v.string(),
    }),
  )
  .output(v.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{season}',
    summary: 'Team Season Stats & Standings',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(TeamSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/Teams', summary: 'Teams' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
