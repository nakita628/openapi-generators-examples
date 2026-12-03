import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      category: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.object({
        category: v.pipe(
          v.string(),
          v.description('A category used to group emails by broad topic.'),
        ),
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
    v.object({
      start_date: v.string(),
      end_date: v.optional(v.string()),
      categories: v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(500),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    }),
  )
  .output(v.array(CategoryStatsSchema))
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
    v.object({
      sort_by_metric: v.optional(v.optional(v.string(), 'delivered')),
      sort_by_direction: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
      start_date: v.string(),
      end_date: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
    }),
  )
  .output(CategoryStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
