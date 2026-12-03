import { os } from '@orpc/server'
import { InputCollectionSearchSchema, OutputCollectionStringSchema } from '../components'

export const postCollectionStartsWithString = os
  .route({
    method: 'POST',
    path: '/CollectionStartsWithString',
    tags: ['Collections'],
    summary: 'Collections - Starts with string',
    description: 'Determine if any items in a collection start with a specific string',
  })
  .input(InputCollectionSearchSchema)
  .output(OutputCollectionStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
