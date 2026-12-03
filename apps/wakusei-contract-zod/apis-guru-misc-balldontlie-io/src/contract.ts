import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getApiV1Games: oc
    .route({
      method: 'GET',
      path: '/api/v1/games',
      tags: ['games'],
      summary: 'all games (example parameters)',
      description: 'all games (example parameters)',
    })
    .input(
      z.object({
        'seasons[]': z
          .string()
          .meta({ examples: ['2018'] })
          .exactOptional(),
        'team_ids[]': z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
  getApiV1Games32881: oc.route({
    method: 'GET',
    path: '/api/v1/games/32881',
    tags: ['games'],
    summary: 'specific game',
    description: 'specific game',
  }),
  getApiV1Players: oc
    .route({
      method: 'GET',
      path: '/api/v1/players',
      tags: ['players'],
      summary: 'all players (search)',
      description: 'all players (search)',
    })
    .input(
      z.object({
        search: z
          .string()
          .meta({ examples: ['lebron'] })
          .exactOptional(),
      }),
    ),
  getApiV1Players237: oc.route({
    method: 'GET',
    path: '/api/v1/players/237',
    tags: ['players'],
    summary: 'specific player',
    description: 'specific player',
  }),
  getApiV1Stats: oc
    .route({
      method: 'GET',
      path: '/api/v1/stats',
      tags: ['stats'],
      summary: 'all stats (example parameters)',
      description: 'all stats (example parameters)',
    })
    .input(
      z.object({
        'season[]': z
          .string()
          .meta({ examples: ['2018'] })
          .exactOptional(),
        'player_ids[]': z
          .string()
          .meta({ examples: ['237'] })
          .exactOptional(),
      }),
    ),
  getApiV1Teams: oc.route({
    method: 'GET',
    path: '/api/v1/teams',
    tags: ['teams'],
    summary: 'all teams',
    description: 'all teams',
  }),
  getApiV1Teams1: oc.route({
    method: 'GET',
    path: '/api/v1/teams/1',
    tags: ['teams'],
    summary: 'specific team',
    description: 'specific team',
  }),
}
