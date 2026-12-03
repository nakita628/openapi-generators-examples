import { os } from '@orpc/server'
import { type } from 'arktype'
import { NavigationNodeSchema } from '../components'

export const postCollectionsDocuments = os
  .route({
    method: 'POST',
    path: '/collections.documents',
    tags: ['Collections'],
    summary: 'Retrieve a collections document structure',
    description:
      'Returns the document structure of a collection as a tree of navigation nodes, representing the hierarchy of documents within the collection.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the collection.') }))
  .output(type({ 'data?': type(NavigationNodeSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
