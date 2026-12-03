import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApiV1Games: oc
    .route({
      method: 'GET',
      path: '/api/v1/games',
      tags: ['games'],
      summary: 'all games (example parameters)',
      description: 'all games (example parameters)',
    })
    .input(type({ 'seasons[]?': type('string'), 'team_ids[]?': type('string') })),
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
    .input(type({ 'search?': type('string') })),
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
    .input(type({ 'season[]?': type('string'), 'player_ids[]?': type('string') })),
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
