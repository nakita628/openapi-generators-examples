import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      nflTeam: v.optional(v.string()),
      college: v.optional(v.string()),
      conference: v.optional(v.string()),
      position: v.optional(v.string()),
    }),
  )
  .output(v.array(DraftPickSchema))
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
  .output(v.array(DraftPositionSchema))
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
  .output(v.array(DraftTeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
