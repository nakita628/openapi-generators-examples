import { os } from '@orpc/server'
import { InputCollectionSearchSchema, OutputCollectionStringSchema } from '../components'

export const postCollectionEndsWithString = os
  .route({
    method: 'POST',
    path: '/CollectionEndsWithString',
    tags: ['Collections'],
    summary: 'Collections - Ends with string',
    description: 'Determine if any items in a collection end with a specific string',
  })
  .input(InputCollectionSearchSchema)
  .output(OutputCollectionStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
