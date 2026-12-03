import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DailyCongressionalRecord2Schema,
  DailyCongressionalRecordArticlesSchema,
  DailyCongressionalRecordIssueSchema,
} from '../components'

export const getDailyCongressionalRecord = os
  .route({
    method: 'GET',
    path: '/daily-congressional-record',
    tags: ['daily-congressional-record'],
    summary: 'Returns a list of daily congressional record issues sorted by most recent.',
    description: 'Returns a list of daily congressional record issues sorted by most recent.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DailyCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDailyCongressionalRecordVolumeNumber = os
  .route({
    method: 'GET',
    path: '/daily-congressional-record/{volumeNumber}',
    tags: ['daily-congressional-record'],
    summary:
      'Returns a list of daily Congressional Records filtered by the specified volume number.',
    description:
      'Returns a list of daily Congressional Records filtered by the specified volume number.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      volumeNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DailyCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDailyCongressionalRecordVolumeNumberIssueNumber = os
  .route({
    method: 'GET',
    path: '/daily-congressional-record/{volumeNumber}/{issueNumber}',
    tags: ['daily-congressional-record'],
    summary:
      'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
    description:
      'Returns a list of daily Congressional Records filtered by the specified volume number and specified issue number.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      volumeNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      issueNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DailyCongressionalRecordIssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDailyCongressionalRecordVolumeNumberIssueNumberArticles = os
  .route({
    method: 'GET',
    path: '/daily-congressional-record/{volumeNumber}/{issueNumber}/articles',
    tags: ['daily-congressional-record'],
    summary:
      'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
    description:
      'Returns a list of daily Congressional Record articles filtered by the specified volume number and specified issue number.',
    successDescription: 'Successful operation',
  })
  .input(
    z.object({
      volumeNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      issueNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DailyCongressionalRecordArticlesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
