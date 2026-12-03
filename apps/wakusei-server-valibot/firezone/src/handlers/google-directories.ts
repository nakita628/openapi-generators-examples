import { os } from '@orpc/server'
import * as v from 'valibot'
import { GoogleDirectoryListResponseSchema, GoogleDirectoryResponseSchema } from '../components'

export const getGoogleDirectories = os
  .route({
    method: 'GET',
    path: '/google_directories',
    tags: ['Google Directories'],
    summary: 'List Google Directories',
    successDescription: 'Google Directory Response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(GoogleDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGoogleDirectoriesId = os
  .route({
    method: 'GET',
    path: '/google_directories/{id}',
    tags: ['Google Directories'],
    summary: 'Show Google Directory',
    successDescription: 'Google Directory Response',
  })
  .input(v.object({ id: v.string() }))
  .output(GoogleDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
