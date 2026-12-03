import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  DfsSlateSchema,
  InjurySchema,
  LeaderboardSchema,
  NewsSchema,
  PlayerSchema,
  PlayerSeasonSchema,
  PlayerTournamentProjectionSchema,
  PlayerTournamentSchema,
  SeasonSchema,
  TournamentSchema,
} from './components'

export const contract = {
  getFormatCurrentSeason: oc
    .route({ method: 'GET', path: '/{format}/CurrentSeason', summary: 'Current Season' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(SeasonSchema),
  getFormatDfsSlatesByTournamentTournamentid: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByTournament/{tournamentid}',
      summary: 'DFS Slates',
    })
    .input(type({ format: type("'XML' | 'JSON'"), tournamentid: type('string') }))
    .output(type(DfsSlateSchema).array()),
  getFormatInjuries: oc
    .route({ method: 'GET', path: '/{format}/Injuries', summary: 'Injuries' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(InjurySchema).array()),
  getFormatInjuriesByHistorical: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuriesByHistorical',
      summary: 'Injuries (Historical)',
    })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(InjurySchema).array()),
  getFormatLeaderboardTournamentid: oc
    .route({ method: 'GET', path: '/{format}/Leaderboard/{tournamentid}', summary: 'Leaderboard' })
    .input(type({ format: type("'XML' | 'JSON'"), tournamentid: type('string') }))
    .output(LeaderboardSchema),
  getFormatNews: oc
    .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(NewsSchema).array()),
  getFormatNewsByDateDate: oc
    .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
    .input(type({ format: type("'XML' | 'JSON'"), date: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/NewsByPlayerID/{playerid}',
      summary: 'News by Player',
    })
    .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
    .output(type(NewsSchema).array()),
  getFormatPlayerPlayerid: oc
    .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
    .input(type({ format: type("'XML' | 'JSON'"), playerid: type('string') }))
    .output(PlayerSchema),
  getFormatPlayerSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{season}',
      summary: 'Player Season Stats (w/ World Golf Rankings)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(PlayerSeasonSchema).array()),
  getFormatPlayerTournamentProjectionStatsTournamentid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerTournamentProjectionStats/{tournamentid}',
      summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
    })
    .input(type({ format: type("'XML' | 'JSON'"), tournamentid: type('string') }))
    .output(type(PlayerTournamentProjectionSchema).array()),
  getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerTournamentStatsByPlayer/{tournamentid}/{playerid}',
      summary: 'Player Tournament Stats By Player',
    })
    .input(
      type({
        format: type("'XML' | 'JSON'"),
        tournamentid: type('string'),
        playerid: type('string'),
      }),
    )
    .output(PlayerTournamentSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(PlayerSchema).array()),
  getFormatTournaments: oc
    .route({ method: 'GET', path: '/{format}/Tournaments', summary: 'Schedule' })
    .input(type({ format: type("'XML' | 'JSON'") }))
    .output(type(TournamentSchema).array()),
  getFormatTournamentsSeason: oc
    .route({ method: 'GET', path: '/{format}/Tournaments/{season}', summary: 'Schedule by Season' })
    .input(type({ format: type("'XML' | 'JSON'"), season: type('string') }))
    .output(type(TournamentSchema).array()),
}
