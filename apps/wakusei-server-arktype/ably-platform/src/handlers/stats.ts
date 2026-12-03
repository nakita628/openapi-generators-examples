import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['Stats'],
    summary: 'Retrieve usage statistics for an application',
    description:
      'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
  })
  .input(
    type({
      'format?': type("'json' | 'jsonp' | 'msgpack' | 'html'"),
      'start?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end?': type('string'),
      'direction?': type("'forwards' | 'backwards'"),
      'unit?': type("'minute' | 'hour' | 'day' | 'month'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
