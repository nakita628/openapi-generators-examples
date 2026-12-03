import { os } from '@orpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const getGroupsPopularEpisodes = os
  .route({
    method: 'GET',
    path: '/groups/popular/episodes',
    tags: ['Episodes'],
    summary: 'Get programmes popular',
    description: 'Get programmes popular',
    successDescription: 'Default response',
  })
  .input(
    type({
      rights: type("'mobile' | 'tv' | 'web'"),
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
      sort: type('string'),
      sort_direction: type("'asc' | 'desc'"),
      availability: type("'all' | 'available'"),
      'mixin?': type("'live' | 'promotions'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsPidEpisodes = os
  .route({
    method: 'GET',
    path: '/groups/{pid}/episodes',
    tags: ['Episodes'],
    summary: 'Get episodes by group, brand or series',
    description: 'Get episodes by group, brand or series',
    successDescription: 'Default response',
  })
  .input(
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
      rights: type("'mobile' | 'tv' | 'web'"),
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      initial_child_count: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 4'),
      sort: type('string'),
      sort_direction: type("'asc' | 'desc'"),
      availability: type("'all' | 'available'"),
      'mixin?': type("'live' | 'promotions'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
