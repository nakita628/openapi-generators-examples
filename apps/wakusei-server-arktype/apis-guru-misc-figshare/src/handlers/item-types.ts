import { os } from '@orpc/server'
import { type } from 'arktype'
import { ItemTypeSchema } from '../components'

export const getItemTypes = os
  .route({
    method: 'GET',
    path: '/item_types',
    tags: ['other'],
    summary: 'Item Types',
    description:
      'Returns the list of Item Types of the requested group. If no user is authenticated, returns the item types available for Figshare.',
    successDescription: 'OK. An array of item types',
  })
  .input(
    type({
      'group_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
    }),
  )
  .output(type(ItemTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
