import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionDefinitionSchema,
  CollectionNameSchema,
  CollectionSchema,
  CollectionsListSchema,
} from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Index Operations'],
    summary: 'List collections',
    description: 'This operation returns a list of your Pinecone collections.',
    successDescription:
      'This operation returns a list of all the collections in your current project.',
  })
  .output(CollectionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollections = os
  .route({
    method: 'POST',
    path: '/collections',
    tags: ['Index Operations'],
    summary: 'Create collection',
    description: 'This operation creates a Pinecone collection.',
    successStatus: 201,
    successDescription: 'The collection has been successfully created.',
  })
  .input(CollectionDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionName = os
  .route({
    method: 'GET',
    path: '/collections/{collectionName}',
    tags: ['Index Operations'],
    summary: 'Describe collection',
    description: 'Get a description of a collection.',
    successDescription:
      'This operation returns a list of all the collections in your current project.',
  })
  .input(v.object({ collectionName: CollectionNameSchema }))
  .output(CollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionName = os
  .route({
    method: 'DELETE',
    path: '/collections/{collectionName}',
    tags: ['Index Operations'],
    summary: 'Delete Collection',
    description: 'This operation deletes an existing collection.',
    successStatus: 202,
    successDescription: 'The collection has been successfully deleted.',
  })
  .input(v.object({ collectionName: CollectionNameSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
