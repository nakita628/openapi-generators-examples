import { os } from '@orpc/server'
import * as v from 'valibot'
import { StoreSchema, StoreSingleSchema } from '../components'

export const getStores = os
  .route({
    method: 'GET',
    path: '/stores',
    tags: ['stores'],
    summary: 'Get a list of video game storefronts.',
  })
  .input(
    v.object({
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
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
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(StoreSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStoresId = os
  .route({
    method: 'GET',
    path: '/stores/{id}',
    tags: ['stores'],
    summary: 'Get details of the store.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(StoreSingleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
