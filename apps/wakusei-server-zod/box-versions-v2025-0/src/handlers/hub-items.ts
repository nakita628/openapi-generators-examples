import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      hub_id: z.string(),
      parent_id: z.string().exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(HubItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
