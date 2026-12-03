import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSeasons = os
  .route({
    method: 'GET',
    path: '/seasons',
    tags: ['Season'],
    summary: 'Get a list of seasons',
    description:
      'When retrieving a list of seasons, the result is automatically filtered depending on the\nprivileges the used credential holds. If there are no specific privileges to a series or network,\nonly active seasons for active series are included.\n',
    successDescription: 'Success',
  })
  .input(
    type({
      'ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'series_id?': type('string.uuid'),
      'q?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'created_at' | 'sort_title' | 'title' | 'updated_at'").array(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeasonsId = os
  .route({
    method: 'GET',
    path: '/seasons/{id}',
    tags: ['Season'],
    summary: 'Get a specific season',
    successDescription: 'Success',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
