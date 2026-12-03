import { os } from '@orpc/server'
import * as v from 'valibot'
import { EntraDirectoryListResponseSchema, EntraDirectoryResponseSchema } from '../components'

export const getEntraDirectories = os
  .route({
    method: 'GET',
    path: '/entra_directories',
    tags: ['Entra Directories'],
    summary: 'List Entra Directories',
    successDescription: 'Entra Directory Response',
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
  .output(EntraDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntraDirectoriesId = os
  .route({
    method: 'GET',
    path: '/entra_directories/{id}',
    tags: ['Entra Directories'],
    summary: 'Show Entra Directory',
    successDescription: 'Entra Directory Response',
  })
  .input(v.object({ id: v.string() }))
  .output(EntraDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
