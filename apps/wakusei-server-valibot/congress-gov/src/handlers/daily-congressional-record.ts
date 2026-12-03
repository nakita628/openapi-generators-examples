import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      volumeNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      volumeNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      issueNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      volumeNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      issueNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      format: v.optional(v.optional(v.picklist(['xml', 'json']), 'xml')),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(DailyCongressionalRecordArticlesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
