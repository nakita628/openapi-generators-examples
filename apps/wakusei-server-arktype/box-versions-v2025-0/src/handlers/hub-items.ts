import { os } from '@orpc/server'
import { type } from 'arktype'
import { HubItemsSchema } from '../components'

export const getHubItems = os
  .route({
    method: 'GET',
    path: '/hub_items',
    tags: ['Box Hub Items'],
    summary: 'Get Box Hub items',
    description: 'Retrieves all items associated with a Box Hub.',
    successDescription: 'Retrieves the items associated with the specified Box Hub.',
  })
  .input(
    type({
      hub_id: type('string'),
      'parent_id?': type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
    }),
  )
  .output(HubItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
