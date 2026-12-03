import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[conference_id]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })),
      ),
      'filter[created_at][gte]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'filter[created_at][lte]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'page[number]': v.optional(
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
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(RecordingSchema), meta: PaginationMetaSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: RecordingSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
