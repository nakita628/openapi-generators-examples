import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppEntitySchema } from '../components'

export const getApps = os
  .route({
    method: 'GET',
    path: '/apps',
    tags: ['apps'],
    summary: 'List Apps',
    description: 'List Apps',
    successDescription: 'A list of Apps objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    }),
  )
  .output(type(AppEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
