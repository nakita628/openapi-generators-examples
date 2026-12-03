import { os } from '@orpc/server'
import * as v from 'valibot'
import { BoundCongressionalRecord2Schema } from '../components'

export const getBoundCongressionalRecord = os
  .route({
    method: 'GET',
    path: '/bound-congressional-record',
    tags: ['bound-congressional-record'],
    summary: 'Returns a list of bound congressional records issues sorted by most recent.',
    description: 'Returns a list of bound congressional record issues sorted by most recent.',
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
  .output(BoundCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoundCongressionalRecordYear = os
  .route({
    method: 'GET',
    path: '/bound-congressional-record/{year}',
    tags: ['bound-congressional-record'],
    summary: 'Returns a list of bound congressional records issues sorted by most recent.',
    description: 'Returns a list of bound congressional record issues sorted by most recent.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      year: v.pipe(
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
  .output(BoundCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoundCongressionalRecordYearMonth = os
  .route({
    method: 'GET',
    path: '/bound-congressional-record/{year}/{month}',
    tags: ['bound-congressional-record'],
    summary: 'Returns a list of bound congressional records issues sorted by most recent.',
    description: 'Returns a list of bound congressional record issues sorted by most recent.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      month: v.pipe(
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
  .output(BoundCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoundCongressionalRecordYearMonthDay = os
  .route({
    method: 'GET',
    path: '/bound-congressional-record/{year}/{month}/{day}',
    tags: ['bound-congressional-record'],
    summary: 'Returns a list of bound congressional records issues sorted by most recent.',
    description: 'Returns a list of bound congressional record issues sorted by most recent.',
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      month: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      day: v.pipe(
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
  .output(BoundCongressionalRecord2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
