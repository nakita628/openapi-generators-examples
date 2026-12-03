import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IndexDefinitionSchema,
  IndexNameSchema,
  IndexSchema,
  IndexesListSchema,
  PodTypeSchema,
} from '../components'

export const getIndexes = os
  .route({
    method: 'GET',
    path: '/indexes',
    tags: ['Index Operations'],
    summary: 'List indexes',
    description: 'This operation returns a list of your Pinecone indexes.',
    successDescription:
      'This operation returns a list of all the indexes that you have previously created, and which are associated with the given API key',
  })
  .output(IndexesListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexes = os
  .route({
    method: 'POST',
    path: '/indexes',
    tags: ['Index Operations'],
    summary: 'Create index',
    description:
      'This operation creates a Pinecone index. You can use it to specify the measure of similarity, the dimension of vectors to be stored in the index, the numbers of replicas to use, and more.',
    successStatus: 201,
    successDescription: 'The collection has been successfully created.',
  })
  .input(IndexDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexName = os
  .route({
    method: 'GET',
    path: '/indexes/{indexName}',
    tags: ['Index Operations'],
    summary: 'Describe index',
    description: 'Get a description of an index.',
    successDescription:
      'This operation returns a list of all the collections in your current project.',
  })
  .input(v.object({ indexName: IndexNameSchema }))
  .output(IndexSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexName = os
  .route({
    method: 'DELETE',
    path: '/indexes/{indexName}',
    tags: ['Index Operations'],
    summary: 'Delete Index',
    description: 'This operation deletes an existing index.',
    successStatus: 202,
    successDescription: 'The index has been successfully deleted.',
  })
  .input(v.object({ indexName: IndexNameSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesIndexName = os
  .route({
    method: 'PATCH',
    path: '/indexes/{indexName}',
    tags: ['Index Operations'],
    summary: 'Configure index',
    description: 'This operation specifies the pod type and number of replicas for an index.',
    successStatus: 201,
    successDescription: 'The index has been successfully updated.',
  })
  .input(
    v.object({
      indexName: IndexNameSchema,
      pod_type: v.optional(PodTypeSchema),
      replicas: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
            ),
            1,
          ),
          v.description('The desired number of replicas for the index.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
