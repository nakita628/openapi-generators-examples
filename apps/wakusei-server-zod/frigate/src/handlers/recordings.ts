import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.any())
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
    z.object({
      timezone: z.string().default('UTC').exactOptional(),
      cameras: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      cameras: z.string().default('all').exactOptional(),
      before: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      after: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      scale: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(30)
        .exactOptional(),
    }),
  )
  .output(z.array(z.any()))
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
    z.object({
      start: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Start timestamp (unix)' }),
      end: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'End timestamp (unix)' }),
      keep: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      cameras: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
