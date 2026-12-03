import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      rpp: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pg: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      test: z.stringbool().exactOptional(),
      sessionForLogging: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(BigOvenModelAPI2CollectionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
