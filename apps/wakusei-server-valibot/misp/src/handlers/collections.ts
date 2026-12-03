import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BaseCollectionSchema,
  CollectionAddEditSchema,
  CollectionDescriptionSchema,
  CollectionFullNoElementsSchema,
  CollectionFullSchema,
  CollectionIdSchema,
  CollectionTypeSchema,
  DistributionLevelIdSchema,
  ModelIdSchema,
  SharingGroupIdSchema,
  UUIDSchema,
} from '../components'

export const postCollectionsAdd = os
  .route({
    method: 'POST',
    path: '/collections/add',
    tags: ['Collections'],
    summary: 'Add a collection',
    successDescription: 'A collection',
  })
  .input(v.intersect([v.partial(v.object({ uuid: UUIDSchema })), BaseCollectionSchema]))
  .output(v.partial(v.object({ Collection: CollectionAddEditSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsEditCollectionId = os
  .route({
    method: 'POST',
    path: '/collections/edit/{collectionId}',
    tags: ['Collections'],
    summary: 'Edit a collection',
    successDescription: 'A collection',
  })
  .input(
    v.object({
      collectionId: v.union([CollectionIdSchema, UUIDSchema]),
      type: v.optional(CollectionTypeSchema),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(191)),
          v.metadata({ examples: ['APT Campaign Collection'] }),
        ),
      ),
      description: v.optional(CollectionDescriptionSchema),
      distribution: v.optional(DistributionLevelIdSchema),
      sharing_group_id: v.optional(SharingGroupIdSchema),
    }),
  )
  .output(v.partial(v.object({ Collection: CollectionAddEditSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsDeleteCollectionId = os
  .route({
    method: 'DELETE',
    path: '/collections/delete/{collectionId}',
    tags: ['Collections'],
    summary: 'Delete a collection',
    successDescription: 'Delete collection response',
  })
  .input(v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Collection deleted.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/collections/delete/1'] })),
        id: ModelIdSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsViewCollectionId = os
  .route({
    method: 'GET',
    path: '/collections/view/{collectionId}',
    tags: ['Collections'],
    summary: 'View a collection by ID',
    successDescription: 'A collection',
  })
  .input(v.object({ collectionId: v.union([CollectionIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ Collection: CollectionFullSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollectionsIndexFilter = os
  .route({
    method: 'POST',
    path: '/collections/index/{filter}',
    tags: ['Collections'],
    summary: 'Get a list of collections with optional filtering',
    successDescription: 'A list of collections',
  })
  .input(
    v.object({
      filter: v.picklist(['my_collections', 'org_collections']),
      'Collection.uuid': v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.metadata({ examples: ['c99506a6-%'] })),
      ),
      'Collection.type': v.optional(v.pipe(v.string(), v.metadata({ examples: ['campaign%'] }))),
      'Collection.name': v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(191)),
          v.metadata({ examples: ['APT Campaign%'] }),
        ),
      ),
    }),
  )
  .output(v.array(v.partial(v.object({ Collection: CollectionFullNoElementsSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
