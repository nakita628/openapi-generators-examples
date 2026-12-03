import { Schema } from 'effect'

export const AddFirebaseRequestSchema = Schema.Struct({}).annotate({
  description: 'The request used to link a Google Cloud Storage bucket to a Firebase project.',
})

export type AddFirebaseRequestSchema = Schema.Schema.Type<typeof AddFirebaseRequestSchema>

export const BucketSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Resource name of the bucket.' })),
}).annotate({ description: 'A storage bucket and its relation to a parent Firebase project.' })

export type BucketSchema = Schema.Schema.Type<typeof BucketSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type EmptySchema = Schema.Schema.Type<typeof EmptySchema>

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  Schema.Struct({
    createTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the LRO was created.' }),
    ),
    lastUpdateTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the LRO was last updated.' }),
    ),
    state: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The current state of the migration.' }),
    ),
  }).annotate({ description: 'Metadata for MigrateLocationDestructively LRO.' })

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  Schema.Schema.Type<
    typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema
  >

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  Schema.Struct({
    createTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the LRO was created.' }),
    ),
    lastUpdateTime: Schema.optionalKey(
      Schema.String.annotate({ description: 'The time the LRO was last updated.' }),
    ),
    state: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'The current state of the migration.' }),
    ),
  }).annotate({ description: 'Metadata for MigrateLocationDestructively LRO.' })

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  Schema.Schema.Type<
    typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema
  >

export const ListBucketsResponseSchema = Schema.Struct({
  buckets: Schema.optionalKey(
    Schema.Array(BucketSchema).annotate({ description: 'The list of linked buckets.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
}).annotate({ description: 'The response returned by `ListBuckets`.' })

export type ListBucketsResponseSchema = Schema.Schema.Type<typeof ListBucketsResponseSchema>

export const RemoveFirebaseRequestSchema = Schema.Struct({}).annotate({
  description: 'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
})

export type RemoveFirebaseRequestSchema = Schema.Schema.Type<typeof RemoveFirebaseRequestSchema>
