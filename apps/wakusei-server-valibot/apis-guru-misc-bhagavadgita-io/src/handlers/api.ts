import { os } from '@orpc/server'
import * as v from 'valibot'
import { ChapterSchemaSchema, VerseSchemaSchema } from '../components'

export const getApiV1Chapters = os
  .route({
    method: 'GET',
    path: '/api/v1/chapters',
    tags: ['chapter'],
    summary: 'Get all the 18 Chapters of the Bhagavad Gita.',
    description: 'Get a list of all the 18 Chapters of the Bhagavad Gita.<br/>',
    successDescription: 'Success: Everything worked as expected.',
  })
  .input(v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }))
  .output(ChapterSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChaptersChapterNumber = os
  .route({
    method: 'GET',
    path: '/api/v1/chapters/{chapter_number}',
    tags: ['chapter'],
    summary: 'Get a specific chapter from the Bhagavad Gita.',
    description: 'Get information about a specific chapter from the Bhagavad Gita.<br/>',
    successDescription: 'Success: Everything worked as expected.',
  })
  .input(
    v.object({
      chapter_number: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      access_token: v.string(),
      language: v.optional(v.literal('hi')),
    }),
  )
  .output(ChapterSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChaptersChapterNumberVerses = os
  .route({
    method: 'GET',
    path: '/api/v1/chapters/{chapter_number}/verses',
    tags: ['verse'],
    summary: 'Get all the Verses from a Chapter.',
    description: 'Get a list of all Verses from a particular Chapter.<br/>',
    successDescription: 'Success: Everything worked as expected.',
  })
  .input(
    v.object({
      chapter_number: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      access_token: v.string(),
      language: v.optional(v.literal('hi')),
    }),
  )
  .output(VerseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChaptersChapterNumberVersesVerseNumber = os
  .route({
    method: 'GET',
    path: '/api/v1/chapters/{chapter_number}/verses/{verse_number}',
    tags: ['verse'],
    summary: 'Get a particular verse from a chapter.',
    description: 'Get a specific verse from a specific chapter.<br/>',
    successDescription: 'Success: Everything worked as expected.',
  })
  .input(
    v.object({
      chapter_number: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      verse_number: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [1, 2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(1), v.literal(2), v.literal(3)]),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      access_token: v.string(),
      language: v.optional(v.literal('hi')),
    }),
  )
  .output(VerseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Verses = os
  .route({
    method: 'GET',
    path: '/api/v1/verses',
    tags: ['verse'],
    summary: 'Get all the Verses.',
    description: 'Get a list of all Verses.<br/>',
    successDescription: 'Success: Everything worked as expected.',
  })
  .input(v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }))
  .output(VerseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
