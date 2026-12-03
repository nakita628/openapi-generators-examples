import { os } from '@orpc/server'
import { type } from 'arktype'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Collection'],
    summary:
      'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
  })
  .input(type({ 'test?': type('string') }))
  .output(type(BigOvenModelAPI2CollectionInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
