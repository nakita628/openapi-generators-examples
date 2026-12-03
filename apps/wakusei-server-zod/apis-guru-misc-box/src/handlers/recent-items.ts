import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
    }),
  )
  .output(RecentItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
