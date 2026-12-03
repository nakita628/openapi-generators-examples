import * as v from 'valibot'

export const AddFirebaseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request used to link a Google Cloud Storage bucket to a Firebase project.'),
)

export type AddFirebaseRequestSchema = v.InferOutput<typeof AddFirebaseRequestSchema>

export const BucketSchema = v.pipe(
  v.partial(v.object({ name: v.pipe(v.string(), v.description('Resource name of the bucket.')) })),
  v.description('A storage bucket and its relation to a parent Firebase project.'),
)

export type BucketSchema = v.InferOutput<typeof BucketSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type EmptySchema = v.InferOutput<typeof EmptySchema>

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The time the LRO was created.')),
        lastUpdateTime: v.pipe(v.string(), v.description('The time the LRO was last updated.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'PENDING',
            'CREATING_TEMP_BUCKET',
            'TRANSFERRING_TO_TEMP',
            'DELETING_SOURCE_BUCKET',
            'CREATING_DESTINATION_BUCKET',
            'TRANSFERRING_TO_DESTINATION',
            'DELETING_TEMP_BUCKET',
            'SUCCEEDED',
            'FAILED',
            'ROLLING_BACK',
            'ROLLED_BACK',
          ]),
          v.description('The current state of the migration.'),
        ),
      }),
    ),
    v.description('Metadata for MigrateLocationDestructively LRO.'),
  )

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  v.InferOutput<
    typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema
  >

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(v.string(), v.description('The time the LRO was created.')),
        lastUpdateTime: v.pipe(v.string(), v.description('The time the LRO was last updated.')),
        state: v.pipe(
          v.picklist([
            'STATE_UNSPECIFIED',
            'PENDING',
            'CREATING_TEMP_BUCKET',
            'TRANSFERRING_TO_TEMP',
            'DELETING_SOURCE_BUCKET',
            'CREATING_DESTINATION_BUCKET',
            'TRANSFERRING_TO_DESTINATION',
            'DELETING_TEMP_BUCKET',
            'SUCCEEDED',
            'FAILED',
            'ROLLING_BACK',
            'ROLLED_BACK',
          ]),
          v.description('The current state of the migration.'),
        ),
      }),
    ),
    v.description('Metadata for MigrateLocationDestructively LRO.'),
  )

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  v.InferOutput<
    typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema
  >

export const ListBucketsResponseSchema = v.pipe(
  v.partial(
    v.object({
      buckets: v.pipe(v.array(BucketSchema), v.description('The list of linked buckets.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
    }),
  ),
  v.description('The response returned by `ListBuckets`.'),
)

export type ListBucketsResponseSchema = v.InferOutput<typeof ListBucketsResponseSchema>

export const RemoveFirebaseRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
  ),
)

export type RemoveFirebaseRequestSchema = v.InferOutput<typeof RemoveFirebaseRequestSchema>
