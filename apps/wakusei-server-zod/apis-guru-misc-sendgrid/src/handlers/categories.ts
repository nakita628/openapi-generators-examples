import { os } from '@orpc/server'
import * as z from 'zod'
import { CategoryStatsSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['Categories'],
    summary: 'Retrieve all categories',
    description: '**This endpoint allows you to retrieve a list of all of your categories.**',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
      category: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        category: z
          .string()
          .meta({ description: 'A category used to group emails by broad topic.' }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesStats = os
  .route({
    method: 'GET',
    path: '/categories/stats',
    tags: ['Categories'],
    summary: 'Retrieve Email Statistics for Categories',
    description:
      '**This endpoint allows you to retrieve all of your email statistics for each of your categories.**\n\nIf you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.',
  })
  .input(
    z.object({
      start_date: z.string(),
      end_date: z.string().exactOptional(),
      categories: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(500),
        )
        .default(500)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    }),
  )
  .output(z.array(CategoryStatsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesStatsSums = os
  .route({
    method: 'GET',
    path: '/categories/stats/sums',
    tags: ['Categories'],
    summary:
      'Retrieve sums of email stats for each category [Needs: Stats object defined, has category ID?]',
    description:
      '**This endpoint allows you to retrieve the total sum of each email statistic for every category over the given date range.**\n\nIf you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.',
  })
  .input(
    z.object({
      sort_by_metric: z.string().default('delivered').exactOptional(),
      sort_by_direction: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      start_date: z.string(),
      end_date: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(5)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
    }),
  )
  .output(CategoryStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
