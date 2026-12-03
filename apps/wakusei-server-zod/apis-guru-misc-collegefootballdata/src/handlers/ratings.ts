import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../components'

export const getRatingsElo = os
  .route({
    method: 'GET',
    path: '/ratings/elo',
    tags: ['ratings'],
    summary: 'Historical Elo ratings',
    description: 'Elo rating data',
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
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(TeamEloRatingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRatingsSp = os
  .route({
    method: 'GET',
    path: '/ratings/sp',
    tags: ['ratings'],
    summary: 'Historical SP+ ratings',
    description: 'SP+ rating data',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1970),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
    }),
  )
  .output(z.array(TeamSPRatingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRatingsSpConferences = os
  .route({
    method: 'GET',
    path: '/ratings/sp/conferences',
    tags: ['ratings'],
    summary: 'Historical SP+ ratings by conference',
    description: 'Get average SP+ historical rating data by conference',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1970),
        )
        .exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(ConferenceSPRatingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRatingsSrs = os
  .route({
    method: 'GET',
    path: '/ratings/srs',
    tags: ['ratings'],
    summary: 'Historical SRS ratings',
    description: 'SRS rating data (requires either a year or team specified)',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1897),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(TeamSRSRatingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
