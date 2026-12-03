import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsRestore = os
  .route({
    method: 'POST',
    path: '/collections.restore',
    tags: ['Collections'],
    summary: 'Restore an archived collection',
    description:
      'Restore a previously archived collection, making it and the documents within it visible in the sidebar and search results once again.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the collection.') }))
  .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
