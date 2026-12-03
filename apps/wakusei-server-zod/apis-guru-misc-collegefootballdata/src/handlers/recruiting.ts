import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      startYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2000),
        )
        .exactOptional(),
      endYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2000),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(PositionGroupRecruitingRatingSchema))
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
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2000),
        )
        .exactOptional(),
      classification: z.string().default('HighSchool').exactOptional(),
      position: z.string().exactOptional(),
      state: z.string().exactOptional(),
      team: z.string().exactOptional(),
    }),
  )
  .output(z.array(RecruitSchema))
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
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2000),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
    }),
  )
  .output(z.array(TeamRecruitingRankSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
