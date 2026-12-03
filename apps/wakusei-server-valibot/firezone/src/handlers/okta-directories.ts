import { os } from '@orpc/server'
import * as v from 'valibot'
import { OktaDirectoryListResponseSchema, OktaDirectoryResponseSchema } from '../components'

export const getOktaDirectoriesId = os
  .route({
    method: 'GET',
    path: '/okta_directories/{id}',
    tags: ['Okta Directories'],
    summary: 'Show Okta Directory',
    successDescription: 'Okta Directory Response',
  })
  .input(v.object({ id: v.string() }))
  .output(OktaDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOktaDirectories = os
  .route({
    method: 'GET',
    path: '/okta_directories',
    tags: ['Okta Directories'],
    summary: 'List Okta Directories',
    successDescription: 'Okta Directory Response',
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
  .output(OktaDirectoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
