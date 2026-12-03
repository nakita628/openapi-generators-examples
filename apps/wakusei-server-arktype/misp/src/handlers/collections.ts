import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type(type({ 'uuid?': UUIDSchema })).and(BaseCollectionSchema))
  .output(type({ 'Collection?': CollectionAddEditSchema }))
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
    type({
      collectionId: type(CollectionIdSchema).or(UUIDSchema),
      'type?': CollectionTypeSchema,
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
      ),
      'description?': CollectionDescriptionSchema,
      'distribution?': DistributionLevelIdSchema,
      'sharing_group_id?': SharingGroupIdSchema,
    }),
  )
  .output(type({ 'Collection?': CollectionAddEditSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsDeleteCollectionId = os
  .route({
    method: 'DELETE',
    path: '/collections/delete/{collectionId}',
    tags: ['Collections'],
    summary: 'Delete a collection',
    successDescription: 'Delete collection response',
  })
  .input(type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
      'id?': ModelIdSchema,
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
  .input(type({ collectionId: type(CollectionIdSchema).or(UUIDSchema) }))
  .output(type({ 'Collection?': CollectionFullSchema }))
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
    type({
      filter: type("'my_collections' | 'org_collections'"),
      'Collection.uuid?': type('string').narrow(
        (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
      ),
      'Collection.type?': type('string'),
      'Collection.name?': type('string').narrow(
        (data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'),
      ),
    }),
  )
  .output(type(type({ 'Collection?': CollectionFullNoElementsSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
