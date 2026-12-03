import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      nflTeam: z.string().exactOptional(),
      college: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      position: z.string().exactOptional(),
    }),
  )
  .output(z.array(DraftPickSchema))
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
  .output(z.array(DraftPositionSchema))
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
  .output(z.array(DraftTeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
