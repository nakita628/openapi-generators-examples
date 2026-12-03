import { os } from '@orpc/server'
import { InputCollectionFilterSchema, OutputCollectionResultSchema } from '../components'

export const postFilterCollection = os
  .route({
    method: 'POST',
    path: '/FilterCollection',
    tags: ['Collections'],
    summary: 'Collections - Filter collection',
    description: 'Filter a collection of strings by keyword',
  })
  .input(InputCollectionFilterSchema)
  .output(OutputCollectionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
