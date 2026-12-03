import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PositionGroupRecruitingRatingSchema,
  RecruitSchema,
  TeamRecruitingRankSchema,
} from '../components'

export const getRecruitingGroups = os
  .route({
    method: 'GET',
    path: '/recruiting/groups',
    tags: ['recruiting'],
    summary: 'Recruit position group ratings',
    description: 'Gets a list of aggregated statistics by team and position grouping',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      startYear: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2000),
        ),
      ),
      endYear: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2000),
        ),
      ),
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
    }),
  )
  .output(v.array(PositionGroupRecruitingRatingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecruitingPlayers = os
  .route({
    method: 'GET',
    path: '/recruiting/players',
    tags: ['recruiting'],
    summary: 'Player recruiting ratings and rankings',
    description:
      'Get player recruiting rankings and data. Requires either a year or team to be specified.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2000),
        ),
      ),
      classification: v.optional(v.optional(v.string(), 'HighSchool')),
      position: v.optional(v.string()),
      state: v.optional(v.string()),
      team: v.optional(v.string()),
    }),
  )
  .output(v.array(RecruitSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecruitingTeams = os
  .route({
    method: 'GET',
    path: '/recruiting/teams',
    tags: ['recruiting'],
    summary: 'Team recruiting rankings and ratings',
    description: 'Team recruiting rankings',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2000),
        ),
      ),
      team: v.optional(v.string()),
    }),
  )
  .output(v.array(TeamRecruitingRankSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
