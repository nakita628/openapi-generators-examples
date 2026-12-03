import { os } from '@orpc/server'
import { type } from 'arktype'
import { FuzzySearchResponseSchema, SearchResponseSchema } from '../components'

export const postSearch = os
  .route({ method: 'POST', path: '/search', tags: ['Search'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
      'AllowStale?': type('boolean'),
      'AuthToken?': type('string'),
      'Context?': type('string'),
      'Filter?': type('string'),
      'Headers?': type({ '[string]': 'string' }),
      'Namespace?': type('string'),
      'NextToken?': type('string'),
      'Params?': type({ '[string]': 'string' }),
      'PerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Prefix?': type('string'),
      'Region?': type('string'),
      'Reverse?': type('boolean'),
      'WaitIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'WaitTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchFuzzy = os
  .route({ method: 'POST', path: '/search/fuzzy', tags: ['Search'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
      'AllowStale?': type('boolean'),
      'AuthToken?': type('string'),
      'Context?': type('string'),
      'Filter?': type('string'),
      'Headers?': type({ '[string]': 'string' }),
      'Namespace?': type('string'),
      'NextToken?': type('string'),
      'Params?': type({ '[string]': 'string' }),
      'PerPage?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'Prefix?': type('string'),
      'Region?': type('string'),
      'Reverse?': type('boolean'),
      'Text?': type('string'),
      'WaitIndex?': type('number.integer >= 0 & number.integer <= 18446744073709552000'),
      'WaitTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(FuzzySearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
