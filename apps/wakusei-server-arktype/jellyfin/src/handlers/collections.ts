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
      'name?': type('string'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'parentId?': type('string.uuid'),
      'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      collectionId: type('string.uuid'),
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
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
      collectionId: type('string.uuid'),
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
