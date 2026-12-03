import { type } from 'arktype'

export const AnnotationQueueStatusSchema = type("'PENDING' | 'COMPLETED'")

export type AnnotationQueueStatusSchema = typeof AnnotationQueueStatusSchema.infer

export const AnnotationQueueObjectTypeSchema = type("'TRACE' | 'OBSERVATION' | 'SESSION'")

export type AnnotationQueueObjectTypeSchema = typeof AnnotationQueueObjectTypeSchema.infer

export const AnnotationQueueSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  scoreConfigIds: 'string[]',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AnnotationQueueSchema = typeof AnnotationQueueSchema.infer

export const AnnotationQueueItemSchema = type({
  id: 'string',
  queueId: 'string',
  objectId: 'string',
  objectType: AnnotationQueueObjectTypeSchema,
  status: AnnotationQueueStatusSchema,
  'completedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AnnotationQueueItemSchema = typeof AnnotationQueueItemSchema.infer

export const UtilsMetaResponseSchema = type({
  page: type('number.integer').describe('current page number'),
  limit: type('number.integer').describe('number of items per page'),
  totalItems: type('number.integer').describe(
    'number of total items given the current filters/selection (if any)',
  ),
  totalPages: type('number.integer').describe('number of total pages given the current limit'),
})

export type UtilsMetaResponseSchema = typeof UtilsMetaResponseSchema.infer

export const PaginatedAnnotationQueuesSchema = type({
  data: type(AnnotationQueueSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedAnnotationQueuesSchema = typeof PaginatedAnnotationQueuesSchema.infer

export const PaginatedAnnotationQueueItemsSchema = type({
  data: type(AnnotationQueueItemSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedAnnotationQueueItemsSchema = typeof PaginatedAnnotationQueueItemsSchema.infer

export const CreateAnnotationQueueRequestSchema = type({
  name: 'string',
  'description?': 'string | null',
  scoreConfigIds: 'string[]',
})

export type CreateAnnotationQueueRequestSchema = typeof CreateAnnotationQueueRequestSchema.infer

export const CreateAnnotationQueueItemRequestSchema = type({
  objectId: 'string',
  objectType: AnnotationQueueObjectTypeSchema,
  'status?': type(AnnotationQueueStatusSchema)
    .or('null')
    .describe('Defaults to PENDING for new queue items'),
})

export type CreateAnnotationQueueItemRequestSchema =
  typeof CreateAnnotationQueueItemRequestSchema.infer

export const UpdateAnnotationQueueItemRequestSchema = type({
  'status?': type(AnnotationQueueStatusSchema).or('null'),
})

export type UpdateAnnotationQueueItemRequestSchema =
  typeof UpdateAnnotationQueueItemRequestSchema.infer

export const DeleteAnnotationQueueItemResponseSchema = type({
  success: 'boolean',
  message: 'string',
})

export type DeleteAnnotationQueueItemResponseSchema =
  typeof DeleteAnnotationQueueItemResponseSchema.infer

export const AnnotationQueueAssignmentRequestSchema = type({ userId: 'string' })

export type AnnotationQueueAssignmentRequestSchema =
  typeof AnnotationQueueAssignmentRequestSchema.infer

export const DeleteAnnotationQueueAssignmentResponseSchema = type({ success: 'boolean' })

export type DeleteAnnotationQueueAssignmentResponseSchema =
  typeof DeleteAnnotationQueueAssignmentResponseSchema.infer

export const CreateAnnotationQueueAssignmentResponseSchema = type({
  userId: 'string',
  queueId: 'string',
  projectId: 'string',
})

export type CreateAnnotationQueueAssignmentResponseSchema =
  typeof CreateAnnotationQueueAssignmentResponseSchema.infer

export const BlobStorageIntegrationTypeSchema = type(
  "'S3' | 'S3_COMPATIBLE' | 'AZURE_BLOB_STORAGE' | 'GOOGLE_CLOUD_STORAGE'",
)

export type BlobStorageIntegrationTypeSchema = typeof BlobStorageIntegrationTypeSchema.infer

export const BlobStorageIntegrationAuthTypeSchema = type("'ACCESS_KEYS' | 'ROLE_ARN'").describe(
  "How Langfuse authenticates to the bucket.\n- `ACCESS_KEYS`: stored access key ID and secret access key.\n- `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`, using a session limited to writing under the configured prefix. Requires an Enterprise plan and a deployment that configures a cross-account role; `crossAccountRoleArn` is not null when both apply.",
)

export type BlobStorageIntegrationAuthTypeSchema = typeof BlobStorageIntegrationAuthTypeSchema.infer

export const BlobStorageIntegrationFileTypeSchema = type(
  "'JSON' | 'CSV' | 'JSONL' | 'PARQUET'",
).describe(
  'File format for exported data. `PARQUET` is a columnar binary format encoded and compressed by the storage engine; gzip compression does not apply to it. Note that the model-price columns (`input_price`, `output_price`, `total_price`) are not included in Parquet observation exports.',
)

export type BlobStorageIntegrationFileTypeSchema = typeof BlobStorageIntegrationFileTypeSchema.infer

export const BlobStorageIntegrationFileTypeResponseSchema = type(
  "'JSON' | 'CSV' | 'JSONL' | 'PARQUET'",
).describe('File type reported for an existing integration.')

export type BlobStorageIntegrationFileTypeResponseSchema =
  typeof BlobStorageIntegrationFileTypeResponseSchema.infer

export const BlobStorageExportModeSchema = type(
  "'FULL_HISTORY' | 'FROM_TODAY' | 'FROM_CUSTOM_DATE'",
)

export type BlobStorageExportModeSchema = typeof BlobStorageExportModeSchema.infer

export const BlobStorageExportFrequencySchema = type(
  "'every_20_minutes' | 'hourly' | 'daily' | 'weekly'",
)

export type BlobStorageExportFrequencySchema = typeof BlobStorageExportFrequencySchema.infer

export const BlobStorageExportSourceSchema = type(
  "'LEGACY_TRACES_OBSERVATIONS' | 'OBSERVATIONS_V2' | 'LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS'",
).describe(
  'What data the integration exports.\n- `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted.\n- `OBSERVATIONS_V2`: same data model as the `/api/public/v2/observations` endpoint, plus scores. Columns are controlled by `exportFieldGroups`.\n- `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS`: both sets. Observation columns of both portions are controlled by `exportFieldGroups`.\n\n**Note:** which sources a deployment accepts depends on how far it has moved to the v4 data model. `OBSERVATIONS_V2` and the enriched-observations portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the enriched observations table, so they require a deployment that already populates it. `LEGACY_TRACES_OBSERVATIONS` and the legacy portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the legacy traces and observations tables, so they require a deployment that still populates those. A deployment part-way through the migration populates both and accepts every source. Selecting a source the deployment cannot serve is rejected with `400`, rather than exporting an empty result. See https://langfuse.com/docs/v4.',
)

export type BlobStorageExportSourceSchema = typeof BlobStorageExportSourceSchema.infer

export const BlobStorageExportFieldGroupSchema = type(
  "'core' | 'basic' | 'time' | 'io' | 'metadata' | 'model' | 'usage' | 'prompt' | 'metrics' | 'tools' | 'trace_context' | 'score_metadata' | 'score_provenance'",
).describe(
  'Field group selecting which columns are included in the export. Applies to all export sources.\n- Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations export.\n- Score groups (`score_` prefix) add optional columns to the scores export. The core score columns (`id`, `timestamp`, `trace_id`, `name`, `value`, …) are always exported and are not a selectable group; score groups add columns on top of them. `score_metadata` adds the score `metadata` column. `score_provenance` adds the references to where a score came from: `author_user_id`, `config_id`, `queue_id`, `evaluator_id`, `evaluation_rule_id`, `execution_trace_id`. Score groups are never selected by default.',
)

export type BlobStorageExportFieldGroupSchema = typeof BlobStorageExportFieldGroupSchema.infer

export const CreateBlobStorageIntegrationRequestSchema = type({
  projectId: type('string').describe(
    'ID of the project in which to configure the blob storage integration',
  ),
  type: BlobStorageIntegrationTypeSchema,
  bucketName: type('string').describe(
    'Name of the storage bucket. For AZURE_BLOB_STORAGE, must be a valid Azure container name (3-63 chars, lowercase letters, numbers, and hyphens only, must start and end with a letter or number, no consecutive hyphens). For GOOGLE_CLOUD_STORAGE with default credentials, the bucket must be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`.',
  ),
  'endpoint?': type('string | null').describe(
    'Custom endpoint URL (required for S3_COMPATIBLE type). Ignored for GOOGLE_CLOUD_STORAGE.',
  ),
  region: type('string').describe(
    'Storage region used by S3-compatible clients (AWS, GCS, Cloudflare R2, MinIO, Azure location IDs such as eastus, OCI). Leading and trailing whitespace is removed. The remaining value must be 1-63 letters, numbers, or hyphens, and cannot start or end with a hyphen. Examples: us-east-1, europe-west1, eastus, auto. Not used by GOOGLE_CLOUD_STORAGE; pass auto.',
  ),
  'authType?': type(BlobStorageIntegrationAuthTypeSchema)
    .or('null')
    .describe(
      'Authentication method. `ROLE_ARN` requires type `S3`, a concrete AWS region (not `auto`), and `roleArn`; `accessKeyId` and `secretAccessKey` must then be omitted, and `endpoint` and `forcePathStyle` are ignored. When omitted, `ROLE_ARN` applies to type `S3` if the request sends `roleArn` or the integration already uses `ROLE_ARN`, unless the request sends `accessKeyId` or `secretAccessKey`; otherwise `ACCESS_KEYS` applies.\n\nThe external ID is generated on the first save that uses `ROLE_ARN` and stays the same afterwards. That save stores the integration with `enabled: false`, because the trust policy cannot reference the new ID yet. Add the trust policy for `crossAccountRoleArn` with the returned `externalId` to your role, then update the integration with `enabled: true`.',
    ),
  'roleArn?': type('string | null').describe(
    'ARN of the IAM role in your AWS account that Langfuse assumes when `authType` is `ROLE_ARN`, e.g. `arn:aws:iam::123456789012:role/langfuse-export`. When omitted on update, the stored role ARN is kept.',
  ),
  'accessKeyId?': type('string | null').describe(
    'Access key ID for authentication. Not used for GOOGLE_CLOUD_STORAGE or when `authType` is `ROLE_ARN`.',
  ),
  'secretAccessKey?': type('string | null').describe(
    "Secret access key for authentication (will be encrypted when stored). When omitted on update, the stored secret is kept, unless the type changes between GOOGLE_CLOUD_STORAGE and another type.\n\nFor GOOGLE_CLOUD_STORAGE, a GCP service account JSON key. On self-hosted deployments, pass `__GCS_DEFAULT_CREDENTIALS__` instead to use the deployment's Application Default Credentials; the bucket must then be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`. Default credentials are not available on Langfuse Cloud.",
  ),
  'prefix?': type('string | null').describe(
    'Path prefix for exported files (must end with forward slash if provided)',
  ),
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: type('boolean').describe('Whether the integration is active'),
  forcePathStyle: type('boolean').describe('Use path-style URLs for S3 requests'),
  fileType: BlobStorageIntegrationFileTypeSchema,
  exportMode: BlobStorageExportModeSchema,
  'exportStartDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Custom start date for exports (required when exportMode is FROM_CUSTOM_DATE). Must not be in the future (27 h tolerance for timezone differences).',
    ),
  'compressed?': type('boolean | null').describe(
    'Enable gzip compression for exported files (.csv.gz, .json.gz, .jsonl.gz). Defaults to true.',
  ),
  'exportSource?': type(BlobStorageExportSourceSchema)
    .or('null')
    .describe(
      'Data to export. When omitted on update, the existing value is preserved. When omitted on create, the default is `OBSERVATIONS_V2` on Langfuse Cloud, and on self-hosted deployments `LEGACY_TRACES_OBSERVATIONS` — or `OBSERVATIONS_V2` where the deployment no longer populates the legacy tables. The default is never a source the deployment cannot serve. Required when `exportFieldGroups` is provided.\n\n**Cloud-only project deprecation gate (effective 2026-05-20):** For projects created on or after 2026-05-20 on Langfuse Cloud, `LEGACY_TRACES_OBSERVATIONS` and `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` for all new integrations. Self-hosted deployments are unaffected.\n\n**Cloud-only integration deprecation gate (effective 2026-06-22):** On Langfuse Cloud, legacy export sources are only accepted for blob storage integrations created before 2026-06-22, regardless of project age. Requests that would create a new integration with `LEGACY_TRACES_OBSERVATIONS` or `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` instead. Self-hosted deployments are unaffected.',
    ),
  'exportFieldGroups?': type(type(BlobStorageExportFieldGroupSchema).array())
    .or('null')
    .describe(
      'Field groups to include in each exported observation and score row. Applies to all export sources; must include the observation `core` group if provided. Core score columns are always exported; score groups add columns on top. When omitted on create, all observation groups are selected and no score groups. When omitted on update, the existing value is preserved.\n\n`exportFieldGroups` requires `exportSource` to be provided in the same request.',
    ),
})

export type CreateBlobStorageIntegrationRequestSchema =
  typeof CreateBlobStorageIntegrationRequestSchema.infer

export const BlobStorageIntegrationResponseSchema = type({
  id: 'string',
  projectId: 'string',
  type: BlobStorageIntegrationTypeSchema,
  bucketName: 'string',
  endpoint: 'string | null',
  region: 'string',
  authType: BlobStorageIntegrationAuthTypeSchema,
  accessKeyId: 'string | null',
  roleArn: type('string | null').describe(
    'IAM role Langfuse assumes. May be set while `authType` is `ACCESS_KEYS` if the integration used `ROLE_ARN` before.',
  ),
  externalId: type('string | null').describe(
    "External ID Langfuse passes when assuming `roleArn`. Require it in the role's trust policy with an `sts:ExternalId` condition. Null until the integration first uses `ROLE_ARN`.",
  ),
  crossAccountRoleArn: type('string | null').describe(
    'Langfuse role that must be trusted by `roleArn`. Null when the deployment does not support IAM role auth or the organization is not on an Enterprise plan.',
  ),
  prefix: 'string',
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: 'boolean',
  forcePathStyle: 'boolean',
  fileType: BlobStorageIntegrationFileTypeResponseSchema,
  exportMode: BlobStorageExportModeSchema,
  exportStartDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  compressed: 'boolean',
  exportSource: BlobStorageExportSourceSchema,
  exportFieldGroups: type(type(BlobStorageExportFieldGroupSchema).array())
    .or('null')
    .describe(
      'Field groups included in each exported observation and score row. An empty list is treated as all observation groups and no score groups during export. Core score columns are always exported.',
    ),
  nextSyncAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  lastSyncAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  lastError: 'string | null',
  lastErrorAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type BlobStorageIntegrationResponseSchema = typeof BlobStorageIntegrationResponseSchema.infer

export const BlobStorageIntegrationsResponseSchema = type({
  data: type(BlobStorageIntegrationResponseSchema).array(),
})

export type BlobStorageIntegrationsResponseSchema =
  typeof BlobStorageIntegrationsResponseSchema.infer

export const BlobStorageSyncStatusSchema = type(
  "'idle' | 'running' | 'queued' | 'up_to_date' | 'disabled' | 'error'",
).describe(
  'Sync status of the blob storage integration:\n- `disabled` — integration is not enabled\n- `error` — last export failed (see `lastError` for details)\n- `running` — an export job is currently being processed\n- `queued` — next export is overdue (`nextSyncAt` is in the past) and waiting to be picked up by the worker\n- `idle` — enabled but has never exported yet and no export is queued\n- `up_to_date` — all available data has been exported; next export is scheduled for the future\n\n**ETL usage**: poll this endpoint and check for `up_to_date` status. Compare `lastSyncAt` against your\nETL bookmark to determine if new data is available. Note that exports run with a 20-minute lag buffer,\nso `lastSyncAt` will always be at least 20 minutes behind real-time.',
)

export type BlobStorageSyncStatusSchema = typeof BlobStorageSyncStatusSchema.infer

export const BlobStorageIntegrationStatusResponseSchema = type({
  id: 'string',
  projectId: 'string',
  syncStatus: BlobStorageSyncStatusSchema,
  enabled: 'boolean',
  lastSyncAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'End of the last successfully exported time window. Compare against your ETL bookmark to determine if new data is available. Null if the integration has never synced.',
    ),
  nextSyncAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the next export is scheduled. Null if no sync has occurred yet.'),
  lastError: type('string | null').describe(
    'Raw error message from the storage provider (S3/Azure/GCS) if the last export failed. Cleared on successful export.',
  ),
  lastErrorAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the last error occurred. Cleared on successful export.'),
})

export type BlobStorageIntegrationStatusResponseSchema =
  typeof BlobStorageIntegrationStatusResponseSchema.infer

export const BlobStorageIntegrationDeletionResponseSchema = type({ message: 'string' })

export type BlobStorageIntegrationDeletionResponseSchema =
  typeof BlobStorageIntegrationDeletionResponseSchema.infer

export const CreateCommentRequestSchema = type({
  projectId: type('string').describe('The id of the project to attach the comment to.'),
  objectType: type('string').describe(
    'The type of the object to attach the comment to (trace, observation, session, prompt).',
  ),
  objectId: type('string').describe(
    'The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown.',
  ),
  content: type('string').describe(
    'The content of the comment. May include markdown. Currently limited to 5000 characters.',
  ),
  'authorUserId?': type('string | null').describe(
    'The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown.',
  ),
})

export type CreateCommentRequestSchema = typeof CreateCommentRequestSchema.infer

export const CreateCommentResponseSchema = type({
  id: type('string').describe('The id of the created object in Langfuse'),
})

export type CreateCommentResponseSchema = typeof CreateCommentResponseSchema.infer

export const CommentObjectTypeSchema = type("'TRACE' | 'OBSERVATION' | 'SESSION' | 'PROMPT'")

export type CommentObjectTypeSchema = typeof CommentObjectTypeSchema.infer

export const CommentSchema = type({
  id: 'string',
  projectId: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  objectType: CommentObjectTypeSchema,
  objectId: 'string',
  content: 'string',
  'authorUserId?': type('string | null').describe('The user ID of the comment author'),
})

export type CommentSchema = typeof CommentSchema.infer

export const GetCommentsResponseSchema = type({
  data: type(CommentSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type GetCommentsResponseSchema = typeof GetCommentsResponseSchema.infer

export const DeprecationSchema = type({
  message: type('string').describe(
    'Human- and agent-readable summary of the deprecation and its replacement.',
  ),
  'replacement?': type('string | null').describe(
    'The replacement endpoint, e.g. "GET /api/public/v2/observations". Omitted when the endpoint is being removed without a direct replacement.',
  ),
  'docsUrl?': type('string | null').describe(
    'Link to the migration documentation (markdown), when available.',
  ),
  'sunsetAt?': type('string | null').describe(
    'ISO date after which the endpoint may stop working, when a removal date is committed.',
  ),
}).describe(
  'Migration signal returned by deprecated endpoints. Optional fields are omitted when they have no value.',
)

export type DeprecationSchema = typeof DeprecationSchema.infer

export const ObservationLevelSchema = type("'DEBUG' | 'DEFAULT' | 'WARNING' | 'ERROR'")

export type ObservationLevelSchema = typeof ObservationLevelSchema.infer

export const ObservationV2Schema = type({
  id: type('string').describe('The unique identifier of the observation'),
  traceId: type('string | null').describe('The trace ID associated with the observation'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the observation'),
  endTime: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The end time of the observation'),
  projectId: type('string').describe('The project ID this observation belongs to'),
  parentObservationId: type('string | null').describe(
    'The physical parent observation ID, if present.\nObservations marked as app roots by the SDK may retain a non-null parent ID.',
  ),
  type: type('string').describe('The type of the observation (e.g. GENERATION, SPAN, EVENT)'),
  'isRootObservation?': type('boolean | null').describe(
    'Whether this observation is a logical root.\nThis is true for observations without a physical parent and observations marked as app roots by the SDK.',
  ),
  'name?': type('string | null').describe('The name of the observation'),
  'level?': type(ObservationLevelSchema).or('null').describe('The level of the observation'),
  'statusMessage?': type('string | null').describe('The status message of the observation'),
  'version?': type('string | null').describe('The version of the observation'),
  'environment?': type('string | null').describe(
    'The environment from which this observation originated',
  ),
  'bookmarked?': type('boolean | null').describe('Whether the observation is bookmarked'),
  'public?': type('boolean | null').describe('Whether the observation is public'),
  'userId?': type('string | null').describe('The user ID associated with the observation'),
  'sessionId?': type('string | null').describe('The session ID associated with the observation'),
  'completionStartTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The completion start time of the observation'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The creation timestamp of the observation'),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last update timestamp of the observation'),
  'input?': type('unknown | null').describe('The input data of the observation'),
  'output?': type('unknown | null').describe('The output data of the observation'),
  'metadata?': type('unknown | null').describe('Additional metadata of the observation'),
  'model?': type('string | null').describe('The model name as provided by the user'),
  'internalModelId?': type('string | null').describe('The internal model ID matched by Langfuse'),
  'modelParameters?': type('unknown | null').describe(
    'The parameters of the model used for the observation',
  ),
  'usageDetails?': type(type({ '[string]': 'number.integer' }))
    .or('null')
    .describe(
      'The usage details of the observation. Key is the usage metric name, value is the number of units consumed.',
    ),
  'costDetails?': type(type({ '[string]': 'number' }))
    .or('null')
    .describe(
      'The cost details of the observation. Key is the cost metric name, value is the cost in USD.',
    ),
  'totalCost?': type('number | null').describe('The total cost of the observation in USD'),
  'usagePricingTierName?': type('string | null').describe(
    "The name of the pricing tier applied to this observation's usage costs",
  ),
  'promptId?': type('string | null').describe('The prompt ID associated with the observation'),
  'promptName?': type('string | null').describe('The prompt name associated with the observation'),
  'promptVersion?': type('number.integer | null').describe(
    'The prompt version associated with the observation',
  ),
  'latency?': type('number | null').describe('The latency in seconds'),
  'timeToFirstToken?': type('number | null').describe('The time to first token in seconds'),
  modelId: type('string | null').describe(
    'The matched model ID. Null when the `model` field group is not requested.',
  ),
  inputPrice: type('string | null').describe(
    'The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  ),
  outputPrice: type('string | null').describe(
    'The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  ),
  totalPrice: type('string | null').describe(
    'The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
  ),
  'traceName?': type('string | null').describe('The name of the parent trace'),
  'tags?': type('string[] | null').describe(
    'Tags from the parent trace (denormalized onto the observation)',
  ),
  'release?': type('string | null').describe('The release version of the parent trace'),
}).describe(
  'An observation from the v2 API with field-group-based selection.\nCore fields are always present. Other fields are included only when their field group is requested.',
)

export type ObservationV2Schema = typeof ObservationV2Schema.infer

export const UsageSchema = type({
  input: type('number.integer').describe('Number of input units (e.g. tokens)'),
  output: type('number.integer').describe('Number of output units (e.g. tokens)'),
  total: type('number.integer').describe('Defaults to input+output if not set'),
  unit: type('string | null').describe('Unit of measurement'),
  'inputCost?': type('number | null').describe('USD input cost'),
  'outputCost?': type('number | null').describe('USD output cost'),
  'totalCost?': type('number | null').describe('USD total cost, defaults to input+output'),
}).describe(
  '(Deprecated. Use usageDetails and costDetails instead.) Standard interface for usage and cost',
)

export type UsageSchema = typeof UsageSchema.infer

export const ScoreConfigDataTypeSchema = type("'NUMERIC' | 'BOOLEAN' | 'CATEGORICAL' | 'TEXT'")

export type ScoreConfigDataTypeSchema = typeof ScoreConfigDataTypeSchema.infer

export const ConfigCategorySchema = type({ value: 'number', label: 'string' })

export type ConfigCategorySchema = typeof ConfigCategorySchema.infer

export const ScoreConfigSchema = type({
  id: 'string',
  name: type('string').describe('Score config name. Maximum 80 characters.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  projectId: 'string',
  dataType: ScoreConfigDataTypeSchema,
  isArchived: type('boolean').describe('Whether the score config is archived. Defaults to false'),
  'minValue?': type('number | null').describe(
    'Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞',
  ),
  'maxValue?': type('number | null').describe(
    'Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞',
  ),
  'categories?': type(type(ConfigCategorySchema).array())
    .or('null')
    .describe('Configures custom categories for categorical scores'),
  'description?': type('string | null').describe('Description of the score config'),
}).describe('Configuration for a score')

export type ScoreConfigSchema = typeof ScoreConfigSchema.infer

export const ScoreSourceSchema = type("'ANNOTATION' | 'API' | 'EVAL'")

export type ScoreSourceSchema = typeof ScoreSourceSchema.infer

export const BaseScoreSchema = type({
  id: 'string',
  'traceId?': type('string | null').describe('The trace ID associated with the score'),
  'sessionId?': type('string | null').describe('The session ID associated with the score'),
  'observationId?': type('string | null').describe('The observation ID associated with the score'),
  'datasetRunId?': type('string | null').describe('The dataset run ID associated with the score'),
  name: 'string',
  source: ScoreSourceSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  authorUserId: type('string | null').describe('The user ID of the author'),
  comment: type('string | null').describe('Comment on the score'),
  'metadata?': type('unknown | null').describe('Metadata associated with the score'),
  configId: type('string | null').describe(
    'Reference a score config on a score. When set, config and score name must be equal and value must comply to optionally defined numerical range',
  ),
  queueId: type('string | null').describe(
    'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
  ),
  environment: type('string').describe(
    "The environment from which this score originated. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
  ),
})

export type BaseScoreSchema = typeof BaseScoreSchema.infer

export const NumericScoreSchema = BaseScoreSchema

export type NumericScoreSchema = typeof NumericScoreSchema.infer

export const BooleanScoreSchema = BaseScoreSchema

export type BooleanScoreSchema = typeof BooleanScoreSchema.infer

export const CategoricalScoreSchema = BaseScoreSchema

export type CategoricalScoreSchema = typeof CategoricalScoreSchema.infer

export const CorrectionScoreSchema = BaseScoreSchema

export type CorrectionScoreSchema = typeof CorrectionScoreSchema.infer

export const TextScoreSchema = BaseScoreSchema

export type TextScoreSchema = typeof TextScoreSchema.infer

export const ScoreSchema = type(
  type(
    type(
      type(type(type({ 'dataType?': "'NUMERIC'" })).and(NumericScoreSchema)).or(
        type(type({ 'dataType?': "'CATEGORICAL'" })).and(CategoricalScoreSchema),
      ),
    ).or(type(type({ 'dataType?': "'BOOLEAN'" })).and(BooleanScoreSchema)),
  ).or(type(type({ 'dataType?': "'CORRECTION'" })).and(CorrectionScoreSchema)),
).or(type(type({ 'dataType?': "'TEXT'" })).and(TextScoreSchema))

export type ScoreSchema = typeof ScoreSchema.infer

export const CreateScoreValueSchema = type('number | string').describe(
  'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores',
)

export type CreateScoreValueSchema = typeof CreateScoreValueSchema.infer

export const DatasetSchema = type({
  id: 'string',
  name: 'string',
  description: type('string | null').describe('Description of the dataset'),
  metadata: type('unknown').describe('Metadata associated with the dataset'),
  inputSchema: type('unknown | null').describe('JSON Schema for validating dataset item inputs'),
  expectedOutputSchema: type('unknown | null').describe(
    'JSON Schema for validating dataset item expected outputs',
  ),
  projectId: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DatasetSchema = typeof DatasetSchema.infer

export const DatasetStatusSchema = type("'ACTIVE' | 'ARCHIVED'")

export type DatasetStatusSchema = typeof DatasetStatusSchema.infer

export const DatasetItemMediaReferenceFieldSchema = type("'input' | 'expectedOutput' | 'metadata'")

export type DatasetItemMediaReferenceFieldSchema = typeof DatasetItemMediaReferenceFieldSchema.infer

export const DatasetItemMediaReferenceMediaSchema = type({
  mediaId: type('string').describe('The unique langfuse identifier of the media record'),
  contentType: type('string').describe('The MIME type of the media record'),
  contentLength: type('number.integer').describe('The size of the media record in bytes'),
  url: type('string').describe('The signed download URL of the media record'),
  urlExpiry: type('string').describe('The expiry date and time of the download URL'),
})

export type DatasetItemMediaReferenceMediaSchema = typeof DatasetItemMediaReferenceMediaSchema.infer

export const DatasetItemMediaReferenceSchema = type({
  field: DatasetItemMediaReferenceFieldSchema.describe(
    'The dataset item field containing the reference',
  ),
  referenceString: type('string').describe(
    'The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@`',
  ),
  jsonPath: type('string').describe(
    "JSONPath of the string holding the reference within the field, e.g. `$['image']`",
  ),
  media: DatasetItemMediaReferenceMediaSchema.describe('The resolved media record.'),
})

export type DatasetItemMediaReferenceSchema = typeof DatasetItemMediaReferenceSchema.infer

export const DatasetItemSchema = type({
  id: 'string',
  status: DatasetStatusSchema,
  input: type('unknown').describe('Input data for the dataset item'),
  expectedOutput: type('unknown').describe('Expected output for the dataset item'),
  metadata: type('unknown').describe('Metadata associated with the dataset item'),
  sourceTraceId: type('string | null').describe('The trace ID that sourced this dataset item'),
  sourceObservationId: type('string | null').describe(
    'The observation ID that sourced this dataset item',
  ),
  datasetId: 'string',
  datasetName: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'version?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in place, so there it stays at the item's first write.",
    ),
  mediaReferences: type(DatasetItemMediaReferenceSchema)
    .array()
    .describe('Resolved Langfuse media references found in input, expectedOutput, and metadata.'),
})

export type DatasetItemSchema = typeof DatasetItemSchema.infer

export const ModelUsageUnitSchema = type(
  "'CHARACTERS' | 'TOKENS' | 'MILLISECONDS' | 'SECONDS' | 'IMAGES' | 'REQUESTS'",
).describe('Unit of usage in Langfuse')

export type ModelUsageUnitSchema = typeof ModelUsageUnitSchema.infer

export const ModelScopeSchema = type("'PROJECT' | 'ORGANIZATION' | 'LANGFUSE'").describe(
  'Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions.',
)

export type ModelScopeSchema = typeof ModelScopeSchema.infer

export const ModelPriceSchema = type({ price: 'number' })

export type ModelPriceSchema = typeof ModelPriceSchema.infer

export const PricingTierOperatorSchema = type(
  "'gt' | 'gte' | 'lt' | 'lte' | 'eq' | 'neq'",
).describe('Comparison operators for pricing tier conditions')

export type PricingTierOperatorSchema = typeof PricingTierOperatorSchema.infer

export const PricingTierUsageConditionSchema = type({
  usageDetailPattern: type('string').describe('Regex pattern matched against usage detail keys.'),
  operator: PricingTierOperatorSchema,
  value: type('number').describe('Numeric threshold for the summed matching usage values.'),
  caseSensitive: type('boolean').describe('Whether the usage-detail regex is case-sensitive.'),
}).describe('Condition that sums usage details whose keys match a regex.')

export type PricingTierUsageConditionSchema = typeof PricingTierUsageConditionSchema.infer

export const PricingTierAttributeSourceSchema = type("'model_parameters' | 'metadata'")

export type PricingTierAttributeSourceSchema = typeof PricingTierAttributeSourceSchema.infer

export const PricingTierAttributeConditionSchema = type({
  source: PricingTierAttributeSourceSchema.describe(
    'Observation attribute object evaluated by this condition.',
  ),
  key: type('string').describe('Exact top-level attribute key.'),
  operator: type("'in'").describe('Membership operator.'),
  values: type('string[]').describe(
    'Accepted string attribute values. At least one value is required.',
  ),
}).describe('Condition that matches any configured value for a top-level observation attribute.')

export type PricingTierAttributeConditionSchema = typeof PricingTierAttributeConditionSchema.infer

export const PricingTierConditionSchema = type(PricingTierUsageConditionSchema)
  .or(PricingTierAttributeConditionSchema)
  .describe(
    'Condition for matching a pricing tier against usage details or observation attributes.\n\nUsage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key against one or more string values.',
  )

export type PricingTierConditionSchema = typeof PricingTierConditionSchema.infer

export const PricingTierSchema = type({
  id: type('string').describe('Unique identifier for the pricing tier'),
  name: type('string').describe(
    'Name of the pricing tier for display and identification purposes.\n\nExamples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier"',
  ),
  isDefault: type('boolean').describe(
    'Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions.\n\nThe default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds.\nIt typically represents the base pricing for standard usage patterns.',
  ),
  priority: type('number.integer').describe(
    'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nThe default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc.\n\nExample ordering:\n- Priority 0: Default tier (no conditions, always matches as fallback)\n- Priority 1: High usage tier (e.g., >200K tokens)\n- Priority 2: Medium usage tier (e.g., >100K tokens)\n\nThis ensures more specific conditions are checked before general ones.',
  ),
  conditions: type(PricingTierConditionSchema)
    .array()
    .describe(
      'Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty conditions array. Conditional tiers should have one or more conditions\nthat define when this tier\'s pricing applies.\n\nMultiple conditions enable complex matching scenarios (e.g., "high input tokens AND low output tokens").',
    ),
  prices: type({ '[string]': 'number' }).describe(
    'Prices (USD) by usage type for this tier.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are specified in USD per unit (e.g., per token, per request, per second).\n\nExample: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million output tokens.',
  ),
}).describe(
  'Pricing tier definition with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes.\nFor example, some providers charge higher rates when context size exceeds certain thresholds or when an accelerated service tier is selected.\n\nHow tier matching works:\n1. Tiers are evaluated in ascending priority order (priority 1 before priority 2, etc.)\n2. The first tier where ALL conditions match is selected\n3. If no conditional tiers match, the default tier is used as a fallback\n4. The default tier has priority 0 and no conditions\n\nWhy priorities matter:\n- Lower priority numbers are evaluated first, allowing you to define specific cases before general ones\n- Example: Priority 1 for "high usage" (>200K tokens), Priority 2 for "medium usage" (>100K tokens), Priority 0 for default\n- Without proper ordering, a less specific condition might match before a more specific one\n\nEvery model must have exactly one default tier to ensure cost calculation always succeeds.',
)

export type PricingTierSchema = typeof PricingTierSchema.infer

export const ModelSchema = type({
  id: 'string',
  modelName: type('string').describe(
    'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
  ),
  matchPattern: type('string').describe(
    'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
  ),
  startDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Apply only to generations which are newer than this ISO date.'),
  'unit?': type(ModelUsageUnitSchema).or('null').describe('Unit used by this model.'),
  inputPrice: type('number | null').describe(
    "Deprecated. See 'prices' instead. Price (USD) per input unit",
  ),
  outputPrice: type('number | null').describe(
    "Deprecated. See 'prices' instead. Price (USD) per output unit",
  ),
  totalPrice: type('number | null').describe(
    "Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set.",
  ),
  tokenizerId: type('string | null').describe(
    'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  ),
  tokenizerConfig: type('unknown').describe(
    'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  ),
  scope: ModelScopeSchema.describe(
    'Owner of the model definition. Only `PROJECT` models can be changed through the project models API.',
  ),
  isLangfuseManaged: type('boolean').describe(
    "Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`.",
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the model was created'),
  prices: type({ '[string]': ModelPriceSchema }).describe(
    "Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations.\n\nThis field shows prices by usage type from the default pricing tier. Maintained for backward compatibility.\nIf the model uses tiered pricing, this field will be populated from the default tier's prices.",
  ),
  pricingTiers: type(PricingTierSchema)
    .array()
    .describe(
      'Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns\nor request attributes (e.g., high-volume usage, large context windows, cached tokens, or service tiers).\n\nEach model must have exactly one default tier (isDefault=true, priority=0) that serves as a fallback.\nAdditional conditional tiers can be defined with specific matching criteria.\n\nIf this array is empty, the model uses legacy flat pricing from the inputPrice/outputPrice/totalPrice fields.',
    ),
}).describe(
  'Model definition used for calculating USD cost from usage submitted with observations.\n\nModels can have either simple flat pricing or tiered pricing:\n- Flat pricing: Single price per usage type (legacy, but still supported)\n- Tiered pricing: Multiple pricing tiers with conditional matching based on usage patterns or observation attributes\n\nThe pricing tiers approach is recommended for models with usage-based pricing variations.\nWhen using tiered pricing, the flat price fields (inputPrice, outputPrice, prices) are populated\nfrom the default tier for backward compatibility.',
)

export type ModelSchema = typeof ModelSchema.infer

export const PricingTierUsageConditionInputSchema = type({
  usageDetailPattern: type('string').describe('Regex pattern matched against usage detail keys.'),
  operator: PricingTierOperatorSchema,
  value: type('number').describe('Numeric threshold for the summed matching usage values.'),
  'caseSensitive?': type('boolean | null').describe(
    'Whether the usage-detail regex is case-sensitive. Defaults to false.',
  ),
}).describe('Input condition that sums usage details whose keys match a regex.')

export type PricingTierUsageConditionInputSchema = typeof PricingTierUsageConditionInputSchema.infer

export const PricingTierConditionInputSchema = type(PricingTierUsageConditionInputSchema)
  .or(PricingTierAttributeConditionSchema)
  .describe('Condition input for matching a pricing tier.')

export type PricingTierConditionInputSchema = typeof PricingTierConditionInputSchema.infer

export const PricingTierInputSchema = type({
  name: type('string').describe(
    'Name of the pricing tier for display and identification purposes.\n\nMust be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context"',
  ),
  'isDefault?': type('boolean | null').describe(
    'Whether this is the default tier. Exactly one tier per model must be marked as default.\n\nRequirements for default tier:\n- Must have isDefault=true\n- Must have priority=0\n- Must have empty conditions array (conditions=[])\n\nThe default tier acts as a fallback when no conditional tiers match. Defaults to false when omitted.',
  ),
  priority: type('number.integer').describe(
    'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nMust be unique within the model. The default tier must have priority=0.\nConditional tiers should use priority 1, 2, 3, etc. based on their specificity.',
  ),
  conditions: type(PricingTierConditionInputSchema)
    .array()
    .describe(
      "Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty array (conditions=[]).\nConditional tiers should define one or more conditions that specify when this tier's pricing applies.\n\nConditions can compare summed matching usage details to a numeric threshold, or exactly match a top-level model parameter or metadata value.",
    ),
  prices: type({ '[string]': 'number' }).describe(
    'Prices (USD) by usage type for this tier. At least one price must be defined.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are in USD per unit (e.g., per token).\n\nExample: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per million output tokens.',
  ),
}).describe(
  "Input schema for creating a pricing tier. The tier ID will be automatically generated server-side.\n\nWhen creating a model with pricing tiers:\n- Exactly one tier must have isDefault=true (the fallback tier)\n- The default tier must have priority=0 and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nSee PricingTier for detailed information about how tiers work and why they're useful.",
)

export type PricingTierInputSchema = typeof PricingTierInputSchema.infer

export const MapValueSchema = type(
  type(
    type(type('string | null').or('number.integer | null')).or(
      type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)).or('null'),
    ),
  ).or('boolean | null'),
).or('string[] | null')

export type MapValueSchema = typeof MapValueSchema.infer

export const ScoreDataTypeSchema = type(
  "'NUMERIC' | 'BOOLEAN' | 'CATEGORICAL' | 'CORRECTION' | 'TEXT'",
)

export type ScoreDataTypeSchema = typeof ScoreDataTypeSchema.infer

export const OpenAIUsageSchema = type({
  'promptTokens?': 'number.integer | null',
  'completionTokens?': 'number.integer | null',
  'totalTokens?': 'number.integer | null',
}).describe('Usage interface of OpenAI for improved compatibility.')

export type OpenAIUsageSchema = typeof OpenAIUsageSchema.infer

export const DeleteDatasetItemResponseSchema = type({
  message: type('string').describe('Success message after deletion'),
})

export type DeleteDatasetItemResponseSchema = typeof DeleteDatasetItemResponseSchema.infer

export const CreateDatasetItemRequestSchema = type({
  datasetName: 'string',
  'input?': 'unknown | null',
  'expectedOutput?': 'unknown | null',
  'metadata?': 'unknown | null',
  'sourceTraceId?': 'string | null',
  'sourceObservationId?': 'string | null',
  'id?': type('string | null').describe(
    'Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters.',
  ),
  'status?': type(DatasetStatusSchema)
    .or('null')
    .describe('Defaults to ACTIVE for newly created items'),
})

export type CreateDatasetItemRequestSchema = typeof CreateDatasetItemRequestSchema.infer

export const PaginatedDatasetItemsSchema = type({
  data: type(DatasetItemSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedDatasetItemsSchema = typeof PaginatedDatasetItemsSchema.infer

export const PaginatedDatasetsSchema = type({
  data: type(DatasetSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedDatasetsSchema = typeof PaginatedDatasetsSchema.infer

export const CreateDatasetRequestSchema = type({
  name: 'string',
  'description?': 'string | null',
  'metadata?': 'unknown | null',
  'inputSchema?': type('unknown | null').describe(
    'JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema.',
  ),
  'expectedOutputSchema?': type('unknown | null').describe(
    'JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema.',
  ),
})

export type CreateDatasetRequestSchema = typeof CreateDatasetRequestSchema.infer

export const EvaluatorTypeSchema = type("'llm_as_judge' | 'code' | 'decision_model'").describe(
  'The evaluator type.\n\nThe public API supports LLM-as-a-judge, code, and decision-model evaluators.',
)

export type EvaluatorTypeSchema = typeof EvaluatorTypeSchema.infer

export const CodeEvaluatorSourceCodeLanguageSchema = type("'PYTHON' | 'TYPESCRIPT'").describe(
  'Code evaluator runtime language.',
)

export type CodeEvaluatorSourceCodeLanguageSchema =
  typeof CodeEvaluatorSourceCodeLanguageSchema.infer

export const PromptVariableMappingSourceSchema = type(
  "'input' | 'output' | 'metadata' | 'tool_calls' | 'expected_output' | 'experiment_item_metadata'",
).describe(
  "Source field used to populate a prompt variable.\n\nUse these values when mapping evaluator prompt variables to live data.\n\nSource semantics:\n- `input`: the observation input payload\n- `output`: the observation output payload\n- `metadata`: the observation metadata object. Combine with `jsonPath` when you need one nested field instead of the whole object.\n- `tool_calls`: the tool calls recorded on the observation, as an array of `{id, name, arguments, type, index}` objects in the order the model emitted them. Combine with `jsonPath` (for example `$[*].name`) to select parts of each call.\n- `expected_output`: the experiment item's expected output when the observation belongs to an experiment.\n- `experiment_item_metadata`: the experiment item's metadata when the observation belongs to an experiment.",
)

export type PromptVariableMappingSourceSchema = typeof PromptVariableMappingSourceSchema.infer

export const EvaluatorOutputScoreTypeSchema = type(
  "'NUMERIC' | 'BOOLEAN' | 'CATEGORICAL'",
).describe(
  'Structured score type returned by an evaluator.\n\nThis controls the type of score value Langfuse stores for evaluation results:\n- `NUMERIC`: a numeric score such as `0.82`\n- `BOOLEAN`: a boolean score such as `true`\n- `CATEGORICAL`: one or more category labels from a fixed list',
)

export type EvaluatorOutputScoreTypeSchema = typeof EvaluatorOutputScoreTypeSchema.infer

export const EvaluatorOutputDefinitionBaseSchema = type({
  'scoreReasoningInstructions?': type('string | null').describe(
    'Optional instructions for deriving the reasoning returned with the score.',
  ),
  'scoreValueInstructions?': type('string | null').describe(
    'Optional instructions for deriving the score value.',
  ),
})

export type EvaluatorOutputDefinitionBaseSchema = typeof EvaluatorOutputDefinitionBaseSchema.infer

export const PublicEvaluatorNumericScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorNumericScoreSchema = typeof PublicEvaluatorNumericScoreSchema.infer

export const PublicEvaluatorBooleanScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorBooleanScoreSchema = typeof PublicEvaluatorBooleanScoreSchema.infer

export const PublicEvaluatorCategoricalScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorCategoricalScoreSchema =
  typeof PublicEvaluatorCategoricalScoreSchema.infer

export const EvaluatorOutputDefinitionSchema = type(
  type(type(type({ 'dataType?': "'NUMERIC'" })).and(PublicEvaluatorNumericScoreSchema)).or(
    type(type({ 'dataType?': "'BOOLEAN'" })).and(PublicEvaluatorBooleanScoreSchema),
  ),
)
  .or(type(type({ 'dataType?': "'CATEGORICAL'" })).and(PublicEvaluatorCategoricalScoreSchema))
  .describe(
    'Flat structured output definition used when creating or updating an evaluator.\n\n- `dataType` is required.\n- `scoreReasoningInstructions` and `scoreValueInstructions` are optional instructions.\n- `minValue` and `maxValue` apply only to `NUMERIC` outputs. If both are set, `minValue` must not exceed `maxValue`.\n- `categories` and `shouldAllowMultipleMatches` apply only to `CATEGORICAL` outputs.\n- Do not send `version`; that is an internal storage detail.',
  )

export type EvaluatorOutputDefinitionSchema = typeof EvaluatorOutputDefinitionSchema.infer

export const PublicEvaluatorOutputDefinitionSchema = type(
  type(type(type({ 'dataType?': "'NUMERIC'" })).and(PublicEvaluatorNumericScoreSchema)).or(
    type(type({ 'dataType?': "'BOOLEAN'" })).and(PublicEvaluatorBooleanScoreSchema),
  ),
)
  .or(type(type({ 'dataType?': "'CATEGORICAL'" })).and(PublicEvaluatorCategoricalScoreSchema))
  .describe(
    'Flat evaluator output definition returned by the public API.\n\nThis response always includes `dataType` and never includes an internal output-definition `version`.\nOptional empty descriptions from legacy definitions are omitted.',
  )

export type PublicEvaluatorOutputDefinitionSchema =
  typeof PublicEvaluatorOutputDefinitionSchema.infer

export const EvaluationRuleStringFilterOperatorSchema = type(
  "'=' | 'contains' | 'does not contain' | 'starts with' | 'ends with'",
)

export type EvaluationRuleStringFilterOperatorSchema =
  typeof EvaluationRuleStringFilterOperatorSchema.infer

export const EvaluationRuleStringObjectFilterOperatorSchema = type(
  "'=' | 'contains' | 'does not contain' | 'starts with' | 'ends with' | 'is set' | 'is not set'",
)

export type EvaluationRuleStringObjectFilterOperatorSchema =
  typeof EvaluationRuleStringObjectFilterOperatorSchema.infer

export const EvaluationRuleNumberFilterOperatorSchema = type("'=' | '>' | '<' | '>=' | '<='")

export type EvaluationRuleNumberFilterOperatorSchema =
  typeof EvaluationRuleNumberFilterOperatorSchema.infer

export const EvaluationRuleOptionsFilterOperatorSchema = type("'any of' | 'none of'")

export type EvaluationRuleOptionsFilterOperatorSchema =
  typeof EvaluationRuleOptionsFilterOperatorSchema.infer

export const EvaluationRuleArrayOptionsFilterOperatorSchema = type(
  "'any of' | 'none of' | 'all of'",
)

export type EvaluationRuleArrayOptionsFilterOperatorSchema =
  typeof EvaluationRuleArrayOptionsFilterOperatorSchema.infer

export const EvaluationRuleBooleanFilterOperatorSchema = type("'=' | '<>'")

export type EvaluationRuleBooleanFilterOperatorSchema =
  typeof EvaluationRuleBooleanFilterOperatorSchema.infer

export const EvaluationRuleNullFilterOperatorSchema = type("'is null' | 'is not null'")

export type EvaluationRuleNullFilterOperatorSchema =
  typeof EvaluationRuleNullFilterOperatorSchema.infer

export const DateTimeEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleNumberFilterOperatorSchema.describe(
    'Comparison operator for datetime values.',
  ),
  value: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Datetime value to compare against.'),
})

export type DateTimeEvaluationRuleFilterSchema = typeof DateTimeEvaluationRuleFilterSchema.infer

export const StringEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleStringFilterOperatorSchema,
  value: 'string',
})

export type StringEvaluationRuleFilterSchema = typeof StringEvaluationRuleFilterSchema.infer

export const NumberEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: 'number',
})

export type NumberEvaluationRuleFilterSchema = typeof NumberEvaluationRuleFilterSchema.infer

export const StringOptionsEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: type('string[]').describe('One or more allowed string values.'),
})

export type StringOptionsEvaluationRuleFilterSchema =
  typeof StringOptionsEvaluationRuleFilterSchema.infer

export const ArrayOptionsEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleArrayOptionsFilterOperatorSchema,
  value: type('string[]').describe('One or more array elements to match.'),
})

export type ArrayOptionsEvaluationRuleFilterSchema =
  typeof ArrayOptionsEvaluationRuleFilterSchema.infer

export const StringObjectEvaluationRuleFilterSchema = type({
  column: type('string').describe(
    'Object-valued column to filter on. Currently only `metadata` is supported.',
  ),
  key: type('string').describe('Top-level key inside the object-valued column to filter on.'),
  operator: EvaluationRuleStringObjectFilterOperatorSchema.describe(
    'Use `is set` / `is not set` to filter on key presence.',
  ),
  value: type('string').describe(
    'Value to compare against. Ignored for `is set` / `is not set`; send `""`.',
  ),
})

export type StringObjectEvaluationRuleFilterSchema =
  typeof StringObjectEvaluationRuleFilterSchema.infer

export const NumberObjectEvaluationRuleFilterSchema = type({
  column: type('string').describe('Object-valued column to filter on.'),
  key: type('string').describe('Key inside the object-valued column to filter on.'),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: 'number',
})

export type NumberObjectEvaluationRuleFilterSchema =
  typeof NumberObjectEvaluationRuleFilterSchema.infer

export const CategoryOptionsEvaluationRuleFilterSchema = type({
  column: type('string').describe('Object-valued column to filter on.'),
  key: type('string').describe('Key inside the object-valued column to filter on.'),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: 'string[]',
})

export type CategoryOptionsEvaluationRuleFilterSchema =
  typeof CategoryOptionsEvaluationRuleFilterSchema.infer

export const BooleanEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on.'),
  operator: EvaluationRuleBooleanFilterOperatorSchema,
  value: 'boolean',
})

export type BooleanEvaluationRuleFilterSchema = typeof BooleanEvaluationRuleFilterSchema.infer

export const NullEvaluationRuleFilterSchema = type({
  column: type('string').describe('Column to filter on, for example `parentObservationId`.'),
  operator: EvaluationRuleNullFilterOperatorSchema,
  value: type("''").describe(
    'Empty-string placeholder. Can be omitted on servers newer than v4.78.0.',
  ),
})

export type NullEvaluationRuleFilterSchema = typeof NullEvaluationRuleFilterSchema.infer

export const PromptVariableMappingInputSchema = type({
  variable: type('string').describe(
    'Prompt variable name without braces.\n\nExample: for the prompt `Judge {{input}} against {{output}}`, use `input` and `output`.',
  ),
  source: PromptVariableMappingSourceSchema.describe(
    'Source field that should populate the prompt variable.\n\nAvailable sources are `input`, `output`, `metadata`, `tool_calls`, `expected_output`, and `experiment_item_metadata`.',
  ),
  'jsonPath?': type('string | null').describe(
    'Optional JSONPath selector applied to the selected source before it is passed to the evaluator prompt.\n\nRequirements:\n- Must start with `$`\n- Must be a syntactically valid JSONPath expression\n- Most useful with `source=metadata`',
  ),
}).describe(
  'Connects one prompt variable to data from an observation or experiment.\n\nManual mappings are used for `llm_as_judge` evaluators. `code` evaluators use a fixed runtime mapping managed by Langfuse.\n\nHow to build a valid mapping list:\n1. Create the evaluator or fetch it with `GET /evaluators/{id}`.\n2. Read the evaluator `variables` array.\n3. Add exactly one mapping object for each variable in that array.\n4. Use the variable name exactly as returned, without braces such as `{{` or `}}`.\n5. Choose the source field that should populate the variable.\n\n`jsonPath` is optional. Use it only when the selected source is a JSON object and you want to extract one nested field before inserting it into the evaluator prompt.\n\nInvalid, missing, or duplicate mappings return a validation error. Malformed JSONPath expressions are also rejected.',
)

export type PromptVariableMappingInputSchema = typeof PromptVariableMappingInputSchema.infer

export const PromptVariableMappingReadSchema = type({
  variable: type('string').describe('Prompt variable name without braces.'),
  source: type('string | null').describe(
    'Stored source field populating the variable, or `null` when the mapping is incomplete.',
  ),
  'jsonPath?': type('string | null').describe(
    'Optional JSONPath selector applied to the selected source.',
  ),
}).describe(
  'Connects one prompt variable to source data.\n\n`source` is `null` when the mapping is incomplete.',
)

export type PromptVariableMappingReadSchema = typeof PromptVariableMappingReadSchema.infer

export const LegacyEvaluationObjectSchema = type(
  "'trace' | 'span' | 'generation' | 'event' | 'agent' | 'tool' | 'chain' | 'retriever' | 'evaluator' | 'embedding' | 'guardrail' | 'dataset_item'",
).describe(
  '**Deprecated:** Legacy Langfuse object kind used by trace and dataset evaluation rules.',
)

export type LegacyEvaluationObjectSchema = typeof LegacyEvaluationObjectSchema.infer

export const LegacyPromptVariableMappingSchema = type({
  mappingType: type("'legacy'").describe('Explicitly marks this as a legacy mapping.'),
  variable: type('string').describe('Prompt variable name without braces.'),
  langfuseObject: LegacyEvaluationObjectSchema.describe(
    'Legacy object kind selected as the mapping source.',
  ),
  objectName: type('string | null').describe(
    'Observation name to match, or `null` when `langfuseObject` is `trace` or `dataset_item`.',
  ),
  source: type('string').describe('Field selected from the legacy object.'),
  'jsonPath?': type('string | null').describe(
    'Optional JSONPath selector applied to the selected field.',
  ),
}).describe(
  '**Deprecated:** Connects one prompt variable to data from a legacy trace or dataset evaluation rule.\n\n`langfuseObject` selects the object kind. `objectName` separately selects a named observation and is `null` for trace and dataset-item mappings.',
)

export type LegacyPromptVariableMappingSchema = typeof LegacyPromptVariableMappingSchema.infer

export const PromptVariableMappingSchema = type(PromptVariableMappingReadSchema)
  .or(LegacyPromptVariableMappingSchema)
  .describe('Connects one prompt variable to source data.')

export type PromptVariableMappingSchema = typeof PromptVariableMappingSchema.infer

export const EvaluationRuleFilterSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type({ 'type?': "'datetime'" })).and(DateTimeEvaluationRuleFilterSchema),
                ).or(type(type({ 'type?': "'string'" })).and(StringEvaluationRuleFilterSchema)),
              ).or(type(type({ 'type?': "'number'" })).and(NumberEvaluationRuleFilterSchema)),
            ).or(
              type(type({ 'type?': "'stringOptions'" })).and(
                StringOptionsEvaluationRuleFilterSchema,
              ),
            ),
          ).or(
            type(type({ 'type?': "'categoryOptions'" })).and(
              CategoryOptionsEvaluationRuleFilterSchema,
            ),
          ),
        ).or(type(type({ 'type?': "'arrayOptions'" })).and(ArrayOptionsEvaluationRuleFilterSchema)),
      ).or(type(type({ 'type?': "'stringObject'" })).and(StringObjectEvaluationRuleFilterSchema)),
    ).or(type(type({ 'type?': "'numberObject'" })).and(NumberObjectEvaluationRuleFilterSchema)),
  ).or(type(type({ 'type?': "'boolean'" })).and(BooleanEvaluationRuleFilterSchema)),
)
  .or(type(type({ 'type?': "'null'" })).and(NullEvaluationRuleFilterSchema))
  .describe(
    'One filter condition used to decide whether a live-ingested observation should be evaluated.\n\nAll filters must be satisfied for the rule to run. Experiment scope is expressed with filters rather than a separate target field:\n- `isExperimentItemRootSpan = true` limits execution to experiment item roots.\n- `datasetId` limits execution to experiments for the selected datasets. Use dataset IDs from `GET /api/public/v2/datasets`.\n\nPick the filter `type` first, as it determines the required fields and value shape. Use `key` only for object filters such as `metadata`.\n\nOperator quick reference by filter `type`:\n- `string`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`\n- `number`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `datetime`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `stringOptions`: `any of`, `none of`\n- `arrayOptions`: `any of`, `none of`, `all of`\n- `stringObject`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set` (use `is set` / `is not set` for key presence; an empty value for `contains`, `starts with`, or `ends with` is treated as `is set`)\n- `boolean`: `"="`, `"<>"`\n- `null`: `is null`, `is not null`\n\nSupported columns. Each column accepts exactly one filter `type`; sending a column with a different `type` is rejected with `400`.\n- `type`: `stringOptions`, values `SPAN`, `EVENT`, `GENERATION`, `AGENT`, `TOOL`, `CHAIN`, `RETRIEVER`, `EVALUATOR`, `EMBEDDING`, `GUARDRAIL`\n- `name`: `stringOptions`\n- `environment`: `stringOptions`\n- `level`: `stringOptions`, values `DEBUG`, `DEFAULT`, `WARNING`, `ERROR`\n- `version`: `string`\n- `traceName`: `stringOptions`\n- `userId`: `string`\n- `sessionId`: `string`\n- `tags`: `arrayOptions`\n- `metadata`: `stringObject`, requires `key`\n- `isRootObservation`: `boolean`; true when the observation has no parent or is explicitly marked as an application root\n- `parentObservationId`: `null`\n- `experimentId`: `stringOptions`\n- `isExperimentItemRootSpan`: `boolean`\n- `calledToolNames`: `arrayOptions`\n- `toolCalls`: `number`, the number of tool calls on the observation\n- `datasetId`: `stringOptions`. Use dataset `id` values from `GET /api/public/v2/datasets`, not dataset names.',
  )

export type EvaluationRuleFilterSchema = typeof EvaluationRuleFilterSchema.infer

export const EvaluationRuleReadFilterBaseSchema = type({
  type: type('string').describe(
    'Stored filter type. This is not broken down into separate public response types.',
  ),
  column: 'string',
  operator: 'string',
  'value?': type('unknown | null').describe(
    'Stored filter value. Its shape depends on the filter type.',
  ),
}).describe('Stored filter returned verbatim by evaluation-rule read endpoints.')

export type EvaluationRuleReadFilterBaseSchema = typeof EvaluationRuleReadFilterBaseSchema.infer

export const EvaluationRuleReadFilterWithKeySchema = EvaluationRuleReadFilterBaseSchema

export type EvaluationRuleReadFilterWithKeySchema =
  typeof EvaluationRuleReadFilterWithKeySchema.infer

export const EvaluationRuleReadFilterSchema = type(EvaluationRuleReadFilterWithKeySchema)
  .or(EvaluationRuleReadFilterBaseSchema)
  .describe(
    'Filter returned verbatim by evaluation-rule read endpoints.\n\nFilters with a stored `key` use the keyed shape. All other filters use the base shape. Response filters are intentionally not broken down by their internal `type` value.',
  )

export type EvaluationRuleReadFilterSchema = typeof EvaluationRuleReadFilterSchema.infer

export const PublicApiErrorCodeSchema = type(
  "'authentication_failed' | 'access_denied' | 'invalid_request' | 'invalid_query' | 'invalid_body' | 'resource_not_found' | 'conflict' | 'rate_limited' | 'method_not_allowed' | 'internal_error'",
).describe(
  'Stable machine-readable error code returned by the evaluators and evaluation-rules API.',
)

export type PublicApiErrorCodeSchema = typeof PublicApiErrorCodeSchema.infer

export const PublicApiValidationIssueSchema = type({
  code: type('string').describe('Validator issue code.'),
  message: type('string').describe('Human-readable explanation.'),
  path: type('unknown[]').describe('Path to the invalid request field.'),
}).describe('One request validation issue.')

export type PublicApiValidationIssueSchema = typeof PublicApiValidationIssueSchema.infer

export const PublicApiErrorDetailsSchema = type({
  'issues?': type(type(PublicApiValidationIssueSchema).array())
    .or('null')
    .describe('Validation issues for an invalid request body or query.'),
  'retryAfterSeconds?': type('number.integer | null').describe(
    'Number of seconds to wait before retrying a rate-limited request.',
  ),
  'limit?': type('number.integer | null').describe('Rate-limit request allowance.'),
  'remaining?': type('number.integer | null').describe(
    'Remaining requests in the current rate-limit window.',
  ),
  'resetAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Time when the current rate-limit window resets.'),
}).describe('Optional structured context for validation and rate-limit errors.')

export type PublicApiErrorDetailsSchema = typeof PublicApiErrorDetailsSchema.infer

export const PublicApiErrorSchema = type({
  message: type('string').describe('Human-readable description of the failure.'),
  code: PublicApiErrorCodeSchema.describe('Stable machine-readable error code.'),
  'details?': type(PublicApiErrorDetailsSchema)
    .or('null')
    .describe('Optional structured validation or rate-limit context.'),
}).describe(
  'Standard error response for the stable evaluators and evaluation-rules API.\n\nUse the HTTP status for the broad failure class and `code` for programmatic handling. `details` is included when field-level validation or retry information is available.',
)

export type PublicApiErrorSchema = typeof PublicApiErrorSchema.infer

export const EvaluationRuleEvaluatorAssignmentInputSchema = type({
  evaluatorId: type('string').describe(
    "Stable evaluator identifier. The rule automatically uses that evaluator's latest version.",
  ),
  'variableMapping?': type(type(PromptVariableMappingInputSchema).array())
    .or('null')
    .describe(
      "Rule-specific prompt-variable mapping.\n\nSet to `null` or omit to inherit the evaluator's latest default mapping. Code evaluators use the fixed runtime mapping and should use `null`.",
    ),
})

export type EvaluationRuleEvaluatorAssignmentInputSchema =
  typeof EvaluationRuleEvaluatorAssignmentInputSchema.infer

export const EvaluatorAssignmentSchema = type({
  evaluatorId: type('string').describe(
    'Stable identifier of the evaluator associated with this rule.',
  ),
  variableMapping: type(type(PromptVariableMappingSchema).array())
    .or('null')
    .describe(
      "Stored rule-specific override, or `null` when the evaluator's latest default mapping is inherited. Legacy mappings are returned as an explicit `legacy` variant.",
    ),
})

export type EvaluatorAssignmentSchema = typeof EvaluatorAssignmentSchema.infer

export const CreatorSchema = type({
  id: type('string').describe('User identifier.'),
  name: type('string | null').describe('User name, or `null` when unavailable.'),
}).describe('User who created the resource, or `null` when no user can be resolved.')

export type CreatorSchema = typeof CreatorSchema.infer

export const EvaluationRuleSchema = type({
  id: type('string').describe('Stable evaluation-rule identifier.'),
  name: type('string').describe(
    'Human-readable rule name. This is independent from evaluator names and does not need to be unique.',
  ),
  createdBy: type(CreatorSchema)
    .or('null')
    .describe('User who created this rule, or `null` when no user can be resolved.'),
  enabled: type('boolean').describe('Whether live execution is enabled for this rule.'),
  sampling: type('number').describe(
    'Fraction of matching observations that should be evaluated.\n\nMust be between `0` and `1`.\n- `1` evaluates every matching observation.\n- `0.25` evaluates approximately 25% of matching observations.',
  ),
  filter: type(EvaluationRuleReadFilterSchema)
    .array()
    .describe(
      'List of stored filter conditions returned verbatim. Filters with a `key` use the keyed response shape; all others use the base shape. These response shapes are not broken down by internal filter type. An empty list matches every incoming object.',
    ),
  evaluatorAssignments: type(EvaluatorAssignmentSchema)
    .array()
    .describe('Evaluators attached to this rule in deterministic assignment order.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the evaluation rule was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the evaluation rule was last updated.'),
}).describe(
  'Live evaluation rule for incoming observations.\n\nA rule determines which evaluators should be used, which observations should trigger scoring, how often scoring should run, and which observation fields should populate prompt variables.',
)

export type EvaluationRuleSchema = typeof EvaluationRuleSchema.infer

export const CreateEvaluationRuleRequestSchema = type({
  name: type('string').describe(
    'Human-readable rule name. Names are not identifiers and do not need to be unique.',
  ),
  enabled: type('boolean').describe(
    'Whether live execution should start immediately. Enabled rules require at least one evaluator assignment.',
  ),
  'sampling?': type('number | null').describe(
    'Fraction of matching observations to evaluate. Omit this field to use the default of `1`, which evaluates every match. `null` is not accepted.',
  ),
  'filter?': type(type(EvaluationRuleFilterSchema).array())
    .or('null')
    .describe(
      'Conditions used to select observations. Defaults to an empty list, which matches every incoming observation.',
    ),
  evaluatorAssignments: type(EvaluationRuleEvaluatorAssignmentInputSchema)
    .array()
    .describe(
      'Evaluators to attach to this rule. Disabled rules may use an empty list as a draft.',
    ),
})

export type CreateEvaluationRuleRequestSchema = typeof CreateEvaluationRuleRequestSchema.infer

export const UpdateEvaluationRuleRequestSchema = type({
  'name?': type('string | null').describe('New human-readable rule name.'),
  'enabled?': type('boolean | null').describe('New desired live-execution state.'),
  'sampling?': type('number | null').describe(
    'New fraction of matching observations to evaluate. Omit to keep the current value.',
  ),
  'filter?': type(type(EvaluationRuleFilterSchema).array())
    .or('null')
    .describe(
      'Complete replacement filter list. An empty list matches every incoming observation.',
    ),
  'evaluatorAssignments?': type(type(EvaluationRuleEvaluatorAssignmentInputSchema).array())
    .or('null')
    .describe('Complete replacement assignment list. An empty list disables the rule.'),
}).describe('At least one field must be provided.')

export type UpdateEvaluationRuleRequestSchema = typeof UpdateEvaluationRuleRequestSchema.infer

export const UtilsCursorMetaResponseSchema = type({
  'cursor?': type('string | null').describe(
    'Opaque cursor for the next page. Omitted when there is no next page.',
  ),
}).describe('Metadata for cursor-based pagination.')

export type UtilsCursorMetaResponseSchema = typeof UtilsCursorMetaResponseSchema.infer

export const CursorMetaSchema = UtilsCursorMetaResponseSchema.describe(
  'Cursor pagination metadata.',
)

export type CursorMetaSchema = typeof CursorMetaSchema.infer

export const EvaluationRulesPageSchema = type({
  data: type(EvaluationRuleSchema).array().describe('Evaluation rules for this page.'),
  meta: CursorMetaSchema.describe('Cursor pagination metadata.'),
})

export type EvaluationRulesPageSchema = typeof EvaluationRulesPageSchema.infer

export const DeletedEvaluationRuleSchema = type({
  id: type('string').describe('Identifier of the deleted evaluation rule.'),
}).describe('Confirmation returned after successful evaluation-rule deletion.')

export type DeletedEvaluationRuleSchema = typeof DeletedEvaluationRuleSchema.infer

export const EvaluatorModelConfigSchema = type({
  provider: type('string').describe(
    'Provider identifier, for example `openai` or `anthropic`.\n\nTo discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values.',
  ),
  model: type('string').describe(
    'Model identifier exposed by the provider, for example `gpt-4.1-mini`.',
  ),
}).describe(
  "Explicit model configuration for an evaluator.\n\nIf the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model.\nIf provided, the model must be available to the project when the evaluator or evaluation rule is enabled.",
)

export type EvaluatorModelConfigSchema = typeof EvaluatorModelConfigSchema.infer

export const EvaluatorChatMessageRoleSchema = type("'system' | 'user' | 'assistant'").describe(
  'Role of an evaluator prompt message.',
)

export type EvaluatorChatMessageRoleSchema = typeof EvaluatorChatMessageRoleSchema.infer

export const EvaluatorChatMessageSchema = type({
  role: EvaluatorChatMessageRoleSchema,
  content: type('string').describe(
    'Message content. Evaluator variables use `{{variable}}` syntax.',
  ),
}).describe('One chat message in an evaluator prompt.')

export type EvaluatorChatMessageSchema = typeof EvaluatorChatMessageSchema.infer

export const EvaluatorChatPromptSchema = type(EvaluatorChatMessageSchema)
  .array()
  .describe(
    'An ordered list of chat messages. A system message is only allowed as the first message.',
  )

export type EvaluatorChatPromptSchema = typeof EvaluatorChatPromptSchema.infer

export const EvaluatorChatPromptInputSchema = type('string')
  .or(EvaluatorChatPromptSchema)
  .describe('A user prompt string shortcut, or an ordered list of chat messages.')

export type EvaluatorChatPromptInputSchema = typeof EvaluatorChatPromptInputSchema.infer

export const EvaluatorVersionBaseSchema = type({
  id: type('string').describe('Stable identifier of this evaluator version.'),
  version: type('number.integer').describe('Monotonically increasing evaluator version number.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when this evaluator version was created.'),
  createdBy: type(CreatorSchema)
    .or('null')
    .describe('User who created this version, or `null` when no user can be resolved.'),
})

export type EvaluatorVersionBaseSchema = typeof EvaluatorVersionBaseSchema.infer

export const LlmAsJudgeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type LlmAsJudgeEvaluatorVersionSchema = typeof LlmAsJudgeEvaluatorVersionSchema.infer

export const CodeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type CodeEvaluatorVersionSchema = typeof CodeEvaluatorVersionSchema.infer

export const DecisionModelEntrySchema = type(
  'string | unknown | unknown[] | number | boolean',
).describe(
  'Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions.',
)

export type DecisionModelEntrySchema = typeof DecisionModelEntrySchema.infer

export const DecisionModelChoiceCriterionSchema = type({
  value: type('string').describe(
    'Answer value stored as the categorical score value. Must be unique within the question.',
  ),
  'description?': type(DecisionModelEntrySchema)
    .or('null')
    .describe('Optional description of when this answer applies.'),
}).describe('One allowed answer of a `choice` question.')

export type DecisionModelChoiceCriterionSchema = typeof DecisionModelChoiceCriterionSchema.infer

export const DecisionModelScoreCriterionSchema = type({
  description: DecisionModelEntrySchema.describe('Description of this level.'),
}).describe('One level of a `score` question, ordered from lowest to highest.')

export type DecisionModelScoreCriterionSchema = typeof DecisionModelScoreCriterionSchema.infer

export const DecisionModelBooleanCriterionSchema = type({
  description: DecisionModelEntrySchema.describe('Description of when this answer applies.'),
}).describe('One answer of a `boolean` question.')

export type DecisionModelBooleanCriterionSchema = typeof DecisionModelBooleanCriterionSchema.infer

export const DecisionModelBooleanCriteriaSchema = type({
  'true?': type(DecisionModelBooleanCriterionSchema)
    .or('null')
    .describe('When the statement is true.'),
  'false?': type(DecisionModelBooleanCriterionSchema)
    .or('null')
    .describe('When the statement is false.'),
}).describe(
  'Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies.',
)

export type DecisionModelBooleanCriteriaSchema = typeof DecisionModelBooleanCriteriaSchema.infer

export const DecisionModelChoiceQuestionSchema = type({
  id: type('string').describe('Question identifier. Must be unique within the evaluator.'),
  scoreName: type('string').describe(
    'Name of the score this question produces. Must be unique within the evaluator.',
  ),
  instructions: DecisionModelEntrySchema.describe(
    'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  ),
  criteria: type(DecisionModelChoiceCriterionSchema)
    .array()
    .describe('The allowed answers. Between 2 and 255, with unique values.'),
}).describe('Pick one of a fixed list of options. Produces a categorical score.')

export type DecisionModelChoiceQuestionSchema = typeof DecisionModelChoiceQuestionSchema.infer

export const DecisionModelScoreQuestionSchema = type({
  id: type('string').describe('Question identifier. Must be unique within the evaluator.'),
  scoreName: type('string').describe(
    'Name of the score this question produces. Must be unique within the evaluator.',
  ),
  instructions: DecisionModelEntrySchema.describe(
    'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  ),
  criteria: type(DecisionModelScoreCriterionSchema)
    .array()
    .describe('The levels of the scale. Between 2 and 10, ordered from lowest to highest.'),
}).describe('Rate on an ordered scale. Produces a numeric score.')

export type DecisionModelScoreQuestionSchema = typeof DecisionModelScoreQuestionSchema.infer

export const DecisionModelBooleanQuestionSchema = type({
  id: type('string').describe('Question identifier. Must be unique within the evaluator.'),
  scoreName: type('string').describe(
    'Name of the score this question produces. Must be unique within the evaluator.',
  ),
  instructions: DecisionModelEntrySchema.describe(
    'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
  ),
  'criteria?': type(DecisionModelBooleanCriteriaSchema)
    .or('null')
    .describe('Optional descriptions of when the statement is true and when it is false.'),
}).describe(
  'Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true.',
)

export type DecisionModelBooleanQuestionSchema = typeof DecisionModelBooleanQuestionSchema.infer

export const DecisionModelQuestionSchema = type(
  type(type(type({ 'type?': "'choice'" })).and(DecisionModelChoiceQuestionSchema)).or(
    type(type({ 'type?': "'score'" })).and(DecisionModelScoreQuestionSchema),
  ),
)
  .or(type(type({ 'type?': "'boolean'" })).and(DecisionModelBooleanQuestionSchema))
  .describe(
    'One typed question answered by a decision-model evaluator. Each question produces one score.',
  )

export type DecisionModelQuestionSchema = typeof DecisionModelQuestionSchema.infer

export const DecisionModelEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type DecisionModelEvaluatorVersionSchema = typeof DecisionModelEvaluatorVersionSchema.infer

export const EvaluatorVersionSchema = type(
  type(type(type({ 'type?': "'llm_as_judge'" })).and(LlmAsJudgeEvaluatorVersionSchema)).or(
    type(type({ 'type?': "'code'" })).and(CodeEvaluatorVersionSchema),
  ),
).or(type(type({ 'type?': "'decision_model'" })).and(DecisionModelEvaluatorVersionSchema))

export type EvaluatorVersionSchema = typeof EvaluatorVersionSchema.infer

export const EvaluationRuleAssignmentSchema = type({
  evaluationRuleId: type('string').describe('Stable identifier of the assigned evaluation rule.'),
  'variableMappingOverride?': type(type(PromptVariableMappingSchema).array())
    .or('null')
    .describe(
      "Rule-specific variable mapping override. Omitted when the evaluator's latest default mapping is inherited. Legacy mappings use the explicit `legacy` variant.",
    ),
}).describe('Evaluation-rule assignment associated with this evaluator.')

export type EvaluationRuleAssignmentSchema = typeof EvaluationRuleAssignmentSchema.infer

export const EvaluatorStatusSchema = type("'active' | 'paused'").describe(
  'Effective evaluator runtime status.\n\n- `active`: the evaluator can run.\n- `paused`: Langfuse paused execution until the underlying issue is resolved.',
)

export type EvaluatorStatusSchema = typeof EvaluatorStatusSchema.infer

export const EvaluatorBaseSchema = type({
  id: type('string').describe('Stable identifier of this evaluator across all versions.'),
  name: type('string').describe(
    'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  ),
  description: type('string | null').describe('Optional human-readable evaluator description.'),
  createdBy: type(CreatorSchema)
    .or('null')
    .describe('User who created this evaluator, or `null` when no user can be resolved.'),
  status: EvaluatorStatusSchema.describe(
    'Effective evaluator status after Langfuse validates its runtime configuration.',
  ),
  pausedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the evaluator was paused, otherwise `null`.'),
  pausedReason: type('string | null').describe(
    'Machine-readable reason when `status=paused`, otherwise `null`.',
  ),
  pausedMessage: type('string | null').describe(
    'Human-readable explanation when `status=paused`, otherwise `null`.',
  ),
  evaluationRuleAssignments: type(EvaluationRuleAssignmentSchema)
    .array()
    .describe(
      'All modern and legacy evaluation-rule assignments in newest-assignment-first order. Rule-specific mappings are exposed as `variableMappingOverride`; inherited defaults are omitted.',
    ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the evaluator was created.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the evaluator was last updated.'),
  versionId: type('string').describe('Stable identifier of the latest evaluator version.'),
  version: type('number.integer').describe(
    'Monotonically increasing latest evaluator version number.',
  ),
  versionCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the latest evaluator version was created.'),
  versionCreatedBy: type(CreatorSchema)
    .or('null')
    .describe(
      'User who created the latest evaluator version, or `null` when no user can be resolved.',
    ),
})

export type EvaluatorBaseSchema = typeof EvaluatorBaseSchema.infer

export const LlmAsJudgeEvaluatorSchema = EvaluatorBaseSchema

export type LlmAsJudgeEvaluatorSchema = typeof LlmAsJudgeEvaluatorSchema.infer

export const CodeEvaluatorSchema = EvaluatorBaseSchema

export type CodeEvaluatorSchema = typeof CodeEvaluatorSchema.infer

export const DecisionModelEvaluatorSchema = EvaluatorBaseSchema

export type DecisionModelEvaluatorSchema = typeof DecisionModelEvaluatorSchema.infer

export const EvaluatorSchema = type(
  type(type(type({ 'type?': "'llm_as_judge'" })).and(LlmAsJudgeEvaluatorSchema)).or(
    type(type({ 'type?': "'code'" })).and(CodeEvaluatorSchema),
  ),
)
  .or(type(type({ 'type?': "'decision_model'" })).and(DecisionModelEvaluatorSchema))
  .describe(
    'One evaluator that can be used for scoring.\n\nAn evaluator describes **how** to score data. Associated evaluation rules describe **which** live objects should be evaluated.',
  )

export type EvaluatorSchema = typeof EvaluatorSchema.infer

export const CreateLlmAsJudgeEvaluatorRequestSchema = type({
  name: type('string').describe(
    'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  ),
  'description?': type('string | null').describe('Optional human-readable evaluator description.'),
  type: type("'llm_as_judge'").describe('Evaluator type.'),
  prompt: EvaluatorChatPromptInputSchema.describe(
    'User prompt string shortcut or an ordered list of chat messages.',
  ),
  'modelConfig?': type(EvaluatorModelConfigSchema)
    .or('null')
    .describe(
      "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
    ),
  'variableMapping?': type(type(PromptVariableMappingInputSchema).array())
    .or('null')
    .describe('Default prompt-variable mapping, or `null` when no default is configured.'),
  outputDefinition: EvaluatorOutputDefinitionSchema.describe(
    'Structured output schema returned by this evaluator. Do not include an internal persistence version.',
  ),
})

export type CreateLlmAsJudgeEvaluatorRequestSchema =
  typeof CreateLlmAsJudgeEvaluatorRequestSchema.infer

export const CreateCodeEvaluatorRequestSchema = type({
  name: type('string').describe(
    'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  ),
  'description?': type('string | null').describe('Optional human-readable evaluator description.'),
  type: type("'code'").describe('Evaluator type.'),
  sourceCode: type('string').describe('Source code executed for each matched observation.'),
  sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema.describe(
    'Runtime language used to execute the source code.',
  ),
})

export type CreateCodeEvaluatorRequestSchema = typeof CreateCodeEvaluatorRequestSchema.infer

export const CreateDecisionModelEvaluatorRequestSchema = type({
  name: type('string').describe(
    'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
  ),
  'description?': type('string | null').describe('Optional human-readable evaluator description.'),
  type: type("'decision_model'").describe('Evaluator type.'),
  questions: type(DecisionModelQuestionSchema)
    .array()
    .describe('Between 1 and 50 typed questions. Question ids and score names must be unique.'),
  modelConfig: EvaluatorModelConfigSchema.describe(
    'Decision-model connection and model. Required.\n\nThe provider must be a decision-model connection of the project. Call `GET /api/public/llm-connections` to discover available providers.',
  ),
  variableMapping: type(PromptVariableMappingInputSchema)
    .array()
    .describe(
      'At least one mapping from observation data to a state key. Each `variable` is a state key that starts with a letter or underscore and contains only letters, digits, and underscores.',
    ),
})

export type CreateDecisionModelEvaluatorRequestSchema =
  typeof CreateDecisionModelEvaluatorRequestSchema.infer

export const CreateEvaluatorRequestSchema = type(
  type(type(type({ 'type?': "'llm_as_judge'" })).and(CreateLlmAsJudgeEvaluatorRequestSchema)).or(
    type(type({ 'type?': "'code'" })).and(CreateCodeEvaluatorRequestSchema),
  ),
)
  .or(type(type({ 'type?': "'decision_model'" })).and(CreateDecisionModelEvaluatorRequestSchema))
  .describe(
    'Initial evaluator definition with metadata and definition fields at the same level. The returned evaluator starts at version `1`.',
  )

export type CreateEvaluatorRequestSchema = typeof CreateEvaluatorRequestSchema.infer

export const UpdateEvaluatorMetadataRequestSchema = type({
  'name?': type('string | null').describe('New human-readable evaluator name.'),
  'description?': type('string | null').describe('New description. Set to `null` to clear it.'),
}).describe('Metadata-only update. At least one field must be provided.')

export type UpdateEvaluatorMetadataRequestSchema = typeof UpdateEvaluatorMetadataRequestSchema.infer

export const UpdateLlmAsJudgeEvaluatorRequestSchema = type({
  'name?': type('string | null').describe('New human-readable evaluator name.'),
  'description?': type('string | null').describe('New description. Set to `null` to clear it.'),
  type: type("'llm_as_judge'").describe(
    'Evaluator type. The type of an existing evaluator cannot change.',
  ),
  prompt: EvaluatorChatPromptInputSchema.describe(
    'Complete replacement user prompt string or an ordered list of chat messages.',
  ),
  'modelConfig?': type(EvaluatorModelConfigSchema)
    .or('null')
    .describe(
      "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
    ),
  'variableMapping?': type(type(PromptVariableMappingInputSchema).array())
    .or('null')
    .describe(
      'Complete replacement default variable mapping, or `null` when no default is configured.',
    ),
  outputDefinition: EvaluatorOutputDefinitionSchema.describe(
    'Complete replacement output schema. Do not include an internal persistence version.',
  ),
})

export type UpdateLlmAsJudgeEvaluatorRequestSchema =
  typeof UpdateLlmAsJudgeEvaluatorRequestSchema.infer

export const UpdateCodeEvaluatorRequestSchema = type({
  'name?': type('string | null').describe('New human-readable evaluator name.'),
  'description?': type('string | null').describe('New description. Set to `null` to clear it.'),
  type: type("'code'").describe('Evaluator type. The type of an existing evaluator cannot change.'),
  sourceCode: type('string').describe('Complete replacement source code.'),
  sourceCodeLanguage: CodeEvaluatorSourceCodeLanguageSchema.describe(
    'Runtime language used to execute the source code.',
  ),
})

export type UpdateCodeEvaluatorRequestSchema = typeof UpdateCodeEvaluatorRequestSchema.infer

export const UpdateDecisionModelEvaluatorRequestSchema = type({
  'name?': type('string | null').describe('New human-readable evaluator name.'),
  'description?': type('string | null').describe('New description. Set to `null` to clear it.'),
  type: type("'decision_model'").describe(
    'Evaluator type. The type of an existing evaluator cannot change.',
  ),
  questions: type(DecisionModelQuestionSchema)
    .array()
    .describe('Complete replacement list of typed questions.'),
  modelConfig: EvaluatorModelConfigSchema.describe(
    'Decision-model connection and model. Required.',
  ),
  variableMapping: type(PromptVariableMappingInputSchema)
    .array()
    .describe('Complete replacement mapping from observation data to state keys.'),
})

export type UpdateDecisionModelEvaluatorRequestSchema =
  typeof UpdateDecisionModelEvaluatorRequestSchema.infer

export const UpdateEvaluatorRequestSchema = type(
  type(type(UpdateEvaluatorMetadataRequestSchema).or(UpdateLlmAsJudgeEvaluatorRequestSchema)).or(
    UpdateCodeEvaluatorRequestSchema,
  ),
)
  .or(UpdateDecisionModelEvaluatorRequestSchema)
  .describe(
    'Metadata-only update or complete flattened definition replacement. At least one field must be provided.',
  )

export type UpdateEvaluatorRequestSchema = typeof UpdateEvaluatorRequestSchema.infer

export const EvaluatorsPageSchema = type({
  data: type(EvaluatorSchema).array().describe('Evaluators for this page.'),
  meta: CursorMetaSchema.describe('Cursor pagination metadata.'),
})

export type EvaluatorsPageSchema = typeof EvaluatorsPageSchema.infer

export const EvaluatorVersionsPageSchema = type({
  data: type(EvaluatorVersionSchema)
    .array()
    .describe('Evaluator versions for this page in newest-first order.'),
  meta: CursorMetaSchema.describe('Cursor pagination metadata.'),
})

export type EvaluatorVersionsPageSchema = typeof EvaluatorVersionsPageSchema.infer

export const DeletedEvaluatorSchema = type({
  id: type('string').describe('Identifier of the deleted evaluator.'),
}).describe('Confirmation returned after successful evaluator deletion.')

export type DeletedEvaluatorSchema = typeof DeletedEvaluatorSchema.infer

export const ScoreSubjectTraceV3Schema = type({ id: type('string').describe('The trace ID.') })

export type ScoreSubjectTraceV3Schema = typeof ScoreSubjectTraceV3Schema.infer

export const ScoreSubjectObservationV3Schema = type({
  id: type('string').describe('The observation ID.'),
  'traceId?': type('string | null').describe('The parent trace ID, if available.'),
})

export type ScoreSubjectObservationV3Schema = typeof ScoreSubjectObservationV3Schema.infer

export const ScoreSubjectSessionV3Schema = type({ id: type('string').describe('The session ID.') })

export type ScoreSubjectSessionV3Schema = typeof ScoreSubjectSessionV3Schema.infer

export const ScoreSubjectExperimentV3Schema = type({
  id: type('string').describe('The dataset run ID (experiment ID).'),
})

export type ScoreSubjectExperimentV3Schema = typeof ScoreSubjectExperimentV3Schema.infer

export const ScoreSubjectV3Schema = type(
  type(
    type(type(type({ 'kind?': "'trace'" })).and(ScoreSubjectTraceV3Schema)).or(
      type(type({ 'kind?': "'observation'" })).and(ScoreSubjectObservationV3Schema),
    ),
  ).or(type(type({ 'kind?': "'session'" })).and(ScoreSubjectSessionV3Schema)),
)
  .or(type(type({ 'kind?': "'experiment'" })).and(ScoreSubjectExperimentV3Schema))
  .describe(
    'A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment.',
  )

export type ScoreSubjectV3Schema = typeof ScoreSubjectV3Schema.infer

export const BaseScoreV3Schema = type({
  id: 'string',
  projectId: 'string',
  name: 'string',
  source: ScoreSourceSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  environment: type('string').describe('The environment from which this score originated.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'comment?': type('string | null').describe(
    'Optional comment attached to the score. Present when "details" is included in the fields parameter.',
  ),
  'configId?': type('string | null').describe(
    'The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter.',
  ),
  'metadata?': type('unknown | null').describe(
    'Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter.',
  ),
  'authorUserId?': type('string | null').describe(
    'The user who created this score, if available. Present when "annotation" is included in the fields parameter.',
  ),
  'queueId?': type('string | null').describe(
    'The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter.',
  ),
  'subject?': type(ScoreSubjectV3Schema)
    .or('null')
    .describe(
      'The entity this score is attached to (trace, observation, session, or experiment). Present when "subject" is included in the fields parameter.',
    ),
})

export type BaseScoreV3Schema = typeof BaseScoreV3Schema.infer

export const NumericScoreV3Schema = BaseScoreV3Schema

export type NumericScoreV3Schema = typeof NumericScoreV3Schema.infer

export const BooleanScoreV3Schema = BaseScoreV3Schema

export type BooleanScoreV3Schema = typeof BooleanScoreV3Schema.infer

export const CategoricalScoreV3Schema = BaseScoreV3Schema

export type CategoricalScoreV3Schema = typeof CategoricalScoreV3Schema.infer

export const TextScoreV3Schema = BaseScoreV3Schema

export type TextScoreV3Schema = typeof TextScoreV3Schema.infer

export const CorrectionScoreV3Schema = BaseScoreV3Schema

export type CorrectionScoreV3Schema = typeof CorrectionScoreV3Schema.infer

export const ScoreV3Schema = type(
  type(
    type(
      type(type(type({ 'dataType?': "'NUMERIC'" })).and(NumericScoreV3Schema)).or(
        type(type({ 'dataType?': "'BOOLEAN'" })).and(BooleanScoreV3Schema),
      ),
    ).or(type(type({ 'dataType?': "'CATEGORICAL'" })).and(CategoricalScoreV3Schema)),
  ).or(type(type({ 'dataType?': "'TEXT'" })).and(TextScoreV3Schema)),
).or(type(type({ 'dataType?': "'CORRECTION'" })).and(CorrectionScoreV3Schema))

export type ScoreV3Schema = typeof ScoreV3Schema.infer

export const ExperimentSchema = type({
  id: 'string',
  name: 'string',
  description: 'string | null',
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Start of the experiment, i.e. the earliest event within the\nrequested time range. Clipped to `fromStartTime` when the\nexperiment started before the requested range.',
  ),
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End of the experiment, i.e. the latest event end within the\nrequested time range.'),
  itemCount: type('number.integer').describe(
    'Number of experiment items within the requested time range.',
  ),
  datasetId: type('string | null').describe(
    'Null when the experiment is not associated with a dataset.',
  ),
  'metadata?': type('unknown | null').describe(
    'Included only when `fields=metadata` is requested.',
  ),
  'scores?': type(type(ScoreV3Schema).array())
    .or('null')
    .describe(
      'Included only when `fields=scores` is requested. Contains scores directly attached to the experiment.',
    ),
})

export type ExperimentSchema = typeof ExperimentSchema.infer

export const ExperimentsResponseMetaSchema = UtilsCursorMetaResponseSchema.describe(
  'Metadata for cursor-based pagination.',
)

export type ExperimentsResponseMetaSchema = typeof ExperimentsResponseMetaSchema.infer

export const ExperimentsResponseSchema = type({
  data: type(ExperimentSchema).array(),
  meta: ExperimentsResponseMetaSchema,
})

export type ExperimentsResponseSchema = typeof ExperimentsResponseSchema.infer

export const ExperimentItemSchema = type({
  id: 'string',
  traceId: 'string',
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  endTime: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  level: ObservationLevelSchema,
  environment: 'string',
  experimentId: 'string',
  experimentName: 'string',
  experimentItemId: 'string',
  'experimentDatasetId?': type('string | null').describe(
    'Included when `fields=dataset` is requested.',
  ),
  'experimentItemVersion?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Included when `fields=dataset` is requested.'),
  'input?': type('unknown | null').describe('Included when `fields=io` is requested.'),
  'output?': type('unknown | null').describe('Included when `fields=io` is requested.'),
  'expectedOutput?': type('unknown | null').describe('Included when `fields=io` is requested.'),
  'metadata?': type('unknown | null').describe('Included when `fields=metadata` is requested.'),
  'experimentItemMetadata?': type('unknown | null').describe(
    'Included when `fields=itemMetadata` is requested.',
  ),
  'experimentMetadata?': type('unknown | null').describe(
    'Included when `fields=experimentMetadata` is requested.',
  ),
  'experimentDescription?': type('string | null').describe(
    'Included when `fields=experimentMetadata` is requested.',
  ),
  'scores?': type(type(ScoreV3Schema).array())
    .or('null')
    .describe(
      'Included only when `fields=scores` is requested. Contains item and trace scores only; experiment-level scores are returned by the experiments endpoint.',
    ),
})

export type ExperimentItemSchema = typeof ExperimentItemSchema.infer

export const ExperimentItemsResponseSchema = type({
  data: type(ExperimentItemSchema).array(),
  meta: ExperimentsResponseMetaSchema,
})

export type ExperimentItemsResponseSchema = typeof ExperimentItemsResponseSchema.infer

export const FeedbackTargetTypeSchema = type(
  "'skill' | 'mcp-tool' | 'cli' | 'docs' | 'public-api' | 'other'",
)

export type FeedbackTargetTypeSchema = typeof FeedbackTargetTypeSchema.infer

export const SubmitFeedbackRequestSchema = type({
  targetType: FeedbackTargetTypeSchema.describe('Category of the thing the feedback is about.'),
  target: type('string').describe(
    "The specific instance within targetType: the skill name, MCP tool name, CLI command, API endpoint path, or docs page path (e.g. 'queryMetrics', '/docs/mcp'). An identifier, not a sentence. Must be between 1 and 200 characters.",
  ),
  feedback: type('string').describe(
    'Concise feedback text approved by the user. Must be between 1 and 3000 characters.',
  ),
  'goal?': type('string | null').describe(
    'Optional user-approved goal or use case they were trying to achieve. Must be between 1 and 1500 characters when provided. Do not include secrets, customer data, trace payloads, or broad unrelated context.',
  ),
  'referenceUrl?': type('string | null').describe(
    'Optional HTTP(S) reference URL. Langfuse stores it as text for triage and does not fetch it.',
  ),
})

export type SubmitFeedbackRequestSchema = typeof SubmitFeedbackRequestSchema.infer

export const SubmitFeedbackResponseSchema = type({
  id: type('string').describe('Correlation ID for the submitted feedback.'),
})

export type SubmitFeedbackResponseSchema = typeof SubmitFeedbackResponseSchema.infer

export const HealthResponseSchema = type({
  version: type('string').describe('Langfuse server version'),
  status: 'string',
})

export type HealthResponseSchema = typeof HealthResponseSchema.infer

export const LlmConnectionSchema = type({
  id: 'string',
  provider: type('string').describe(
    "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
  ),
  adapter: type('string').describe('The adapter used to interface with the LLM'),
  displaySecretKey: type('string').describe(
    'Masked version of the secret key for display purposes',
  ),
  'baseURL?': type('string | null').describe('Custom base URL for the LLM API'),
  customModels: type('string[]').describe(
    'List of custom model names available for this connection',
  ),
  withDefaultModels: type('boolean').describe('Whether to include default models for this adapter'),
  extraHeaderKeys: type('string[]').describe(
    'Keys of extra headers sent with requests (values excluded for security)',
  ),
  'config?': type('unknown | null').describe(
    'Adapter-specific configuration. Required for Bedrock (`{"region":"us-east-1"}`, optionally with `"customModelConfig"`), optional for OpenAI (`{"useResponsesApi":true}`), optional for VertexAI (`{"location":"us-central1"}`), not used by other adapters.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('LLM API connection configuration (secrets excluded)')

export type LlmConnectionSchema = typeof LlmConnectionSchema.infer

export const PaginatedLlmConnectionsSchema = type({
  data: type(LlmConnectionSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedLlmConnectionsSchema = typeof PaginatedLlmConnectionsSchema.infer

export const LlmAdapterSchema = type(
  "'anthropic' | 'openai' | 'azure' | 'bedrock' | 'google-vertex-ai' | 'google-ai-studio'",
)

export type LlmAdapterSchema = typeof LlmAdapterSchema.infer

export const UpsertLlmConnectionRequestSchema = type({
  provider: type('string').describe(
    "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
  ),
  adapter: LlmAdapterSchema.describe('The adapter used to interface with the LLM'),
  secretKey: type('string').describe('Secret key for the LLM API.'),
  'baseURL?': type('string | null').describe('Custom base URL for the LLM API'),
  'customModels?': type('string[] | null').describe('List of custom model names'),
  'withDefaultModels?': type('boolean | null').describe(
    'Whether to include default models. Default is true.',
  ),
  'extraHeaders?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Extra headers to send with requests'),
  'config?': type('unknown | null').describe(
    'Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`)\n  Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile ARNs, whose id does not show that they run an Anthropic model.\n- **OpenAI**: Optional. If provided, must be `{"useResponsesApi": <boolean>}` to control whether Langfuse routes calls through OpenAI\'s Responses API. - **VertexAI**: Optional. If provided, must be `{"location": "<gcp-location>"}` (e.g., `{"location":"us-central1"}`) - **Other adapters**: Not supported. Omit this field or set to null.',
  ),
}).describe('Request to create or update an LLM connection (upsert)')

export type UpsertLlmConnectionRequestSchema = typeof UpsertLlmConnectionRequestSchema.infer

export const DeleteLlmConnectionResponseSchema = type({ message: 'string' })

export type DeleteLlmConnectionResponseSchema = typeof DeleteLlmConnectionResponseSchema.infer

export const GetMediaResponseSchema = type({
  mediaId: type('string').describe('The unique langfuse identifier of a media record'),
  contentType: type('string').describe('The MIME type of the media record'),
  contentLength: type('number.integer').describe('The size of the media record in bytes'),
  uploadedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the media record was uploaded'),
  url: type('string').describe('The download URL of the media record'),
  urlExpiry: type('string').describe('The expiry date and time of the media record download URL'),
})

export type GetMediaResponseSchema = typeof GetMediaResponseSchema.infer

export const PatchMediaBodySchema = type({
  uploadedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the media record was uploaded'),
  uploadHttpStatus: type('number.integer').describe('The HTTP status code of the upload'),
  'uploadHttpError?': type('string | null').describe('The HTTP error message of the upload'),
  'uploadTimeMs?': type('number.integer | null').describe(
    'The time in milliseconds it took to upload the media record',
  ),
})

export type PatchMediaBodySchema = typeof PatchMediaBodySchema.infer

export const MediaContentTypeSchema = type
  .enumerated(
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
    'image/gif',
    'image/svg+xml',
    'image/tiff',
    'image/bmp',
    'image/avif',
    'image/heic',
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/ogg',
    'audio/oga',
    'audio/aac',
    'audio/mp4',
    'audio/flac',
    'audio/opus',
    'audio/webm',
    'video/mp4',
    'video/webm',
    'video/ogg',
    'video/mpeg',
    'video/quicktime',
    'video/x-msvideo',
    'video/x-matroska',
    'text/plain',
    'text/html',
    'text/css',
    'text/csv',
    'text/markdown',
    'text/x-python',
    'application/javascript',
    'text/x-typescript',
    'application/x-yaml',
    'application/pdf',
    'application/msword',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/zip',
    'application/json',
    'application/xml',
    'application/octet-stream',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/rtf',
    'application/x-ndjson',
    'application/vnd.apache.parquet',
    'application/gzip',
    'application/x-tar',
    'application/x-7z-compressed',
  )
  .describe('The MIME type of the media record')

export type MediaContentTypeSchema = typeof MediaContentTypeSchema.infer

export const GetMediaUploadUrlRequestSchema = type({
  'traceId?': type('string | null').describe(
    'The trace the media is associated with. Null for dataset item media uploads.',
  ),
  'observationId?': type('string | null').describe(
    'The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null.',
  ),
  'datasetId?': type('string | null').describe(
    'The dataset the media belongs to. Null for trace/observation media uploads.',
  ),
  'datasetItemId?': type('string | null').describe(
    'The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads.',
  ),
  contentType: MediaContentTypeSchema,
  contentLength: type('number.integer').describe('The size of the media record in bytes'),
  sha256Hash: type('string').describe('The SHA-256 hash of the media record'),
  field: type('string').describe(
    'The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item).',
  ),
}).describe(
  'Request a presigned media upload URL. Provide exactly one context: a trace (traceId, optionally observationId) or a dataset item (datasetId + datasetItemId). field is required and must match the chosen context.',
)

export type GetMediaUploadUrlRequestSchema = typeof GetMediaUploadUrlRequestSchema.infer

export const GetMediaUploadUrlResponseSchema = type({
  'uploadUrl?': type('string | null').describe(
    'The presigned upload URL. If the asset is already uploaded, this will be null',
  ),
  mediaId: type('string').describe('The unique langfuse identifier of a media record'),
})

export type GetMediaUploadUrlResponseSchema = typeof GetMediaUploadUrlResponseSchema.infer

export const MetricsV2ResponseSchema = type({
  data: type('unknown[]').describe(
    'The metrics data. Each item in the list contains the metric values and dimensions requested in the query.\nFormat varies based on the query parameters.\nHistograms will return an array with [lower, upper, height] tuples.',
  ),
})

export type MetricsV2ResponseSchema = typeof MetricsV2ResponseSchema.infer

export const ModelTokenizerIdSchema = type("'openai' | 'claude'").describe(
  'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
)

export type ModelTokenizerIdSchema = typeof ModelTokenizerIdSchema.infer

export const PaginatedModelsSchema = type({
  data: type(ModelSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedModelsSchema = typeof PaginatedModelsSchema.infer

export const CreateModelRequestSchema = type({
  modelName: type('string').describe(
    'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
  ),
  matchPattern: type('string').describe(
    'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
  ),
  'startDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Apply only to generations which are newer than this ISO date.'),
  unit: ModelUsageUnitSchema.describe('Unit used by this model.'),
  'inputPrice?': type('number | null').describe(
    "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
  ),
  'outputPrice?': type('number | null').describe(
    "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
  ),
  'totalPrice?': type('number | null').describe(
    "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
  ),
  'pricingTiers?': type(type(PricingTierInputSchema).array())
    .or('null')
    .describe(
      'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
    ),
  'tokenizerId?': type(ModelTokenizerIdSchema)
    .or('null')
    .describe(
      'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
    ),
  'tokenizerConfig?': type('unknown | null').describe(
    'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  ),
})

export type CreateModelRequestSchema = typeof CreateModelRequestSchema.infer

export const ObservationsV2MetaSchema = UtilsCursorMetaResponseSchema.describe(
  'Metadata for cursor-based pagination.',
)

export type ObservationsV2MetaSchema = typeof ObservationsV2MetaSchema.infer

export const ObservationsV2ResponseSchema = type({
  data: type(ObservationV2Schema)
    .array()
    .describe(
      'Array of observation objects. Fields included depend on the `fields` parameter in the request.',
    ),
  meta: ObservationsV2MetaSchema,
}).describe(
  'Response containing observations with field-group-based filtering and cursor-based pagination.\n\nThe `data` array contains observation objects with only the requested field groups included.\nUse the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer\nthan the requested `limit` items, or be empty, while a cursor is present. Continue until the\ncursor is absent.',
)

export type ObservationsV2ResponseSchema = typeof ObservationsV2ResponseSchema.infer

export const OtelAttributeValueSchema = type({
  'stringValue?': type('string | null').describe('String value'),
  'intValue?': type('number.integer | null').describe('Integer value'),
  'doubleValue?': type('number | null').describe('Double value'),
  'boolValue?': type('boolean | null').describe('Boolean value'),
}).describe('Attribute value wrapper supporting different value types')

export type OtelAttributeValueSchema = typeof OtelAttributeValueSchema.infer

export const OtelAttributeSchema = type({
  'key?': type('string | null').describe(
    'Attribute key (e.g., "service.name", "langfuse.observation.type")',
  ),
  'value?': type(OtelAttributeValueSchema).or('null').describe('Attribute value'),
}).describe('Key-value attribute pair for resources, scopes, or spans')

export type OtelAttributeSchema = typeof OtelAttributeSchema.infer

export const OtelResourceSchema = type({
  'attributes?': type(type(OtelAttributeSchema).array())
    .or('null')
    .describe('Resource attributes like service.name, service.version, etc.'),
}).describe('Resource attributes identifying the source of telemetry')

export type OtelResourceSchema = typeof OtelResourceSchema.infer

export const OtelScopeSchema = type({
  'name?': type('string | null').describe('Instrumentation scope name'),
  'version?': type('string | null').describe('Instrumentation scope version'),
  'attributes?': type(type(OtelAttributeSchema).array())
    .or('null')
    .describe('Additional scope attributes'),
}).describe('Instrumentation scope information')

export type OtelScopeSchema = typeof OtelScopeSchema.infer

export const OtelSpanSchema = type({
  'traceId?': type('unknown | null').describe(
    'Trace ID (16 bytes, hex-encoded string in JSON or Buffer in binary)',
  ),
  'spanId?': type('unknown | null').describe(
    'Span ID (8 bytes, hex-encoded string in JSON or Buffer in binary)',
  ),
  'parentSpanId?': type('unknown | null').describe('Parent span ID if this is a child span'),
  'name?': type('string | null').describe('Span name describing the operation'),
  'kind?': type('number.integer | null').describe(
    'Span kind (1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER)',
  ),
  'startTimeUnixNano?': type('unknown | null').describe(
    'Start time in nanoseconds since Unix epoch',
  ),
  'endTimeUnixNano?': type('unknown | null').describe('End time in nanoseconds since Unix epoch'),
  'attributes?': type(type(OtelAttributeSchema).array())
    .or('null')
    .describe('Span attributes including Langfuse-specific attributes (langfuse.observation.*)'),
  'status?': type('unknown | null').describe('Span status object'),
}).describe('Individual span representing a unit of work or operation')

export type OtelSpanSchema = typeof OtelSpanSchema.infer

export const OtelScopeSpanSchema = type({
  'scope?': type(OtelScopeSchema).or('null').describe('Instrumentation scope information'),
  'spans?': type(type(OtelSpanSchema).array()).or('null').describe('Array of spans'),
}).describe('Collection of spans from a single instrumentation scope')

export type OtelScopeSpanSchema = typeof OtelScopeSpanSchema.infer

export const OtelResourceSpanSchema = type({
  'resource?': type(OtelResourceSchema).or('null').describe('Resource information'),
  'scopeSpans?': type(type(OtelScopeSpanSchema).array())
    .or('null')
    .describe('Array of scope spans'),
}).describe('Represents a collection of spans from a single resource as per OTLP specification')

export type OtelResourceSpanSchema = typeof OtelResourceSpanSchema.infer

export const OtelTraceResponseSchema = type({}).describe(
  'Response from trace export request. Empty object indicates success.',
)

export type OtelTraceResponseSchema = typeof OtelTraceResponseSchema.infer

export const OrganizationModelScopeFilterSchema = type("'ORGANIZATION' | 'LANGFUSE' | 'ALL'")

export type OrganizationModelScopeFilterSchema = typeof OrganizationModelScopeFilterSchema.infer

export const OrganizationModelSchema = type({
  id: 'string',
  scope: ModelScopeSchema.describe(
    "`ORGANIZATION` for the organization's own models, `LANGFUSE` for the read-only models Langfuse maintains. Never `PROJECT`.",
  ),
  modelName: type('string').describe('Name of the model. Unique within the organization.'),
  matchPattern: type('string').describe(
    'Postgres regex matched against the `model` of an observation.',
  ),
  pricingTiers: type(PricingTierSchema).array().describe('Pricing tiers, ordered by priority.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe(
  "Model definition used to calculate the USD cost of observations in the organization's projects.",
)

export type OrganizationModelSchema = typeof OrganizationModelSchema.infer

export const PaginatedOrganizationModelsSchema = type({
  data: type(OrganizationModelSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedOrganizationModelsSchema = typeof PaginatedOrganizationModelsSchema.infer

export const UpsertOrganizationModelRequestSchema = type({
  modelName: type('string').describe(
    'Name of the model, at most 255 characters and not blank. Identifies the model to create or replace, matched exactly, including case and surrounding whitespace.',
  ),
  matchPattern: type('string').describe(
    'Postgres regex matched against the `model` of an observation, at most 1,000 characters. Anchor it, for example `(?i)^(openai/)?gpt-4o$`.',
  ),
  pricingTiers: type(PricingTierInputSchema)
    .array()
    .describe(
      'At most 50 tiers. Exactly one tier is the default, with `priority: 0` and no conditions; every other tier has at least one condition. Every tier prices the same usage keys as the default tier, at most 100 keys per tier.\n\nPrices are in USD per single unit of the usage key, for example `{"input": 0.0000027}` is $2.70 per million input tokens. Usage keys must match the usage-detail keys observations are ingested with; usage without a price for its key stays unpriced.',
    ),
}).describe(
  'The complete model definition. Unknown fields, including the legacy `inputPrice`, `outputPrice`, `totalPrice`, `unit`, `startDate`, `tokenizerId` and `tokenizerConfig`, are rejected.',
)

export type UpsertOrganizationModelRequestSchema = typeof UpsertOrganizationModelRequestSchema.infer

export const DeleteOrganizationModelResponseSchema = type({ message: 'string' })

export type DeleteOrganizationModelResponseSchema =
  typeof DeleteOrganizationModelResponseSchema.infer

export const MembershipRoleSchema = type("'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER'")

export type MembershipRoleSchema = typeof MembershipRoleSchema.infer

export const MembershipRequestSchema = type({ userId: 'string', role: MembershipRoleSchema })

export type MembershipRequestSchema = typeof MembershipRequestSchema.infer

export const DeleteMembershipRequestSchema = type({ userId: 'string' })

export type DeleteMembershipRequestSchema = typeof DeleteMembershipRequestSchema.infer

export const MembershipResponseSchema = type({
  userId: 'string',
  role: MembershipRoleSchema,
  email: 'string',
  name: 'string',
})

export type MembershipResponseSchema = typeof MembershipResponseSchema.infer

export const MembershipDeletionResponseSchema = type({ message: 'string', userId: 'string' })

export type MembershipDeletionResponseSchema = typeof MembershipDeletionResponseSchema.infer

export const MembershipsResponseSchema = type({
  memberships: type(MembershipResponseSchema).array(),
})

export type MembershipsResponseSchema = typeof MembershipsResponseSchema.infer

export const OrganizationProjectSchema = type({
  id: 'string',
  name: 'string',
  'metadata?': 'unknown | null',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type OrganizationProjectSchema = typeof OrganizationProjectSchema.infer

export const OrganizationProjectsResponseSchema = type({
  projects: type(OrganizationProjectSchema).array(),
})

export type OrganizationProjectsResponseSchema = typeof OrganizationProjectsResponseSchema.infer

export const OrganizationApiKeySchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration timestamp. Null if the key does not expire.'),
  'lastUsedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': type('string | null').describe(
    'Name of the API key. Contains the same value as note; null if no name was provided.',
  ),
  'note?': type('string | null').describe(
    'Deprecated alias for name. Contains the same value as name.',
  ),
  publicKey: 'string',
  displaySecretKey: 'string',
})

export type OrganizationApiKeySchema = typeof OrganizationApiKeySchema.infer

export const OrganizationApiKeysResponseSchema = type({
  apiKeys: type(OrganizationApiKeySchema).array(),
})

export type OrganizationApiKeysResponseSchema = typeof OrganizationApiKeysResponseSchema.infer

export const OrganizationSchema = type({
  id: type('string').describe('The unique identifier of the organization'),
  name: type('string').describe('The name of the organization'),
})

export type OrganizationSchema = typeof OrganizationSchema.infer

export const ProjectSchema = type({
  id: 'string',
  name: 'string',
  organization: OrganizationSchema.describe('The organization this project belongs to'),
  metadata: type('unknown').describe('Metadata for the project'),
  'retentionDays?': type('number.integer | null').describe(
    'Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured.',
  ),
})

export type ProjectSchema = typeof ProjectSchema.infer

export const ProjectsSchema = type({ data: type(ProjectSchema).array() })

export type ProjectsSchema = typeof ProjectsSchema.infer

export const ProjectDeletionResponseSchema = type({ success: 'boolean', message: 'string' })

export type ProjectDeletionResponseSchema = typeof ProjectDeletionResponseSchema.infer

export const ApiKeySummarySchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration timestamp. Null if the key does not expire.'),
  'lastUsedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'name?': type('string | null').describe(
    'Name of the API key. Contains the same value as note; null if no name was provided.',
  ),
  'note?': type('string | null').describe(
    'Deprecated alias for name. Contains the same value as name.',
  ),
  publicKey: 'string',
  displaySecretKey: 'string',
}).describe('Summary of an API key')

export type ApiKeySummarySchema = typeof ApiKeySummarySchema.infer

export const ApiKeyListSchema = type({ apiKeys: type(ApiKeySummarySchema).array() }).describe(
  'List of API keys for a project',
)

export type ApiKeyListSchema = typeof ApiKeyListSchema.infer

export const ApiKeyResponseSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Expiration timestamp. Null if the key does not expire.'),
  publicKey: 'string',
  secretKey: 'string',
  displaySecretKey: 'string',
  'name?': type('string | null').describe(
    'Name of the API key. Contains the same value as note; null if no name was provided.',
  ),
  'note?': type('string | null').describe(
    'Deprecated alias for name. Contains the same value as name.',
  ),
}).describe('Response for API key creation')

export type ApiKeyResponseSchema = typeof ApiKeyResponseSchema.infer

export const ApiKeyDeletionResponseSchema = type({ success: 'boolean' }).describe(
  'Response for API key deletion',
)

export type ApiKeyDeletionResponseSchema = typeof ApiKeyDeletionResponseSchema.infer

export const PromptTypeSchema = type("'chat' | 'text'")

export type PromptTypeSchema = typeof PromptTypeSchema.infer

export const PromptMetaSchema = type({
  name: 'string',
  type: PromptTypeSchema.describe('Indicates whether the prompt is a text or chat prompt.'),
  versions: 'number.integer[]',
  labels: 'string[]',
  tags: 'string[]',
  lastUpdatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastConfig: type('unknown').describe(
    'Config object of the most recent prompt version that matches the filters (if any are provided)',
  ),
})

export type PromptMetaSchema = typeof PromptMetaSchema.infer

export const PromptMetaListResponseSchema = type({
  data: type(PromptMetaSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type PromptMetaListResponseSchema = typeof PromptMetaListResponseSchema.infer

export const PromptMetaListV3MetaSchema = UtilsCursorMetaResponseSchema

export type PromptMetaListV3MetaSchema = typeof PromptMetaListV3MetaSchema.infer

export const PromptMetaV3Schema = type({
  name: 'string',
  type: PromptTypeSchema.describe('Indicates whether the latest version is a text or chat prompt.'),
  tags: type('string[]').describe('Tags of the prompt. Tags are shared across all versions.'),
  latestVersion: 'number.integer',
  latestVersionCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  productionVersion: type('number.integer | null').describe(
    'Version assigned the production label, or null when no version is assigned.',
  ),
  productionVersionCreatedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Creation time of the production version, or null when no version is assigned.'),
}).describe(
  'A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config.',
)

export type PromptMetaV3Schema = typeof PromptMetaV3Schema.infer

export const PromptMetaListV3ResponseSchema = type({
  data: type(PromptMetaV3Schema).array(),
  meta: PromptMetaListV3MetaSchema,
})

export type PromptMetaListV3ResponseSchema = typeof PromptMetaListV3ResponseSchema.infer

export const ChatMessageTypeSchema = type("'chatmessage'")

export type ChatMessageTypeSchema = typeof ChatMessageTypeSchema.infer

export const ChatMessageSchema = type({
  role: 'string',
  content: 'string',
  'type?': type(ChatMessageTypeSchema).or('null'),
})

export type ChatMessageSchema = typeof ChatMessageSchema.infer

export const PlaceholderMessageTypeSchema = type("'placeholder'")

export type PlaceholderMessageTypeSchema = typeof PlaceholderMessageTypeSchema.infer

export const PlaceholderMessageSchema = type({
  name: 'string',
  'type?': type(PlaceholderMessageTypeSchema).or('null'),
})

export type PlaceholderMessageSchema = typeof PlaceholderMessageSchema.infer

export const ChatMessageWithPlaceholdersSchema =
  type(ChatMessageSchema).or(PlaceholderMessageSchema)

export type ChatMessageWithPlaceholdersSchema = typeof ChatMessageWithPlaceholdersSchema.infer

export const CreateChatPromptTypeSchema = type("'chat'")

export type CreateChatPromptTypeSchema = typeof CreateChatPromptTypeSchema.infer

export const CreateChatPromptRequestSchema = type({
  name: type('string').describe(
    'The full prompt name, including any folder path, with at most 255 characters.',
  ),
  prompt: type(ChatMessageWithPlaceholdersSchema).array(),
  'config?': 'unknown | null',
  type: CreateChatPromptTypeSchema,
  'labels?': type('string[] | null').describe('List of deployment labels of this prompt version.'),
  'tags?': type('string[] | null').describe(
    'List of tags to apply to all versions of this prompt.',
  ),
  'commitMessage?': type('string | null').describe('Commit message for this prompt version.'),
})

export type CreateChatPromptRequestSchema = typeof CreateChatPromptRequestSchema.infer

export const CreateTextPromptTypeSchema = type("'text'")

export type CreateTextPromptTypeSchema = typeof CreateTextPromptTypeSchema.infer

export const CreateTextPromptRequestSchema = type({
  name: type('string').describe(
    'The full prompt name, including any folder path, with at most 255 characters.',
  ),
  prompt: 'string',
  'config?': 'unknown | null',
  'type?': type(CreateTextPromptTypeSchema).or('null'),
  'labels?': type('string[] | null').describe('List of deployment labels of this prompt version.'),
  'tags?': type('string[] | null').describe(
    'List of tags to apply to all versions of this prompt.',
  ),
  'commitMessage?': type('string | null').describe('Commit message for this prompt version.'),
})

export type CreateTextPromptRequestSchema = typeof CreateTextPromptRequestSchema.infer

export const CreatePromptRequestSchema = type(CreateChatPromptRequestSchema).or(
  CreateTextPromptRequestSchema,
)

export type CreatePromptRequestSchema = typeof CreatePromptRequestSchema.infer

export const BasePromptSchema = type({
  name: 'string',
  version: 'number.integer',
  config: 'unknown',
  labels: type('string[]').describe('List of deployment labels of this prompt version.'),
  tags: type('string[]').describe(
    'List of tags. Used to filter via UI and API. The same across versions of a prompt.',
  ),
  'commitMessage?': type('string | null').describe('Commit message for this prompt version.'),
  'resolutionGraph?': type('unknown | null').describe(
    'The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used.',
  ),
})

export type BasePromptSchema = typeof BasePromptSchema.infer

export const ChatPromptSchema = BasePromptSchema

export type ChatPromptSchema = typeof ChatPromptSchema.infer

export const TextPromptSchema = BasePromptSchema

export type TextPromptSchema = typeof TextPromptSchema.infer

export const PromptSchema = type(type(type({ 'type?': "'chat'" })).and(ChatPromptSchema)).or(
  type(type({ 'type?': "'text'" })).and(TextPromptSchema),
)

export type PromptSchema = typeof PromptSchema.infer

export const ScimFeatureSupportSchema = type({ supported: 'boolean' })

export type ScimFeatureSupportSchema = typeof ScimFeatureSupportSchema.infer

export const BulkConfigSchema = type({
  supported: 'boolean',
  maxOperations: 'number.integer',
  maxPayloadSize: 'number.integer',
})

export type BulkConfigSchema = typeof BulkConfigSchema.infer

export const FilterConfigSchema = type({ supported: 'boolean', maxResults: 'number.integer' })

export type FilterConfigSchema = typeof FilterConfigSchema.infer

export const AuthenticationSchemeSchema = type({
  name: 'string',
  description: 'string',
  specUri: 'string',
  type: 'string',
  primary: 'boolean',
})

export type AuthenticationSchemeSchema = typeof AuthenticationSchemeSchema.infer

export const ResourceMetaSchema = type({ resourceType: 'string', location: 'string' })

export type ResourceMetaSchema = typeof ResourceMetaSchema.infer

export const ServiceProviderConfigSchema = type({
  schemas: 'string[]',
  documentationUri: 'string',
  patch: ScimFeatureSupportSchema,
  bulk: BulkConfigSchema,
  filter: FilterConfigSchema,
  changePassword: ScimFeatureSupportSchema,
  sort: ScimFeatureSupportSchema,
  etag: ScimFeatureSupportSchema,
  authenticationSchemes: type(AuthenticationSchemeSchema).array(),
  meta: ResourceMetaSchema,
})

export type ServiceProviderConfigSchema = typeof ServiceProviderConfigSchema.infer

export const SchemaExtensionSchema = type({ schema: 'string', required: 'boolean' })

export type SchemaExtensionSchema = typeof SchemaExtensionSchema.infer

export const ResourceTypeSchema = type({
  'schemas?': 'string[] | null',
  id: 'string',
  name: 'string',
  endpoint: 'string',
  description: 'string',
  schema: 'string',
  schemaExtensions: type(SchemaExtensionSchema).array(),
  meta: ResourceMetaSchema,
})

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const ResourceTypesResponseSchema = type({
  schemas: 'string[]',
  totalResults: 'number.integer',
  Resources: type(ResourceTypeSchema).array(),
})

export type ResourceTypesResponseSchema = typeof ResourceTypesResponseSchema.infer

export const SchemaResourceSchema = type({
  id: 'string',
  name: 'string',
  description: 'string',
  attributes: 'unknown[]',
  meta: ResourceMetaSchema,
})

export type SchemaResourceSchema = typeof SchemaResourceSchema.infer

export const SchemasResponseSchema = type({
  schemas: 'string[]',
  totalResults: 'number.integer',
  Resources: type(SchemaResourceSchema).array(),
})

export type SchemasResponseSchema = typeof SchemasResponseSchema.infer

export const ScimNameSchema = type({ 'formatted?': 'string | null' })

export type ScimNameSchema = typeof ScimNameSchema.infer

export const ScimEmailSchema = type({ primary: 'boolean', value: 'string', type: 'string' })

export type ScimEmailSchema = typeof ScimEmailSchema.infer

export const UserMetaSchema = type({
  resourceType: 'string',
  'created?': 'string | null',
  'lastModified?': 'string | null',
})

export type UserMetaSchema = typeof UserMetaSchema.infer

export const ScimUserSchema = type({
  schemas: 'string[]',
  id: 'string',
  userName: 'string',
  name: ScimNameSchema,
  emails: type(ScimEmailSchema).array(),
  meta: UserMetaSchema,
})

export type ScimUserSchema = typeof ScimUserSchema.infer

export const ScimUsersListResponseSchema = type({
  schemas: 'string[]',
  totalResults: 'number.integer',
  startIndex: 'number.integer',
  itemsPerPage: 'number.integer',
  Resources: type(ScimUserSchema).array(),
})

export type ScimUsersListResponseSchema = typeof ScimUsersListResponseSchema.infer

export const EmptyResponseSchema = type({}).describe('Empty response for 204 No Content responses')

export type EmptyResponseSchema = typeof EmptyResponseSchema.infer

export const ScoreConfigsSchema = type({
  data: type(ScoreConfigSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type ScoreConfigsSchema = typeof ScoreConfigsSchema.infer

export const CreateScoreConfigRequestSchema = type({
  name: type('string').describe(
    'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
  ),
  dataType: ScoreConfigDataTypeSchema,
  'categories?': type(type(ConfigCategorySchema).array())
    .or('null')
    .describe(
      'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
    ),
  'minValue?': type('number | null').describe(
    'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
  ),
  'maxValue?': type('number | null').describe(
    'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
  ),
  'description?': type('string | null').describe(
    'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
  ),
})

export type CreateScoreConfigRequestSchema = typeof CreateScoreConfigRequestSchema.infer

export const UpdateScoreConfigRequestSchema = type({
  'isArchived?': type('boolean | null').describe(
    'The status of the score config showing if it is archived or not',
  ),
  'name?': type('string | null').describe(
    'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
  ),
  'categories?': type(type(ConfigCategorySchema).array())
    .or('null')
    .describe(
      'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
    ),
  'minValue?': type('number | null').describe(
    'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
  ),
  'maxValue?': type('number | null').describe(
    'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
  ),
  'description?': type('string | null').describe(
    'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
  ),
})

export type UpdateScoreConfigRequestSchema = typeof UpdateScoreConfigRequestSchema.infer

export const CreateScoreSourceSchema = type("'API' | 'ANNOTATION'").describe(
  'Source values accepted when creating a score via the public REST API.\nEVAL is reserved for internal evaluator outputs and is intentionally not\nexposed here — use commons.ScoreSource when reading scores.',
)

export type CreateScoreSourceSchema = typeof CreateScoreSourceSchema.infer

export const CreateScoreRequestSchema = type({
  'id?': 'string | null',
  'traceId?': 'string | null',
  'sessionId?': 'string | null',
  'observationId?': 'string | null',
  'datasetRunId?': 'string | null',
  name: 'string',
  value: CreateScoreValueSchema.describe(
    'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
  ),
  'comment?': 'string | null',
  'metadata?': 'unknown | null',
  'environment?': type('string | null').describe(
    "The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
  ),
  'queueId?': type('string | null').describe(
    'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
  ),
  'dataType?': type(ScoreDataTypeSchema)
    .or('null')
    .describe(
      'The data type of the score. When passing a configId this field is inferred. Otherwise, this field must be passed or will default to numeric.',
    ),
  'configId?': type('string | null').describe(
    'Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated.',
  ),
  'source?': type(CreateScoreSourceSchema)
    .or('null')
    .describe(
      'The source of the score. Defaults to API. Set to ANNOTATION to prefill scores (e.g. from an LLM) for a human reviewer to verify in an annotation queue. When source is ANNOTATION, a configId is required unless dataType is CORRECTION. EVAL is reserved for internal evaluator outputs and is not accepted on this endpoint.',
    ),
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp.',
    ),
})

export type CreateScoreRequestSchema = typeof CreateScoreRequestSchema.infer

export const CreateScoresRequestSchema = type(CreateScoreRequestSchema).array()

export type CreateScoresRequestSchema = typeof CreateScoresRequestSchema.infer

export const CreateScoreBatchErrorSchema = type({ message: 'string' })

export type CreateScoreBatchErrorSchema = typeof CreateScoreBatchErrorSchema.infer

export const CreateScoreBatchResultsSchema = type({
  accepted: 'number.integer',
  rejected: 'number.integer',
  errors: type(CreateScoreBatchErrorSchema).array(),
}).describe('Acceptance counts and errors (HTTP 207).')

export type CreateScoreBatchResultsSchema = typeof CreateScoreBatchResultsSchema.infer

export const CreateScoreBatchResponseSchema = type({ message: "'Accepted'" }).describe(
  'Batch accepted (HTTP 202).',
)

export type CreateScoreBatchResponseSchema = typeof CreateScoreBatchResponseSchema.infer

export const CreateScoresResponseSchema = type(CreateScoreBatchResultsSchema).or(
  CreateScoreBatchResponseSchema,
)

export type CreateScoresResponseSchema = typeof CreateScoresResponseSchema.infer

export const GetScoresV3MetaSchema = UtilsCursorMetaResponseSchema

export type GetScoresV3MetaSchema = typeof GetScoresV3MetaSchema.infer

export const GetScoresV3ResponseSchema = type({
  data: type(ScoreV3Schema).array(),
  meta: GetScoresV3MetaSchema,
})

export type GetScoresV3ResponseSchema = typeof GetScoresV3ResponseSchema.infer

export const ScoreBodySchema = type({
  'id?': 'string | null',
  'traceId?': 'string | null',
  'sessionId?': 'string | null',
  'observationId?': 'string | null',
  'datasetRunId?': 'string | null',
  name: type('string').describe(
    'The name of the score. Always overrides "output" for correction scores.',
  ),
  'environment?': 'string | null',
  'queueId?': type('string | null').describe(
    'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
  ),
  value: CreateScoreValueSchema.describe(
    'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
  ),
  'comment?': 'string | null',
  'metadata?': 'unknown | null',
  'dataType?': type(ScoreDataTypeSchema)
    .or('null')
    .describe(
      "When set, must match the score value's type. If not set, will be inferred from the score value or config",
    ),
  'configId?': type('string | null').describe(
    "Reference a score config on a score. When set, the score name must equal the config name and scores must comply with the config's range and data type. For categorical scores, the value must map to a config category. Numeric scores might be constrained by the score config's max and min values",
  ),
})

export type ScoreBodySchema = typeof ScoreBodySchema.infer

export const SkillMetaSchema = type({
  name: 'string',
  description: 'string',
  tags: 'string[]',
  latestVersion: 'number.integer',
  latestVersionCreatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  latestVersionLastUpdatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  productionVersion: type('number.integer | null').describe(
    'Version assigned the production label, or null when no version is assigned.',
  ),
})

export type SkillMetaSchema = typeof SkillMetaSchema.infer

export const SkillListPaginationSchema = UtilsMetaResponseSchema

export type SkillListPaginationSchema = typeof SkillListPaginationSchema.infer

export const SkillMetaListResponseSchema = type({
  data: type(SkillMetaSchema).array(),
  meta: SkillListPaginationSchema,
})

export type SkillMetaListResponseSchema = typeof SkillMetaListResponseSchema.infer

export const SkillVersionFileInputSchema = type({
  path: 'string',
  content: type('string').describe(
    'UTF-8 text content. The server computes the hash and byte length.',
  ),
})

export type SkillVersionFileInputSchema = typeof SkillVersionFileInputSchema.infer

export const SkillVersionFileReferenceSchema = type({
  path: 'string',
  sha256Hash: type('string').describe(
    'Canonical base64-encoded SHA-256 from a skill file manifest. The content must already exist in this project.',
  ),
})

export type SkillVersionFileReferenceSchema = typeof SkillVersionFileReferenceSchema.infer

export const SkillVersionFileCreateInputSchema = type(SkillVersionFileInputSchema)
  .or(SkillVersionFileReferenceSchema)
  .describe('Provide exactly one of content or sha256Hash for each path.')

export type SkillVersionFileCreateInputSchema = typeof SkillVersionFileCreateInputSchema.infer

export const CreateSkillVersionRequestSchema = type({
  files: type(SkillVersionFileCreateInputSchema).array(),
  'commitMessage?': 'string | null',
})

export type CreateSkillVersionRequestSchema = typeof CreateSkillVersionRequestSchema.infer

export const SkillFileSchema = type({
  id: 'string',
  path: 'string',
  blobId: 'string',
  sha256Hash: 'string',
  contentType: 'string',
  contentLength: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'content?': type('string | null').describe(
    'UTF-8 text content, included when fetching a skill with includeContent enabled.',
  ),
})

export type SkillFileSchema = typeof SkillFileSchema.infer

export const SkillFileContentSchema = type({ sha256Hash: 'string', content: 'string' })

export type SkillFileContentSchema = typeof SkillFileContentSchema.infer

export const SkillFileContentsResponseSchema = type({ data: type(SkillFileContentSchema).array() })

export type SkillFileContentsResponseSchema = typeof SkillFileContentsResponseSchema.infer

export const SkillVersionSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  projectId: 'string',
  createdBy: 'string',
  name: 'string',
  description: 'string',
  frontmatter: 'unknown',
  version: 'number.integer',
  tags: 'string[]',
  labels: 'string[]',
  commitMessage: 'string | null',
  files: type(SkillFileSchema).array(),
})

export type SkillVersionSchema = typeof SkillVersionSchema.infer

export const UpdateSkillRequestSchema = type({
  tags: type('string[]').describe(
    'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
  ),
})

export type UpdateSkillRequestSchema = typeof UpdateSkillRequestSchema.infer

export const UpdateSkillLabelsRequestSchema = type({ labels: 'string[]' })

export type UpdateSkillLabelsRequestSchema = typeof UpdateSkillLabelsRequestSchema.infer

export const DeleteSkillVersionResponseSchema = type({ deleted: 'boolean' })

export type DeleteSkillVersionResponseSchema = typeof DeleteSkillVersionResponseSchema.infer

export const DeleteTraceResponseSchema = type({ message: 'string' })

export type DeleteTraceResponseSchema = typeof DeleteTraceResponseSchema.infer

export const UnstableBillableUnitsGranularitySchema = type("'hour' | 'day' | 'week' | 'month'")

export type UnstableBillableUnitsGranularitySchema =
  typeof UnstableBillableUnitsGranularitySchema.infer

export const UnstableBillableUnitsRowSchema = type({
  bucket: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of the UTC bucket.'),
  projectId: 'string',
  count: type('number.integer').describe('All billable units, the sum of the per-type counts.'),
  traces: 'number.integer',
  observations: 'number.integer',
  scores: 'number.integer',
  topicFacetSummaries: 'number.integer',
}).describe('Billable units of one project in one bucket.')

export type UnstableBillableUnitsRowSchema = typeof UnstableBillableUnitsRowSchema.infer

export const UnstableBillableUnitsResponseSchema = type({
  data: type(UnstableBillableUnitsRowSchema).array(),
  'usageRecordedFrom?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When usage recording started on this deployment. Buckets before it show no usage. Null while nothing has been recorded, and on deployments that count the legacy tables.',
    ),
})

export type UnstableBillableUnitsResponseSchema = typeof UnstableBillableUnitsResponseSchema.infer

export const UnstableDashboardWidgetViewSchema = type(
  "'observations' | 'scores-numeric' | 'scores-boolean' | 'scores-categorical' | 'billable-units'",
)

export type UnstableDashboardWidgetViewSchema = typeof UnstableDashboardWidgetViewSchema.infer

export const UnstableDashboardWidgetViewWithLegacySchema = type(
  "'observations' | 'scores-numeric' | 'scores-boolean' | 'scores-categorical' | 'billable-units' | 'traces'",
).describe(
  'Widget data view. Responses may include the legacy `traces` value for\nwidgets created before this API existed.',
)

export type UnstableDashboardWidgetViewWithLegacySchema =
  typeof UnstableDashboardWidgetViewWithLegacySchema.infer

export const UnstableDashboardWidgetChartTypeSchema = type(
  "'LINE_TIME_SERIES' | 'AREA_TIME_SERIES' | 'BAR_TIME_SERIES' | 'HORIZONTAL_BAR' | 'VERTICAL_BAR' | 'PIE' | 'NUMBER' | 'HISTOGRAM' | 'PIVOT_TABLE'",
)

export type UnstableDashboardWidgetChartTypeSchema =
  typeof UnstableDashboardWidgetChartTypeSchema.infer

export const UnstableDashboardWidgetMetricAggregationSchema = type(
  "'sum' | 'avg' | 'count' | 'max' | 'min' | 'p50' | 'p75' | 'p90' | 'p95' | 'p99' | 'histogram' | 'uniq'",
)

export type UnstableDashboardWidgetMetricAggregationSchema =
  typeof UnstableDashboardWidgetMetricAggregationSchema.infer

export const UnstableDashboardWidgetDimensionSchema = type({ field: 'string' })

export type UnstableDashboardWidgetDimensionSchema =
  typeof UnstableDashboardWidgetDimensionSchema.infer

export const UnstableDashboardWidgetMetricSchema = type({
  measure: 'string',
  agg: UnstableDashboardWidgetMetricAggregationSchema,
})

export type UnstableDashboardWidgetMetricSchema = typeof UnstableDashboardWidgetMetricSchema.infer

export const UnstableDashboardWidgetFilterSchema = type({
  column: 'string',
  operator: 'string',
  type: 'string',
  'value?': 'unknown | null',
  'key?': 'string | null',
}).describe(
  'A filter in Langfuse filter-state shape. The `value` shape and the\nallowed operators depend on `type`:\n\n| `type` | `value` | operators |\n|---|---|---|\n| `string` | string | `=`, `contains`, `does not contain`, `starts with`, `ends with` |\n| `number` | number | `=`, `>`, `<`, `>=`, `<=` |\n| `datetime` | ISO datetime string | `>`, `<`, `>=`, `<=` |\n| `boolean` | boolean | `=`, `<>` |\n| `null` | `""` (can be omitted on servers newer than v4.78.0) | `is null`, `is not null` |\n| `stringOptions` | list of strings | `any of`, `none of` |\n| `arrayOptions` | list of strings | `any of`, `none of`, `all of` |\n| `categoryOptions` | list of strings (requires `key`) | `any of`, `none of` |\n| `stringObject` | string (requires `key`, e.g. a metadata key) | same as `string` |\n| `numberObject` | number (requires `key`, e.g. a score name) | same as `number` |\n| `booleanObject` | boolean (requires `key`) | `=`, `<>` |',
)

export type UnstableDashboardWidgetFilterSchema = typeof UnstableDashboardWidgetFilterSchema.infer

export const UnstableDashboardWidgetSortOrderSchema = type("'ASC' | 'DESC'")

export type UnstableDashboardWidgetSortOrderSchema =
  typeof UnstableDashboardWidgetSortOrderSchema.infer

export const UnstableDashboardWidgetDefaultSortSchema = type({
  column: 'string',
  order: UnstableDashboardWidgetSortOrderSchema,
})

export type UnstableDashboardWidgetDefaultSortSchema =
  typeof UnstableDashboardWidgetDefaultSortSchema.infer

export const UnstableDashboardWidgetChartConfigSchema = type({
  type: UnstableDashboardWidgetChartTypeSchema,
  'row_limit?': 'number.integer | null',
  'show_value_labels?': 'boolean | null',
  'bins?': 'number.integer | null',
  'defaultSort?': type(UnstableDashboardWidgetDefaultSortSchema).or('null'),
}).describe(
  'Chart-specific widget configuration.\n\n`type` must match the top-level `chartType`.\n`row_limit` applies to total-value charts and pivot tables.\n`bins` applies to histograms.\n`defaultSort` applies to pivot tables.',
)

export type UnstableDashboardWidgetChartConfigSchema =
  typeof UnstableDashboardWidgetChartConfigSchema.infer

export const UnstableDashboardWidgetChartConfigInputSchema = type({
  'type?': type(UnstableDashboardWidgetChartTypeSchema).or('null'),
  'row_limit?': 'number.integer | null',
  'show_value_labels?': 'boolean | null',
  'bins?': 'number.integer | null',
  'defaultSort?': type(UnstableDashboardWidgetDefaultSortSchema).or('null'),
}).describe(
  "Input-side chart config. `type` is optional and defaults to the\nwidget's `chartType`; when given it must match.",
)

export type UnstableDashboardWidgetChartConfigInputSchema =
  typeof UnstableDashboardWidgetChartConfigInputSchema.infer

export const UnstableCreateDashboardWidgetRequestSchema = type({
  name: 'string',
  'description?': type('string | null').describe('Defaults to an empty string.'),
  view: UnstableDashboardWidgetViewSchema,
  dimensions: type(UnstableDashboardWidgetDimensionSchema).array(),
  metrics: type(UnstableDashboardWidgetMetricSchema).array(),
  filters: type(UnstableDashboardWidgetFilterSchema).array(),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  'chartConfig?': type(UnstableDashboardWidgetChartConfigInputSchema)
    .or('null')
    .describe('Defaults to the plain config for `chartType`.'),
})

export type UnstableCreateDashboardWidgetRequestSchema =
  typeof UnstableCreateDashboardWidgetRequestSchema.infer

export const UnstableUpdateDashboardWidgetRequestSchema = type({
  'name?': 'string | null',
  'description?': 'string | null',
  'view?': type(UnstableDashboardWidgetViewSchema).or('null'),
  'dimensions?': type(type(UnstableDashboardWidgetDimensionSchema).array()).or('null'),
  'metrics?': type(type(UnstableDashboardWidgetMetricSchema).array()).or('null'),
  'filters?': type(type(UnstableDashboardWidgetFilterSchema).array()).or('null'),
  'chartType?': type(UnstableDashboardWidgetChartTypeSchema).or('null'),
  'chartConfig?': type(UnstableDashboardWidgetChartConfigInputSchema).or('null'),
})

export type UnstableUpdateDashboardWidgetRequestSchema =
  typeof UnstableUpdateDashboardWidgetRequestSchema.infer

export const UnstableDashboardWidgetSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  description: 'string',
  view: UnstableDashboardWidgetViewWithLegacySchema,
  dimensions: type(UnstableDashboardWidgetDimensionSchema).array(),
  metrics: type(UnstableDashboardWidgetMetricSchema).array(),
  filters: type(UnstableDashboardWidgetFilterSchema).array(),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  chartConfig: UnstableDashboardWidgetChartConfigSchema,
})

export type UnstableDashboardWidgetSchema = typeof UnstableDashboardWidgetSchema.infer

export const UnstableDashboardWidgetListSchema = type({
  data: type(UnstableDashboardWidgetSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type UnstableDashboardWidgetListSchema = typeof UnstableDashboardWidgetListSchema.infer

export const UnstableDeleteDashboardWidgetResponseSchema = type({ message: 'string' })

export type UnstableDeleteDashboardWidgetResponseSchema =
  typeof UnstableDeleteDashboardWidgetResponseSchema.infer

export const UnstableWidgetPlacementSchema = type({
  id: 'string',
  widgetId: 'string',
  x: 'number.integer',
  y: 'number.integer',
  width: 'number.integer',
  height: 'number.integer',
})

export type UnstableWidgetPlacementSchema = typeof UnstableWidgetPlacementSchema.infer

export const UnstablePresetPlacementSchema = type({
  id: 'string',
  presetId: 'string',
  x: 'number.integer',
  y: 'number.integer',
  width: 'number.integer',
  height: 'number.integer',
})

export type UnstablePresetPlacementSchema = typeof UnstablePresetPlacementSchema.infer

export const UnstableDashboardPlacementSchema = type(
  type(type({ 'type?': "'widget'" })).and(UnstableWidgetPlacementSchema),
)
  .or(type(type({ 'type?': "'preset'" })).and(UnstablePresetPlacementSchema))
  .describe(
    "A tile on the dashboard's 12-column grid. `x`/`y` are the tile's\ntop-left cell (0-based; `y` grows downward), `width`/`height` its size\nin cells. The UI default tile is 6x6 (half width). Overlapping tiles\nare not rejected; prefer appending below existing tiles (or omit the\nposition on create to let the server do it).",
  )

export type UnstableDashboardPlacementSchema = typeof UnstableDashboardPlacementSchema.infer

export const UnstableCreateWidgetPlacementSchema = type({
  'id?': type('string | null').describe('Server-generated when omitted.'),
  widgetId: 'string',
  'x?': type('number.integer | null').describe('Grid column (12-column grid). Defaults to `0`.'),
  'y?': type('number.integer | null').describe(
    'Grid row. Defaults to the first row below all existing tiles.',
  ),
  'width?': type('number.integer | null').describe('Width in grid columns. Defaults to `6`.'),
  'height?': type('number.integer | null').describe('Height in grid rows. Defaults to `6`.'),
})

export type UnstableCreateWidgetPlacementSchema = typeof UnstableCreateWidgetPlacementSchema.infer

export const UnstableCreatePresetPlacementSchema = type({
  'id?': type('string | null').describe('Server-generated when omitted.'),
  presetId: 'string',
  'x?': type('number.integer | null').describe('Grid column (12-column grid). Defaults to `0`.'),
  'y?': type('number.integer | null').describe(
    'Grid row. Defaults to the first row below all existing tiles.',
  ),
  'width?': type('number.integer | null').describe('Width in grid columns. Defaults to `6`.'),
  'height?': type('number.integer | null').describe('Height in grid rows. Defaults to `6`.'),
})

export type UnstableCreatePresetPlacementSchema = typeof UnstableCreatePresetPlacementSchema.infer

export const UnstableCreateDashboardPlacementRequestSchema = type(
  type(type({ 'type?': "'widget'" })).and(UnstableCreateWidgetPlacementSchema),
).or(type(type({ 'type?': "'preset'" })).and(UnstableCreatePresetPlacementSchema))

export type UnstableCreateDashboardPlacementRequestSchema =
  typeof UnstableCreateDashboardPlacementRequestSchema.infer

export const UnstableUpdateDashboardPlacementRequestSchema = type({
  'x?': type('number.integer | null').describe('Grid column (12-column grid).'),
  'y?': type('number.integer | null').describe('Grid row.'),
  'width?': type('number.integer | null').describe('Width in grid columns.'),
  'height?': type('number.integer | null').describe('Height in grid rows.'),
})

export type UnstableUpdateDashboardPlacementRequestSchema =
  typeof UnstableUpdateDashboardPlacementRequestSchema.infer

export const UnstableDeleteDashboardPlacementResponseSchema = type({ message: 'string' })

export type UnstableDeleteDashboardPlacementResponseSchema =
  typeof UnstableDeleteDashboardPlacementResponseSchema.infer

export const UnstableDashboardDefinitionSchema = type({
  widgets: type(UnstableDashboardPlacementSchema).array(),
})

export type UnstableDashboardDefinitionSchema = typeof UnstableDashboardDefinitionSchema.infer

export const UnstableDashboardSchema = type({
  id: 'string',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
  description: 'string',
  definition: UnstableDashboardDefinitionSchema,
  filters: type(UnstableDashboardWidgetFilterSchema)
    .array()
    .describe('Dashboard-level filters applied to all widgets on the dashboard.'),
})

export type UnstableDashboardSchema = typeof UnstableDashboardSchema.infer

export const UnstableDashboardListSchema = type({
  data: type(UnstableDashboardSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type UnstableDashboardListSchema = typeof UnstableDashboardListSchema.infer

export const UnstableCreateDashboardRequestSchema = type({
  name: 'string',
  'description?': 'string | null',
  'definition?': type(UnstableDashboardDefinitionSchema).or('null'),
  'filters?': type(type(UnstableDashboardWidgetFilterSchema).array()).or('null'),
})

export type UnstableCreateDashboardRequestSchema = typeof UnstableCreateDashboardRequestSchema.infer

export const UnstableUpdateDashboardRequestSchema = type({
  'name?': 'string | null',
  'description?': 'string | null',
  'definition?': type(UnstableDashboardDefinitionSchema).or('null'),
  'filters?': type(type(UnstableDashboardWidgetFilterSchema).array()).or('null'),
})

export type UnstableUpdateDashboardRequestSchema = typeof UnstableUpdateDashboardRequestSchema.infer

export const UnstableDeleteDashboardResponseSchema = type({ message: 'string' })

export type UnstableDeleteDashboardResponseSchema =
  typeof UnstableDeleteDashboardResponseSchema.infer

export const UnstablePublicApiErrorCodeSchema = type(
  "'authentication_failed' | 'access_denied' | 'invalid_request' | 'invalid_query' | 'invalid_body' | 'resource_not_found' | 'conflict' | 'rate_limited' | 'method_not_allowed' | 'internal_error'",
).describe('Machine-readable error code returned by unstable public API endpoints.')

export type UnstablePublicApiErrorCodeSchema = typeof UnstablePublicApiErrorCodeSchema.infer

export const UnstablePublicApiValidationIssueSchema = type({
  code: 'string',
  message: 'string',
  path: 'unknown[]',
}).describe('A validation issue returned for malformed request bodies or query parameters.')

export type UnstablePublicApiValidationIssueSchema =
  typeof UnstablePublicApiValidationIssueSchema.infer

export const UnstablePublicApiErrorDetailsSchema = type({
  'issues?': type(type(UnstablePublicApiValidationIssueSchema).array()).or('null'),
  'field?': 'string | null',
  'column?': 'string | null',
  'invalidValues?': 'string[] | null',
  'allowedValues?': 'string[] | null',
  'value?': 'string | null',
  'retryAfterSeconds?': 'number.integer | null',
  'limit?': 'number.integer | null',
  'remaining?': 'number.integer | null',
  'resetAt?': 'string | null',
}).describe('Optional structured context attached to an error.')

export type UnstablePublicApiErrorDetailsSchema = typeof UnstablePublicApiErrorDetailsSchema.infer

export const UnstablePublicApiErrorSchema = type({
  message: type('string').describe('Human-readable description of the failure.'),
  code: UnstablePublicApiErrorCodeSchema.describe('Machine-readable error code.'),
  'details?': type(UnstablePublicApiErrorDetailsSchema)
    .or('null')
    .describe('Optional structured error context.'),
}).describe('Standard error envelope for unstable public API endpoints.')

export type UnstablePublicApiErrorSchema = typeof UnstablePublicApiErrorSchema.infer

export const UnstableTopicResultsOrderBySchema = type("'timestamp.desc' | 'timestamp.asc'")

export type UnstableTopicResultsOrderBySchema = typeof UnstableTopicResultsOrderBySchema.infer

export const UnstableTopicResultListMetaSchema = type({
  'cursor?': type('string | null').describe(
    'Pass as `cursor` to fetch the next page. Null on the last page.',
  ),
  'comment?': type('string | null').describe(
    'Set when the page is shorter than `limit` but more rows may follow.',
  ),
})

export type UnstableTopicResultListMetaSchema = typeof UnstableTopicResultListMetaSchema.infer

export const UnstableTopicRuleSchema = type({
  id: 'string',
  name: 'string',
  filter: type(EvaluationRuleReadFilterSchema)
    .array()
    .describe("Observation filter that selects the rule's traces, returned verbatim."),
  sampling: type('number').describe(
    'Fraction of matching traces that are processed, between `0` and `1`.',
  ),
  facetIds: type('string[]').describe('Facets the rule runs.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type UnstableTopicRuleSchema = typeof UnstableTopicRuleSchema.infer

export const UnstableTopicRuleListSchema = type({
  data: type(UnstableTopicRuleSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicRuleListSchema = typeof UnstableTopicRuleListSchema.infer

export const UnstableTopicSummaryStateSchema = type(
  "'complete' | 'not_applicable' | 'insufficient_input' | 'empty_input' | 'input_too_large'",
)

export type UnstableTopicSummaryStateSchema = typeof UnstableTopicSummaryStateSchema.infer

export const UnstableTopicSummarySchema = type({
  traceId: 'string',
  traceName: 'string',
  environment: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Trace start time.'),
  facetId: 'string',
  facetName: 'string',
  facetVersion: 'number.integer',
  state: UnstableTopicSummaryStateSchema,
  'summary?': type('string | null').describe('Set when `state` is `complete`.'),
  summaryTruncated: 'boolean',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type UnstableTopicSummarySchema = typeof UnstableTopicSummarySchema.infer

export const UnstableTopicWindowSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type UnstableTopicWindowSchema = typeof UnstableTopicWindowSchema.infer

export const UnstableTopicSummaryListSchema = type({
  window: UnstableTopicWindowSchema,
  data: type(UnstableTopicSummarySchema).array(),
  meta: UnstableTopicResultListMetaSchema,
})

export type UnstableTopicSummaryListSchema = typeof UnstableTopicSummaryListSchema.infer

export const UnstableTopicAssignmentStatusSchema = type("'assigned' | 'outlier'")

export type UnstableTopicAssignmentStatusSchema = typeof UnstableTopicAssignmentStatusSchema.infer

export const UnstableTopicAssignmentTopicSchema = type({
  stableId: type('string').describe('Stable topic id.'),
  versionId: type('string').describe('Id of this topic version.'),
  name: 'string',
})

export type UnstableTopicAssignmentTopicSchema = typeof UnstableTopicAssignmentTopicSchema.infer

export const UnstableTopicAssignmentSchema = type({
  traceId: 'string',
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Trace start time.'),
  facetId: 'string',
  facetName: 'string',
  facetVersion: 'number.integer',
  'ruleId?': type('string | null').describe(
    'The rule whose map assigned the trace. Null when the project has no rule.',
  ),
  status: UnstableTopicAssignmentStatusSchema,
  'topic?': type(UnstableTopicAssignmentTopicSchema)
    .or('null')
    .describe('Set when `status` is `assigned`.'),
  'mapId?': type('string | null').describe('The map that assigned the trace.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type UnstableTopicAssignmentSchema = typeof UnstableTopicAssignmentSchema.infer

export const UnstableTopicAssignmentListSchema = type({
  window: UnstableTopicWindowSchema,
  data: type(UnstableTopicAssignmentSchema).array(),
  meta: UnstableTopicResultListMetaSchema,
})

export type UnstableTopicAssignmentListSchema = typeof UnstableTopicAssignmentListSchema.infer

export const UnstableTopicsOrderBySchema = type(
  "'traceCount.desc' | 'traceCount.asc' | 'name.asc' | 'name.desc'",
)

export type UnstableTopicsOrderBySchema = typeof UnstableTopicsOrderBySchema.infer

export const UnstableTopicFacetPublishedMapSchema = type({
  id: 'string',
  'completedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  topicCount: 'number.integer',
})

export type UnstableTopicFacetPublishedMapSchema = typeof UnstableTopicFacetPublishedMapSchema.infer

export const UnstableTopicFacetSchema = type({
  id: 'string',
  name: 'string',
  description: 'string',
  isBuiltIn: 'boolean',
  active: type('boolean').describe(
    'Whether a Topics rule runs the facet. True for all facets if the project has no rule.',
  ),
  ruleIds: type('string[]').describe('The rules that run the facet.'),
  version: type('number.integer').describe('Latest facet version.'),
  prompt: type('string').describe('Prompt of the latest facet version.'),
  'publishedMap?': type(UnstableTopicFacetPublishedMapSchema)
    .or('null')
    .describe("The facet's current published topic map. Null before the first map."),
})

export type UnstableTopicFacetSchema = typeof UnstableTopicFacetSchema.infer

export const UnstableTopicFacetListSchema = type({
  data: type(UnstableTopicFacetSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicFacetListSchema = typeof UnstableTopicFacetListSchema.infer

export const UnstableTopicFacetRefSchema = type({
  id: 'string',
  name: 'string',
  version: 'number.integer',
})

export type UnstableTopicFacetRefSchema = typeof UnstableTopicFacetRefSchema.infer

export const UnstableTopicSchema = type({
  stableId: type('string').describe('Stable topic id, kept across map updates.'),
  versionId: type('string').describe('Id of this topic version.'),
  name: 'string',
  description: 'string',
  facet: UnstableTopicFacetRefSchema,
  'ruleId?': type('string | null').describe(
    'The rule whose live map has the topic. Null when the project has no rule.',
  ),
  mapId: type('string').describe('The map that produced this topic version.'),
  traceCount: type('number.integer').describe(
    'Traces in the window whose current result for the facet is this topic.',
  ),
})

export type UnstableTopicSchema = typeof UnstableTopicSchema.infer

export const UnstableTopicWithStatusSchema = UnstableTopicSchema

export type UnstableTopicWithStatusSchema = typeof UnstableTopicWithStatusSchema.infer

export const UnstableTopicStatusCountsSchema = type({
  assigned: 'number.integer',
  outlier: 'number.integer',
  awaitingMap: 'number.integer',
  notApplicable: 'number.integer',
  insufficientInput: 'number.integer',
  emptyInput: 'number.integer',
  inputTooLarge: 'number.integer',
}).describe('Traces in the window by their current result for one facet.')

export type UnstableTopicStatusCountsSchema = typeof UnstableTopicStatusCountsSchema.infer

export const UnstableTopicFacetCountsSchema = type({
  facet: UnstableTopicFacetRefSchema,
  'ruleId?': 'string | null',
  'publishedMapId?': 'string | null',
  counts: UnstableTopicStatusCountsSchema,
})

export type UnstableTopicFacetCountsSchema = typeof UnstableTopicFacetCountsSchema.infer

export const UnstableTopicListSchema = type({
  window: UnstableTopicWindowSchema,
  data: type(UnstableTopicSchema).array(),
  facets: type(UnstableTopicFacetCountsSchema).array(),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicListSchema = typeof UnstableTopicListSchema.infer
