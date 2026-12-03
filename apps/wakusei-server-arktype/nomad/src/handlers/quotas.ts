import { os } from '@orpc/server'
import { type } from 'arktype'

export const getQuotas = os
  .route({ method: 'GET', path: '/quotas', tags: ['Enterprise'] })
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
    }),
  )
  .output(type('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
