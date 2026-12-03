import { os } from '@orpc/server'
import * as v from 'valibot'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Collection'],
    summary:
      'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
  })
  .input(v.object({ test: v.optional(v.string()) }))
  .output(v.array(BigOvenModelAPI2CollectionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
