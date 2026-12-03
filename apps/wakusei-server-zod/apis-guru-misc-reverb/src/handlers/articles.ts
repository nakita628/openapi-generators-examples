import { os } from '@orpc/server'
import * as z from 'zod'

export const getArticles = os
  .route({ method: 'GET', path: '/articles', tags: ['articles'] })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(24)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      query: z.string().exactOptional(),
      exclude_featured: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getArticlesCategories = os
  .route({
    method: 'GET',
    path: '/articles/categories',
    tags: ['articles'],
    summary: 'List of all article categories',
    description: 'List of all article categories',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
