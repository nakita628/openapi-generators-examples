import { os } from '@orpc/server'
import { type } from 'arktype'
import { DraftPickSchema, DraftPositionSchema, DraftTeamSchema } from '../components'

export const getDraftPicks = os
  .route({
    method: 'GET',
    path: '/draft/picks',
    tags: ['draft'],
    summary: 'List of NFL Draft picks',
    description: 'List of NFL Draft picks',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nflTeam?': type('string'),
      'college?': type('string'),
      'conference?': type('string'),
      'position?': type('string'),
    }),
  )
  .output(type(DraftPickSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDraftPositions = os
  .route({
    method: 'GET',
    path: '/draft/positions',
    tags: ['draft'],
    summary: 'List of NFL positions',
    description: 'List of NFL positions',
    successDescription: 'successful operation',
  })
  .output(type(DraftPositionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDraftTeams = os
  .route({
    method: 'GET',
    path: '/draft/teams',
    tags: ['draft'],
    summary: 'List of NFL teams',
    description: 'List of NFL teams',
    successDescription: 'successful operation',
  })
  .output(type(DraftTeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
