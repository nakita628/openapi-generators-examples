import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ conference: v.optional(v.string()) }))
  .output(v.array(TeamSchema))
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
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
      ),
    }),
  )
  .output(v.array(TeamSchema))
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
    v.object({
      team1: v.string(),
      team2: v.string(),
      minYear: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
      ),
      maxYear: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
      ),
    }),
  )
  .output(TeamMatchupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
