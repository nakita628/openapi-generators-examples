import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

export const getRecordingsStorage = os
  .route({
    method: 'GET',
    path: '/recordings/storage',
    tags: ['Recordings'],
    summary: 'Get Recordings Storage Usage',
    description: '**Access:** Admin role required.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecordingsSummary = os
  .route({
    method: 'GET',
    path: '/recordings/summary',
    tags: ['Recordings'],
    summary: 'All Recordings Summary',
    description:
      '**Access:** Any authenticated user.\n\nReturns true/false by day indicating if recordings exist',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      timezone: v.optional(v.optional(v.string(), 'UTC')),
      cameras: v.optional(
        v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          'all',
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecordingsUnavailable = os
  .route({
    method: 'GET',
    path: '/recordings/unavailable',
    tags: ['Recordings'],
    summary: 'No Recordings',
    description: '**Access:** Any authenticated user.\n\nGet time ranges with no recordings.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      cameras: v.optional(v.optional(v.string(), 'all')),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      scale: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
    }),
  )
  .output(v.array(v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecordingsStartStartEndEnd = os
  .route({
    method: 'DELETE',
    path: '/recordings/start/{start}/end/{end}',
    tags: ['Recordings'],
    summary: 'Delete recordings',
    description:
      '**Access:** Admin role required.\n\nDeletes recordings within the specified time range.\n    Recordings can be filtered by cameras and kept based on motion, objects, or audio attributes.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      start: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Start timestamp (unix)'),
      ),
      end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('End timestamp (unix)'),
      ),
      keep: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
      cameras: v.optional(
        v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
          'all',
        ),
      ),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
