import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        'seasons[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018'] }))),
        'team_ids[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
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
      v.object({ search: v.optional(v.pipe(v.string(), v.metadata({ examples: ['lebron'] }))) }),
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
      v.object({
        'season[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018'] }))),
        'player_ids[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['237'] }))),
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
