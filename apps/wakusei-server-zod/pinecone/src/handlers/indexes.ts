import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BackupListSchema,
  BackupModelSchema,
  CreateIndexForModelRequestSchema,
  CreateIndexRequestSchema,
  DeletionProtectionSchema,
  IndexListSchema,
  IndexModelSchema,
  IndexTagsSchema,
} from '../components'

export const getIndexes = os
  .route({
    method: 'GET',
    path: '/indexes',
    tags: ['Manage Indexes'],
    summary: 'List indexes',
    description: 'List all indexes in a project.',
    successDescription:
      'This operation returns a list of all the indexes that you have previously created, and which are associated with the given project',
  })
  .output(IndexListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexes = os
  .route({
    method: 'POST',
    path: '/indexes',
    tags: ['Manage Indexes'],
    summary: 'Create an index',
    description:
      'Create a Pinecone index. This is where you specify the measure of similarity, the dimension of vectors to be stored in the index, which cloud provider you would like to deploy with, and more.\n  \nFor guidance and examples, see [Create an index](https://docs.pinecone.io/guides/index-data/create-an-index).\n',
    successStatus: 201,
    successDescription: 'The index has been successfully created.',
  })
  .input(CreateIndexRequestSchema)
  .output(IndexModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexName = os
  .route({
    method: 'GET',
    path: '/indexes/{index_name}',
    tags: ['Manage Indexes'],
    summary: 'Describe an index',
    description: 'Get a description of an index.',
    successDescription: 'Configuration information and deployment status of the index.',
  })
  .input(z.object({ index_name: z.string() }))
  .output(IndexModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexesIndexName = os
  .route({
    method: 'DELETE',
    path: '/indexes/{index_name}',
    tags: ['Manage Indexes'],
    summary: 'Delete an index',
    description: 'Delete an existing index.',
    successStatus: 202,
    successDescription: 'The request to delete the index has been accepted.',
  })
  .input(z.object({ index_name: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIndexesIndexName = os
  .route({
    method: 'PATCH',
    path: '/indexes/{index_name}',
    tags: ['Manage Indexes'],
    summary: 'Configure an index',
    description:
      'Configure an existing index. For serverless indexes, you can configure index deletion protection, tags, and integrated inference embedding settings for the index. For pod-based indexes, you can configure the pod size, number of replicas, tags, and index deletion protection.\n\nIt is not possible to change the pod type of a pod-based index. However, you can create a collection from a pod-based index and then [create a new pod-based index with a different pod type](http://docs.pinecone.io/guides/indexes/pods/create-a-pod-based-index#create-a-pod-index-from-a-collection) from the collection. For guidance and examples, see [Configure an index](http://docs.pinecone.io/guides/indexes/pods/manage-pod-based-indexes).',
    successStatus: 202,
    successDescription:
      'The request to configure the index has been accepted. Check the  index status to see when the change has been applied.',
  })
  .input(
    z.object({
      index_name: z.string(),
      spec: z
        .object({
          pod: z.object({
            replicas: z
              .int32()
              .min(1)
              .default(1)
              .meta({
                description:
                  'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
              })
              .exactOptional(),
            pod_type: z
              .string()
              .default('p1.x1')
              .meta({
                description:
                  'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
              })
              .exactOptional(),
          }),
        })
        .exactOptional(),
      deletion_protection: DeletionProtectionSchema.exactOptional(),
      tags: IndexTagsSchema.exactOptional(),
      embed: z
        .object({
          model: z
            .string()
            .meta({
              description:
                'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
              examples: ['multilingual-e5-large'],
            })
            .exactOptional(),
          field_map: z
            .object({})
            .meta({
              description:
                'Identifies the name of the text field from your document model that will be embedded.',
              examples: [{ text: 'your-text-field' }],
            })
            .exactOptional(),
          read_parameters: z
            .object({})
            .meta({ description: 'The read parameters for the embedding model.' })
            .exactOptional(),
          write_parameters: z
            .object({})
            .meta({ description: 'The write parameters for the embedding model.' })
            .exactOptional(),
        })
        .meta({
          description:
            'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
          examples: [
            {
              field_map: { text: 'your-text-field' },
              model: 'multilingual-e5-large',
              read_parameters: { input_type: 'query', truncate: 'NONE' },
              write_parameters: { input_type: 'passage' },
            },
          ],
        })
        .exactOptional(),
    }),
  )
  .output(IndexModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexesIndexNameBackups = os
  .route({
    method: 'GET',
    path: '/indexes/{index_name}/backups',
    tags: ['Manage Indexes'],
    summary: 'List backups for an index',
    description: 'List all backups for an index.',
    successDescription:
      'This operation returns a list of all the backups that you have previously created, and which are associated with the given index.',
  })
  .input(
    z.object({
      index_name: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      paginationToken: z.string().exactOptional(),
    }),
  )
  .output(BackupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesIndexNameBackups = os
  .route({
    method: 'POST',
    path: '/indexes/{index_name}/backups',
    tags: ['Manage Indexes'],
    summary: 'Create a backup of an index',
    description: 'Create a backup of an index.\n',
    successStatus: 201,
    successDescription: 'The backup has been successfully created.',
  })
  .input(
    z.object({
      index_name: z.string(),
      name: z.string().meta({ description: 'The name of the backup.' }).exactOptional(),
      description: z.string().meta({ description: 'A description of the backup.' }).exactOptional(),
    }),
  )
  .output(BackupModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexesCreateForModel = os
  .route({
    method: 'POST',
    path: '/indexes/create-for-model',
    tags: ['Manage Indexes'],
    summary: 'Create an index with integrated embedding',
    description:
      'Create an index with integrated embedding.\n\nWith this type of index, you provide source text, and Pinecone uses a [hosted embedding model](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) to convert the text automatically during [upsert](https://docs.pinecone.io/reference/api/2025-01/data-plane/upsert_records) and [search](https://docs.pinecone.io/reference/api/2025-01/data-plane/search_records).\n\nFor guidance and examples, see [Create an index](https://docs.pinecone.io/guides/index-data/create-an-index#integrated-embedding).',
    successStatus: 201,
    successDescription: 'The index has successfully been created for the embedding model.',
  })
  .input(CreateIndexForModelRequestSchema)
  .output(IndexModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
