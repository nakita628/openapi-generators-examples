import { os } from '@orpc/server'
import { InputCollectionModifySchema, OutputCollectionResultSchema } from '../components'

export const postAddToCollection = os
  .route({
    method: 'POST',
    path: '/AddToCollection',
    tags: ['Collections'],
    summary: 'Collections - Add to collection',
    description: 'Add an item to a collection',
  })
  .input(InputCollectionModifySchema)
  .output(OutputCollectionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
