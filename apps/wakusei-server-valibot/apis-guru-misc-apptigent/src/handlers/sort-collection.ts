import { os } from '@orpc/server'
import { InputCollectionSortSchema, OutputCollectionResultSchema } from '../components'

export const postSortCollection = os
  .route({
    method: 'POST',
    path: '/SortCollection',
    tags: ['Collections'],
    summary: 'Collections - Sort collection',
    description: 'Sort a collection of strings',
  })
  .input(InputCollectionSortSchema)
  .output(OutputCollectionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
