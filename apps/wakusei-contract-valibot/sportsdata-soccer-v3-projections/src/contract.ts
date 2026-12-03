import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { DfsSlateSchema, PlayerGameProjectionSchema, PlayerSchema } from './components'

export const contract = {
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'Dfs Slates By Date',
    })
    .input(v.object({ format: v.picklist(['json', 'xml']), date: v.string() }))
    .output(v.array(DfsSlateSchema)),
  getFormatInjuredPlayersCompetition: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers/{competition}',
      summary: 'Injured Players By Competition',
      description:
        'This endpoint provides all currently injured soccer players by competition, along with injury details.',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), competition: v.string() }),
    )
    .output(v.array(PlayerSchema)),
  getFormatPlayerGameProjectionStatsByCompetitionCompetitionDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByCompetition/{competition}/{date}',
      summary: 'Projected Player Game Stats by Competition (w/ DFS Salaries)',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        competition: v.string(),
        date: v.string(),
      }),
    )
    .output(v.array(PlayerGameProjectionSchema)),
  getFormatPlayerGameProjectionStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
      summary: 'Projected Player Game Stats by Date (w/ DFS Salaries)',
    })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }))
    .output(v.array(PlayerGameProjectionSchema)),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
      summary: 'Projected Player Game Stats by Player (w/ DFS Salaries)',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        date: v.string(),
        playerid: v.string(),
      }),
    )
    .output(v.array(PlayerGameProjectionSchema)),
  getFormatUpcomingDfsSlatesByCompetitionCompetitionId: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingDfsSlatesByCompetition/{competitionId}',
      summary: 'Upcoming Dfs Slates By Competition',
    })
    .input(v.object({ format: v.picklist(['json', 'xml']), competitionId: v.string() }))
    .output(v.array(DfsSlateSchema)),
}
