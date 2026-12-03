import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      hub_id: v.string(),
      parent_id: v.optional(v.string()),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(HubItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
