import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z
        .string()
        .nullable()
        .meta({ description: 'The name of the collection.' })
        .exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'Item Ids to add to the collection.' }),
        )
        .exactOptional(),
      parentId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Create the collection within a specific folder.' })
        .exactOptional(),
      isLocked: z
        .stringbool()
        .default(false)
        .meta({ description: 'Whether or not to lock the new collection.' })
        .exactOptional(),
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
    z.object({
      collectionId: z.uuid().meta({ description: 'The collection id.' }),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .meta({ description: 'Item ids, comma delimited.' }),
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
    z.object({
      collectionId: z.uuid().meta({ description: 'The collection id.' }),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .meta({ description: 'Item ids, comma delimited.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
