import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionListSchema,
  CollectionModelSchema,
  CreateCollectionRequestSchema,
} from '../components'

export const getCollections = os
  .route({
    method: 'GET',
    path: '/collections',
    tags: ['Manage Indexes'],
    summary: 'List collections',
    description:
      'List all collections in a project.\nServerless indexes do not support collections.\n',
    successDescription: 'List all the collections in your current project.',
  })
  .output(CollectionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollections = os
  .route({
    method: 'POST',
    path: '/collections',
    tags: ['Manage Indexes'],
    summary: 'Create a collection',
    description:
      'Create a Pinecone collection.\n  \nServerless indexes do not support collections.\n',
    successStatus: 201,
    successDescription: 'The collection has been successfully created.',
  })
  .input(CreateCollectionRequestSchema)
  .output(CollectionModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollectionsCollectionName = os
  .route({
    method: 'GET',
    path: '/collections/{collection_name}',
    tags: ['Manage Indexes'],
    summary: 'Describe a collection',
    description:
      'Get a description of a collection.\nServerless indexes do not support collections.\n',
    successDescription: 'Configuration information and status of the collection.',
  })
  .input(v.object({ collection_name: v.string() }))
  .output(CollectionModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollectionsCollectionName = os
  .route({
    method: 'DELETE',
    path: '/collections/{collection_name}',
    tags: ['Manage Indexes'],
    summary: 'Delete a collection',
    description: 'Delete an existing collection.\nServerless indexes do not support collections.\n',
    successStatus: 202,
    successDescription: 'The collection has been successfully deleted.',
  })
  .input(v.object({ collection_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
