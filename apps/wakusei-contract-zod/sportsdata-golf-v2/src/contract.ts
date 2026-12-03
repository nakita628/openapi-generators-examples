import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(SeasonSchema),
  getFormatDfsSlatesByTournamentTournamentid: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByTournament/{tournamentid}',
      summary: 'DFS Slates',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }))
    .output(z.array(DfsSlateSchema)),
  getFormatInjuries: oc
    .route({ method: 'GET', path: '/{format}/Injuries', summary: 'Injuries' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(InjurySchema)),
  getFormatInjuriesByHistorical: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuriesByHistorical',
      summary: 'Injuries (Historical)',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(InjurySchema)),
  getFormatLeaderboardTournamentid: oc
    .route({ method: 'GET', path: '/{format}/Leaderboard/{tournamentid}', summary: 'Leaderboard' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }))
    .output(LeaderboardSchema),
  getFormatNews: oc
    .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(NewsSchema)),
  getFormatNewsByDateDate: oc
    .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(NewsSchema)),
  getFormatNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/NewsByPlayerID/{playerid}',
      summary: 'News by Player',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
    .output(z.array(NewsSchema)),
  getFormatPlayerPlayerid: oc
    .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }))
    .output(PlayerSchema),
  getFormatPlayerSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{season}',
      summary: 'Player Season Stats (w/ World Golf Rankings)',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerSeasonSchema)),
  getFormatPlayerTournamentProjectionStatsTournamentid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerTournamentProjectionStats/{tournamentid}',
      summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), tournamentid: z.string() }))
    .output(z.array(PlayerTournamentProjectionSchema)),
  getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerTournamentStatsByPlayer/{tournamentid}/{playerid}',
      summary: 'Player Tournament Stats By Player',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        tournamentid: z.string(),
        playerid: z.string(),
      }),
    )
    .output(PlayerTournamentSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema)),
  getFormatTournaments: oc
    .route({ method: 'GET', path: '/{format}/Tournaments', summary: 'Schedule' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(TournamentSchema)),
  getFormatTournamentsSeason: oc
    .route({ method: 'GET', path: '/{format}/Tournaments/{season}', summary: 'Schedule by Season' })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(TournamentSchema)),
}
