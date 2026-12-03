import { os } from '@orpc/server'
import { InputCollectionModifySchema, OutputCollectionResultSchema } from '../components'

export const postRemoveFromCollection = os
  .route({
    method: 'POST',
    path: '/RemoveFromCollection',
    tags: ['Collections'],
    summary: 'Collections - Remove from collection',
    description: 'Remove an item from a collection',
  })
  .input(InputCollectionModifySchema)
  .output(OutputCollectionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
