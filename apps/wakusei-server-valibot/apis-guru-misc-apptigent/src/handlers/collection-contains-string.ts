import { os } from '@orpc/server'
import { InputCollectionSearchSchema, OutputCollectionStringSchema } from '../components'

export const postCollectionContainsString = os
  .route({
    method: 'POST',
    path: '/CollectionContainsString',
    tags: ['Collections'],
    summary: 'Collections - Contains string',
    description: 'Determine if any items in a collection contain a specific string',
  })
  .input(InputCollectionSearchSchema)
  .output(OutputCollectionStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
