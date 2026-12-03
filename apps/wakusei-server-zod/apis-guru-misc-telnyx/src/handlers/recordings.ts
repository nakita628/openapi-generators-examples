import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, RecordingSchema } from '../components'

export const getRecordings = os
  .route({
    method: 'GET',
    path: '/recordings',
    tags: ['Recordings Commands'],
    summary: 'List recordings',
    description: 'Lists recordings for the authenticated user',
    successDescription: 'Successful response with a list of recordings.',
  })
  .input(
    z.object({
      'filter[conference_id]': z
        .string()
        .meta({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })
        .exactOptional(),
      'filter[created_at][gte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[created_at][lte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RecordingSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecordingsId = os
  .route({
    method: 'GET',
    path: '/recordings/{id}',
    tags: ['Recordings Commands'],
    summary: 'Retrieve a recording',
    description: "Retrieve a recording from the authenticated user's recordings",
    successDescription: 'Successful response with details about a recording.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: RecordingSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
