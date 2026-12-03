import * as z from 'zod'

export const AddFirebaseRequestSchema = z
  .object({})
  .meta({
    description: 'The request used to link a Google Cloud Storage bucket to a Firebase project.',
  })

export type AddFirebaseRequestSchema = z.infer<typeof AddFirebaseRequestSchema>

export const BucketSchema = z
  .object({
    name: z.string().meta({ description: 'Resource name of the bucket.' }).exactOptional(),
  })
  .meta({ description: 'A storage bucket and its relation to a parent Firebase project.' })

export type BucketSchema = z.infer<typeof BucketSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type EmptySchema = z.infer<typeof EmptySchema>

export const GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'The time the LRO was created.' }).exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({ description: 'The time the LRO was last updated.' })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'The current state of the migration.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for MigrateLocationDestructively LRO.' })

export type GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema =
  z.infer<typeof GoogleFirebaseStorageControlplaneV1alphaMigrateLocationDestructivelyMetadataSchema>

export const GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema = z
  .object({
    createTime: z.string().meta({ description: 'The time the LRO was created.' }).exactOptional(),
    lastUpdateTime: z
      .string()
      .meta({ description: 'The time the LRO was last updated.' })
      .exactOptional(),
    state: z
      .enum([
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
      ])
      .meta({ description: 'The current state of the migration.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for MigrateLocationDestructively LRO.' })

export type GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema =
  z.infer<typeof GoogleFirebaseStorageControlplaneV1betaMigrateLocationDestructivelyMetadataSchema>

export const ListBucketsResponseSchema = z
  .object({
    buckets: z
      .array(BucketSchema)
      .meta({ description: 'The list of linked buckets.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response returned by `ListBuckets`.' })

export type ListBucketsResponseSchema = z.infer<typeof ListBucketsResponseSchema>

export const RemoveFirebaseRequestSchema = z
  .object({})
  .meta({
    description:
      'The request used to unlink a Google Cloud Storage bucket from a Firebase project.',
  })

export type RemoveFirebaseRequestSchema = z.infer<typeof RemoveFirebaseRequestSchema>
