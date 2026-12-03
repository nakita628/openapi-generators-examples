import { os } from '@orpc/server'
import * as v from 'valibot'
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
} from '../components'

export const getFormatAllTeams = os
  .route({ method: 'GET', path: '/{format}/AllTeams', summary: 'Teams (All)' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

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

export const getFormatBoxScoreGameid = os
  .route({ method: 'GET', path: '/{format}/BoxScore/{gameid}', summary: 'Box Score' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }))
  .output(BoxScoreSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDate = os
  .route({ method: 'GET', path: '/{format}/BoxScores/{date}', summary: 'Box Scores by Date' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatBoxScoresDeltaDateMinutes = os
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
  .output(v.array(BoxScoreSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatCurrentSeason = os
  .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(SeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDfsSlatesByDateDate = os
  .route({ method: 'GET', path: '/{format}/DfsSlatesByDate/{date}', summary: 'DFS Slates by Date' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(DfsSlateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatFreeAgents = os
  .route({ method: 'GET', path: '/{format}/FreeAgents', summary: 'Player Details by Free Agents' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(PlayerSchema))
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

export const getFormatHitterVsPitcherHitteridPitcherid = os
  .route({
    method: 'GET',
    path: '/{format}/HitterVsPitcher/{hitterid}/{pitcherid}',
    summary: 'Batter vs. Pitcher Stats',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      hitterid: v.string(),
      pitcherid: v.string(),
    }),
  )
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNews = os
  .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByDateDate = os
  .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatNewsByPlayerIDPlayerid = os
  .route({ method: 'GET', path: '/{format}/NewsByPlayerID/{playerid}', summary: 'News by Player' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }))
  .output(v.array(NewsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerPlayerid = os
  .route({
    method: 'GET',
    path: '/{format}/Player/{playerid}',
    summary: 'Player Details by Player',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }))
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameStatsByDate/{date}',
    summary: 'Player Game Stats by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsByPlayerDatePlayerid = os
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
  .output(PlayerGameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgames = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerGameStatsBySeason/{season}/{playerid}/{numberofgames}',
    summary: 'Player Game Logs By Season',
  })
  .input(
    v.object({
      format: v.picklist(['JSON', 'XML']),
      season: v.string(),
      playerid: v.string(),
      numberofgames: v.string(),
    }),
  )
  .output(v.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonAwayStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonAwayStats/{season}',
    summary: 'Player Season Away Stats',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonHomeStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonHomeStats/{season}',
    summary: 'Player Season Home Stats',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonSplitStatsSeasonSplit = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonSplitStats/{season}/{split}',
    summary: 'Player Season Split Stats',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      season: v.string(),
      split: v.optional(v.picklist(['L', 'R', 'S']), 'L'),
    }),
  )
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStats/{season}',
    summary: 'Player Season Stats',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsByPlayerSeasonPlayerid = os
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
  .output(PlayerSeasonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsByTeamSeasonTeam = os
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
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayerSeasonStatsSplitByTeamSeason = os
  .route({
    method: 'GET',
    path: '/{format}/PlayerSeasonStatsSplitByTeam/{season}',
    summary: 'Player Season Stats Split By Team',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayers = os
  .route({ method: 'GET', path: '/{format}/Players', summary: 'Player Details by Active' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatPlayersTeam = os
  .route({ method: 'GET', path: '/{format}/Players/{team}', summary: 'Players by Team' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }))
  .output(v.array(PlayerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStadiums = os
  .route({ method: 'GET', path: '/{format}/Stadiums', summary: 'Stadiums' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(StadiumSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatStandingsSeason = os
  .route({ method: 'GET', path: '/{format}/Standings/{season}', summary: 'Standings' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(StandingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamGameStatsByDateDate = os
  .route({
    method: 'GET',
    path: '/{format}/TeamGameStatsByDate/{date}',
    summary: 'Team Game Stats by Date',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
  .output(v.array(TeamGameSchema))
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
      format: v.picklist(['JSON', 'XML']),
      season: v.string(),
      teamid: v.string(),
      numberofgames: v.string(),
    }),
  )
  .output(v.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamHittersVsPitcherGameidTeam = os
  .route({
    method: 'GET',
    path: '/{format}/TeamHittersVsPitcher/{gameid}/{team}',
    summary: 'Team Hitting vs. Starting Pitcher',
  })
  .input(
    v.object({
      format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
      gameid: v.string(),
      team: v.string(),
    }),
  )
  .output(v.array(PlayerSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeamSeasonStatsSeason = os
  .route({
    method: 'GET',
    path: '/{format}/TeamSeasonStats/{season}',
    summary: 'Team Season Stats',
  })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
  .output(v.array(TeamSeasonSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatTeams = os
  .route({ method: 'GET', path: '/{format}/teams', summary: 'Teams (Active)' })
  .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
