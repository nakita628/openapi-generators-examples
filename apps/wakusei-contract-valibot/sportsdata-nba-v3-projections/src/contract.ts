import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  DfsSlateSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
  StartingLineupsSchema,
  TeamDepthChartSchema,
} from './components'

export const contract = {
  getFormatDepthCharts: oc
    .route({
      method: 'GET',
      path: '/{format}/DepthCharts',
      summary: 'Depth Charts',
      description: 'This endpoint provides a depth chart for each NBA team.',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(TeamDepthChartSchema)),
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'DFS Slates by Date',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(DfsSlateSchema)),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured NBA players, along with injury details.',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(PlayerSchema)),
  getFormatPlayerGameProjectionStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
      summary: 'Projected Player Game Stats by Date (w/ Injuries, DFS Salaries)',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(PlayerGameProjectionSchema)),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
      summary: 'Projected Player Game Stats by Player (w/ Injuries, DFS Salaries)',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        date: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerGameProjectionSchema),
  getFormatPlayerSeasonProjectionStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonProjectionStats/{season}',
      summary: 'Projected Player Season Stats',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonProjectionSchema)),
  getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonProjectionStatsByPlayer/{season}/{playerid}',
      summary: 'Projected Player Season Stats by Player',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerSeasonProjectionSchema),
  getFormatPlayerSeasonProjectionStatsByTeamSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonProjectionStatsByTeam/{season}/{team}',
      summary: 'Projected Player Season Stats by Team',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        season: v.string(),
        team: v.string(),
      }),
    )
    .output(v.array(PlayerSeasonProjectionSchema)),
  getFormatStartingLineupsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/StartingLineupsByDate/{date}',
      summary: 'Starting Lineups by Date',
      description:
        'This endpoint provides the projected & confirmed starting lineups for NBA games on a given date.',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(StartingLineupsSchema)),
}
