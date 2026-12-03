import { os } from '@orpc/server'
import * as v from 'valibot'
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
      week: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
    }),
  )
  .output(v.array(TeamEloRatingSchema))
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
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1970 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1970),
        ),
      ),
      team: v.optional(v.string()),
    }),
  )
  .output(v.array(TeamSPRatingSchema))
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
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1970 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1970),
        ),
      ),
      conference: v.optional(v.string()),
    }),
  )
  .output(v.array(ConferenceSPRatingSchema))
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
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1897 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1897),
        ),
      ),
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
    }),
  )
  .output(v.array(TeamSRSRatingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
