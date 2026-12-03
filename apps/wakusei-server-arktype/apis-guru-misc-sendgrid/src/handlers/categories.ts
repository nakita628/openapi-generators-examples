import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'category?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type({
        category: type('string').describe('A category used to group emails by broad topic.'),
      }),
    ).array(),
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
    type({
      start_date: type('string'),
      'end_date?': type('string'),
      categories: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 500'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': type("'day' | 'week' | 'month'"),
    }),
  )
  .output(type(CategoryStatsSchema).array())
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
    type({
      'sort_by_metric?': type('string'),
      'sort_by_direction?': type("'desc' | 'asc'"),
      start_date: type('string'),
      'end_date?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': type("'day' | 'week' | 'month'"),
    }),
  )
  .output(CategoryStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
