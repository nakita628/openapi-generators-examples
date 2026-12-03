import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(SeasonSchema),
  getFormatDfsSlatesByTournamentTournamentid: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByTournament/{tournamentid}',
      summary: 'DFS Slates',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
    )
    .output(v.array(DfsSlateSchema)),
  getFormatInjuries: oc
    .route({ method: 'GET', path: '/{format}/Injuries', summary: 'Injuries' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(InjurySchema)),
  getFormatInjuriesByHistorical: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuriesByHistorical',
      summary: 'Injuries (Historical)',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(InjurySchema)),
  getFormatLeaderboardTournamentid: oc
    .route({ method: 'GET', path: '/{format}/Leaderboard/{tournamentid}', summary: 'Leaderboard' })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
    )
    .output(LeaderboardSchema),
  getFormatNews: oc
    .route({ method: 'GET', path: '/{format}/News', summary: 'News' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(NewsSchema)),
  getFormatNewsByDateDate: oc
    .route({ method: 'GET', path: '/{format}/NewsByDate/{date}', summary: 'News by Date' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }))
    .output(v.array(NewsSchema)),
  getFormatNewsByPlayerIDPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/NewsByPlayerID/{playerid}',
      summary: 'News by Player',
    })
    .input(
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    )
    .output(v.array(NewsSchema)),
  getFormatPlayerPlayerid: oc
    .route({ method: 'GET', path: '/{format}/Player/{playerid}', summary: 'Player' })
    .input(
      v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
    )
    .output(PlayerSchema),
  getFormatPlayerSeasonStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonStats/{season}',
      summary: 'Player Season Stats (w/ World Golf Rankings)',
    })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(PlayerSeasonSchema)),
  getFormatPlayerTournamentProjectionStatsTournamentid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerTournamentProjectionStats/{tournamentid}',
      summary: 'Player Tournament Projected Stats (w/ DraftKings Salaries)',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
      }),
    )
    .output(v.array(PlayerTournamentProjectionSchema)),
  getFormatPlayerTournamentStatsByPlayerTournamentidPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerTournamentStatsByPlayer/{tournamentid}/{playerid}',
      summary: 'Player Tournament Stats By Player',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
        tournamentid: v.string(),
        playerid: v.string(),
      }),
    )
    .output(PlayerTournamentSchema),
  getFormatPlayers: oc
    .route({ method: 'GET', path: '/{format}/Players', summary: 'Players' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(PlayerSchema)),
  getFormatTournaments: oc
    .route({ method: 'GET', path: '/{format}/Tournaments', summary: 'Schedule' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }))
    .output(v.array(TournamentSchema)),
  getFormatTournamentsSeason: oc
    .route({ method: 'GET', path: '/{format}/Tournaments/{season}', summary: 'Schedule by Season' })
    .input(v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }))
    .output(v.array(TournamentSchema)),
}
