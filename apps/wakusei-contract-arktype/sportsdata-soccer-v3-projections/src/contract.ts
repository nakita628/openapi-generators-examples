import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { DfsSlateSchema, PlayerGameProjectionSchema, PlayerSchema } from './components'

export const contract = {
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'Dfs Slates By Date',
    })
    .input(type({ format: type("'json' | 'xml'"), date: type('string') }))
    .output(type(DfsSlateSchema).array()),
  getFormatInjuredPlayersCompetition: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers/{competition}',
      summary: 'Injured Players By Competition',
      description:
        'This endpoint provides all currently injured soccer players by competition, along with injury details.',
    })
    .input(type({ format: type("'xml' | 'json'"), competition: type('string') }))
    .output(type(PlayerSchema).array()),
  getFormatPlayerGameProjectionStatsByCompetitionCompetitionDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByCompetition/{competition}/{date}',
      summary: 'Projected Player Game Stats by Competition (w/ DFS Salaries)',
    })
    .input(
      type({ format: type("'xml' | 'json'"), competition: type('string'), date: type('string') }),
    )
    .output(type(PlayerGameProjectionSchema).array()),
  getFormatPlayerGameProjectionStatsByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByDate/{date}',
      summary: 'Projected Player Game Stats by Date (w/ DFS Salaries)',
    })
    .input(type({ format: type("'xml' | 'json'"), date: type('string') }))
    .output(type(PlayerGameProjectionSchema).array()),
  getFormatPlayerGameProjectionStatsByPlayerDatePlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByPlayer/{date}/{playerid}',
      summary: 'Projected Player Game Stats by Player (w/ DFS Salaries)',
    })
    .input(type({ format: type("'xml' | 'json'"), date: type('string'), playerid: type('string') }))
    .output(type(PlayerGameProjectionSchema).array()),
  getFormatUpcomingDfsSlatesByCompetitionCompetitionId: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingDfsSlatesByCompetition/{competitionId}',
      summary: 'Upcoming Dfs Slates By Competition',
    })
    .input(type({ format: type("'json' | 'xml'"), competitionId: type('string') }))
    .output(type(DfsSlateSchema).array()),
}
