import { os } from '@orpc/server'
import { type } from 'arktype'
import { RecentItemsSchema } from '../components'

export const getRecentItems = os
  .route({
    method: 'GET',
    path: '/recent_items',
    tags: ['Recent items'],
    summary: 'List recently accessed items',
    description:
      'Returns information about the recent items accessed\nby a user, either in the last 90 days or up to the last\n1000 items accessed.',
    successDescription: 'Returns a list recent items access by a user.',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': type('string'),
    }),
  )
  .output(RecentItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
