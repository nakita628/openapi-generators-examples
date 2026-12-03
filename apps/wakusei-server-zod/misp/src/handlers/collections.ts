import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.intersection(z.object({ uuid: UUIDSchema.exactOptional() }), BaseCollectionSchema))
  .output(z.object({ Collection: CollectionAddEditSchema.exactOptional() }))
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
    z.object({
      collectionId: z.union([CollectionIdSchema, UUIDSchema]),
      type: CollectionTypeSchema.exactOptional(),
      name: z
        .string()
        .max(191)
        .meta({ examples: ['APT Campaign Collection'] })
        .exactOptional(),
      description: CollectionDescriptionSchema.exactOptional(),
      distribution: DistributionLevelIdSchema.exactOptional(),
      sharing_group_id: SharingGroupIdSchema.exactOptional(),
    }),
  )
  .output(z.object({ Collection: CollectionAddEditSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsDeleteCollectionId = os
  .route({
    method: 'DELETE',
    path: '/collections/delete/{collectionId}',
    tags: ['Collections'],
    summary: 'Delete a collection',
    successDescription: 'Delete collection response',
  })
  .input(z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Collection deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Collection deleted.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/collections/delete/1'] })
        .exactOptional(),
      id: ModelIdSchema.exactOptional(),
    }),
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
  .input(z.object({ collectionId: z.union([CollectionIdSchema, UUIDSchema]) }))
  .output(z.object({ Collection: CollectionFullSchema.exactOptional() }))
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
    z.object({
      filter: z.enum(['my_collections', 'org_collections']),
      'Collection.uuid': z
        .string()
        .max(36)
        .meta({ examples: ['c99506a6-%'] })
        .exactOptional(),
      'Collection.type': z
        .string()
        .meta({ examples: ['campaign%'] })
        .exactOptional(),
      'Collection.name': z
        .string()
        .max(191)
        .meta({ examples: ['APT Campaign%'] })
        .exactOptional(),
    }),
  )
  .output(z.array(z.object({ Collection: CollectionFullNoElementsSchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
