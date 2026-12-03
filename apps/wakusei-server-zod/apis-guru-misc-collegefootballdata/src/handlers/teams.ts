import { os } from '@orpc/server'
import * as z from 'zod'
import { TeamMatchupSchema, TeamSchema } from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['teams'],
    summary: 'Team information',
    description: 'Get team information',
    successDescription: 'successful operation',
  })
  .input(z.object({ conference: z.string().exactOptional() }))
  .output(z.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsFbs = os
  .route({
    method: 'GET',
    path: '/teams/fbs',
    tags: ['teams'],
    summary: 'FBS team list',
    description: 'Information on major division teams',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsMatchup = os
  .route({
    method: 'GET',
    path: '/teams/matchup',
    tags: ['teams'],
    summary: 'Team matchup history',
    description: 'Matchup history',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      team1: z.string(),
      team2: z.string(),
      minYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
      maxYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
    }),
  )
  .output(TeamMatchupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
