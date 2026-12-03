import { os } from '@orpc/server'
import { type } from 'arktype'
import { CollectionCreationResultSchema } from '../components'

export const postCollections = os
  .route({
    method: 'POST',
    path: '/Collections',
    tags: ['Collection'],
    summary: 'Creates a new collection.',
    successDescription: 'Collection created.',
  })
  .input(
    type({
      'name?': type('string | null').describe('The name of the collection.'),
      'ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('Item Ids to add to the collection.'),
      ),
      'parentId?': type('string.uuid | null').describe(
        'Optional. Create the collection within a specific folder.',
      ),
      'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether or not to lock the new collection.'),
    }),
  )
  .output(CollectionCreationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsCollectionIdItems = os
  .route({
    method: 'POST',
    path: '/Collections/{collectionId}/Items',
    tags: ['Collection'],
    summary: 'Adds items to a collection.',
    successStatus: 204,
    successDescription: 'Items added to collection.',
  })
  .input(
    type({
      collectionId: type('string.uuid').describe('The collection id.'),
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]')
        .describe('Item ids, comma delimited.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionIdItems = os
  .route({
    method: 'DELETE',
    path: '/Collections/{collectionId}/Items',
    tags: ['Collection'],
    summary: 'Removes items from a collection.',
    successStatus: 204,
    successDescription: 'Items removed from collection.',
  })
  .input(
    type({
      collectionId: type('string.uuid').describe('The collection id.'),
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]')
        .describe('Item ids, comma delimited.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
