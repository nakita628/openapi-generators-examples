import { os } from '@orpc/server'
import { InputCollectionSplitSchema, OutputMultiCollectionSchema } from '../components'

export const postSplitCollection = os
  .route({
    method: 'POST',
    path: '/SplitCollection',
    tags: ['Collections'],
    summary: 'Collections - Split collection',
    description: 'Split a collection of items by matching value or index',
  })
  .input(InputCollectionSplitSchema)
  .output(OutputMultiCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
