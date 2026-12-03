import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
} from '../components'

export const getCollectionId = os
  .route({
    method: 'GET',
    path: '/collection/{id}',
    tags: ['Collection'],
    summary: 'Gets a recipe collection. A recipe collection is a curated set of recipes.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      rpp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pg: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      test: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sessionForLogging: v.optional(v.string()),
    }),
  )
  .output(BigOvenModelAPI2RecipeSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionIdMeta = os
  .route({
    method: 'GET',
    path: '/collection/{id}/meta',
    tags: ['Collection'],
    summary: 'Gets a recipe collection metadata. A recipe collection is a curated set of recipes.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(BigOvenModelAPI2CollectionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
