import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ group_id: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional() }),
  )
  .output(z.array(ItemTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
