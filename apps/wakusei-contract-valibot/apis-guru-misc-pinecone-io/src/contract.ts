import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CollectionDefinitionSchema,
  CollectionNameSchema,
  CollectionSchema,
  CollectionsListSchema,
  DeleteRequestSchema,
  DeleteResponseSchema,
  DescribeIndexStatsRequestSchema,
  DescribeIndexStatsResponseSchema,
  FetchRequestSchema,
  FetchResponseSchema,
  IndexDefinitionSchema,
  IndexNameSchema,
  IndexSchema,
  IndexesListSchema,
  PodTypeSchema,
  QueryRequestSchema,
  QueryResponseSchema,
  UpdateRequestSchema,
  UpdateResponseSchema,
  UpsertRequestSchema,
  UpsertResponseSchema,
} from './components'

export const contract = {
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Index Operations'],
      summary: 'List collections',
      description: 'This operation returns a list of your Pinecone collections.',
      successDescription:
        'This operation returns a list of all the collections in your current project.',
    })
    .output(CollectionsListSchema),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/collections',
      tags: ['Index Operations'],
      summary: 'Create collection',
      description: 'This operation creates a Pinecone collection.',
      successStatus: 201,
      successDescription: 'The collection has been successfully created.',
    })
    .input(CollectionDefinitionSchema),
  getCollectionsCollectionName: oc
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
    .output(CollectionSchema),
  deleteCollectionsCollectionName: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collectionName}',
      tags: ['Index Operations'],
      summary: 'Delete Collection',
      description: 'This operation deletes an existing collection.',
      successStatus: 202,
      successDescription: 'The collection has been successfully deleted.',
    })
    .input(v.object({ collectionName: CollectionNameSchema })),
  postDescribeIndexStats: oc
    .route({
      method: 'POST',
      path: '/describe_index_stats',
      tags: ['Vector Operations'],
      summary: 'Describe Index Stats',
      description:
        "The `DescribeIndexStats` operation returns statistics about the index's contents, including the vector count per namespace and the number of dimensions.",
      successDescription: 'A successful response',
    })
    .input(DescribeIndexStatsRequestSchema)
    .output(DescribeIndexStatsResponseSchema),
  getIndexes: oc
    .route({
      method: 'GET',
      path: '/indexes',
      tags: ['Index Operations'],
      summary: 'List indexes',
      description: 'This operation returns a list of your Pinecone indexes.',
      successDescription:
        'This operation returns a list of all the indexes that you have previously created, and which are associated with the given API key',
    })
    .output(IndexesListSchema),
  postIndexes: oc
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
    .input(IndexDefinitionSchema),
  getIndexesIndexName: oc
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
    .output(IndexSchema),
  deleteIndexesIndexName: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{indexName}',
      tags: ['Index Operations'],
      summary: 'Delete Index',
      description: 'This operation deletes an existing index.',
      successStatus: 202,
      successDescription: 'The index has been successfully deleted.',
    })
    .input(v.object({ indexName: IndexNameSchema })),
  patchIndexesIndexName: oc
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
    ),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      tags: ['Vector Operations'],
      summary: 'Query',
      description:
        'The `Query` operation searches a namespace, using a query vector. It retrieves the ids of the most similar items in a namespace, along with their similarity scores.',
      successDescription: 'A successful response',
    })
    .input(QueryRequestSchema)
    .output(QueryResponseSchema),
  postVectorsDelete: oc
    .route({
      method: 'POST',
      path: '/vectors/delete',
      tags: ['Vector Operations'],
      summary: 'Delete',
      description:
        'The `Delete` operation deletes vectors, by id, from a single namespace. You can delete items by their id, from a single namespace.',
      successDescription: 'A successful response',
    })
    .input(DeleteRequestSchema)
    .output(DeleteResponseSchema),
  postVectorsFetch: oc
    .route({
      method: 'POST',
      path: '/vectors/fetch',
      tags: ['Vector Operations'],
      summary: 'Fetch',
      description:
        'The `Fetch` operation looks up and returns vectors, by ID, from a single namespace. The returned vectors include the vector data and/or metadata.',
      successDescription: 'A successful response',
    })
    .input(FetchRequestSchema)
    .output(FetchResponseSchema),
  postVectorsUpdate: oc
    .route({
      method: 'POST',
      path: '/vectors/update',
      tags: ['Vector Operations'],
      summary: 'Fetch',
      description:
        'The `Update` operation updates vector in a namespace. If a value is included, it will overwrite the previous value. If a set_metadata is included, the values of the fields specified in it will be added or overwrite the previous value.',
      successDescription: 'A successful response',
    })
    .input(UpdateRequestSchema)
    .output(UpdateResponseSchema),
  postVectorsUpsert: oc
    .route({
      method: 'POST',
      path: '/vectors/upsert',
      tags: ['Vector Operations'],
      summary: 'Upsert',
      description:
        'The Upsert operation writes vectors into a namespace. If a new value is upserted for an existing vector id, it will overwrite the previous value.',
      successDescription: 'A successful response',
    })
    .input(UpsertRequestSchema)
    .output(UpsertResponseSchema),
}
