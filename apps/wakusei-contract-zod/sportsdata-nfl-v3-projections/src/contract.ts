import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DfsSlateSchema,
  DfsSlateWithOwnershipProjectionSchema,
  FantasyDefenseGameProjectionSchema,
  FantasyDefenseSeasonProjectionSchema,
  PlayerGameProjectionSchema,
  PlayerSchema,
  PlayerSeasonProjectionSchema,
} from './components'

export const contract = {
  getFormatDfsSlateOwnershipProjectionsBySlateIDSlateId: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlateOwnershipProjectionsBySlateID/{slateId}',
      summary: 'DFS Slate Ownership Projections by SlateID',
      description:
        'Slate Ownership Projections for a specific slate. Projections are for GPP format ownership. Will return an empty list if the slate is not yet projected or not a slate we have projections for.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), slateId: z.string() }))
    .output(DfsSlateWithOwnershipProjectionSchema),
  getFormatDfsSlatesByDateDate: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByDate/{date}',
      summary: 'DFS Slates by Date',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }))
    .output(z.array(DfsSlateSchema)),
  getFormatDfsSlatesByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/DfsSlatesByWeek/{season}/{week}',
      summary: 'DFS Slates by Week',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(DfsSlateSchema)),
  getFormatFantasyDefenseProjectionsByGameSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseProjectionsByGame/{season}/{week}',
      summary: 'Projected Fantasy Defense Game Stats (w/ DFS Salaries)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(FantasyDefenseGameProjectionSchema)),
  getFormatFantasyDefenseProjectionsBySeasonSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/FantasyDefenseProjectionsBySeason/{season}',
      summary: 'Projected Fantasy Defense Season Stats (w/ ADP)',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(FantasyDefenseSeasonProjectionSchema)),
  getFormatIdpPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/IdpPlayerGameProjectionStatsByPlayerID/{season}/{week}/{playerid}',
      summary: 'IDP Projected Player Game Stats by Player (w/ Injuries, Lineups, DFS Salaries)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        playerid: z.string(),
      }),
    )
    .output(PlayerGameProjectionSchema),
  getFormatIdpPlayerGameProjectionStatsByTeamSeasonWeekTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/IdpPlayerGameProjectionStatsByTeam/{season}/{week}/{team}',
      summary: 'IDP Projected Player Game Stats by Team (w/ Injuries, Lineups, DFS Salaries)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        team: z.string(),
      }),
    )
    .output(z.array(PlayerGameProjectionSchema)),
  getFormatIdpPlayerGameProjectionStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/IdpPlayerGameProjectionStatsByWeek/{season}/{week}',
      summary: 'IDP Projected Player Game Stats by Week (w/ Injuries, Lineups, DFS Salaries)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(PlayerGameProjectionSchema)),
  getFormatInjuredPlayers: oc
    .route({
      method: 'GET',
      path: '/{format}/InjuredPlayers',
      summary: 'Injured Players',
      description:
        'This endpoint provides all currently injured NFL players, along with injury details.',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(PlayerSchema)),
  getFormatPlayerGameProjectionStatsByPlayerIDSeasonWeekPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByPlayerID/{season}/{week}/{playerid}',
      summary: 'Projected Player Game Stats by Player (w/ Injuries, Lineups, DFS Salaries)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        playerid: z.string(),
      }),
    )
    .output(PlayerGameProjectionSchema),
  getFormatPlayerGameProjectionStatsByTeamSeasonWeekTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByTeam/{season}/{week}/{team}',
      summary: 'Projected Player Game Stats by Team (w/ Injuries, Lineups, DFS Salaries)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
        team: z.string(),
      }),
    )
    .output(z.array(PlayerGameProjectionSchema)),
  getFormatPlayerGameProjectionStatsByWeekSeasonWeek: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerGameProjectionStatsByWeek/{season}/{week}',
      summary: 'Projected Player Game Stats by Week (w/ Injuries, Lineups, DFS Salaries)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        week: z.string(),
      }),
    )
    .output(z.array(PlayerGameProjectionSchema)),
  getFormatPlayerSeasonProjectionStatsSeason: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonProjectionStats/{season}',
      summary: 'Projected Player Season Stats (w/ ADP)',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }))
    .output(z.array(PlayerSeasonProjectionSchema)),
  getFormatPlayerSeasonProjectionStatsByPlayerIDSeasonPlayerid: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonProjectionStatsByPlayerID/{season}/{playerid}',
      summary: 'Projected Player Season Stats by Player (w/ ADP)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        playerid: z.string(),
      }),
    )
    .output(PlayerSeasonProjectionSchema),
  getFormatPlayerSeasonProjectionStatsByTeamSeasonTeam: oc
    .route({
      method: 'GET',
      path: '/{format}/PlayerSeasonProjectionStatsByTeam/{season}/{team}',
      summary: 'Projected Player Season Stats by Team (w/ ADP)',
    })
    .input(
      z.object({
        format: z.enum(['XML', 'JSON']).default('XML'),
        season: z.string(),
        team: z.string(),
      }),
    )
    .output(z.array(PlayerSeasonProjectionSchema)),
  getFormatUpcomingDfsSlateOwnershipProjections: oc
    .route({
      method: 'GET',
      path: '/{format}/UpcomingDfsSlateOwnershipProjections',
      summary: 'Upcoming DFS Slate Ownership Projections',
      description:
        'Grabs DFS Slates which have not yet started for which we have DFS Ownership projections. ',
    })
    .input(z.object({ format: z.enum(['XML', 'JSON']).default('XML') }))
    .output(z.array(DfsSlateWithOwnershipProjectionSchema)),
}
