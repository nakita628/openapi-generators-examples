import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BackupListSchema,
  BackupModelSchema,
  CollectionListSchema,
  CollectionModelSchema,
  CreateCollectionRequestSchema,
  CreateIndexForModelRequestSchema,
  CreateIndexFromBackupResponseSchema,
  CreateIndexRequestSchema,
  DeletionProtectionSchema,
  IndexListSchema,
  IndexModelSchema,
  IndexTagsSchema,
  RestoreJobListSchema,
  RestoreJobModelSchema,
} from './components'

export const contract = {
  getIndexes: oc
    .route({
      method: 'GET',
      path: '/indexes',
      tags: ['Manage Indexes'],
      summary: 'List indexes',
      description: 'List all indexes in a project.',
      successDescription:
        'This operation returns a list of all the indexes that you have previously created, and which are associated with the given project',
    })
    .output(IndexListSchema),
  postIndexes: oc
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
    .output(IndexModelSchema),
  getIndexesIndexName: oc
    .route({
      method: 'GET',
      path: '/indexes/{index_name}',
      tags: ['Manage Indexes'],
      summary: 'Describe an index',
      description: 'Get a description of an index.',
      successDescription: 'Configuration information and deployment status of the index.',
    })
    .input(v.object({ index_name: v.string() }))
    .output(IndexModelSchema),
  deleteIndexesIndexName: oc
    .route({
      method: 'DELETE',
      path: '/indexes/{index_name}',
      tags: ['Manage Indexes'],
      summary: 'Delete an index',
      description: 'Delete an existing index.',
      successStatus: 202,
      successDescription: 'The request to delete the index has been accepted.',
    })
    .input(v.object({ index_name: v.string() })),
  patchIndexesIndexName: oc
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
      v.object({
        index_name: v.string(),
        spec: v.optional(
          v.object({
            pod: v.object({
              replicas: v.pipe(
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
                v.description(
                  'The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change.',
                ),
              ),
              pod_type: v.pipe(
                v.optional(v.string(), 'p1.x1'),
                v.description(
                  'The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`.',
                ),
              ),
            }),
          }),
        ),
        deletion_protection: v.optional(DeletionProtectionSchema),
        tags: v.optional(IndexTagsSchema),
        embed: v.optional(
          v.pipe(
            v.partial(
              v.object({
                model: v.pipe(
                  v.string(),
                  v.description(
                    'The name of the embedding model to use with the index. The index dimension and model dimension must match, and the index similarity metric must be supported by the model. The index embedding model cannot be changed once set.',
                  ),
                  v.metadata({ examples: ['multilingual-e5-large'] }),
                ),
                field_map: v.pipe(
                  v.object({}),
                  v.description(
                    'Identifies the name of the text field from your document model that will be embedded.',
                  ),
                  v.metadata({ examples: [{ text: 'your-text-field' }] }),
                ),
                read_parameters: v.pipe(
                  v.object({}),
                  v.description('The read parameters for the embedding model.'),
                ),
                write_parameters: v.pipe(
                  v.object({}),
                  v.description('The write parameters for the embedding model.'),
                ),
              }),
            ),
            v.description(
              'Configure the integrated inference embedding settings for this index.\n\nYou can convert an existing index to an integrated index by specifying the embedding model and field_map. The index vector type and dimension must match the model vector type and dimension, and the index similarity metric must be supported by the model. Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details.\n\nYou can later change the embedding configuration to update the field map, read parameters, or write parameters. Once set, the model cannot be changed.',
            ),
            v.metadata({
              examples: [
                {
                  field_map: { text: 'your-text-field' },
                  model: 'multilingual-e5-large',
                  read_parameters: { input_type: 'query', truncate: 'NONE' },
                  write_parameters: { input_type: 'passage' },
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(IndexModelSchema),
  getIndexesIndexNameBackups: oc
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
      v.object({
        index_name: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        paginationToken: v.optional(v.string()),
      }),
    )
    .output(BackupListSchema),
  postIndexesIndexNameBackups: oc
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
      v.object({
        index_name: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the backup.'))),
        description: v.optional(v.pipe(v.string(), v.description('A description of the backup.'))),
      }),
    )
    .output(BackupModelSchema),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Manage Indexes'],
      summary: 'List collections',
      description:
        'List all collections in a project.\nServerless indexes do not support collections.\n',
      successDescription: 'List all the collections in your current project.',
    })
    .output(CollectionListSchema),
  postCollections: oc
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
    .output(CollectionModelSchema),
  postIndexesCreateForModel: oc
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
    .output(IndexModelSchema),
  getBackups: oc
    .route({
      method: 'GET',
      path: '/backups',
      tags: ['Manage Indexes'],
      summary: 'List backups for all indexes in a project',
      description: 'List all backups for a project.',
      successDescription:
        'This operation returns a list of all the backups for the given index that you have previously created.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        paginationToken: v.optional(v.string()),
      }),
    )
    .output(BackupListSchema),
  getBackupsBackupId: oc
    .route({
      method: 'GET',
      path: '/backups/{backup_id}',
      tags: ['Manage Indexes'],
      summary: 'Describe a backup',
      description: 'Get a description of a backup.',
      successDescription: 'Configuration information and deployment status of the backup.',
    })
    .input(v.object({ backup_id: v.string() }))
    .output(BackupModelSchema),
  deleteBackupsBackupId: oc
    .route({
      method: 'DELETE',
      path: '/backups/{backup_id}',
      tags: ['Manage Indexes'],
      summary: 'Delete a backup',
      description: 'Delete a backup.',
      successStatus: 202,
      successDescription: 'The request to delete the backup has been accepted.',
    })
    .input(v.object({ backup_id: v.string() })),
  postBackupsBackupIdCreateIndex: oc
    .route({
      method: 'POST',
      path: '/backups/{backup_id}/create-index',
      tags: ['Manage Indexes'],
      summary: 'Create an index from a backup',
      description: 'Create an index from a backup.',
      successStatus: 202,
      successDescription: 'The request to create the index has been accepted.',
    })
    .input(
      v.object({
        backup_id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
          v.description(
            "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
          ),
          v.metadata({ examples: ['example-index'] }),
        ),
        tags: v.optional(IndexTagsSchema),
        deletion_protection: v.optional(DeletionProtectionSchema),
      }),
    )
    .output(CreateIndexFromBackupResponseSchema),
  getRestoreJobs: oc
    .route({
      method: 'GET',
      path: '/restore-jobs',
      tags: ['Manage Indexes'],
      summary: 'List restore jobs',
      description: 'List all restore jobs for a project.',
      successDescription:
        'This operation returns a list of all the restore jobs that you have previously created.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        paginationToken: v.optional(v.string()),
      }),
    )
    .output(RestoreJobListSchema),
  getRestoreJobsJobId: oc
    .route({
      method: 'GET',
      path: '/restore-jobs/{job_id}',
      tags: ['Manage Indexes'],
      summary: 'Describe a restore job',
      description: 'Get a description of a restore job.',
      successDescription: 'Configuration information and deployment status of the restore job.',
    })
    .input(v.object({ job_id: v.string() }))
    .output(RestoreJobModelSchema),
  getCollectionsCollectionName: oc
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
    .output(CollectionModelSchema),
  deleteCollectionsCollectionName: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection_name}',
      tags: ['Manage Indexes'],
      summary: 'Delete a collection',
      description:
        'Delete an existing collection.\nServerless indexes do not support collections.\n',
      successStatus: 202,
      successDescription: 'The collection has been successfully deleted.',
    })
    .input(v.object({ collection_name: v.string() })),
}
