import { os } from '@orpc/server'
import * as z from 'zod'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Collection'],
    summary:
      'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
  })
  .input(z.object({ test: z.string().exactOptional() }))
  .output(z.array(BigOvenModelAPI2CollectionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
