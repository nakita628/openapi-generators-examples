import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ItemFieldsSchema,
  RecommendationDtoSchema,
} from '../components'

export const getMoviesItemIdSimilar = os
  .route({
    method: 'GET',
    path: '/Movies/{itemId}/Similar',
    tags: ['Library'],
    summary: 'Gets similar items.',
    successDescription: 'Similar items returned.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      excludeArtistIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMoviesRecommendations = os
  .route({
    method: 'GET',
    path: '/Movies/Recommendations',
    tags: ['Movie'],
    summary: 'Gets movie recommendations.',
    successDescription: 'Movie recommendations returned.',
  })
  .input(
    z.object({
      userId: z.uuid().exactOptional(),
      parentId: z.uuid().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      categoryLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(5)
        .exactOptional(),
      itemLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(8)
        .exactOptional(),
    }),
  )
  .output(z.array(RecommendationDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
