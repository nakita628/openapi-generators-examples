import * as v from 'valibot'

export const AnnotationQueueStatusSchema = v.picklist(['PENDING', 'COMPLETED'])

export type AnnotationQueueStatusSchema = v.InferOutput<typeof AnnotationQueueStatusSchema>

export const AnnotationQueueObjectTypeSchema = v.picklist(['TRACE', 'OBSERVATION', 'SESSION'])

export type AnnotationQueueObjectTypeSchema = v.InferOutput<typeof AnnotationQueueObjectTypeSchema>

export const AnnotationQueueSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.nullable(v.string()),
  scoreConfigIds: v.array(v.string()),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type AnnotationQueueSchema = v.InferOutput<typeof AnnotationQueueSchema>

export const AnnotationQueueItemSchema = v.object({
  id: v.string(),
  queueId: v.string(),
  objectId: v.string(),
  objectType: AnnotationQueueObjectTypeSchema,
  status: AnnotationQueueStatusSchema,
  completedAt: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type AnnotationQueueItemSchema = v.InferOutput<typeof AnnotationQueueItemSchema>

export const UtilsMetaResponseSchema = v.object({
  page: v.pipe(v.pipe(v.number(), v.integer()), v.description('current page number')),
  limit: v.pipe(v.pipe(v.number(), v.integer()), v.description('number of items per page')),
  totalItems: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('number of total items given the current filters/selection (if any)'),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('number of total pages given the current limit'),
  ),
})

export type UtilsMetaResponseSchema = v.InferOutput<typeof UtilsMetaResponseSchema>

export const PaginatedAnnotationQueuesSchema = v.object({
  data: v.array(AnnotationQueueSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedAnnotationQueuesSchema = v.InferOutput<typeof PaginatedAnnotationQueuesSchema>

export const PaginatedAnnotationQueueItemsSchema = v.object({
  data: v.array(AnnotationQueueItemSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedAnnotationQueueItemsSchema = v.InferOutput<
  typeof PaginatedAnnotationQueueItemsSchema
>

export const CreateAnnotationQueueRequestSchema = v.object({
  name: v.string(),
  description: v.optional(v.nullable(v.string())),
  scoreConfigIds: v.array(v.string()),
})

export type CreateAnnotationQueueRequestSchema = v.InferOutput<
  typeof CreateAnnotationQueueRequestSchema
>

export const CreateAnnotationQueueItemRequestSchema = v.object({
  objectId: v.string(),
  objectType: AnnotationQueueObjectTypeSchema,
  status: v.optional(
    v.pipe(
      v.nullable(AnnotationQueueStatusSchema),
      v.description('Defaults to PENDING for new queue items'),
    ),
  ),
})

export type CreateAnnotationQueueItemRequestSchema = v.InferOutput<
  typeof CreateAnnotationQueueItemRequestSchema
>

export const UpdateAnnotationQueueItemRequestSchema = v.partial(
  v.object({ status: v.nullable(AnnotationQueueStatusSchema) }),
)

export type UpdateAnnotationQueueItemRequestSchema = v.InferOutput<
  typeof UpdateAnnotationQueueItemRequestSchema
>

export const DeleteAnnotationQueueItemResponseSchema = v.object({
  success: v.boolean(),
  message: v.string(),
})

export type DeleteAnnotationQueueItemResponseSchema = v.InferOutput<
  typeof DeleteAnnotationQueueItemResponseSchema
>

export const AnnotationQueueAssignmentRequestSchema = v.object({ userId: v.string() })

export type AnnotationQueueAssignmentRequestSchema = v.InferOutput<
  typeof AnnotationQueueAssignmentRequestSchema
>

export const DeleteAnnotationQueueAssignmentResponseSchema = v.object({ success: v.boolean() })

export type DeleteAnnotationQueueAssignmentResponseSchema = v.InferOutput<
  typeof DeleteAnnotationQueueAssignmentResponseSchema
>

export const CreateAnnotationQueueAssignmentResponseSchema = v.object({
  userId: v.string(),
  queueId: v.string(),
  projectId: v.string(),
})

export type CreateAnnotationQueueAssignmentResponseSchema = v.InferOutput<
  typeof CreateAnnotationQueueAssignmentResponseSchema
>

export const BlobStorageIntegrationTypeSchema = v.picklist([
  'S3',
  'S3_COMPATIBLE',
  'AZURE_BLOB_STORAGE',
  'GOOGLE_CLOUD_STORAGE',
])

export type BlobStorageIntegrationTypeSchema = v.InferOutput<
  typeof BlobStorageIntegrationTypeSchema
>

export const BlobStorageIntegrationAuthTypeSchema = v.pipe(
  v.picklist(['ACCESS_KEYS', 'ROLE_ARN']),
  v.description(
    "How Langfuse authenticates to the bucket.\n- `ACCESS_KEYS`: stored access key ID and secret access key.\n- `ROLE_ARN`: Langfuse assumes an IAM role in your AWS account (Amazon S3 only). Langfuse's cross-account role (`crossAccountRoleArn`) assumes your role with the integration's `externalId`, using a session limited to writing under the configured prefix. Requires an Enterprise plan and a deployment that configures a cross-account role; `crossAccountRoleArn` is not null when both apply.",
  ),
)

export type BlobStorageIntegrationAuthTypeSchema = v.InferOutput<
  typeof BlobStorageIntegrationAuthTypeSchema
>

export const BlobStorageIntegrationFileTypeSchema = v.pipe(
  v.picklist(['JSON', 'CSV', 'JSONL', 'PARQUET']),
  v.description(
    'File format for exported data. `PARQUET` is a columnar binary format encoded and compressed by the storage engine; gzip compression does not apply to it. Note that the model-price columns (`input_price`, `output_price`, `total_price`) are not included in Parquet observation exports.',
  ),
)

export type BlobStorageIntegrationFileTypeSchema = v.InferOutput<
  typeof BlobStorageIntegrationFileTypeSchema
>

export const BlobStorageIntegrationFileTypeResponseSchema = v.pipe(
  v.picklist(['JSON', 'CSV', 'JSONL', 'PARQUET']),
  v.description('File type reported for an existing integration.'),
)

export type BlobStorageIntegrationFileTypeResponseSchema = v.InferOutput<
  typeof BlobStorageIntegrationFileTypeResponseSchema
>

export const BlobStorageExportModeSchema = v.picklist([
  'FULL_HISTORY',
  'FROM_TODAY',
  'FROM_CUSTOM_DATE',
])

export type BlobStorageExportModeSchema = v.InferOutput<typeof BlobStorageExportModeSchema>

export const BlobStorageExportFrequencySchema = v.picklist([
  'every_20_minutes',
  'hourly',
  'daily',
  'weekly',
])

export type BlobStorageExportFrequencySchema = v.InferOutput<
  typeof BlobStorageExportFrequencySchema
>

export const BlobStorageExportSourceSchema = v.pipe(
  v.picklist([
    'LEGACY_TRACES_OBSERVATIONS',
    'OBSERVATIONS_V2',
    'LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS',
  ]),
  v.description(
    'What data the integration exports.\n- `LEGACY_TRACES_OBSERVATIONS`: traces, observations, and scores tables. Observation columns are controlled by `exportFieldGroups`; field groups without a counterpart in this data model (e.g. `trace_context`) are omitted.\n- `OBSERVATIONS_V2`: same data model as the `/api/public/v2/observations` endpoint, plus scores. Columns are controlled by `exportFieldGroups`.\n- `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS`: both sets. Observation columns of both portions are controlled by `exportFieldGroups`.\n\n**Note:** which sources a deployment accepts depends on how far it has moved to the v4 data model. `OBSERVATIONS_V2` and the enriched-observations portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the enriched observations table, so they require a deployment that already populates it. `LEGACY_TRACES_OBSERVATIONS` and the legacy portion of `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` read the legacy traces and observations tables, so they require a deployment that still populates those. A deployment part-way through the migration populates both and accepts every source. Selecting a source the deployment cannot serve is rejected with `400`, rather than exporting an empty result. See https://langfuse.com/docs/v4.',
  ),
)

export type BlobStorageExportSourceSchema = v.InferOutput<typeof BlobStorageExportSourceSchema>

export const BlobStorageExportFieldGroupSchema = v.pipe(
  v.picklist([
    'core',
    'basic',
    'time',
    'io',
    'metadata',
    'model',
    'usage',
    'prompt',
    'metrics',
    'tools',
    'trace_context',
    'score_metadata',
    'score_provenance',
  ]),
  v.description(
    'Field group selecting which columns are included in the export. Applies to all export sources.\n- Observation groups (`core` through `trace_context`) select observation columns; groups without a counterpart in the legacy data model (e.g. `trace_context`) are omitted from the legacy observations export.\n- Score groups (`score_` prefix) add optional columns to the scores export. The core score columns (`id`, `timestamp`, `trace_id`, `name`, `value`, …) are always exported and are not a selectable group; score groups add columns on top of them. `score_metadata` adds the score `metadata` column. `score_provenance` adds the references to where a score came from: `author_user_id`, `config_id`, `queue_id`, `evaluator_id`, `evaluation_rule_id`, `execution_trace_id`. Score groups are never selected by default.',
  ),
)

export type BlobStorageExportFieldGroupSchema = v.InferOutput<
  typeof BlobStorageExportFieldGroupSchema
>

export const CreateBlobStorageIntegrationRequestSchema = v.object({
  projectId: v.pipe(
    v.string(),
    v.description('ID of the project in which to configure the blob storage integration'),
  ),
  type: BlobStorageIntegrationTypeSchema,
  bucketName: v.pipe(
    v.string(),
    v.description(
      'Name of the storage bucket. For AZURE_BLOB_STORAGE, must be a valid Azure container name (3-63 chars, lowercase letters, numbers, and hyphens only, must start and end with a letter or number, no consecutive hyphens). For GOOGLE_CLOUD_STORAGE with default credentials, the bucket must be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`.',
    ),
  ),
  endpoint: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Custom endpoint URL (required for S3_COMPATIBLE type). Ignored for GOOGLE_CLOUD_STORAGE.',
      ),
    ),
  ),
  region: v.pipe(
    v.string(),
    v.description(
      'Storage region used by S3-compatible clients (AWS, GCS, Cloudflare R2, MinIO, Azure location IDs such as eastus, OCI). Leading and trailing whitespace is removed. The remaining value must be 1-63 letters, numbers, or hyphens, and cannot start or end with a hyphen. Examples: us-east-1, europe-west1, eastus, auto. Not used by GOOGLE_CLOUD_STORAGE; pass auto.',
    ),
  ),
  authType: v.optional(
    v.pipe(
      v.nullable(BlobStorageIntegrationAuthTypeSchema),
      v.description(
        'Authentication method. `ROLE_ARN` requires type `S3`, a concrete AWS region (not `auto`), and `roleArn`; `accessKeyId` and `secretAccessKey` must then be omitted, and `endpoint` and `forcePathStyle` are ignored. When omitted, `ROLE_ARN` applies to type `S3` if the request sends `roleArn` or the integration already uses `ROLE_ARN`, unless the request sends `accessKeyId` or `secretAccessKey`; otherwise `ACCESS_KEYS` applies.\n\nThe external ID is generated on the first save that uses `ROLE_ARN` and stays the same afterwards. That save stores the integration with `enabled: false`, because the trust policy cannot reference the new ID yet. Add the trust policy for `crossAccountRoleArn` with the returned `externalId` to your role, then update the integration with `enabled: true`.',
      ),
    ),
  ),
  roleArn: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'ARN of the IAM role in your AWS account that Langfuse assumes when `authType` is `ROLE_ARN`, e.g. `arn:aws:iam::123456789012:role/langfuse-export`. When omitted on update, the stored role ARN is kept.',
      ),
    ),
  ),
  accessKeyId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Access key ID for authentication. Not used for GOOGLE_CLOUD_STORAGE or when `authType` is `ROLE_ARN`.',
      ),
    ),
  ),
  secretAccessKey: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "Secret access key for authentication (will be encrypted when stored). When omitted on update, the stored secret is kept, unless the type changes between GOOGLE_CLOUD_STORAGE and another type.\n\nFor GOOGLE_CLOUD_STORAGE, a GCP service account JSON key. On self-hosted deployments, pass `__GCS_DEFAULT_CREDENTIALS__` instead to use the deployment's Application Default Credentials; the bucket must then be listed in `LANGFUSE_BLOB_STORAGE_GCS_ALLOWED_BUCKETS`. Default credentials are not available on Langfuse Cloud.",
      ),
    ),
  ),
  prefix: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Path prefix for exported files (must end with forward slash if provided)'),
    ),
  ),
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: v.pipe(v.boolean(), v.description('Whether the integration is active')),
  forcePathStyle: v.pipe(v.boolean(), v.description('Use path-style URLs for S3 requests')),
  fileType: BlobStorageIntegrationFileTypeSchema,
  exportMode: BlobStorageExportModeSchema,
  exportStartDate: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Custom start date for exports (required when exportMode is FROM_CUSTOM_DATE). Must not be in the future (27 h tolerance for timezone differences).',
      ),
    ),
  ),
  compressed: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'Enable gzip compression for exported files (.csv.gz, .json.gz, .jsonl.gz). Defaults to true.',
      ),
    ),
  ),
  exportSource: v.optional(
    v.pipe(
      v.nullable(BlobStorageExportSourceSchema),
      v.description(
        'Data to export. When omitted on update, the existing value is preserved. When omitted on create, the default is `OBSERVATIONS_V2` on Langfuse Cloud, and on self-hosted deployments `LEGACY_TRACES_OBSERVATIONS` — or `OBSERVATIONS_V2` where the deployment no longer populates the legacy tables. The default is never a source the deployment cannot serve. Required when `exportFieldGroups` is provided.\n\n**Cloud-only project deprecation gate (effective 2026-05-20):** For projects created on or after 2026-05-20 on Langfuse Cloud, `LEGACY_TRACES_OBSERVATIONS` and `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` for all new integrations. Self-hosted deployments are unaffected.\n\n**Cloud-only integration deprecation gate (effective 2026-06-22):** On Langfuse Cloud, legacy export sources are only accepted for blob storage integrations created before 2026-06-22, regardless of project age. Requests that would create a new integration with `LEGACY_TRACES_OBSERVATIONS` or `LEGACY_TRACES_AND_ENRICHED_OBSERVATIONS` are rejected with HTTP 400. Use `OBSERVATIONS_V2` instead. Self-hosted deployments are unaffected.',
      ),
    ),
  ),
  exportFieldGroups: v.optional(
    v.pipe(
      v.nullable(v.array(BlobStorageExportFieldGroupSchema)),
      v.description(
        'Field groups to include in each exported observation and score row. Applies to all export sources; must include the observation `core` group if provided. Core score columns are always exported; score groups add columns on top. When omitted on create, all observation groups are selected and no score groups. When omitted on update, the existing value is preserved.\n\n`exportFieldGroups` requires `exportSource` to be provided in the same request.',
      ),
    ),
  ),
})

export type CreateBlobStorageIntegrationRequestSchema = v.InferOutput<
  typeof CreateBlobStorageIntegrationRequestSchema
>

export const BlobStorageIntegrationResponseSchema = v.object({
  id: v.string(),
  projectId: v.string(),
  type: BlobStorageIntegrationTypeSchema,
  bucketName: v.string(),
  endpoint: v.nullable(v.string()),
  region: v.string(),
  authType: BlobStorageIntegrationAuthTypeSchema,
  accessKeyId: v.nullable(v.string()),
  roleArn: v.pipe(
    v.nullable(v.string()),
    v.description(
      'IAM role Langfuse assumes. May be set while `authType` is `ACCESS_KEYS` if the integration used `ROLE_ARN` before.',
    ),
  ),
  externalId: v.pipe(
    v.nullable(v.string()),
    v.description(
      "External ID Langfuse passes when assuming `roleArn`. Require it in the role's trust policy with an `sts:ExternalId` condition. Null until the integration first uses `ROLE_ARN`.",
    ),
  ),
  crossAccountRoleArn: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Langfuse role that must be trusted by `roleArn`. Null when the deployment does not support IAM role auth or the organization is not on an Enterprise plan.',
    ),
  ),
  prefix: v.string(),
  exportFrequency: BlobStorageExportFrequencySchema,
  enabled: v.boolean(),
  forcePathStyle: v.boolean(),
  fileType: BlobStorageIntegrationFileTypeResponseSchema,
  exportMode: BlobStorageExportModeSchema,
  exportStartDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  compressed: v.boolean(),
  exportSource: BlobStorageExportSourceSchema,
  exportFieldGroups: v.pipe(
    v.nullable(v.array(BlobStorageExportFieldGroupSchema)),
    v.description(
      'Field groups included in each exported observation and score row. An empty list is treated as all observation groups and no score groups during export. Core score columns are always exported.',
    ),
  ),
  nextSyncAt: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastSyncAt: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastError: v.nullable(v.string()),
  lastErrorAt: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type BlobStorageIntegrationResponseSchema = v.InferOutput<
  typeof BlobStorageIntegrationResponseSchema
>

export const BlobStorageIntegrationsResponseSchema = v.object({
  data: v.array(BlobStorageIntegrationResponseSchema),
})

export type BlobStorageIntegrationsResponseSchema = v.InferOutput<
  typeof BlobStorageIntegrationsResponseSchema
>

export const BlobStorageSyncStatusSchema = v.pipe(
  v.picklist(['idle', 'running', 'queued', 'up_to_date', 'disabled', 'error']),
  v.description(
    'Sync status of the blob storage integration:\n- `disabled` — integration is not enabled\n- `error` — last export failed (see `lastError` for details)\n- `running` — an export job is currently being processed\n- `queued` — next export is overdue (`nextSyncAt` is in the past) and waiting to be picked up by the worker\n- `idle` — enabled but has never exported yet and no export is queued\n- `up_to_date` — all available data has been exported; next export is scheduled for the future\n\n**ETL usage**: poll this endpoint and check for `up_to_date` status. Compare `lastSyncAt` against your\nETL bookmark to determine if new data is available. Note that exports run with a 20-minute lag buffer,\nso `lastSyncAt` will always be at least 20 minutes behind real-time.',
  ),
)

export type BlobStorageSyncStatusSchema = v.InferOutput<typeof BlobStorageSyncStatusSchema>

export const BlobStorageIntegrationStatusResponseSchema = v.object({
  id: v.string(),
  projectId: v.string(),
  syncStatus: BlobStorageSyncStatusSchema,
  enabled: v.boolean(),
  lastSyncAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description(
      'End of the last successfully exported time window. Compare against your ETL bookmark to determine if new data is available. Null if the integration has never synced.',
    ),
  ),
  nextSyncAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('When the next export is scheduled. Null if no sync has occurred yet.'),
  ),
  lastError: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Raw error message from the storage provider (S3/Azure/GCS) if the last export failed. Cleared on successful export.',
    ),
  ),
  lastErrorAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('When the last error occurred. Cleared on successful export.'),
  ),
})

export type BlobStorageIntegrationStatusResponseSchema = v.InferOutput<
  typeof BlobStorageIntegrationStatusResponseSchema
>

export const BlobStorageIntegrationDeletionResponseSchema = v.object({ message: v.string() })

export type BlobStorageIntegrationDeletionResponseSchema = v.InferOutput<
  typeof BlobStorageIntegrationDeletionResponseSchema
>

export const CreateCommentRequestSchema = v.object({
  projectId: v.pipe(v.string(), v.description('The id of the project to attach the comment to.')),
  objectType: v.pipe(
    v.string(),
    v.description(
      'The type of the object to attach the comment to (trace, observation, session, prompt).',
    ),
  ),
  objectId: v.pipe(
    v.string(),
    v.description(
      'The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown.',
    ),
  ),
  content: v.pipe(
    v.string(),
    v.description(
      'The content of the comment. May include markdown. Currently limited to 5000 characters.',
    ),
  ),
  authorUserId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown.',
      ),
    ),
  ),
})

export type CreateCommentRequestSchema = v.InferOutput<typeof CreateCommentRequestSchema>

export const CreateCommentResponseSchema = v.object({
  id: v.pipe(v.string(), v.description('The id of the created object in Langfuse')),
})

export type CreateCommentResponseSchema = v.InferOutput<typeof CreateCommentResponseSchema>

export const CommentObjectTypeSchema = v.picklist(['TRACE', 'OBSERVATION', 'SESSION', 'PROMPT'])

export type CommentObjectTypeSchema = v.InferOutput<typeof CommentObjectTypeSchema>

export const CommentSchema = v.object({
  id: v.string(),
  projectId: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  objectType: CommentObjectTypeSchema,
  objectId: v.string(),
  content: v.string(),
  authorUserId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The user ID of the comment author')),
  ),
})

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const GetCommentsResponseSchema = v.object({
  data: v.array(CommentSchema),
  meta: UtilsMetaResponseSchema,
})

export type GetCommentsResponseSchema = v.InferOutput<typeof GetCommentsResponseSchema>

export const DeprecationSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('Human- and agent-readable summary of the deprecation and its replacement.'),
    ),
    replacement: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The replacement endpoint, e.g. "GET /api/public/v2/observations". Omitted when the endpoint is being removed without a direct replacement.',
        ),
      ),
    ),
    docsUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Link to the migration documentation (markdown), when available.'),
      ),
    ),
    sunsetAt: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'ISO date after which the endpoint may stop working, when a removal date is committed.',
        ),
      ),
    ),
  }),
  v.description(
    'Migration signal returned by deprecated endpoints. Optional fields are omitted when they have no value.',
  ),
)

export type DeprecationSchema = v.InferOutput<typeof DeprecationSchema>

export const ObservationLevelSchema = v.picklist(['DEBUG', 'DEFAULT', 'WARNING', 'ERROR'])

export type ObservationLevelSchema = v.InferOutput<typeof ObservationLevelSchema>

export const ObservationV2Schema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The unique identifier of the observation')),
    traceId: v.pipe(
      v.nullable(v.string()),
      v.description('The trace ID associated with the observation'),
    ),
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The start time of the observation'),
    ),
    endTime: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('The end time of the observation'),
    ),
    projectId: v.pipe(v.string(), v.description('The project ID this observation belongs to')),
    parentObservationId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The physical parent observation ID, if present.\nObservations marked as app roots by the SDK may retain a non-null parent ID.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the observation (e.g. GENERATION, SPAN, EVENT)'),
    ),
    isRootObservation: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether this observation is a logical root.\nThis is true for observations without a physical parent and observations marked as app roots by the SDK.',
        ),
      ),
    ),
    name: v.optional(v.pipe(v.nullable(v.string()), v.description('The name of the observation'))),
    level: v.optional(
      v.pipe(v.nullable(ObservationLevelSchema), v.description('The level of the observation')),
    ),
    statusMessage: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The status message of the observation')),
    ),
    version: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The version of the observation')),
    ),
    environment: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The environment from which this observation originated'),
      ),
    ),
    bookmarked: v.optional(
      v.pipe(v.nullable(v.boolean()), v.description('Whether the observation is bookmarked')),
    ),
    public: v.optional(
      v.pipe(v.nullable(v.boolean()), v.description('Whether the observation is public')),
    ),
    userId: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The user ID associated with the observation')),
    ),
    sessionId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The session ID associated with the observation'),
      ),
    ),
    completionStartTime: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The completion start time of the observation'),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The creation timestamp of the observation'),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The last update timestamp of the observation'),
      ),
    ),
    input: v.optional(
      v.pipe(v.nullable(v.any()), v.description('The input data of the observation')),
    ),
    output: v.optional(
      v.pipe(v.nullable(v.any()), v.description('The output data of the observation')),
    ),
    metadata: v.optional(
      v.pipe(v.nullable(v.any()), v.description('Additional metadata of the observation')),
    ),
    model: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The model name as provided by the user')),
    ),
    internalModelId: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The internal model ID matched by Langfuse')),
    ),
    modelParameters: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('The parameters of the model used for the observation'),
      ),
    ),
    usageDetails: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.pipe(v.number(), v.integer()))),
        v.description(
          'The usage details of the observation. Key is the usage metric name, value is the number of units consumed.',
        ),
      ),
    ),
    costDetails: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.number())),
        v.description(
          'The cost details of the observation. Key is the cost metric name, value is the cost in USD.',
        ),
      ),
    ),
    totalCost: v.optional(
      v.pipe(v.nullable(v.number()), v.description('The total cost of the observation in USD')),
    ),
    usagePricingTierName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description("The name of the pricing tier applied to this observation's usage costs"),
      ),
    ),
    promptId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The prompt ID associated with the observation'),
      ),
    ),
    promptName: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The prompt name associated with the observation'),
      ),
    ),
    promptVersion: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The prompt version associated with the observation'),
      ),
    ),
    latency: v.optional(v.pipe(v.nullable(v.number()), v.description('The latency in seconds'))),
    timeToFirstToken: v.optional(
      v.pipe(v.nullable(v.number()), v.description('The time to first token in seconds')),
    ),
    modelId: v.pipe(
      v.nullable(v.string()),
      v.description('The matched model ID. Null when the `model` field group is not requested.'),
    ),
    inputPrice: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      ),
    ),
    outputPrice: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      ),
    ),
    totalPrice: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested.',
      ),
    ),
    traceName: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The name of the parent trace')),
    ),
    tags: v.optional(
      v.pipe(
        v.nullable(v.array(v.string())),
        v.description('Tags from the parent trace (denormalized onto the observation)'),
      ),
    ),
    release: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The release version of the parent trace')),
    ),
  }),
  v.description(
    'An observation from the v2 API with field-group-based selection.\nCore fields are always present. Other fields are included only when their field group is requested.',
  ),
)

export type ObservationV2Schema = v.InferOutput<typeof ObservationV2Schema>

export const UsageSchema = v.pipe(
  v.object({
    input: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of input units (e.g. tokens)'),
    ),
    output: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of output units (e.g. tokens)'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Defaults to input+output if not set'),
    ),
    unit: v.pipe(v.nullable(v.string()), v.description('Unit of measurement')),
    inputCost: v.optional(v.pipe(v.nullable(v.number()), v.description('USD input cost'))),
    outputCost: v.optional(v.pipe(v.nullable(v.number()), v.description('USD output cost'))),
    totalCost: v.optional(
      v.pipe(v.nullable(v.number()), v.description('USD total cost, defaults to input+output')),
    ),
  }),
  v.description(
    '(Deprecated. Use usageDetails and costDetails instead.) Standard interface for usage and cost',
  ),
)

export type UsageSchema = v.InferOutput<typeof UsageSchema>

export const ScoreConfigDataTypeSchema = v.picklist(['NUMERIC', 'BOOLEAN', 'CATEGORICAL', 'TEXT'])

export type ScoreConfigDataTypeSchema = v.InferOutput<typeof ScoreConfigDataTypeSchema>

export const ConfigCategorySchema = v.object({ value: v.number(), label: v.string() })

export type ConfigCategorySchema = v.InferOutput<typeof ConfigCategorySchema>

export const ScoreConfigSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.pipe(v.string(), v.description('Score config name. Maximum 80 characters.')),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    projectId: v.string(),
    dataType: ScoreConfigDataTypeSchema,
    isArchived: v.pipe(
      v.boolean(),
      v.description('Whether the score config is archived. Defaults to false'),
    ),
    minValue: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞',
        ),
      ),
    ),
    maxValue: v.optional(
      v.pipe(
        v.nullable(v.number()),
        v.description(
          'Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞',
        ),
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.nullable(v.array(ConfigCategorySchema)),
        v.description('Configures custom categories for categorical scores'),
      ),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Description of the score config')),
    ),
  }),
  v.description('Configuration for a score'),
)

export type ScoreConfigSchema = v.InferOutput<typeof ScoreConfigSchema>

export const ScoreSourceSchema = v.picklist(['ANNOTATION', 'API', 'EVAL'])

export type ScoreSourceSchema = v.InferOutput<typeof ScoreSourceSchema>

export const BaseScoreSchema = v.object({
  id: v.string(),
  traceId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The trace ID associated with the score')),
  ),
  sessionId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The session ID associated with the score')),
  ),
  observationId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The observation ID associated with the score')),
  ),
  datasetRunId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The dataset run ID associated with the score')),
  ),
  name: v.string(),
  source: ScoreSourceSchema,
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  authorUserId: v.pipe(v.nullable(v.string()), v.description('The user ID of the author')),
  comment: v.pipe(v.nullable(v.string()), v.description('Comment on the score')),
  metadata: v.optional(
    v.pipe(v.nullable(v.any()), v.description('Metadata associated with the score')),
  ),
  configId: v.pipe(
    v.nullable(v.string()),
    v.description(
      'Reference a score config on a score. When set, config and score name must be equal and value must comply to optionally defined numerical range',
    ),
  ),
  queueId: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
    ),
  ),
  environment: v.pipe(
    v.string(),
    v.description(
      "The environment from which this score originated. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
    ),
  ),
})

export type BaseScoreSchema = v.InferOutput<typeof BaseScoreSchema>

export const NumericScoreSchema = BaseScoreSchema

export type NumericScoreSchema = v.InferOutput<typeof NumericScoreSchema>

export const BooleanScoreSchema = BaseScoreSchema

export type BooleanScoreSchema = v.InferOutput<typeof BooleanScoreSchema>

export const CategoricalScoreSchema = BaseScoreSchema

export type CategoricalScoreSchema = v.InferOutput<typeof CategoricalScoreSchema>

export const CorrectionScoreSchema = BaseScoreSchema

export type CorrectionScoreSchema = v.InferOutput<typeof CorrectionScoreSchema>

export const TextScoreSchema = BaseScoreSchema

export type TextScoreSchema = v.InferOutput<typeof TextScoreSchema>

export const ScoreSchema = v.union([
  v.intersect([v.partial(v.object({ dataType: v.literal('NUMERIC') })), NumericScoreSchema]),
  v.intersect([
    v.partial(v.object({ dataType: v.literal('CATEGORICAL') })),
    CategoricalScoreSchema,
  ]),
  v.intersect([v.partial(v.object({ dataType: v.literal('BOOLEAN') })), BooleanScoreSchema]),
  v.intersect([v.partial(v.object({ dataType: v.literal('CORRECTION') })), CorrectionScoreSchema]),
  v.intersect([v.partial(v.object({ dataType: v.literal('TEXT') })), TextScoreSchema]),
])

export type ScoreSchema = v.InferOutput<typeof ScoreSchema>

export const CreateScoreValueSchema = v.pipe(
  v.union([v.number(), v.string()]),
  v.description(
    'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores',
  ),
)

export type CreateScoreValueSchema = v.InferOutput<typeof CreateScoreValueSchema>

export const DatasetSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.pipe(v.nullable(v.string()), v.description('Description of the dataset')),
  metadata: v.pipe(v.any(), v.description('Metadata associated with the dataset')),
  inputSchema: v.pipe(
    v.nullable(v.any()),
    v.description('JSON Schema for validating dataset item inputs'),
  ),
  expectedOutputSchema: v.pipe(
    v.nullable(v.any()),
    v.description('JSON Schema for validating dataset item expected outputs'),
  ),
  projectId: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type DatasetSchema = v.InferOutput<typeof DatasetSchema>

export const DatasetStatusSchema = v.picklist(['ACTIVE', 'ARCHIVED'])

export type DatasetStatusSchema = v.InferOutput<typeof DatasetStatusSchema>

export const DatasetItemMediaReferenceFieldSchema = v.picklist([
  'input',
  'expectedOutput',
  'metadata',
])

export type DatasetItemMediaReferenceFieldSchema = v.InferOutput<
  typeof DatasetItemMediaReferenceFieldSchema
>

export const DatasetItemMediaReferenceMediaSchema = v.object({
  mediaId: v.pipe(v.string(), v.description('The unique langfuse identifier of the media record')),
  contentType: v.pipe(v.string(), v.description('The MIME type of the media record')),
  contentLength: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The size of the media record in bytes'),
  ),
  url: v.pipe(v.string(), v.description('The signed download URL of the media record')),
  urlExpiry: v.pipe(v.string(), v.description('The expiry date and time of the download URL')),
})

export type DatasetItemMediaReferenceMediaSchema = v.InferOutput<
  typeof DatasetItemMediaReferenceMediaSchema
>

export const DatasetItemMediaReferenceSchema = v.object({
  field: v.pipe(
    DatasetItemMediaReferenceFieldSchema,
    v.description('The dataset item field containing the reference'),
  ),
  referenceString: v.pipe(
    v.string(),
    v.description(
      'The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@`',
    ),
  ),
  jsonPath: v.pipe(
    v.string(),
    v.description(
      "JSONPath of the string holding the reference within the field, e.g. `$['image']`",
    ),
  ),
  media: v.pipe(DatasetItemMediaReferenceMediaSchema, v.description('The resolved media record.')),
})

export type DatasetItemMediaReferenceSchema = v.InferOutput<typeof DatasetItemMediaReferenceSchema>

export const DatasetItemSchema = v.object({
  id: v.string(),
  status: DatasetStatusSchema,
  input: v.pipe(v.any(), v.description('Input data for the dataset item')),
  expectedOutput: v.pipe(v.any(), v.description('Expected output for the dataset item')),
  metadata: v.pipe(v.any(), v.description('Metadata associated with the dataset item')),
  sourceTraceId: v.pipe(
    v.nullable(v.string()),
    v.description('The trace ID that sourced this dataset item'),
  ),
  sourceObservationId: v.pipe(
    v.nullable(v.string()),
    v.description('The observation ID that sourced this dataset item'),
  ),
  datasetId: v.string(),
  datasetName: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  version: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        "When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in place, so there it stays at the item's first write.",
      ),
    ),
  ),
  mediaReferences: v.pipe(
    v.array(DatasetItemMediaReferenceSchema),
    v.description(
      'Resolved Langfuse media references found in input, expectedOutput, and metadata.',
    ),
  ),
})

export type DatasetItemSchema = v.InferOutput<typeof DatasetItemSchema>

export const ModelUsageUnitSchema = v.pipe(
  v.picklist(['CHARACTERS', 'TOKENS', 'MILLISECONDS', 'SECONDS', 'IMAGES', 'REQUESTS']),
  v.description('Unit of usage in Langfuse'),
)

export type ModelUsageUnitSchema = v.InferOutput<typeof ModelUsageUnitSchema>

export const ModelScopeSchema = v.pipe(
  v.picklist(['PROJECT', 'ORGANIZATION', 'LANGFUSE']),
  v.description(
    'Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions.',
  ),
)

export type ModelScopeSchema = v.InferOutput<typeof ModelScopeSchema>

export const ModelPriceSchema = v.object({ price: v.number() })

export type ModelPriceSchema = v.InferOutput<typeof ModelPriceSchema>

export const PricingTierOperatorSchema = v.pipe(
  v.picklist(['gt', 'gte', 'lt', 'lte', 'eq', 'neq']),
  v.description('Comparison operators for pricing tier conditions'),
)

export type PricingTierOperatorSchema = v.InferOutput<typeof PricingTierOperatorSchema>

export const PricingTierUsageConditionSchema = v.pipe(
  v.object({
    usageDetailPattern: v.pipe(
      v.string(),
      v.description('Regex pattern matched against usage detail keys.'),
    ),
    operator: PricingTierOperatorSchema,
    value: v.pipe(
      v.number(),
      v.description('Numeric threshold for the summed matching usage values.'),
    ),
    caseSensitive: v.pipe(
      v.boolean(),
      v.description('Whether the usage-detail regex is case-sensitive.'),
    ),
  }),
  v.description('Condition that sums usage details whose keys match a regex.'),
)

export type PricingTierUsageConditionSchema = v.InferOutput<typeof PricingTierUsageConditionSchema>

export const PricingTierAttributeSourceSchema = v.picklist(['model_parameters', 'metadata'])

export type PricingTierAttributeSourceSchema = v.InferOutput<
  typeof PricingTierAttributeSourceSchema
>

export const PricingTierAttributeConditionSchema = v.pipe(
  v.object({
    source: v.pipe(
      PricingTierAttributeSourceSchema,
      v.description('Observation attribute object evaluated by this condition.'),
    ),
    key: v.pipe(v.string(), v.description('Exact top-level attribute key.')),
    operator: v.pipe(v.literal('in'), v.description('Membership operator.')),
    values: v.pipe(
      v.array(v.string()),
      v.description('Accepted string attribute values. At least one value is required.'),
    ),
  }),
  v.description(
    'Condition that matches any configured value for a top-level observation attribute.',
  ),
)

export type PricingTierAttributeConditionSchema = v.InferOutput<
  typeof PricingTierAttributeConditionSchema
>

export const PricingTierConditionSchema = v.pipe(
  v.union([PricingTierUsageConditionSchema, PricingTierAttributeConditionSchema]),
  v.description(
    'Condition for matching a pricing tier against usage details or observation attributes.\n\nUsage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key against one or more string values.',
  ),
)

export type PricingTierConditionSchema = v.InferOutput<typeof PricingTierConditionSchema>

export const PricingTierSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for the pricing tier')),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the pricing tier for display and identification purposes.\n\nExamples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier"',
      ),
    ),
    isDefault: v.pipe(
      v.boolean(),
      v.description(
        'Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions.\n\nThe default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds.\nIt typically represents the base pricing for standard usage patterns.',
      ),
    ),
    priority: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nThe default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc.\n\nExample ordering:\n- Priority 0: Default tier (no conditions, always matches as fallback)\n- Priority 1: High usage tier (e.g., >200K tokens)\n- Priority 2: Medium usage tier (e.g., >100K tokens)\n\nThis ensures more specific conditions are checked before general ones.',
      ),
    ),
    conditions: v.pipe(
      v.array(PricingTierConditionSchema),
      v.description(
        'Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty conditions array. Conditional tiers should have one or more conditions\nthat define when this tier\'s pricing applies.\n\nMultiple conditions enable complex matching scenarios (e.g., "high input tokens AND low output tokens").',
      ),
    ),
    prices: v.pipe(
      v.record(v.string(), v.number()),
      v.description(
        'Prices (USD) by usage type for this tier.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are specified in USD per unit (e.g., per token, per request, per second).\n\nExample: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million output tokens.',
      ),
    ),
  }),
  v.description(
    'Pricing tier definition with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes.\nFor example, some providers charge higher rates when context size exceeds certain thresholds or when an accelerated service tier is selected.\n\nHow tier matching works:\n1. Tiers are evaluated in ascending priority order (priority 1 before priority 2, etc.)\n2. The first tier where ALL conditions match is selected\n3. If no conditional tiers match, the default tier is used as a fallback\n4. The default tier has priority 0 and no conditions\n\nWhy priorities matter:\n- Lower priority numbers are evaluated first, allowing you to define specific cases before general ones\n- Example: Priority 1 for "high usage" (>200K tokens), Priority 2 for "medium usage" (>100K tokens), Priority 0 for default\n- Without proper ordering, a less specific condition might match before a more specific one\n\nEvery model must have exactly one default tier to ensure cost calculation always succeeds.',
  ),
)

export type PricingTierSchema = v.InferOutput<typeof PricingTierSchema>

export const ModelSchema = v.pipe(
  v.object({
    id: v.string(),
    modelName: v.pipe(
      v.string(),
      v.description(
        'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
      ),
    ),
    matchPattern: v.pipe(
      v.string(),
      v.description(
        'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
      ),
    ),
    startDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Apply only to generations which are newer than this ISO date.'),
    ),
    unit: v.optional(
      v.pipe(v.nullable(ModelUsageUnitSchema), v.description('Unit used by this model.')),
    ),
    inputPrice: v.pipe(
      v.nullable(v.number()),
      v.description("Deprecated. See 'prices' instead. Price (USD) per input unit"),
    ),
    outputPrice: v.pipe(
      v.nullable(v.number()),
      v.description("Deprecated. See 'prices' instead. Price (USD) per output unit"),
    ),
    totalPrice: v.pipe(
      v.nullable(v.number()),
      v.description(
        "Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set.",
      ),
    ),
    tokenizerId: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
      ),
    ),
    tokenizerConfig: v.pipe(
      v.any(),
      v.description(
        'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
      ),
    ),
    scope: v.pipe(
      ModelScopeSchema,
      v.description(
        'Owner of the model definition. Only `PROJECT` models can be changed through the project models API.',
      ),
    ),
    isLangfuseManaged: v.pipe(
      v.boolean(),
      v.description(
        "Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`.",
      ),
      v.metadata({ deprecated: true }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the model was created'),
    ),
    prices: v.pipe(
      v.record(v.string(), ModelPriceSchema),
      v.description(
        "Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations.\n\nThis field shows prices by usage type from the default pricing tier. Maintained for backward compatibility.\nIf the model uses tiered pricing, this field will be populated from the default tier's prices.",
      ),
    ),
    pricingTiers: v.pipe(
      v.array(PricingTierSchema),
      v.description(
        'Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes.\n\nPricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns\nor request attributes (e.g., high-volume usage, large context windows, cached tokens, or service tiers).\n\nEach model must have exactly one default tier (isDefault=true, priority=0) that serves as a fallback.\nAdditional conditional tiers can be defined with specific matching criteria.\n\nIf this array is empty, the model uses legacy flat pricing from the inputPrice/outputPrice/totalPrice fields.',
      ),
    ),
  }),
  v.description(
    'Model definition used for calculating USD cost from usage submitted with observations.\n\nModels can have either simple flat pricing or tiered pricing:\n- Flat pricing: Single price per usage type (legacy, but still supported)\n- Tiered pricing: Multiple pricing tiers with conditional matching based on usage patterns or observation attributes\n\nThe pricing tiers approach is recommended for models with usage-based pricing variations.\nWhen using tiered pricing, the flat price fields (inputPrice, outputPrice, prices) are populated\nfrom the default tier for backward compatibility.',
  ),
)

export type ModelSchema = v.InferOutput<typeof ModelSchema>

export const PricingTierUsageConditionInputSchema = v.pipe(
  v.object({
    usageDetailPattern: v.pipe(
      v.string(),
      v.description('Regex pattern matched against usage detail keys.'),
    ),
    operator: PricingTierOperatorSchema,
    value: v.pipe(
      v.number(),
      v.description('Numeric threshold for the summed matching usage values.'),
    ),
    caseSensitive: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether the usage-detail regex is case-sensitive. Defaults to false.'),
      ),
    ),
  }),
  v.description('Input condition that sums usage details whose keys match a regex.'),
)

export type PricingTierUsageConditionInputSchema = v.InferOutput<
  typeof PricingTierUsageConditionInputSchema
>

export const PricingTierConditionInputSchema = v.pipe(
  v.union([PricingTierUsageConditionInputSchema, PricingTierAttributeConditionSchema]),
  v.description('Condition input for matching a pricing tier.'),
)

export type PricingTierConditionInputSchema = v.InferOutput<typeof PricingTierConditionInputSchema>

export const PricingTierInputSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the pricing tier for display and identification purposes.\n\nMust be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context"',
      ),
    ),
    isDefault: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Whether this is the default tier. Exactly one tier per model must be marked as default.\n\nRequirements for default tier:\n- Must have isDefault=true\n- Must have priority=0\n- Must have empty conditions array (conditions=[])\n\nThe default tier acts as a fallback when no conditional tiers match. Defaults to false when omitted.',
        ),
      ),
    ),
    priority: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).\n\nMust be unique within the model. The default tier must have priority=0.\nConditional tiers should use priority 1, 2, 3, etc. based on their specificity.',
      ),
    ),
    conditions: v.pipe(
      v.array(PricingTierConditionInputSchema),
      v.description(
        "Array of conditions that must ALL be met for this tier to match (AND logic).\n\nThe default tier must have an empty array (conditions=[]).\nConditional tiers should define one or more conditions that specify when this tier's pricing applies.\n\nConditions can compare summed matching usage details to a numeric threshold, or exactly match a top-level model parameter or metadata value.",
      ),
    ),
    prices: v.pipe(
      v.record(v.string(), v.number()),
      v.description(
        'Prices (USD) by usage type for this tier. At least one price must be defined.\n\nCommon usage types: "input", "output", "total", "request", "image"\nPrices are in USD per unit (e.g., per token).\n\nExample: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per million output tokens.',
      ),
    ),
  }),
  v.description(
    "Input schema for creating a pricing tier. The tier ID will be automatically generated server-side.\n\nWhen creating a model with pricing tiers:\n- Exactly one tier must have isDefault=true (the fallback tier)\n- The default tier must have priority=0 and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nSee PricingTier for detailed information about how tiers work and why they're useful.",
  ),
)

export type PricingTierInputSchema = v.InferOutput<typeof PricingTierInputSchema>

export const MapValueSchema = v.union([
  v.nullable(v.string()),
  v.nullable(v.pipe(v.number(), v.integer())),
  v.nullable(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  ),
  v.nullable(v.boolean()),
  v.nullable(v.array(v.string())),
])

export type MapValueSchema = v.InferOutput<typeof MapValueSchema>

export const ScoreDataTypeSchema = v.picklist([
  'NUMERIC',
  'BOOLEAN',
  'CATEGORICAL',
  'CORRECTION',
  'TEXT',
])

export type ScoreDataTypeSchema = v.InferOutput<typeof ScoreDataTypeSchema>

export const OpenAIUsageSchema = v.pipe(
  v.partial(
    v.object({
      promptTokens: v.nullable(v.pipe(v.number(), v.integer())),
      completionTokens: v.nullable(v.pipe(v.number(), v.integer())),
      totalTokens: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.description('Usage interface of OpenAI for improved compatibility.'),
)

export type OpenAIUsageSchema = v.InferOutput<typeof OpenAIUsageSchema>

export const DeleteDatasetItemResponseSchema = v.object({
  message: v.pipe(v.string(), v.description('Success message after deletion')),
})

export type DeleteDatasetItemResponseSchema = v.InferOutput<typeof DeleteDatasetItemResponseSchema>

export const CreateDatasetItemRequestSchema = v.object({
  datasetName: v.string(),
  input: v.optional(v.nullable(v.any())),
  expectedOutput: v.optional(v.nullable(v.any())),
  metadata: v.optional(v.nullable(v.any())),
  sourceTraceId: v.optional(v.nullable(v.string())),
  sourceObservationId: v.optional(v.nullable(v.string())),
  id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters.',
      ),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.nullable(DatasetStatusSchema),
      v.description('Defaults to ACTIVE for newly created items'),
    ),
  ),
})

export type CreateDatasetItemRequestSchema = v.InferOutput<typeof CreateDatasetItemRequestSchema>

export const PaginatedDatasetItemsSchema = v.object({
  data: v.array(DatasetItemSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedDatasetItemsSchema = v.InferOutput<typeof PaginatedDatasetItemsSchema>

export const PaginatedDatasetsSchema = v.object({
  data: v.array(DatasetSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedDatasetsSchema = v.InferOutput<typeof PaginatedDatasetsSchema>

export const CreateDatasetRequestSchema = v.object({
  name: v.string(),
  description: v.optional(v.nullable(v.string())),
  metadata: v.optional(v.nullable(v.any())),
  inputSchema: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema.',
      ),
    ),
  ),
  expectedOutputSchema: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema.',
      ),
    ),
  ),
})

export type CreateDatasetRequestSchema = v.InferOutput<typeof CreateDatasetRequestSchema>

export const EvaluatorTypeSchema = v.pipe(
  v.picklist(['llm_as_judge', 'code', 'decision_model']),
  v.description(
    'The evaluator type.\n\nThe public API supports LLM-as-a-judge, code, and decision-model evaluators.',
  ),
)

export type EvaluatorTypeSchema = v.InferOutput<typeof EvaluatorTypeSchema>

export const CodeEvaluatorSourceCodeLanguageSchema = v.pipe(
  v.picklist(['PYTHON', 'TYPESCRIPT']),
  v.description('Code evaluator runtime language.'),
)

export type CodeEvaluatorSourceCodeLanguageSchema = v.InferOutput<
  typeof CodeEvaluatorSourceCodeLanguageSchema
>

export const PromptVariableMappingSourceSchema = v.pipe(
  v.picklist([
    'input',
    'output',
    'metadata',
    'tool_calls',
    'expected_output',
    'experiment_item_metadata',
  ]),
  v.description(
    "Source field used to populate a prompt variable.\n\nUse these values when mapping evaluator prompt variables to live data.\n\nSource semantics:\n- `input`: the observation input payload\n- `output`: the observation output payload\n- `metadata`: the observation metadata object. Combine with `jsonPath` when you need one nested field instead of the whole object.\n- `tool_calls`: the tool calls recorded on the observation, as an array of `{id, name, arguments, type, index}` objects in the order the model emitted them. Combine with `jsonPath` (for example `$[*].name`) to select parts of each call.\n- `expected_output`: the experiment item's expected output when the observation belongs to an experiment.\n- `experiment_item_metadata`: the experiment item's metadata when the observation belongs to an experiment.",
  ),
)

export type PromptVariableMappingSourceSchema = v.InferOutput<
  typeof PromptVariableMappingSourceSchema
>

export const EvaluatorOutputScoreTypeSchema = v.pipe(
  v.picklist(['NUMERIC', 'BOOLEAN', 'CATEGORICAL']),
  v.description(
    'Structured score type returned by an evaluator.\n\nThis controls the type of score value Langfuse stores for evaluation results:\n- `NUMERIC`: a numeric score such as `0.82`\n- `BOOLEAN`: a boolean score such as `true`\n- `CATEGORICAL`: one or more category labels from a fixed list',
  ),
)

export type EvaluatorOutputScoreTypeSchema = v.InferOutput<typeof EvaluatorOutputScoreTypeSchema>

export const EvaluatorOutputDefinitionBaseSchema = v.partial(
  v.object({
    scoreReasoningInstructions: v.pipe(
      v.nullable(v.string()),
      v.description('Optional instructions for deriving the reasoning returned with the score.'),
    ),
    scoreValueInstructions: v.pipe(
      v.nullable(v.string()),
      v.description('Optional instructions for deriving the score value.'),
    ),
  }),
)

export type EvaluatorOutputDefinitionBaseSchema = v.InferOutput<
  typeof EvaluatorOutputDefinitionBaseSchema
>

export const PublicEvaluatorNumericScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorNumericScoreSchema = v.InferOutput<
  typeof PublicEvaluatorNumericScoreSchema
>

export const PublicEvaluatorBooleanScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorBooleanScoreSchema = v.InferOutput<
  typeof PublicEvaluatorBooleanScoreSchema
>

export const PublicEvaluatorCategoricalScoreSchema = EvaluatorOutputDefinitionBaseSchema

export type PublicEvaluatorCategoricalScoreSchema = v.InferOutput<
  typeof PublicEvaluatorCategoricalScoreSchema
>

export const EvaluatorOutputDefinitionSchema = v.pipe(
  v.union([
    v.intersect([
      v.partial(v.object({ dataType: v.literal('NUMERIC') })),
      PublicEvaluatorNumericScoreSchema,
    ]),
    v.intersect([
      v.partial(v.object({ dataType: v.literal('BOOLEAN') })),
      PublicEvaluatorBooleanScoreSchema,
    ]),
    v.intersect([
      v.partial(v.object({ dataType: v.literal('CATEGORICAL') })),
      PublicEvaluatorCategoricalScoreSchema,
    ]),
  ]),
  v.description(
    'Flat structured output definition used when creating or updating an evaluator.\n\n- `dataType` is required.\n- `scoreReasoningInstructions` and `scoreValueInstructions` are optional instructions.\n- `minValue` and `maxValue` apply only to `NUMERIC` outputs. If both are set, `minValue` must not exceed `maxValue`.\n- `categories` and `shouldAllowMultipleMatches` apply only to `CATEGORICAL` outputs.\n- Do not send `version`; that is an internal storage detail.',
  ),
)

export type EvaluatorOutputDefinitionSchema = v.InferOutput<typeof EvaluatorOutputDefinitionSchema>

export const PublicEvaluatorOutputDefinitionSchema = v.pipe(
  v.union([
    v.intersect([
      v.partial(v.object({ dataType: v.literal('NUMERIC') })),
      PublicEvaluatorNumericScoreSchema,
    ]),
    v.intersect([
      v.partial(v.object({ dataType: v.literal('BOOLEAN') })),
      PublicEvaluatorBooleanScoreSchema,
    ]),
    v.intersect([
      v.partial(v.object({ dataType: v.literal('CATEGORICAL') })),
      PublicEvaluatorCategoricalScoreSchema,
    ]),
  ]),
  v.description(
    'Flat evaluator output definition returned by the public API.\n\nThis response always includes `dataType` and never includes an internal output-definition `version`.\nOptional empty descriptions from legacy definitions are omitted.',
  ),
)

export type PublicEvaluatorOutputDefinitionSchema = v.InferOutput<
  typeof PublicEvaluatorOutputDefinitionSchema
>

export const EvaluationRuleStringFilterOperatorSchema = v.picklist([
  '=',
  'contains',
  'does not contain',
  'starts with',
  'ends with',
])

export type EvaluationRuleStringFilterOperatorSchema = v.InferOutput<
  typeof EvaluationRuleStringFilterOperatorSchema
>

export const EvaluationRuleStringObjectFilterOperatorSchema = v.picklist([
  '=',
  'contains',
  'does not contain',
  'starts with',
  'ends with',
  'is set',
  'is not set',
])

export type EvaluationRuleStringObjectFilterOperatorSchema = v.InferOutput<
  typeof EvaluationRuleStringObjectFilterOperatorSchema
>

export const EvaluationRuleNumberFilterOperatorSchema = v.picklist(['=', '>', '<', '>=', '<='])

export type EvaluationRuleNumberFilterOperatorSchema = v.InferOutput<
  typeof EvaluationRuleNumberFilterOperatorSchema
>

export const EvaluationRuleOptionsFilterOperatorSchema = v.picklist(['any of', 'none of'])

export type EvaluationRuleOptionsFilterOperatorSchema = v.InferOutput<
  typeof EvaluationRuleOptionsFilterOperatorSchema
>

export const EvaluationRuleArrayOptionsFilterOperatorSchema = v.picklist([
  'any of',
  'none of',
  'all of',
])

export type EvaluationRuleArrayOptionsFilterOperatorSchema = v.InferOutput<
  typeof EvaluationRuleArrayOptionsFilterOperatorSchema
>

export const EvaluationRuleBooleanFilterOperatorSchema = v.picklist(['=', '<>'])

export type EvaluationRuleBooleanFilterOperatorSchema = v.InferOutput<
  typeof EvaluationRuleBooleanFilterOperatorSchema
>

export const EvaluationRuleNullFilterOperatorSchema = v.picklist(['is null', 'is not null'])

export type EvaluationRuleNullFilterOperatorSchema = v.InferOutput<
  typeof EvaluationRuleNullFilterOperatorSchema
>

export const DateTimeEvaluationRuleFilterSchema = v.object({
  column: v.pipe(v.string(), v.description('Column to filter on.')),
  operator: v.pipe(
    EvaluationRuleNumberFilterOperatorSchema,
    v.description('Comparison operator for datetime values.'),
  ),
  value: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Datetime value to compare against.'),
  ),
})

export type DateTimeEvaluationRuleFilterSchema = v.InferOutput<
  typeof DateTimeEvaluationRuleFilterSchema
>

export const StringEvaluationRuleFilterSchema = v.object({
  column: v.pipe(v.string(), v.description('Column to filter on.')),
  operator: EvaluationRuleStringFilterOperatorSchema,
  value: v.string(),
})

export type StringEvaluationRuleFilterSchema = v.InferOutput<
  typeof StringEvaluationRuleFilterSchema
>

export const NumberEvaluationRuleFilterSchema = v.object({
  column: v.pipe(v.string(), v.description('Column to filter on.')),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: v.number(),
})

export type NumberEvaluationRuleFilterSchema = v.InferOutput<
  typeof NumberEvaluationRuleFilterSchema
>

export const StringOptionsEvaluationRuleFilterSchema = v.object({
  column: v.pipe(v.string(), v.description('Column to filter on.')),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: v.pipe(v.array(v.string()), v.description('One or more allowed string values.')),
})

export type StringOptionsEvaluationRuleFilterSchema = v.InferOutput<
  typeof StringOptionsEvaluationRuleFilterSchema
>

export const ArrayOptionsEvaluationRuleFilterSchema = v.object({
  column: v.pipe(v.string(), v.description('Column to filter on.')),
  operator: EvaluationRuleArrayOptionsFilterOperatorSchema,
  value: v.pipe(v.array(v.string()), v.description('One or more array elements to match.')),
})

export type ArrayOptionsEvaluationRuleFilterSchema = v.InferOutput<
  typeof ArrayOptionsEvaluationRuleFilterSchema
>

export const StringObjectEvaluationRuleFilterSchema = v.object({
  column: v.pipe(
    v.string(),
    v.description('Object-valued column to filter on. Currently only `metadata` is supported.'),
  ),
  key: v.pipe(
    v.string(),
    v.description('Top-level key inside the object-valued column to filter on.'),
  ),
  operator: v.pipe(
    EvaluationRuleStringObjectFilterOperatorSchema,
    v.description('Use `is set` / `is not set` to filter on key presence.'),
  ),
  value: v.pipe(
    v.string(),
    v.description('Value to compare against. Ignored for `is set` / `is not set`; send `""`.'),
  ),
})

export type StringObjectEvaluationRuleFilterSchema = v.InferOutput<
  typeof StringObjectEvaluationRuleFilterSchema
>

export const NumberObjectEvaluationRuleFilterSchema = v.object({
  column: v.pipe(v.string(), v.description('Object-valued column to filter on.')),
  key: v.pipe(v.string(), v.description('Key inside the object-valued column to filter on.')),
  operator: EvaluationRuleNumberFilterOperatorSchema,
  value: v.number(),
})

export type NumberObjectEvaluationRuleFilterSchema = v.InferOutput<
  typeof NumberObjectEvaluationRuleFilterSchema
>

export const CategoryOptionsEvaluationRuleFilterSchema = v.object({
  column: v.pipe(v.string(), v.description('Object-valued column to filter on.')),
  key: v.pipe(v.string(), v.description('Key inside the object-valued column to filter on.')),
  operator: EvaluationRuleOptionsFilterOperatorSchema,
  value: v.array(v.string()),
})

export type CategoryOptionsEvaluationRuleFilterSchema = v.InferOutput<
  typeof CategoryOptionsEvaluationRuleFilterSchema
>

export const BooleanEvaluationRuleFilterSchema = v.object({
  column: v.pipe(v.string(), v.description('Column to filter on.')),
  operator: EvaluationRuleBooleanFilterOperatorSchema,
  value: v.boolean(),
})

export type BooleanEvaluationRuleFilterSchema = v.InferOutput<
  typeof BooleanEvaluationRuleFilterSchema
>

export const NullEvaluationRuleFilterSchema = v.object({
  column: v.pipe(
    v.string(),
    v.description('Column to filter on, for example `parentObservationId`.'),
  ),
  operator: EvaluationRuleNullFilterOperatorSchema,
  value: v.pipe(
    v.literal(''),
    v.description('Empty-string placeholder. Can be omitted on servers newer than v4.78.0.'),
  ),
})

export type NullEvaluationRuleFilterSchema = v.InferOutput<typeof NullEvaluationRuleFilterSchema>

export const PromptVariableMappingInputSchema = v.pipe(
  v.object({
    variable: v.pipe(
      v.string(),
      v.description(
        'Prompt variable name without braces.\n\nExample: for the prompt `Judge {{input}} against {{output}}`, use `input` and `output`.',
      ),
    ),
    source: v.pipe(
      PromptVariableMappingSourceSchema,
      v.description(
        'Source field that should populate the prompt variable.\n\nAvailable sources are `input`, `output`, `metadata`, `tool_calls`, `expected_output`, and `experiment_item_metadata`.',
      ),
    ),
    jsonPath: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Optional JSONPath selector applied to the selected source before it is passed to the evaluator prompt.\n\nRequirements:\n- Must start with `$`\n- Must be a syntactically valid JSONPath expression\n- Most useful with `source=metadata`',
        ),
      ),
    ),
  }),
  v.description(
    'Connects one prompt variable to data from an observation or experiment.\n\nManual mappings are used for `llm_as_judge` evaluators. `code` evaluators use a fixed runtime mapping managed by Langfuse.\n\nHow to build a valid mapping list:\n1. Create the evaluator or fetch it with `GET /evaluators/{id}`.\n2. Read the evaluator `variables` array.\n3. Add exactly one mapping object for each variable in that array.\n4. Use the variable name exactly as returned, without braces such as `{{` or `}}`.\n5. Choose the source field that should populate the variable.\n\n`jsonPath` is optional. Use it only when the selected source is a JSON object and you want to extract one nested field before inserting it into the evaluator prompt.\n\nInvalid, missing, or duplicate mappings return a validation error. Malformed JSONPath expressions are also rejected.',
  ),
)

export type PromptVariableMappingInputSchema = v.InferOutput<
  typeof PromptVariableMappingInputSchema
>

export const PromptVariableMappingReadSchema = v.pipe(
  v.object({
    variable: v.pipe(v.string(), v.description('Prompt variable name without braces.')),
    source: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Stored source field populating the variable, or `null` when the mapping is incomplete.',
      ),
    ),
    jsonPath: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Optional JSONPath selector applied to the selected source.'),
      ),
    ),
  }),
  v.description(
    'Connects one prompt variable to source data.\n\n`source` is `null` when the mapping is incomplete.',
  ),
)

export type PromptVariableMappingReadSchema = v.InferOutput<typeof PromptVariableMappingReadSchema>

export const LegacyEvaluationObjectSchema = v.pipe(
  v.picklist([
    'trace',
    'span',
    'generation',
    'event',
    'agent',
    'tool',
    'chain',
    'retriever',
    'evaluator',
    'embedding',
    'guardrail',
    'dataset_item',
  ]),
  v.description(
    '**Deprecated:** Legacy Langfuse object kind used by trace and dataset evaluation rules.',
  ),
)

export type LegacyEvaluationObjectSchema = v.InferOutput<typeof LegacyEvaluationObjectSchema>

export const LegacyPromptVariableMappingSchema = v.pipe(
  v.object({
    mappingType: v.pipe(
      v.literal('legacy'),
      v.description('Explicitly marks this as a legacy mapping.'),
    ),
    variable: v.pipe(v.string(), v.description('Prompt variable name without braces.')),
    langfuseObject: v.pipe(
      LegacyEvaluationObjectSchema,
      v.description('Legacy object kind selected as the mapping source.'),
    ),
    objectName: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Observation name to match, or `null` when `langfuseObject` is `trace` or `dataset_item`.',
      ),
    ),
    source: v.pipe(v.string(), v.description('Field selected from the legacy object.')),
    jsonPath: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Optional JSONPath selector applied to the selected field.'),
      ),
    ),
  }),
  v.description(
    '**Deprecated:** Connects one prompt variable to data from a legacy trace or dataset evaluation rule.\n\n`langfuseObject` selects the object kind. `objectName` separately selects a named observation and is `null` for trace and dataset-item mappings.',
  ),
)

export type LegacyPromptVariableMappingSchema = v.InferOutput<
  typeof LegacyPromptVariableMappingSchema
>

export const PromptVariableMappingSchema = v.pipe(
  v.union([PromptVariableMappingReadSchema, LegacyPromptVariableMappingSchema]),
  v.description('Connects one prompt variable to source data.'),
)

export type PromptVariableMappingSchema = v.InferOutput<typeof PromptVariableMappingSchema>

export const EvaluationRuleFilterSchema = v.pipe(
  v.union([
    v.intersect([
      v.partial(v.object({ type: v.literal('datetime') })),
      DateTimeEvaluationRuleFilterSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('string') })),
      StringEvaluationRuleFilterSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('number') })),
      NumberEvaluationRuleFilterSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('stringOptions') })),
      StringOptionsEvaluationRuleFilterSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('categoryOptions') })),
      CategoryOptionsEvaluationRuleFilterSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('arrayOptions') })),
      ArrayOptionsEvaluationRuleFilterSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('stringObject') })),
      StringObjectEvaluationRuleFilterSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('numberObject') })),
      NumberObjectEvaluationRuleFilterSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('boolean') })),
      BooleanEvaluationRuleFilterSchema,
    ]),
    v.intersect([v.partial(v.object({ type: v.literal('null') })), NullEvaluationRuleFilterSchema]),
  ]),
  v.description(
    'One filter condition used to decide whether a live-ingested observation should be evaluated.\n\nAll filters must be satisfied for the rule to run. Experiment scope is expressed with filters rather than a separate target field:\n- `isExperimentItemRootSpan = true` limits execution to experiment item roots.\n- `datasetId` limits execution to experiments for the selected datasets. Use dataset IDs from `GET /api/public/v2/datasets`.\n\nPick the filter `type` first, as it determines the required fields and value shape. Use `key` only for object filters such as `metadata`.\n\nOperator quick reference by filter `type`:\n- `string`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`\n- `number`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `datetime`: `"="`, `">"`, `"<"`, `">="`, `"<="`\n- `stringOptions`: `any of`, `none of`\n- `arrayOptions`: `any of`, `none of`, `all of`\n- `stringObject`: `"="`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set` (use `is set` / `is not set` for key presence; an empty value for `contains`, `starts with`, or `ends with` is treated as `is set`)\n- `boolean`: `"="`, `"<>"`\n- `null`: `is null`, `is not null`\n\nSupported columns. Each column accepts exactly one filter `type`; sending a column with a different `type` is rejected with `400`.\n- `type`: `stringOptions`, values `SPAN`, `EVENT`, `GENERATION`, `AGENT`, `TOOL`, `CHAIN`, `RETRIEVER`, `EVALUATOR`, `EMBEDDING`, `GUARDRAIL`\n- `name`: `stringOptions`\n- `environment`: `stringOptions`\n- `level`: `stringOptions`, values `DEBUG`, `DEFAULT`, `WARNING`, `ERROR`\n- `version`: `string`\n- `traceName`: `stringOptions`\n- `userId`: `string`\n- `sessionId`: `string`\n- `tags`: `arrayOptions`\n- `metadata`: `stringObject`, requires `key`\n- `isRootObservation`: `boolean`; true when the observation has no parent or is explicitly marked as an application root\n- `parentObservationId`: `null`\n- `experimentId`: `stringOptions`\n- `isExperimentItemRootSpan`: `boolean`\n- `calledToolNames`: `arrayOptions`\n- `toolCalls`: `number`, the number of tool calls on the observation\n- `datasetId`: `stringOptions`. Use dataset `id` values from `GET /api/public/v2/datasets`, not dataset names.',
  ),
)

export type EvaluationRuleFilterSchema = v.InferOutput<typeof EvaluationRuleFilterSchema>

export const EvaluationRuleReadFilterBaseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.description(
        'Stored filter type. This is not broken down into separate public response types.',
      ),
    ),
    column: v.string(),
    operator: v.string(),
    value: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('Stored filter value. Its shape depends on the filter type.'),
      ),
    ),
  }),
  v.description('Stored filter returned verbatim by evaluation-rule read endpoints.'),
)

export type EvaluationRuleReadFilterBaseSchema = v.InferOutput<
  typeof EvaluationRuleReadFilterBaseSchema
>

export const EvaluationRuleReadFilterWithKeySchema = EvaluationRuleReadFilterBaseSchema

export type EvaluationRuleReadFilterWithKeySchema = v.InferOutput<
  typeof EvaluationRuleReadFilterWithKeySchema
>

export const EvaluationRuleReadFilterSchema = v.pipe(
  v.union([EvaluationRuleReadFilterWithKeySchema, EvaluationRuleReadFilterBaseSchema]),
  v.description(
    'Filter returned verbatim by evaluation-rule read endpoints.\n\nFilters with a stored `key` use the keyed shape. All other filters use the base shape. Response filters are intentionally not broken down by their internal `type` value.',
  ),
)

export type EvaluationRuleReadFilterSchema = v.InferOutput<typeof EvaluationRuleReadFilterSchema>

export const PublicApiErrorCodeSchema = v.pipe(
  v.picklist([
    'authentication_failed',
    'access_denied',
    'invalid_request',
    'invalid_query',
    'invalid_body',
    'resource_not_found',
    'conflict',
    'rate_limited',
    'method_not_allowed',
    'internal_error',
  ]),
  v.description(
    'Stable machine-readable error code returned by the evaluators and evaluation-rules API.',
  ),
)

export type PublicApiErrorCodeSchema = v.InferOutput<typeof PublicApiErrorCodeSchema>

export const PublicApiValidationIssueSchema = v.pipe(
  v.object({
    code: v.pipe(v.string(), v.description('Validator issue code.')),
    message: v.pipe(v.string(), v.description('Human-readable explanation.')),
    path: v.pipe(v.array(v.any()), v.description('Path to the invalid request field.')),
  }),
  v.description('One request validation issue.'),
)

export type PublicApiValidationIssueSchema = v.InferOutput<typeof PublicApiValidationIssueSchema>

export const PublicApiErrorDetailsSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.pipe(
        v.nullable(v.array(PublicApiValidationIssueSchema)),
        v.description('Validation issues for an invalid request body or query.'),
      ),
      retryAfterSeconds: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Number of seconds to wait before retrying a rate-limited request.'),
      ),
      limit: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Rate-limit request allowance.'),
      ),
      remaining: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Remaining requests in the current rate-limit window.'),
      ),
      resetAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Time when the current rate-limit window resets.'),
      ),
    }),
  ),
  v.description('Optional structured context for validation and rate-limit errors.'),
)

export type PublicApiErrorDetailsSchema = v.InferOutput<typeof PublicApiErrorDetailsSchema>

export const PublicApiErrorSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Human-readable description of the failure.')),
    code: v.pipe(PublicApiErrorCodeSchema, v.description('Stable machine-readable error code.')),
    details: v.optional(
      v.pipe(
        v.nullable(PublicApiErrorDetailsSchema),
        v.description('Optional structured validation or rate-limit context.'),
      ),
    ),
  }),
  v.description(
    'Standard error response for the stable evaluators and evaluation-rules API.\n\nUse the HTTP status for the broad failure class and `code` for programmatic handling. `details` is included when field-level validation or retry information is available.',
  ),
)

export type PublicApiErrorSchema = v.InferOutput<typeof PublicApiErrorSchema>

export const EvaluationRuleEvaluatorAssignmentInputSchema = v.object({
  evaluatorId: v.pipe(
    v.string(),
    v.description(
      "Stable evaluator identifier. The rule automatically uses that evaluator's latest version.",
    ),
  ),
  variableMapping: v.optional(
    v.pipe(
      v.nullable(v.array(PromptVariableMappingInputSchema)),
      v.description(
        "Rule-specific prompt-variable mapping.\n\nSet to `null` or omit to inherit the evaluator's latest default mapping. Code evaluators use the fixed runtime mapping and should use `null`.",
      ),
    ),
  ),
})

export type EvaluationRuleEvaluatorAssignmentInputSchema = v.InferOutput<
  typeof EvaluationRuleEvaluatorAssignmentInputSchema
>

export const EvaluatorAssignmentSchema = v.object({
  evaluatorId: v.pipe(
    v.string(),
    v.description('Stable identifier of the evaluator associated with this rule.'),
  ),
  variableMapping: v.pipe(
    v.nullable(v.array(PromptVariableMappingSchema)),
    v.description(
      "Stored rule-specific override, or `null` when the evaluator's latest default mapping is inherited. Legacy mappings are returned as an explicit `legacy` variant.",
    ),
  ),
})

export type EvaluatorAssignmentSchema = v.InferOutput<typeof EvaluatorAssignmentSchema>

export const CreatorSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('User identifier.')),
    name: v.pipe(v.nullable(v.string()), v.description('User name, or `null` when unavailable.')),
  }),
  v.description('User who created the resource, or `null` when no user can be resolved.'),
)

export type CreatorSchema = v.InferOutput<typeof CreatorSchema>

export const EvaluationRuleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Stable evaluation-rule identifier.')),
    name: v.pipe(
      v.string(),
      v.description(
        'Human-readable rule name. This is independent from evaluator names and does not need to be unique.',
      ),
    ),
    createdBy: v.pipe(
      v.nullable(CreatorSchema),
      v.description('User who created this rule, or `null` when no user can be resolved.'),
    ),
    enabled: v.pipe(v.boolean(), v.description('Whether live execution is enabled for this rule.')),
    sampling: v.pipe(
      v.number(),
      v.description(
        'Fraction of matching observations that should be evaluated.\n\nMust be between `0` and `1`.\n- `1` evaluates every matching observation.\n- `0.25` evaluates approximately 25% of matching observations.',
      ),
    ),
    filter: v.pipe(
      v.array(EvaluationRuleReadFilterSchema),
      v.description(
        'List of stored filter conditions returned verbatim. Filters with a `key` use the keyed response shape; all others use the base shape. These response shapes are not broken down by internal filter type. An empty list matches every incoming object.',
      ),
    ),
    evaluatorAssignments: v.pipe(
      v.array(EvaluatorAssignmentSchema),
      v.description('Evaluators attached to this rule in deterministic assignment order.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the evaluation rule was created.'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the evaluation rule was last updated.'),
    ),
  }),
  v.description(
    'Live evaluation rule for incoming observations.\n\nA rule determines which evaluators should be used, which observations should trigger scoring, how often scoring should run, and which observation fields should populate prompt variables.',
  ),
)

export type EvaluationRuleSchema = v.InferOutput<typeof EvaluationRuleSchema>

export const CreateEvaluationRuleRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      'Human-readable rule name. Names are not identifiers and do not need to be unique.',
    ),
  ),
  enabled: v.pipe(
    v.boolean(),
    v.description(
      'Whether live execution should start immediately. Enabled rules require at least one evaluator assignment.',
    ),
  ),
  sampling: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Fraction of matching observations to evaluate. Omit this field to use the default of `1`, which evaluates every match. `null` is not accepted.',
      ),
    ),
  ),
  filter: v.optional(
    v.pipe(
      v.nullable(v.array(EvaluationRuleFilterSchema)),
      v.description(
        'Conditions used to select observations. Defaults to an empty list, which matches every incoming observation.',
      ),
    ),
  ),
  evaluatorAssignments: v.pipe(
    v.array(EvaluationRuleEvaluatorAssignmentInputSchema),
    v.description(
      'Evaluators to attach to this rule. Disabled rules may use an empty list as a draft.',
    ),
  ),
})

export type CreateEvaluationRuleRequestSchema = v.InferOutput<
  typeof CreateEvaluationRuleRequestSchema
>

export const UpdateEvaluationRuleRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.nullable(v.string()), v.description('New human-readable rule name.')),
      enabled: v.pipe(v.nullable(v.boolean()), v.description('New desired live-execution state.')),
      sampling: v.pipe(
        v.nullable(v.number()),
        v.description(
          'New fraction of matching observations to evaluate. Omit to keep the current value.',
        ),
      ),
      filter: v.pipe(
        v.nullable(v.array(EvaluationRuleFilterSchema)),
        v.description(
          'Complete replacement filter list. An empty list matches every incoming observation.',
        ),
      ),
      evaluatorAssignments: v.pipe(
        v.nullable(v.array(EvaluationRuleEvaluatorAssignmentInputSchema)),
        v.description('Complete replacement assignment list. An empty list disables the rule.'),
      ),
    }),
  ),
  v.description('At least one field must be provided.'),
)

export type UpdateEvaluationRuleRequestSchema = v.InferOutput<
  typeof UpdateEvaluationRuleRequestSchema
>

export const UtilsCursorMetaResponseSchema = v.pipe(
  v.partial(
    v.object({
      cursor: v.pipe(
        v.nullable(v.string()),
        v.description('Opaque cursor for the next page. Omitted when there is no next page.'),
      ),
    }),
  ),
  v.description('Metadata for cursor-based pagination.'),
)

export type UtilsCursorMetaResponseSchema = v.InferOutput<typeof UtilsCursorMetaResponseSchema>

export const CursorMetaSchema = v.pipe(
  UtilsCursorMetaResponseSchema,
  v.description('Cursor pagination metadata.'),
)

export type CursorMetaSchema = v.InferOutput<typeof CursorMetaSchema>

export const EvaluationRulesPageSchema = v.object({
  data: v.pipe(v.array(EvaluationRuleSchema), v.description('Evaluation rules for this page.')),
  meta: v.pipe(CursorMetaSchema, v.description('Cursor pagination metadata.')),
})

export type EvaluationRulesPageSchema = v.InferOutput<typeof EvaluationRulesPageSchema>

export const DeletedEvaluationRuleSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('Identifier of the deleted evaluation rule.')) }),
  v.description('Confirmation returned after successful evaluation-rule deletion.'),
)

export type DeletedEvaluationRuleSchema = v.InferOutput<typeof DeletedEvaluationRuleSchema>

export const EvaluatorModelConfigSchema = v.pipe(
  v.object({
    provider: v.pipe(
      v.string(),
      v.description(
        'Provider identifier, for example `openai` or `anthropic`.\n\nTo discover valid values for the current project, call `GET /api/public/llm-connections` and use one of the returned `provider` values.',
      ),
    ),
    model: v.pipe(
      v.string(),
      v.description('Model identifier exposed by the provider, for example `gpt-4.1-mini`.'),
    ),
  }),
  v.description(
    "Explicit model configuration for an evaluator.\n\nIf the complete `modelConfig` is `null`, Langfuse uses the project's default evaluation model.\nIf provided, the model must be available to the project when the evaluator or evaluation rule is enabled.",
  ),
)

export type EvaluatorModelConfigSchema = v.InferOutput<typeof EvaluatorModelConfigSchema>

export const EvaluatorChatMessageRoleSchema = v.pipe(
  v.picklist(['system', 'user', 'assistant']),
  v.description('Role of an evaluator prompt message.'),
)

export type EvaluatorChatMessageRoleSchema = v.InferOutput<typeof EvaluatorChatMessageRoleSchema>

export const EvaluatorChatMessageSchema = v.pipe(
  v.object({
    role: EvaluatorChatMessageRoleSchema,
    content: v.pipe(
      v.string(),
      v.description('Message content. Evaluator variables use `{{variable}}` syntax.'),
    ),
  }),
  v.description('One chat message in an evaluator prompt.'),
)

export type EvaluatorChatMessageSchema = v.InferOutput<typeof EvaluatorChatMessageSchema>

export const EvaluatorChatPromptSchema = v.pipe(
  v.array(EvaluatorChatMessageSchema),
  v.description(
    'An ordered list of chat messages. A system message is only allowed as the first message.',
  ),
)

export type EvaluatorChatPromptSchema = v.InferOutput<typeof EvaluatorChatPromptSchema>

export const EvaluatorChatPromptInputSchema = v.pipe(
  v.union([v.string(), EvaluatorChatPromptSchema]),
  v.description('A user prompt string shortcut, or an ordered list of chat messages.'),
)

export type EvaluatorChatPromptInputSchema = v.InferOutput<typeof EvaluatorChatPromptInputSchema>

export const EvaluatorVersionBaseSchema = v.object({
  id: v.pipe(v.string(), v.description('Stable identifier of this evaluator version.')),
  version: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Monotonically increasing evaluator version number.'),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when this evaluator version was created.'),
  ),
  createdBy: v.pipe(
    v.nullable(CreatorSchema),
    v.description('User who created this version, or `null` when no user can be resolved.'),
  ),
})

export type EvaluatorVersionBaseSchema = v.InferOutput<typeof EvaluatorVersionBaseSchema>

export const LlmAsJudgeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type LlmAsJudgeEvaluatorVersionSchema = v.InferOutput<
  typeof LlmAsJudgeEvaluatorVersionSchema
>

export const CodeEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type CodeEvaluatorVersionSchema = v.InferOutput<typeof CodeEvaluatorVersionSchema>

export const DecisionModelEntrySchema = v.pipe(
  v.union([v.string(), v.any(), v.array(v.any()), v.number(), v.boolean()]),
  v.description(
    'Instruction text (1 to 20,000 characters), or a non-null JSON value that the decision model receives as structured instructions.',
  ),
)

export type DecisionModelEntrySchema = v.InferOutput<typeof DecisionModelEntrySchema>

export const DecisionModelChoiceCriterionSchema = v.pipe(
  v.object({
    value: v.pipe(
      v.string(),
      v.description(
        'Answer value stored as the categorical score value. Must be unique within the question.',
      ),
    ),
    description: v.optional(
      v.pipe(
        v.nullable(DecisionModelEntrySchema),
        v.description('Optional description of when this answer applies.'),
      ),
    ),
  }),
  v.description('One allowed answer of a `choice` question.'),
)

export type DecisionModelChoiceCriterionSchema = v.InferOutput<
  typeof DecisionModelChoiceCriterionSchema
>

export const DecisionModelScoreCriterionSchema = v.pipe(
  v.object({
    description: v.pipe(DecisionModelEntrySchema, v.description('Description of this level.')),
  }),
  v.description('One level of a `score` question, ordered from lowest to highest.'),
)

export type DecisionModelScoreCriterionSchema = v.InferOutput<
  typeof DecisionModelScoreCriterionSchema
>

export const DecisionModelBooleanCriterionSchema = v.pipe(
  v.object({
    description: v.pipe(
      DecisionModelEntrySchema,
      v.description('Description of when this answer applies.'),
    ),
  }),
  v.description('One answer of a `boolean` question.'),
)

export type DecisionModelBooleanCriterionSchema = v.InferOutput<
  typeof DecisionModelBooleanCriterionSchema
>

export const DecisionModelBooleanCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      true: v.pipe(
        v.nullable(DecisionModelBooleanCriterionSchema),
        v.description('When the statement is true.'),
      ),
      false: v.pipe(
        v.nullable(DecisionModelBooleanCriterionSchema),
        v.description('When the statement is false.'),
      ),
    }),
  ),
  v.description(
    'Optional descriptions of the two answers of a `boolean` question. The answer is always `true` or `false`; these descriptions only tell the model when each one applies.',
  ),
)

export type DecisionModelBooleanCriteriaSchema = v.InferOutput<
  typeof DecisionModelBooleanCriteriaSchema
>

export const DecisionModelChoiceQuestionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Question identifier. Must be unique within the evaluator.'),
    ),
    scoreName: v.pipe(
      v.string(),
      v.description(
        'Name of the score this question produces. Must be unique within the evaluator.',
      ),
    ),
    instructions: v.pipe(
      DecisionModelEntrySchema,
      v.description(
        'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
      ),
    ),
    criteria: v.pipe(
      v.array(DecisionModelChoiceCriterionSchema),
      v.description('The allowed answers. Between 2 and 255, with unique values.'),
    ),
  }),
  v.description('Pick one of a fixed list of options. Produces a categorical score.'),
)

export type DecisionModelChoiceQuestionSchema = v.InferOutput<
  typeof DecisionModelChoiceQuestionSchema
>

export const DecisionModelScoreQuestionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Question identifier. Must be unique within the evaluator.'),
    ),
    scoreName: v.pipe(
      v.string(),
      v.description(
        'Name of the score this question produces. Must be unique within the evaluator.',
      ),
    ),
    instructions: v.pipe(
      DecisionModelEntrySchema,
      v.description(
        'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
      ),
    ),
    criteria: v.pipe(
      v.array(DecisionModelScoreCriterionSchema),
      v.description('The levels of the scale. Between 2 and 10, ordered from lowest to highest.'),
    ),
  }),
  v.description('Rate on an ordered scale. Produces a numeric score.'),
)

export type DecisionModelScoreQuestionSchema = v.InferOutput<
  typeof DecisionModelScoreQuestionSchema
>

export const DecisionModelBooleanQuestionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Question identifier. Must be unique within the evaluator.'),
    ),
    scoreName: v.pipe(
      v.string(),
      v.description(
        'Name of the score this question produces. Must be unique within the evaluator.',
      ),
    ),
    instructions: v.pipe(
      DecisionModelEntrySchema,
      v.description(
        'Question instructions. Refer to state keys from `variableMapping` by name, wrapped in backticks, for example `` `user_message` ``.',
      ),
    ),
    criteria: v.optional(
      v.pipe(
        v.nullable(DecisionModelBooleanCriteriaSchema),
        v.description('Optional descriptions of when the statement is true and when it is false.'),
      ),
    ),
  }),
  v.description(
    'Decide whether a statement is true. Produces a numeric score: the probability (0–1) that the statement is true.',
  ),
)

export type DecisionModelBooleanQuestionSchema = v.InferOutput<
  typeof DecisionModelBooleanQuestionSchema
>

export const DecisionModelQuestionSchema = v.pipe(
  v.union([
    v.intersect([
      v.partial(v.object({ type: v.literal('choice') })),
      DecisionModelChoiceQuestionSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('score') })),
      DecisionModelScoreQuestionSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('boolean') })),
      DecisionModelBooleanQuestionSchema,
    ]),
  ]),
  v.description(
    'One typed question answered by a decision-model evaluator. Each question produces one score.',
  ),
)

export type DecisionModelQuestionSchema = v.InferOutput<typeof DecisionModelQuestionSchema>

export const DecisionModelEvaluatorVersionSchema = EvaluatorVersionBaseSchema

export type DecisionModelEvaluatorVersionSchema = v.InferOutput<
  typeof DecisionModelEvaluatorVersionSchema
>

export const EvaluatorVersionSchema = v.union([
  v.intersect([
    v.partial(v.object({ type: v.literal('llm_as_judge') })),
    LlmAsJudgeEvaluatorVersionSchema,
  ]),
  v.intersect([v.partial(v.object({ type: v.literal('code') })), CodeEvaluatorVersionSchema]),
  v.intersect([
    v.partial(v.object({ type: v.literal('decision_model') })),
    DecisionModelEvaluatorVersionSchema,
  ]),
])

export type EvaluatorVersionSchema = v.InferOutput<typeof EvaluatorVersionSchema>

export const EvaluationRuleAssignmentSchema = v.pipe(
  v.object({
    evaluationRuleId: v.pipe(
      v.string(),
      v.description('Stable identifier of the assigned evaluation rule.'),
    ),
    variableMappingOverride: v.optional(
      v.pipe(
        v.nullable(v.array(PromptVariableMappingSchema)),
        v.description(
          "Rule-specific variable mapping override. Omitted when the evaluator's latest default mapping is inherited. Legacy mappings use the explicit `legacy` variant.",
        ),
      ),
    ),
  }),
  v.description('Evaluation-rule assignment associated with this evaluator.'),
)

export type EvaluationRuleAssignmentSchema = v.InferOutput<typeof EvaluationRuleAssignmentSchema>

export const EvaluatorStatusSchema = v.pipe(
  v.picklist(['active', 'paused']),
  v.description(
    'Effective evaluator runtime status.\n\n- `active`: the evaluator can run.\n- `paused`: Langfuse paused execution until the underlying issue is resolved.',
  ),
)

export type EvaluatorStatusSchema = v.InferOutput<typeof EvaluatorStatusSchema>

export const EvaluatorBaseSchema = v.object({
  id: v.pipe(v.string(), v.description('Stable identifier of this evaluator across all versions.')),
  name: v.pipe(
    v.string(),
    v.description(
      'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    ),
  ),
  description: v.pipe(
    v.nullable(v.string()),
    v.description('Optional human-readable evaluator description.'),
  ),
  createdBy: v.pipe(
    v.nullable(CreatorSchema),
    v.description('User who created this evaluator, or `null` when no user can be resolved.'),
  ),
  status: v.pipe(
    EvaluatorStatusSchema,
    v.description('Effective evaluator status after Langfuse validates its runtime configuration.'),
  ),
  pausedAt: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    v.description('Timestamp when the evaluator was paused, otherwise `null`.'),
  ),
  pausedReason: v.pipe(
    v.nullable(v.string()),
    v.description('Machine-readable reason when `status=paused`, otherwise `null`.'),
  ),
  pausedMessage: v.pipe(
    v.nullable(v.string()),
    v.description('Human-readable explanation when `status=paused`, otherwise `null`.'),
  ),
  evaluationRuleAssignments: v.pipe(
    v.array(EvaluationRuleAssignmentSchema),
    v.description(
      'All modern and legacy evaluation-rule assignments in newest-assignment-first order. Rule-specific mappings are exposed as `variableMappingOverride`; inherited defaults are omitted.',
    ),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the evaluator was created.'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the evaluator was last updated.'),
  ),
  versionId: v.pipe(
    v.string(),
    v.description('Stable identifier of the latest evaluator version.'),
  ),
  version: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Monotonically increasing latest evaluator version number.'),
  ),
  versionCreatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Timestamp when the latest evaluator version was created.'),
  ),
  versionCreatedBy: v.pipe(
    v.nullable(CreatorSchema),
    v.description(
      'User who created the latest evaluator version, or `null` when no user can be resolved.',
    ),
  ),
})

export type EvaluatorBaseSchema = v.InferOutput<typeof EvaluatorBaseSchema>

export const LlmAsJudgeEvaluatorSchema = EvaluatorBaseSchema

export type LlmAsJudgeEvaluatorSchema = v.InferOutput<typeof LlmAsJudgeEvaluatorSchema>

export const CodeEvaluatorSchema = EvaluatorBaseSchema

export type CodeEvaluatorSchema = v.InferOutput<typeof CodeEvaluatorSchema>

export const DecisionModelEvaluatorSchema = EvaluatorBaseSchema

export type DecisionModelEvaluatorSchema = v.InferOutput<typeof DecisionModelEvaluatorSchema>

export const EvaluatorSchema = v.pipe(
  v.union([
    v.intersect([
      v.partial(v.object({ type: v.literal('llm_as_judge') })),
      LlmAsJudgeEvaluatorSchema,
    ]),
    v.intersect([v.partial(v.object({ type: v.literal('code') })), CodeEvaluatorSchema]),
    v.intersect([
      v.partial(v.object({ type: v.literal('decision_model') })),
      DecisionModelEvaluatorSchema,
    ]),
  ]),
  v.description(
    'One evaluator that can be used for scoring.\n\nAn evaluator describes **how** to score data. Associated evaluation rules describe **which** live objects should be evaluated.',
  ),
)

export type EvaluatorSchema = v.InferOutput<typeof EvaluatorSchema>

export const CreateLlmAsJudgeEvaluatorRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    ),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Optional human-readable evaluator description.')),
  ),
  type: v.pipe(v.literal('llm_as_judge'), v.description('Evaluator type.')),
  prompt: v.pipe(
    EvaluatorChatPromptInputSchema,
    v.description('User prompt string shortcut or an ordered list of chat messages.'),
  ),
  modelConfig: v.optional(
    v.pipe(
      v.nullable(EvaluatorModelConfigSchema),
      v.description(
        "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
      ),
    ),
  ),
  variableMapping: v.optional(
    v.pipe(
      v.nullable(v.array(PromptVariableMappingInputSchema)),
      v.description('Default prompt-variable mapping, or `null` when no default is configured.'),
    ),
  ),
  outputDefinition: v.pipe(
    EvaluatorOutputDefinitionSchema,
    v.description(
      'Structured output schema returned by this evaluator. Do not include an internal persistence version.',
    ),
  ),
})

export type CreateLlmAsJudgeEvaluatorRequestSchema = v.InferOutput<
  typeof CreateLlmAsJudgeEvaluatorRequestSchema
>

export const CreateCodeEvaluatorRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    ),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Optional human-readable evaluator description.')),
  ),
  type: v.pipe(v.literal('code'), v.description('Evaluator type.')),
  sourceCode: v.pipe(
    v.string(),
    v.description('Source code executed for each matched observation.'),
  ),
  sourceCodeLanguage: v.pipe(
    CodeEvaluatorSourceCodeLanguageSchema,
    v.description('Runtime language used to execute the source code.'),
  ),
})

export type CreateCodeEvaluatorRequestSchema = v.InferOutput<
  typeof CreateCodeEvaluatorRequestSchema
>

export const CreateDecisionModelEvaluatorRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      'Human-readable evaluator name. Names are not identifiers and do not need to be unique.',
    ),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Optional human-readable evaluator description.')),
  ),
  type: v.pipe(v.literal('decision_model'), v.description('Evaluator type.')),
  questions: v.pipe(
    v.array(DecisionModelQuestionSchema),
    v.description('Between 1 and 50 typed questions. Question ids and score names must be unique.'),
  ),
  modelConfig: v.pipe(
    EvaluatorModelConfigSchema,
    v.description(
      'Decision-model connection and model. Required.\n\nThe provider must be a decision-model connection of the project. Call `GET /api/public/llm-connections` to discover available providers.',
    ),
  ),
  variableMapping: v.pipe(
    v.array(PromptVariableMappingInputSchema),
    v.description(
      'At least one mapping from observation data to a state key. Each `variable` is a state key that starts with a letter or underscore and contains only letters, digits, and underscores.',
    ),
  ),
})

export type CreateDecisionModelEvaluatorRequestSchema = v.InferOutput<
  typeof CreateDecisionModelEvaluatorRequestSchema
>

export const CreateEvaluatorRequestSchema = v.pipe(
  v.union([
    v.intersect([
      v.partial(v.object({ type: v.literal('llm_as_judge') })),
      CreateLlmAsJudgeEvaluatorRequestSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('code') })),
      CreateCodeEvaluatorRequestSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('decision_model') })),
      CreateDecisionModelEvaluatorRequestSchema,
    ]),
  ]),
  v.description(
    'Initial evaluator definition with metadata and definition fields at the same level. The returned evaluator starts at version `1`.',
  ),
)

export type CreateEvaluatorRequestSchema = v.InferOutput<typeof CreateEvaluatorRequestSchema>

export const UpdateEvaluatorMetadataRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.nullable(v.string()), v.description('New human-readable evaluator name.')),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('New description. Set to `null` to clear it.'),
      ),
    }),
  ),
  v.description('Metadata-only update. At least one field must be provided.'),
)

export type UpdateEvaluatorMetadataRequestSchema = v.InferOutput<
  typeof UpdateEvaluatorMetadataRequestSchema
>

export const UpdateLlmAsJudgeEvaluatorRequestSchema = v.object({
  name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('New human-readable evaluator name.')),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('New description. Set to `null` to clear it.')),
  ),
  type: v.pipe(
    v.literal('llm_as_judge'),
    v.description('Evaluator type. The type of an existing evaluator cannot change.'),
  ),
  prompt: v.pipe(
    EvaluatorChatPromptInputSchema,
    v.description('Complete replacement user prompt string or an ordered list of chat messages.'),
  ),
  modelConfig: v.optional(
    v.pipe(
      v.nullable(EvaluatorModelConfigSchema),
      v.description(
        "Explicit model configuration. Set to `null` or omit to use the project's default evaluation model.",
      ),
    ),
  ),
  variableMapping: v.optional(
    v.pipe(
      v.nullable(v.array(PromptVariableMappingInputSchema)),
      v.description(
        'Complete replacement default variable mapping, or `null` when no default is configured.',
      ),
    ),
  ),
  outputDefinition: v.pipe(
    EvaluatorOutputDefinitionSchema,
    v.description(
      'Complete replacement output schema. Do not include an internal persistence version.',
    ),
  ),
})

export type UpdateLlmAsJudgeEvaluatorRequestSchema = v.InferOutput<
  typeof UpdateLlmAsJudgeEvaluatorRequestSchema
>

export const UpdateCodeEvaluatorRequestSchema = v.object({
  name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('New human-readable evaluator name.')),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('New description. Set to `null` to clear it.')),
  ),
  type: v.pipe(
    v.literal('code'),
    v.description('Evaluator type. The type of an existing evaluator cannot change.'),
  ),
  sourceCode: v.pipe(v.string(), v.description('Complete replacement source code.')),
  sourceCodeLanguage: v.pipe(
    CodeEvaluatorSourceCodeLanguageSchema,
    v.description('Runtime language used to execute the source code.'),
  ),
})

export type UpdateCodeEvaluatorRequestSchema = v.InferOutput<
  typeof UpdateCodeEvaluatorRequestSchema
>

export const UpdateDecisionModelEvaluatorRequestSchema = v.object({
  name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('New human-readable evaluator name.')),
  ),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('New description. Set to `null` to clear it.')),
  ),
  type: v.pipe(
    v.literal('decision_model'),
    v.description('Evaluator type. The type of an existing evaluator cannot change.'),
  ),
  questions: v.pipe(
    v.array(DecisionModelQuestionSchema),
    v.description('Complete replacement list of typed questions.'),
  ),
  modelConfig: v.pipe(
    EvaluatorModelConfigSchema,
    v.description('Decision-model connection and model. Required.'),
  ),
  variableMapping: v.pipe(
    v.array(PromptVariableMappingInputSchema),
    v.description('Complete replacement mapping from observation data to state keys.'),
  ),
})

export type UpdateDecisionModelEvaluatorRequestSchema = v.InferOutput<
  typeof UpdateDecisionModelEvaluatorRequestSchema
>

export const UpdateEvaluatorRequestSchema = v.pipe(
  v.union([
    UpdateEvaluatorMetadataRequestSchema,
    UpdateLlmAsJudgeEvaluatorRequestSchema,
    UpdateCodeEvaluatorRequestSchema,
    UpdateDecisionModelEvaluatorRequestSchema,
  ]),
  v.description(
    'Metadata-only update or complete flattened definition replacement. At least one field must be provided.',
  ),
)

export type UpdateEvaluatorRequestSchema = v.InferOutput<typeof UpdateEvaluatorRequestSchema>

export const EvaluatorsPageSchema = v.object({
  data: v.pipe(v.array(EvaluatorSchema), v.description('Evaluators for this page.')),
  meta: v.pipe(CursorMetaSchema, v.description('Cursor pagination metadata.')),
})

export type EvaluatorsPageSchema = v.InferOutput<typeof EvaluatorsPageSchema>

export const EvaluatorVersionsPageSchema = v.object({
  data: v.pipe(
    v.array(EvaluatorVersionSchema),
    v.description('Evaluator versions for this page in newest-first order.'),
  ),
  meta: v.pipe(CursorMetaSchema, v.description('Cursor pagination metadata.')),
})

export type EvaluatorVersionsPageSchema = v.InferOutput<typeof EvaluatorVersionsPageSchema>

export const DeletedEvaluatorSchema = v.pipe(
  v.object({ id: v.pipe(v.string(), v.description('Identifier of the deleted evaluator.')) }),
  v.description('Confirmation returned after successful evaluator deletion.'),
)

export type DeletedEvaluatorSchema = v.InferOutput<typeof DeletedEvaluatorSchema>

export const ScoreSubjectTraceV3Schema = v.object({
  id: v.pipe(v.string(), v.description('The trace ID.')),
})

export type ScoreSubjectTraceV3Schema = v.InferOutput<typeof ScoreSubjectTraceV3Schema>

export const ScoreSubjectObservationV3Schema = v.object({
  id: v.pipe(v.string(), v.description('The observation ID.')),
  traceId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The parent trace ID, if available.')),
  ),
})

export type ScoreSubjectObservationV3Schema = v.InferOutput<typeof ScoreSubjectObservationV3Schema>

export const ScoreSubjectSessionV3Schema = v.object({
  id: v.pipe(v.string(), v.description('The session ID.')),
})

export type ScoreSubjectSessionV3Schema = v.InferOutput<typeof ScoreSubjectSessionV3Schema>

export const ScoreSubjectExperimentV3Schema = v.object({
  id: v.pipe(v.string(), v.description('The dataset run ID (experiment ID).')),
})

export type ScoreSubjectExperimentV3Schema = v.InferOutput<typeof ScoreSubjectExperimentV3Schema>

export const ScoreSubjectV3Schema = v.pipe(
  v.union([
    v.intersect([v.partial(v.object({ kind: v.literal('trace') })), ScoreSubjectTraceV3Schema]),
    v.intersect([
      v.partial(v.object({ kind: v.literal('observation') })),
      ScoreSubjectObservationV3Schema,
    ]),
    v.intersect([v.partial(v.object({ kind: v.literal('session') })), ScoreSubjectSessionV3Schema]),
    v.intersect([
      v.partial(v.object({ kind: v.literal('experiment') })),
      ScoreSubjectExperimentV3Schema,
    ]),
  ]),
  v.description(
    'A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment.',
  ),
)

export type ScoreSubjectV3Schema = v.InferOutput<typeof ScoreSubjectV3Schema>

export const BaseScoreV3Schema = v.object({
  id: v.string(),
  projectId: v.string(),
  name: v.string(),
  source: ScoreSourceSchema,
  timestamp: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  environment: v.pipe(
    v.string(),
    v.description('The environment from which this score originated.'),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  comment: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optional comment attached to the score. Present when "details" is included in the fields parameter.',
      ),
    ),
  ),
  configId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter.',
      ),
    ),
  ),
  metadata: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter.',
      ),
    ),
  ),
  authorUserId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The user who created this score, if available. Present when "annotation" is included in the fields parameter.',
      ),
    ),
  ),
  queueId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter.',
      ),
    ),
  ),
  subject: v.optional(
    v.pipe(
      v.nullable(ScoreSubjectV3Schema),
      v.description(
        'The entity this score is attached to (trace, observation, session, or experiment). Present when "subject" is included in the fields parameter.',
      ),
    ),
  ),
})

export type BaseScoreV3Schema = v.InferOutput<typeof BaseScoreV3Schema>

export const NumericScoreV3Schema = BaseScoreV3Schema

export type NumericScoreV3Schema = v.InferOutput<typeof NumericScoreV3Schema>

export const BooleanScoreV3Schema = BaseScoreV3Schema

export type BooleanScoreV3Schema = v.InferOutput<typeof BooleanScoreV3Schema>

export const CategoricalScoreV3Schema = BaseScoreV3Schema

export type CategoricalScoreV3Schema = v.InferOutput<typeof CategoricalScoreV3Schema>

export const TextScoreV3Schema = BaseScoreV3Schema

export type TextScoreV3Schema = v.InferOutput<typeof TextScoreV3Schema>

export const CorrectionScoreV3Schema = BaseScoreV3Schema

export type CorrectionScoreV3Schema = v.InferOutput<typeof CorrectionScoreV3Schema>

export const ScoreV3Schema = v.union([
  v.intersect([v.partial(v.object({ dataType: v.literal('NUMERIC') })), NumericScoreV3Schema]),
  v.intersect([v.partial(v.object({ dataType: v.literal('BOOLEAN') })), BooleanScoreV3Schema]),
  v.intersect([
    v.partial(v.object({ dataType: v.literal('CATEGORICAL') })),
    CategoricalScoreV3Schema,
  ]),
  v.intersect([v.partial(v.object({ dataType: v.literal('TEXT') })), TextScoreV3Schema]),
  v.intersect([
    v.partial(v.object({ dataType: v.literal('CORRECTION') })),
    CorrectionScoreV3Schema,
  ]),
])

export type ScoreV3Schema = v.InferOutput<typeof ScoreV3Schema>

export const ExperimentSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.nullable(v.string()),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Start of the experiment, i.e. the earliest event within the\nrequested time range. Clipped to `fromStartTime` when the\nexperiment started before the requested range.',
    ),
  ),
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'End of the experiment, i.e. the latest event end within the\nrequested time range.',
    ),
  ),
  itemCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of experiment items within the requested time range.'),
  ),
  datasetId: v.pipe(
    v.nullable(v.string()),
    v.description('Null when the experiment is not associated with a dataset.'),
  ),
  metadata: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description('Included only when `fields=metadata` is requested.'),
    ),
  ),
  scores: v.optional(
    v.pipe(
      v.nullable(v.array(ScoreV3Schema)),
      v.description(
        'Included only when `fields=scores` is requested. Contains scores directly attached to the experiment.',
      ),
    ),
  ),
})

export type ExperimentSchema = v.InferOutput<typeof ExperimentSchema>

export const ExperimentsResponseMetaSchema = v.pipe(
  UtilsCursorMetaResponseSchema,
  v.description('Metadata for cursor-based pagination.'),
)

export type ExperimentsResponseMetaSchema = v.InferOutput<typeof ExperimentsResponseMetaSchema>

export const ExperimentsResponseSchema = v.object({
  data: v.array(ExperimentSchema),
  meta: ExperimentsResponseMetaSchema,
})

export type ExperimentsResponseSchema = v.InferOutput<typeof ExperimentsResponseSchema>

export const ExperimentItemSchema = v.object({
  id: v.string(),
  traceId: v.string(),
  startTime: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  endTime: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  level: ObservationLevelSchema,
  environment: v.string(),
  experimentId: v.string(),
  experimentName: v.string(),
  experimentItemId: v.string(),
  experimentDatasetId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Included when `fields=dataset` is requested.')),
  ),
  experimentItemVersion: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Included when `fields=dataset` is requested.'),
    ),
  ),
  input: v.optional(
    v.pipe(v.nullable(v.any()), v.description('Included when `fields=io` is requested.')),
  ),
  output: v.optional(
    v.pipe(v.nullable(v.any()), v.description('Included when `fields=io` is requested.')),
  ),
  expectedOutput: v.optional(
    v.pipe(v.nullable(v.any()), v.description('Included when `fields=io` is requested.')),
  ),
  metadata: v.optional(
    v.pipe(v.nullable(v.any()), v.description('Included when `fields=metadata` is requested.')),
  ),
  experimentItemMetadata: v.optional(
    v.pipe(v.nullable(v.any()), v.description('Included when `fields=itemMetadata` is requested.')),
  ),
  experimentMetadata: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description('Included when `fields=experimentMetadata` is requested.'),
    ),
  ),
  experimentDescription: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Included when `fields=experimentMetadata` is requested.'),
    ),
  ),
  scores: v.optional(
    v.pipe(
      v.nullable(v.array(ScoreV3Schema)),
      v.description(
        'Included only when `fields=scores` is requested. Contains item and trace scores only; experiment-level scores are returned by the experiments endpoint.',
      ),
    ),
  ),
})

export type ExperimentItemSchema = v.InferOutput<typeof ExperimentItemSchema>

export const ExperimentItemsResponseSchema = v.object({
  data: v.array(ExperimentItemSchema),
  meta: ExperimentsResponseMetaSchema,
})

export type ExperimentItemsResponseSchema = v.InferOutput<typeof ExperimentItemsResponseSchema>

export const FeedbackTargetTypeSchema = v.picklist([
  'skill',
  'mcp-tool',
  'cli',
  'docs',
  'public-api',
  'other',
])

export type FeedbackTargetTypeSchema = v.InferOutput<typeof FeedbackTargetTypeSchema>

export const SubmitFeedbackRequestSchema = v.object({
  targetType: v.pipe(
    FeedbackTargetTypeSchema,
    v.description('Category of the thing the feedback is about.'),
  ),
  target: v.pipe(
    v.string(),
    v.description(
      "The specific instance within targetType: the skill name, MCP tool name, CLI command, API endpoint path, or docs page path (e.g. 'queryMetrics', '/docs/mcp'). An identifier, not a sentence. Must be between 1 and 200 characters.",
    ),
  ),
  feedback: v.pipe(
    v.string(),
    v.description(
      'Concise feedback text approved by the user. Must be between 1 and 3000 characters.',
    ),
  ),
  goal: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optional user-approved goal or use case they were trying to achieve. Must be between 1 and 1500 characters when provided. Do not include secrets, customer data, trace payloads, or broad unrelated context.',
      ),
    ),
  ),
  referenceUrl: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Optional HTTP(S) reference URL. Langfuse stores it as text for triage and does not fetch it.',
      ),
    ),
  ),
})

export type SubmitFeedbackRequestSchema = v.InferOutput<typeof SubmitFeedbackRequestSchema>

export const SubmitFeedbackResponseSchema = v.object({
  id: v.pipe(v.string(), v.description('Correlation ID for the submitted feedback.')),
})

export type SubmitFeedbackResponseSchema = v.InferOutput<typeof SubmitFeedbackResponseSchema>

export const HealthResponseSchema = v.object({
  version: v.pipe(v.string(), v.description('Langfuse server version')),
  status: v.string(),
})

export type HealthResponseSchema = v.InferOutput<typeof HealthResponseSchema>

export const LlmConnectionSchema = v.pipe(
  v.object({
    id: v.string(),
    provider: v.pipe(
      v.string(),
      v.description(
        "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
      ),
    ),
    adapter: v.pipe(v.string(), v.description('The adapter used to interface with the LLM')),
    displaySecretKey: v.pipe(
      v.string(),
      v.description('Masked version of the secret key for display purposes'),
    ),
    baseURL: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Custom base URL for the LLM API')),
    ),
    customModels: v.pipe(
      v.array(v.string()),
      v.description('List of custom model names available for this connection'),
    ),
    withDefaultModels: v.pipe(
      v.boolean(),
      v.description('Whether to include default models for this adapter'),
    ),
    extraHeaderKeys: v.pipe(
      v.array(v.string()),
      v.description('Keys of extra headers sent with requests (values excluded for security)'),
    ),
    config: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Adapter-specific configuration. Required for Bedrock (`{"region":"us-east-1"}`, optionally with `"customModelConfig"`), optional for OpenAI (`{"useResponsesApi":true}`), optional for VertexAI (`{"location":"us-central1"}`), not used by other adapters.',
        ),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description('LLM API connection configuration (secrets excluded)'),
)

export type LlmConnectionSchema = v.InferOutput<typeof LlmConnectionSchema>

export const PaginatedLlmConnectionsSchema = v.object({
  data: v.array(LlmConnectionSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedLlmConnectionsSchema = v.InferOutput<typeof PaginatedLlmConnectionsSchema>

export const LlmAdapterSchema = v.picklist([
  'anthropic',
  'openai',
  'azure',
  'bedrock',
  'google-vertex-ai',
  'google-ai-studio',
])

export type LlmAdapterSchema = v.InferOutput<typeof LlmAdapterSchema>

export const UpsertLlmConnectionRequestSchema = v.pipe(
  v.object({
    provider: v.pipe(
      v.string(),
      v.description(
        "Provider name (e.g., 'openai', 'my-gateway'). Must be unique in project, used for upserting.",
      ),
    ),
    adapter: v.pipe(LlmAdapterSchema, v.description('The adapter used to interface with the LLM')),
    secretKey: v.pipe(v.string(), v.description('Secret key for the LLM API.')),
    baseURL: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Custom base URL for the LLM API')),
    ),
    customModels: v.optional(
      v.pipe(v.nullable(v.array(v.string())), v.description('List of custom model names')),
    ),
    withDefaultModels: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description('Whether to include default models. Default is true.'),
      ),
    ),
    extraHeaders: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Extra headers to send with requests'),
      ),
    ),
    config: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Adapter-specific configuration. Validation rules: - **Bedrock**: Required. Must be `{"region": "<aws-region>"}` (e.g., `{"region":"us-east-1"}`)\n  Optionally add `"customModelConfig": {"<custom model>": {"modelFamily": "anthropic"}}` to mark custom models, such as application inference profile ARNs, whose id does not show that they run an Anthropic model.\n- **OpenAI**: Optional. If provided, must be `{"useResponsesApi": <boolean>}` to control whether Langfuse routes calls through OpenAI\'s Responses API. - **VertexAI**: Optional. If provided, must be `{"location": "<gcp-location>"}` (e.g., `{"location":"us-central1"}`) - **Other adapters**: Not supported. Omit this field or set to null.',
        ),
      ),
    ),
  }),
  v.description('Request to create or update an LLM connection (upsert)'),
)

export type UpsertLlmConnectionRequestSchema = v.InferOutput<
  typeof UpsertLlmConnectionRequestSchema
>

export const DeleteLlmConnectionResponseSchema = v.object({ message: v.string() })

export type DeleteLlmConnectionResponseSchema = v.InferOutput<
  typeof DeleteLlmConnectionResponseSchema
>

export const GetMediaResponseSchema = v.object({
  mediaId: v.pipe(v.string(), v.description('The unique langfuse identifier of a media record')),
  contentType: v.pipe(v.string(), v.description('The MIME type of the media record')),
  contentLength: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The size of the media record in bytes'),
  ),
  uploadedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the media record was uploaded'),
  ),
  url: v.pipe(v.string(), v.description('The download URL of the media record')),
  urlExpiry: v.pipe(
    v.string(),
    v.description('The expiry date and time of the media record download URL'),
  ),
})

export type GetMediaResponseSchema = v.InferOutput<typeof GetMediaResponseSchema>

export const PatchMediaBodySchema = v.object({
  uploadedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The date and time when the media record was uploaded'),
  ),
  uploadHttpStatus: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The HTTP status code of the upload'),
  ),
  uploadHttpError: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The HTTP error message of the upload')),
  ),
  uploadTimeMs: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The time in milliseconds it took to upload the media record'),
    ),
  ),
})

export type PatchMediaBodySchema = v.InferOutput<typeof PatchMediaBodySchema>

export const MediaContentTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The MIME type of the media record'),
)

export type MediaContentTypeSchema = v.InferOutput<typeof MediaContentTypeSchema>

export const GetMediaUploadUrlRequestSchema = v.pipe(
  v.object({
    traceId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The trace the media is associated with. Null for dataset item media uploads.',
        ),
      ),
    ),
    observationId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null.',
        ),
      ),
    ),
    datasetId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The dataset the media belongs to. Null for trace/observation media uploads.',
        ),
      ),
    ),
    datasetItemId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads.',
        ),
      ),
    ),
    contentType: MediaContentTypeSchema,
    contentLength: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The size of the media record in bytes'),
    ),
    sha256Hash: v.pipe(v.string(), v.description('The SHA-256 hash of the media record')),
    field: v.pipe(
      v.string(),
      v.description(
        'The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item).',
      ),
    ),
  }),
  v.description(
    'Request a presigned media upload URL. Provide exactly one context: a trace (traceId, optionally observationId) or a dataset item (datasetId + datasetItemId). field is required and must match the chosen context.',
  ),
)

export type GetMediaUploadUrlRequestSchema = v.InferOutput<typeof GetMediaUploadUrlRequestSchema>

export const GetMediaUploadUrlResponseSchema = v.object({
  uploadUrl: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The presigned upload URL. If the asset is already uploaded, this will be null',
      ),
    ),
  ),
  mediaId: v.pipe(v.string(), v.description('The unique langfuse identifier of a media record')),
})

export type GetMediaUploadUrlResponseSchema = v.InferOutput<typeof GetMediaUploadUrlResponseSchema>

export const MetricsV2ResponseSchema = v.object({
  data: v.pipe(
    v.array(v.any()),
    v.description(
      'The metrics data. Each item in the list contains the metric values and dimensions requested in the query.\nFormat varies based on the query parameters.\nHistograms will return an array with [lower, upper, height] tuples.',
    ),
  ),
})

export type MetricsV2ResponseSchema = v.InferOutput<typeof MetricsV2ResponseSchema>

export const ModelTokenizerIdSchema = v.pipe(
  v.picklist(['openai', 'claude']),
  v.description(
    'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
  ),
)

export type ModelTokenizerIdSchema = v.InferOutput<typeof ModelTokenizerIdSchema>

export const PaginatedModelsSchema = v.object({
  data: v.array(ModelSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedModelsSchema = v.InferOutput<typeof PaginatedModelsSchema>

export const CreateModelRequestSchema = v.object({
  modelName: v.pipe(
    v.string(),
    v.description(
      'Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime',
    ),
  ),
  matchPattern: v.pipe(
    v.string(),
    v.description(
      'Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$`',
    ),
  ),
  startDate: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Apply only to generations which are newer than this ISO date.'),
    ),
  ),
  unit: v.pipe(ModelUsageUnitSchema, v.description('Unit used by this model.')),
  inputPrice: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided.",
      ),
    ),
  ),
  outputPrice: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided.",
      ),
    ),
  ),
  totalPrice: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        "Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided.",
      ),
    ),
  ),
  pricingTiers: v.optional(
    v.pipe(
      v.nullable(v.array(PricingTierInputSchema)),
      v.description(
        'Optional. Array of pricing tiers for this model.\n\nUse pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:\n\n- For models with standard flat pricing: Create a single default tier with your prices\n  (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)\n\n- For models with threshold-based pricing: Create a default tier plus additional conditional tiers\n  (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)\n\nRequirements:\n- Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other\n- Must include exactly one default tier with isDefault=true, priority=0, and conditions=[]\n- All tier names and priorities must be unique within the model\n- Each tier must define at least one price\n\nIf omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice),\nwhich will automatically create a single default tier named "Standard".',
      ),
    ),
  ),
  tokenizerId: v.optional(
    v.pipe(
      v.nullable(ModelTokenizerIdSchema),
      v.description(
        'Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
      ),
    ),
  ),
  tokenizerConfig: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage.',
      ),
    ),
  ),
})

export type CreateModelRequestSchema = v.InferOutput<typeof CreateModelRequestSchema>

export const ObservationsV2MetaSchema = v.pipe(
  UtilsCursorMetaResponseSchema,
  v.description('Metadata for cursor-based pagination.'),
)

export type ObservationsV2MetaSchema = v.InferOutput<typeof ObservationsV2MetaSchema>

export const ObservationsV2ResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(ObservationV2Schema),
      v.description(
        'Array of observation objects. Fields included depend on the `fields` parameter in the request.',
      ),
    ),
    meta: ObservationsV2MetaSchema,
  }),
  v.description(
    'Response containing observations with field-group-based filtering and cursor-based pagination.\n\nThe `data` array contains observation objects with only the requested field groups included.\nUse the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer\nthan the requested `limit` items, or be empty, while a cursor is present. Continue until the\ncursor is absent.',
  ),
)

export type ObservationsV2ResponseSchema = v.InferOutput<typeof ObservationsV2ResponseSchema>

export const OtelAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      stringValue: v.pipe(v.nullable(v.string()), v.description('String value')),
      intValue: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Integer value')),
      doubleValue: v.pipe(v.nullable(v.number()), v.description('Double value')),
      boolValue: v.pipe(v.nullable(v.boolean()), v.description('Boolean value')),
    }),
  ),
  v.description('Attribute value wrapper supporting different value types'),
)

export type OtelAttributeValueSchema = v.InferOutput<typeof OtelAttributeValueSchema>

export const OtelAttributeSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.nullable(v.string()),
        v.description('Attribute key (e.g., "service.name", "langfuse.observation.type")'),
      ),
      value: v.pipe(v.nullable(OtelAttributeValueSchema), v.description('Attribute value')),
    }),
  ),
  v.description('Key-value attribute pair for resources, scopes, or spans'),
)

export type OtelAttributeSchema = v.InferOutput<typeof OtelAttributeSchema>

export const OtelResourceSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.pipe(
        v.nullable(v.array(OtelAttributeSchema)),
        v.description('Resource attributes like service.name, service.version, etc.'),
      ),
    }),
  ),
  v.description('Resource attributes identifying the source of telemetry'),
)

export type OtelResourceSchema = v.InferOutput<typeof OtelResourceSchema>

export const OtelScopeSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.nullable(v.string()), v.description('Instrumentation scope name')),
      version: v.pipe(v.nullable(v.string()), v.description('Instrumentation scope version')),
      attributes: v.pipe(
        v.nullable(v.array(OtelAttributeSchema)),
        v.description('Additional scope attributes'),
      ),
    }),
  ),
  v.description('Instrumentation scope information'),
)

export type OtelScopeSchema = v.InferOutput<typeof OtelScopeSchema>

export const OtelSpanSchema = v.pipe(
  v.partial(
    v.object({
      traceId: v.pipe(
        v.nullable(v.any()),
        v.description('Trace ID (16 bytes, hex-encoded string in JSON or Buffer in binary)'),
      ),
      spanId: v.pipe(
        v.nullable(v.any()),
        v.description('Span ID (8 bytes, hex-encoded string in JSON or Buffer in binary)'),
      ),
      parentSpanId: v.pipe(
        v.nullable(v.any()),
        v.description('Parent span ID if this is a child span'),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('Span name describing the operation')),
      kind: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Span kind (1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER)'),
      ),
      startTimeUnixNano: v.pipe(
        v.nullable(v.any()),
        v.description('Start time in nanoseconds since Unix epoch'),
      ),
      endTimeUnixNano: v.pipe(
        v.nullable(v.any()),
        v.description('End time in nanoseconds since Unix epoch'),
      ),
      attributes: v.pipe(
        v.nullable(v.array(OtelAttributeSchema)),
        v.description(
          'Span attributes including Langfuse-specific attributes (langfuse.observation.*)',
        ),
      ),
      status: v.pipe(v.nullable(v.any()), v.description('Span status object')),
    }),
  ),
  v.description('Individual span representing a unit of work or operation'),
)

export type OtelSpanSchema = v.InferOutput<typeof OtelSpanSchema>

export const OtelScopeSpanSchema = v.pipe(
  v.partial(
    v.object({
      scope: v.pipe(
        v.nullable(OtelScopeSchema),
        v.description('Instrumentation scope information'),
      ),
      spans: v.pipe(v.nullable(v.array(OtelSpanSchema)), v.description('Array of spans')),
    }),
  ),
  v.description('Collection of spans from a single instrumentation scope'),
)

export type OtelScopeSpanSchema = v.InferOutput<typeof OtelScopeSpanSchema>

export const OtelResourceSpanSchema = v.pipe(
  v.partial(
    v.object({
      resource: v.pipe(v.nullable(OtelResourceSchema), v.description('Resource information')),
      scopeSpans: v.pipe(
        v.nullable(v.array(OtelScopeSpanSchema)),
        v.description('Array of scope spans'),
      ),
    }),
  ),
  v.description(
    'Represents a collection of spans from a single resource as per OTLP specification',
  ),
)

export type OtelResourceSpanSchema = v.InferOutput<typeof OtelResourceSpanSchema>

export const OtelTraceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response from trace export request. Empty object indicates success.'),
)

export type OtelTraceResponseSchema = v.InferOutput<typeof OtelTraceResponseSchema>

export const OrganizationModelScopeFilterSchema = v.picklist(['ORGANIZATION', 'LANGFUSE', 'ALL'])

export type OrganizationModelScopeFilterSchema = v.InferOutput<
  typeof OrganizationModelScopeFilterSchema
>

export const OrganizationModelSchema = v.pipe(
  v.object({
    id: v.string(),
    scope: v.pipe(
      ModelScopeSchema,
      v.description(
        "`ORGANIZATION` for the organization's own models, `LANGFUSE` for the read-only models Langfuse maintains. Never `PROJECT`.",
      ),
    ),
    modelName: v.pipe(
      v.string(),
      v.description('Name of the model. Unique within the organization.'),
    ),
    matchPattern: v.pipe(
      v.string(),
      v.description('Postgres regex matched against the `model` of an observation.'),
    ),
    pricingTiers: v.pipe(
      v.array(PricingTierSchema),
      v.description('Pricing tiers, ordered by priority.'),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.description(
    "Model definition used to calculate the USD cost of observations in the organization's projects.",
  ),
)

export type OrganizationModelSchema = v.InferOutput<typeof OrganizationModelSchema>

export const PaginatedOrganizationModelsSchema = v.object({
  data: v.array(OrganizationModelSchema),
  meta: UtilsMetaResponseSchema,
})

export type PaginatedOrganizationModelsSchema = v.InferOutput<
  typeof PaginatedOrganizationModelsSchema
>

export const UpsertOrganizationModelRequestSchema = v.pipe(
  v.object({
    modelName: v.pipe(
      v.string(),
      v.description(
        'Name of the model, at most 255 characters and not blank. Identifies the model to create or replace, matched exactly, including case and surrounding whitespace.',
      ),
    ),
    matchPattern: v.pipe(
      v.string(),
      v.description(
        'Postgres regex matched against the `model` of an observation, at most 1,000 characters. Anchor it, for example `(?i)^(openai/)?gpt-4o$`.',
      ),
    ),
    pricingTiers: v.pipe(
      v.array(PricingTierInputSchema),
      v.description(
        'At most 50 tiers. Exactly one tier is the default, with `priority: 0` and no conditions; every other tier has at least one condition. Every tier prices the same usage keys as the default tier, at most 100 keys per tier.\n\nPrices are in USD per single unit of the usage key, for example `{"input": 0.0000027}` is $2.70 per million input tokens. Usage keys must match the usage-detail keys observations are ingested with; usage without a price for its key stays unpriced.',
      ),
    ),
  }),
  v.description(
    'The complete model definition. Unknown fields, including the legacy `inputPrice`, `outputPrice`, `totalPrice`, `unit`, `startDate`, `tokenizerId` and `tokenizerConfig`, are rejected.',
  ),
)

export type UpsertOrganizationModelRequestSchema = v.InferOutput<
  typeof UpsertOrganizationModelRequestSchema
>

export const DeleteOrganizationModelResponseSchema = v.object({ message: v.string() })

export type DeleteOrganizationModelResponseSchema = v.InferOutput<
  typeof DeleteOrganizationModelResponseSchema
>

export const MembershipRoleSchema = v.picklist(['OWNER', 'ADMIN', 'MEMBER', 'VIEWER'])

export type MembershipRoleSchema = v.InferOutput<typeof MembershipRoleSchema>

export const MembershipRequestSchema = v.object({ userId: v.string(), role: MembershipRoleSchema })

export type MembershipRequestSchema = v.InferOutput<typeof MembershipRequestSchema>

export const DeleteMembershipRequestSchema = v.object({ userId: v.string() })

export type DeleteMembershipRequestSchema = v.InferOutput<typeof DeleteMembershipRequestSchema>

export const MembershipResponseSchema = v.object({
  userId: v.string(),
  role: MembershipRoleSchema,
  email: v.string(),
  name: v.string(),
})

export type MembershipResponseSchema = v.InferOutput<typeof MembershipResponseSchema>

export const MembershipDeletionResponseSchema = v.object({
  message: v.string(),
  userId: v.string(),
})

export type MembershipDeletionResponseSchema = v.InferOutput<
  typeof MembershipDeletionResponseSchema
>

export const MembershipsResponseSchema = v.object({
  memberships: v.array(MembershipResponseSchema),
})

export type MembershipsResponseSchema = v.InferOutput<typeof MembershipsResponseSchema>

export const OrganizationProjectSchema = v.object({
  id: v.string(),
  name: v.string(),
  metadata: v.optional(v.nullable(v.any())),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type OrganizationProjectSchema = v.InferOutput<typeof OrganizationProjectSchema>

export const OrganizationProjectsResponseSchema = v.object({
  projects: v.array(OrganizationProjectSchema),
})

export type OrganizationProjectsResponseSchema = v.InferOutput<
  typeof OrganizationProjectsResponseSchema
>

export const OrganizationApiKeySchema = v.object({
  id: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  expiresAt: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Expiration timestamp. Null if the key does not expire.'),
    ),
  ),
  lastUsedAt: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of the API key. Contains the same value as note; null if no name was provided.',
      ),
    ),
  ),
  note: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('Deprecated alias for name. Contains the same value as name.'),
      v.metadata({ deprecated: true }),
    ),
  ),
  publicKey: v.string(),
  displaySecretKey: v.string(),
})

export type OrganizationApiKeySchema = v.InferOutput<typeof OrganizationApiKeySchema>

export const OrganizationApiKeysResponseSchema = v.object({
  apiKeys: v.array(OrganizationApiKeySchema),
})

export type OrganizationApiKeysResponseSchema = v.InferOutput<
  typeof OrganizationApiKeysResponseSchema
>

export const OrganizationSchema = v.object({
  id: v.pipe(v.string(), v.description('The unique identifier of the organization')),
  name: v.pipe(v.string(), v.description('The name of the organization')),
})

export type OrganizationSchema = v.InferOutput<typeof OrganizationSchema>

export const ProjectSchema = v.object({
  id: v.string(),
  name: v.string(),
  organization: v.pipe(
    OrganizationSchema,
    v.description('The organization this project belongs to'),
  ),
  metadata: v.pipe(v.any(), v.description('Metadata for the project')),
  retentionDays: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured.',
      ),
    ),
  ),
})

export type ProjectSchema = v.InferOutput<typeof ProjectSchema>

export const ProjectsSchema = v.object({ data: v.array(ProjectSchema) })

export type ProjectsSchema = v.InferOutput<typeof ProjectsSchema>

export const ProjectDeletionResponseSchema = v.object({ success: v.boolean(), message: v.string() })

export type ProjectDeletionResponseSchema = v.InferOutput<typeof ProjectDeletionResponseSchema>

export const ApiKeySummarySchema = v.pipe(
  v.object({
    id: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Expiration timestamp. Null if the key does not expire.'),
      ),
    ),
    lastUsedAt: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Name of the API key. Contains the same value as note; null if no name was provided.',
        ),
      ),
    ),
    note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Deprecated alias for name. Contains the same value as name.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    publicKey: v.string(),
    displaySecretKey: v.string(),
  }),
  v.description('Summary of an API key'),
)

export type ApiKeySummarySchema = v.InferOutput<typeof ApiKeySummarySchema>

export const ApiKeyListSchema = v.pipe(
  v.object({ apiKeys: v.array(ApiKeySummarySchema) }),
  v.description('List of API keys for a project'),
)

export type ApiKeyListSchema = v.InferOutput<typeof ApiKeyListSchema>

export const ApiKeyResponseSchema = v.pipe(
  v.object({
    id: v.string(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Expiration timestamp. Null if the key does not expire.'),
      ),
    ),
    publicKey: v.string(),
    secretKey: v.string(),
    displaySecretKey: v.string(),
    name: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'Name of the API key. Contains the same value as note; null if no name was provided.',
        ),
      ),
    ),
    note: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Deprecated alias for name. Contains the same value as name.'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description('Response for API key creation'),
)

export type ApiKeyResponseSchema = v.InferOutput<typeof ApiKeyResponseSchema>

export const ApiKeyDeletionResponseSchema = v.pipe(
  v.object({ success: v.boolean() }),
  v.description('Response for API key deletion'),
)

export type ApiKeyDeletionResponseSchema = v.InferOutput<typeof ApiKeyDeletionResponseSchema>

export const PromptTypeSchema = v.picklist(['chat', 'text'])

export type PromptTypeSchema = v.InferOutput<typeof PromptTypeSchema>

export const PromptMetaSchema = v.object({
  name: v.string(),
  type: v.pipe(
    PromptTypeSchema,
    v.description('Indicates whether the prompt is a text or chat prompt.'),
  ),
  versions: v.array(v.pipe(v.number(), v.integer())),
  labels: v.array(v.string()),
  tags: v.array(v.string()),
  lastUpdatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastConfig: v.pipe(
    v.any(),
    v.description(
      'Config object of the most recent prompt version that matches the filters (if any are provided)',
    ),
  ),
})

export type PromptMetaSchema = v.InferOutput<typeof PromptMetaSchema>

export const PromptMetaListResponseSchema = v.object({
  data: v.array(PromptMetaSchema),
  meta: UtilsMetaResponseSchema,
})

export type PromptMetaListResponseSchema = v.InferOutput<typeof PromptMetaListResponseSchema>

export const PromptMetaListV3MetaSchema = UtilsCursorMetaResponseSchema

export type PromptMetaListV3MetaSchema = v.InferOutput<typeof PromptMetaListV3MetaSchema>

export const PromptMetaV3Schema = v.pipe(
  v.object({
    name: v.string(),
    type: v.pipe(
      PromptTypeSchema,
      v.description('Indicates whether the latest version is a text or chat prompt.'),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('Tags of the prompt. Tags are shared across all versions.'),
    ),
    latestVersion: v.pipe(v.number(), v.integer()),
    latestVersionCreatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    productionVersion: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Version assigned the production label, or null when no version is assigned.'),
    ),
    productionVersionCreatedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Creation time of the production version, or null when no version is assigned.',
      ),
    ),
  }),
  v.description(
    'A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config.',
  ),
)

export type PromptMetaV3Schema = v.InferOutput<typeof PromptMetaV3Schema>

export const PromptMetaListV3ResponseSchema = v.object({
  data: v.array(PromptMetaV3Schema),
  meta: PromptMetaListV3MetaSchema,
})

export type PromptMetaListV3ResponseSchema = v.InferOutput<typeof PromptMetaListV3ResponseSchema>

export const ChatMessageTypeSchema = v.literal('chatmessage')

export type ChatMessageTypeSchema = v.InferOutput<typeof ChatMessageTypeSchema>

export const ChatMessageSchema = v.object({
  role: v.string(),
  content: v.string(),
  type: v.optional(v.nullable(ChatMessageTypeSchema)),
})

export type ChatMessageSchema = v.InferOutput<typeof ChatMessageSchema>

export const PlaceholderMessageTypeSchema = v.literal('placeholder')

export type PlaceholderMessageTypeSchema = v.InferOutput<typeof PlaceholderMessageTypeSchema>

export const PlaceholderMessageSchema = v.object({
  name: v.string(),
  type: v.optional(v.nullable(PlaceholderMessageTypeSchema)),
})

export type PlaceholderMessageSchema = v.InferOutput<typeof PlaceholderMessageSchema>

export const ChatMessageWithPlaceholdersSchema = v.union([
  ChatMessageSchema,
  PlaceholderMessageSchema,
])

export type ChatMessageWithPlaceholdersSchema = v.InferOutput<
  typeof ChatMessageWithPlaceholdersSchema
>

export const CreateChatPromptTypeSchema = v.literal('chat')

export type CreateChatPromptTypeSchema = v.InferOutput<typeof CreateChatPromptTypeSchema>

export const CreateChatPromptRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The full prompt name, including any folder path, with at most 255 characters.'),
  ),
  prompt: v.array(ChatMessageWithPlaceholdersSchema),
  config: v.optional(v.nullable(v.any())),
  type: CreateChatPromptTypeSchema,
  labels: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('List of deployment labels of this prompt version.'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('List of tags to apply to all versions of this prompt.'),
    ),
  ),
  commitMessage: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Commit message for this prompt version.')),
  ),
})

export type CreateChatPromptRequestSchema = v.InferOutput<typeof CreateChatPromptRequestSchema>

export const CreateTextPromptTypeSchema = v.literal('text')

export type CreateTextPromptTypeSchema = v.InferOutput<typeof CreateTextPromptTypeSchema>

export const CreateTextPromptRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The full prompt name, including any folder path, with at most 255 characters.'),
  ),
  prompt: v.string(),
  config: v.optional(v.nullable(v.any())),
  type: v.optional(v.nullable(CreateTextPromptTypeSchema)),
  labels: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('List of deployment labels of this prompt version.'),
    ),
  ),
  tags: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description('List of tags to apply to all versions of this prompt.'),
    ),
  ),
  commitMessage: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Commit message for this prompt version.')),
  ),
})

export type CreateTextPromptRequestSchema = v.InferOutput<typeof CreateTextPromptRequestSchema>

export const CreatePromptRequestSchema = v.union([
  CreateChatPromptRequestSchema,
  CreateTextPromptRequestSchema,
])

export type CreatePromptRequestSchema = v.InferOutput<typeof CreatePromptRequestSchema>

export const BasePromptSchema = v.object({
  name: v.string(),
  version: v.pipe(v.number(), v.integer()),
  config: v.any(),
  labels: v.pipe(
    v.array(v.string()),
    v.description('List of deployment labels of this prompt version.'),
  ),
  tags: v.pipe(
    v.array(v.string()),
    v.description(
      'List of tags. Used to filter via UI and API. The same across versions of a prompt.',
    ),
  ),
  commitMessage: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Commit message for this prompt version.')),
  ),
  resolutionGraph: v.optional(
    v.pipe(
      v.nullable(v.any()),
      v.description(
        'The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used.',
      ),
    ),
  ),
})

export type BasePromptSchema = v.InferOutput<typeof BasePromptSchema>

export const ChatPromptSchema = BasePromptSchema

export type ChatPromptSchema = v.InferOutput<typeof ChatPromptSchema>

export const TextPromptSchema = BasePromptSchema

export type TextPromptSchema = v.InferOutput<typeof TextPromptSchema>

export const PromptSchema = v.union([
  v.intersect([v.partial(v.object({ type: v.literal('chat') })), ChatPromptSchema]),
  v.intersect([v.partial(v.object({ type: v.literal('text') })), TextPromptSchema]),
])

export type PromptSchema = v.InferOutput<typeof PromptSchema>

export const ScimFeatureSupportSchema = v.object({ supported: v.boolean() })

export type ScimFeatureSupportSchema = v.InferOutput<typeof ScimFeatureSupportSchema>

export const BulkConfigSchema = v.object({
  supported: v.boolean(),
  maxOperations: v.pipe(v.number(), v.integer()),
  maxPayloadSize: v.pipe(v.number(), v.integer()),
})

export type BulkConfigSchema = v.InferOutput<typeof BulkConfigSchema>

export const FilterConfigSchema = v.object({
  supported: v.boolean(),
  maxResults: v.pipe(v.number(), v.integer()),
})

export type FilterConfigSchema = v.InferOutput<typeof FilterConfigSchema>

export const AuthenticationSchemeSchema = v.object({
  name: v.string(),
  description: v.string(),
  specUri: v.string(),
  type: v.string(),
  primary: v.boolean(),
})

export type AuthenticationSchemeSchema = v.InferOutput<typeof AuthenticationSchemeSchema>

export const ResourceMetaSchema = v.object({ resourceType: v.string(), location: v.string() })

export type ResourceMetaSchema = v.InferOutput<typeof ResourceMetaSchema>

export const ServiceProviderConfigSchema = v.object({
  schemas: v.array(v.string()),
  documentationUri: v.string(),
  patch: ScimFeatureSupportSchema,
  bulk: BulkConfigSchema,
  filter: FilterConfigSchema,
  changePassword: ScimFeatureSupportSchema,
  sort: ScimFeatureSupportSchema,
  etag: ScimFeatureSupportSchema,
  authenticationSchemes: v.array(AuthenticationSchemeSchema),
  meta: ResourceMetaSchema,
})

export type ServiceProviderConfigSchema = v.InferOutput<typeof ServiceProviderConfigSchema>

export const SchemaExtensionSchema = v.object({ schema: v.string(), required: v.boolean() })

export type SchemaExtensionSchema = v.InferOutput<typeof SchemaExtensionSchema>

export const ResourceTypeSchema = v.object({
  schemas: v.optional(v.nullable(v.array(v.string()))),
  id: v.string(),
  name: v.string(),
  endpoint: v.string(),
  description: v.string(),
  schema: v.string(),
  schemaExtensions: v.array(SchemaExtensionSchema),
  meta: ResourceMetaSchema,
})

export type ResourceTypeSchema = v.InferOutput<typeof ResourceTypeSchema>

export const ResourceTypesResponseSchema = v.object({
  schemas: v.array(v.string()),
  totalResults: v.pipe(v.number(), v.integer()),
  Resources: v.array(ResourceTypeSchema),
})

export type ResourceTypesResponseSchema = v.InferOutput<typeof ResourceTypesResponseSchema>

export const SchemaResourceSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.string(),
  attributes: v.array(v.any()),
  meta: ResourceMetaSchema,
})

export type SchemaResourceSchema = v.InferOutput<typeof SchemaResourceSchema>

export const SchemasResponseSchema = v.object({
  schemas: v.array(v.string()),
  totalResults: v.pipe(v.number(), v.integer()),
  Resources: v.array(SchemaResourceSchema),
})

export type SchemasResponseSchema = v.InferOutput<typeof SchemasResponseSchema>

export const ScimNameSchema = v.partial(v.object({ formatted: v.nullable(v.string()) }))

export type ScimNameSchema = v.InferOutput<typeof ScimNameSchema>

export const ScimEmailSchema = v.object({
  primary: v.boolean(),
  value: v.string(),
  type: v.string(),
})

export type ScimEmailSchema = v.InferOutput<typeof ScimEmailSchema>

export const UserMetaSchema = v.object({
  resourceType: v.string(),
  created: v.optional(v.nullable(v.string())),
  lastModified: v.optional(v.nullable(v.string())),
})

export type UserMetaSchema = v.InferOutput<typeof UserMetaSchema>

export const ScimUserSchema = v.object({
  schemas: v.array(v.string()),
  id: v.string(),
  userName: v.string(),
  name: ScimNameSchema,
  emails: v.array(ScimEmailSchema),
  meta: UserMetaSchema,
})

export type ScimUserSchema = v.InferOutput<typeof ScimUserSchema>

export const ScimUsersListResponseSchema = v.object({
  schemas: v.array(v.string()),
  totalResults: v.pipe(v.number(), v.integer()),
  startIndex: v.pipe(v.number(), v.integer()),
  itemsPerPage: v.pipe(v.number(), v.integer()),
  Resources: v.array(ScimUserSchema),
})

export type ScimUsersListResponseSchema = v.InferOutput<typeof ScimUsersListResponseSchema>

export const EmptyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Empty response for 204 No Content responses'),
)

export type EmptyResponseSchema = v.InferOutput<typeof EmptyResponseSchema>

export const ScoreConfigsSchema = v.object({
  data: v.array(ScoreConfigSchema),
  meta: UtilsMetaResponseSchema,
})

export type ScoreConfigsSchema = v.InferOutput<typeof ScoreConfigsSchema>

export const CreateScoreConfigRequestSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description(
      'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
    ),
  ),
  dataType: ScoreConfigDataTypeSchema,
  categories: v.optional(
    v.pipe(
      v.nullable(v.array(ConfigCategorySchema)),
      v.description(
        'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
      ),
    ),
  ),
  minValue: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
      ),
    ),
  ),
  maxValue: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
      ),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
      ),
    ),
  ),
})

export type CreateScoreConfigRequestSchema = v.InferOutput<typeof CreateScoreConfigRequestSchema>

export const UpdateScoreConfigRequestSchema = v.partial(
  v.object({
    isArchived: v.pipe(
      v.nullable(v.boolean()),
      v.description('The status of the score config showing if it is archived or not'),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed.',
      ),
    ),
    categories: v.pipe(
      v.nullable(v.array(ConfigCategorySchema)),
      v.description(
        'Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed',
      ),
    ),
    minValue: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞',
      ),
    ),
    maxValue: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞',
      ),
    ),
    description: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage',
      ),
    ),
  }),
)

export type UpdateScoreConfigRequestSchema = v.InferOutput<typeof UpdateScoreConfigRequestSchema>

export const CreateScoreSourceSchema = v.pipe(
  v.picklist(['API', 'ANNOTATION']),
  v.description(
    'Source values accepted when creating a score via the public REST API.\nEVAL is reserved for internal evaluator outputs and is intentionally not\nexposed here — use commons.ScoreSource when reading scores.',
  ),
)

export type CreateScoreSourceSchema = v.InferOutput<typeof CreateScoreSourceSchema>

export const CreateScoreRequestSchema = v.object({
  id: v.optional(v.nullable(v.string())),
  traceId: v.optional(v.nullable(v.string())),
  sessionId: v.optional(v.nullable(v.string())),
  observationId: v.optional(v.nullable(v.string())),
  datasetRunId: v.optional(v.nullable(v.string())),
  name: v.string(),
  value: v.pipe(
    CreateScoreValueSchema,
    v.description(
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
    ),
  ),
  comment: v.optional(v.nullable(v.string())),
  metadata: v.optional(v.nullable(v.any())),
  environment: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'.",
      ),
    ),
  ),
  queueId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
      ),
    ),
  ),
  dataType: v.optional(
    v.pipe(
      v.nullable(ScoreDataTypeSchema),
      v.description(
        'The data type of the score. When passing a configId this field is inferred. Otherwise, this field must be passed or will default to numeric.',
      ),
    ),
  ),
  configId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated.',
      ),
    ),
  ),
  source: v.optional(
    v.pipe(
      v.nullable(CreateScoreSourceSchema),
      v.description(
        'The source of the score. Defaults to API. Set to ANNOTATION to prefill scores (e.g. from an LLM) for a human reviewer to verify in an annotation queue. When source is ANNOTATION, a configId is required unless dataType is CORRECTION. EVAL is reserved for internal evaluator outputs and is not accepted on this endpoint.',
      ),
    ),
  ),
  timestamp: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp.',
      ),
    ),
  ),
})

export type CreateScoreRequestSchema = v.InferOutput<typeof CreateScoreRequestSchema>

export const CreateScoresRequestSchema = v.array(CreateScoreRequestSchema)

export type CreateScoresRequestSchema = v.InferOutput<typeof CreateScoresRequestSchema>

export const CreateScoreBatchErrorSchema = v.object({ message: v.string() })

export type CreateScoreBatchErrorSchema = v.InferOutput<typeof CreateScoreBatchErrorSchema>

export const CreateScoreBatchResultsSchema = v.pipe(
  v.object({
    accepted: v.pipe(v.number(), v.integer()),
    rejected: v.pipe(v.number(), v.integer()),
    errors: v.array(CreateScoreBatchErrorSchema),
  }),
  v.description('Acceptance counts and errors (HTTP 207).'),
)

export type CreateScoreBatchResultsSchema = v.InferOutput<typeof CreateScoreBatchResultsSchema>

export const CreateScoreBatchResponseSchema = v.pipe(
  v.object({ message: v.literal('Accepted') }),
  v.description('Batch accepted (HTTP 202).'),
)

export type CreateScoreBatchResponseSchema = v.InferOutput<typeof CreateScoreBatchResponseSchema>

export const CreateScoresResponseSchema = v.union([
  CreateScoreBatchResultsSchema,
  CreateScoreBatchResponseSchema,
])

export type CreateScoresResponseSchema = v.InferOutput<typeof CreateScoresResponseSchema>

export const GetScoresV3MetaSchema = UtilsCursorMetaResponseSchema

export type GetScoresV3MetaSchema = v.InferOutput<typeof GetScoresV3MetaSchema>

export const GetScoresV3ResponseSchema = v.object({
  data: v.array(ScoreV3Schema),
  meta: GetScoresV3MetaSchema,
})

export type GetScoresV3ResponseSchema = v.InferOutput<typeof GetScoresV3ResponseSchema>

export const ScoreBodySchema = v.object({
  id: v.optional(v.nullable(v.string())),
  traceId: v.optional(v.nullable(v.string())),
  sessionId: v.optional(v.nullable(v.string())),
  observationId: v.optional(v.nullable(v.string())),
  datasetRunId: v.optional(v.nullable(v.string())),
  name: v.pipe(
    v.string(),
    v.description('The name of the score. Always overrides "output" for correction scores.'),
  ),
  environment: v.optional(v.nullable(v.string())),
  queueId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue.',
      ),
    ),
  ),
  value: v.pipe(
    CreateScoreValueSchema,
    v.description(
      'The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters.',
    ),
  ),
  comment: v.optional(v.nullable(v.string())),
  metadata: v.optional(v.nullable(v.any())),
  dataType: v.optional(
    v.pipe(
      v.nullable(ScoreDataTypeSchema),
      v.description(
        "When set, must match the score value's type. If not set, will be inferred from the score value or config",
      ),
    ),
  ),
  configId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "Reference a score config on a score. When set, the score name must equal the config name and scores must comply with the config's range and data type. For categorical scores, the value must map to a config category. Numeric scores might be constrained by the score config's max and min values",
      ),
    ),
  ),
})

export type ScoreBodySchema = v.InferOutput<typeof ScoreBodySchema>

export const SkillMetaSchema = v.object({
  name: v.string(),
  description: v.string(),
  tags: v.array(v.string()),
  latestVersion: v.pipe(v.number(), v.integer()),
  latestVersionCreatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  latestVersionLastUpdatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  productionVersion: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('Version assigned the production label, or null when no version is assigned.'),
  ),
})

export type SkillMetaSchema = v.InferOutput<typeof SkillMetaSchema>

export const SkillListPaginationSchema = UtilsMetaResponseSchema

export type SkillListPaginationSchema = v.InferOutput<typeof SkillListPaginationSchema>

export const SkillMetaListResponseSchema = v.object({
  data: v.array(SkillMetaSchema),
  meta: SkillListPaginationSchema,
})

export type SkillMetaListResponseSchema = v.InferOutput<typeof SkillMetaListResponseSchema>

export const SkillVersionFileInputSchema = v.object({
  path: v.string(),
  content: v.pipe(
    v.string(),
    v.description('UTF-8 text content. The server computes the hash and byte length.'),
  ),
})

export type SkillVersionFileInputSchema = v.InferOutput<typeof SkillVersionFileInputSchema>

export const SkillVersionFileReferenceSchema = v.object({
  path: v.string(),
  sha256Hash: v.pipe(
    v.string(),
    v.description(
      'Canonical base64-encoded SHA-256 from a skill file manifest. The content must already exist in this project.',
    ),
  ),
})

export type SkillVersionFileReferenceSchema = v.InferOutput<typeof SkillVersionFileReferenceSchema>

export const SkillVersionFileCreateInputSchema = v.pipe(
  v.union([SkillVersionFileInputSchema, SkillVersionFileReferenceSchema]),
  v.description('Provide exactly one of content or sha256Hash for each path.'),
)

export type SkillVersionFileCreateInputSchema = v.InferOutput<
  typeof SkillVersionFileCreateInputSchema
>

export const CreateSkillVersionRequestSchema = v.object({
  files: v.array(SkillVersionFileCreateInputSchema),
  commitMessage: v.optional(v.nullable(v.string())),
})

export type CreateSkillVersionRequestSchema = v.InferOutput<typeof CreateSkillVersionRequestSchema>

export const SkillFileSchema = v.object({
  id: v.string(),
  path: v.string(),
  blobId: v.string(),
  sha256Hash: v.string(),
  contentType: v.string(),
  contentLength: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  content: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'UTF-8 text content, included when fetching a skill with includeContent enabled.',
      ),
    ),
  ),
})

export type SkillFileSchema = v.InferOutput<typeof SkillFileSchema>

export const SkillFileContentSchema = v.object({ sha256Hash: v.string(), content: v.string() })

export type SkillFileContentSchema = v.InferOutput<typeof SkillFileContentSchema>

export const SkillFileContentsResponseSchema = v.object({ data: v.array(SkillFileContentSchema) })

export type SkillFileContentsResponseSchema = v.InferOutput<typeof SkillFileContentsResponseSchema>

export const SkillVersionSchema = v.object({
  id: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  projectId: v.string(),
  createdBy: v.string(),
  name: v.string(),
  description: v.string(),
  frontmatter: v.any(),
  version: v.pipe(v.number(), v.integer()),
  tags: v.array(v.string()),
  labels: v.array(v.string()),
  commitMessage: v.nullable(v.string()),
  files: v.array(SkillFileSchema),
})

export type SkillVersionSchema = v.InferOutput<typeof SkillVersionSchema>

export const UpdateSkillRequestSchema = v.object({
  tags: v.pipe(
    v.array(v.string()),
    v.description(
      'The complete set of tags to apply to every version of the skill. Pass an empty list to clear all tags.',
    ),
  ),
})

export type UpdateSkillRequestSchema = v.InferOutput<typeof UpdateSkillRequestSchema>

export const UpdateSkillLabelsRequestSchema = v.object({ labels: v.array(v.string()) })

export type UpdateSkillLabelsRequestSchema = v.InferOutput<typeof UpdateSkillLabelsRequestSchema>

export const DeleteSkillVersionResponseSchema = v.object({ deleted: v.boolean() })

export type DeleteSkillVersionResponseSchema = v.InferOutput<
  typeof DeleteSkillVersionResponseSchema
>

export const DeleteTraceResponseSchema = v.object({ message: v.string() })

export type DeleteTraceResponseSchema = v.InferOutput<typeof DeleteTraceResponseSchema>

export const UnstableBillableUnitsGranularitySchema = v.picklist(['hour', 'day', 'week', 'month'])

export type UnstableBillableUnitsGranularitySchema = v.InferOutput<
  typeof UnstableBillableUnitsGranularitySchema
>

export const UnstableBillableUnitsRowSchema = v.pipe(
  v.object({
    bucket: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Start of the UTC bucket.'),
    ),
    projectId: v.string(),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('All billable units, the sum of the per-type counts.'),
    ),
    traces: v.pipe(v.number(), v.integer()),
    observations: v.pipe(v.number(), v.integer()),
    scores: v.pipe(v.number(), v.integer()),
    topicFacetSummaries: v.pipe(v.number(), v.integer()),
  }),
  v.description('Billable units of one project in one bucket.'),
)

export type UnstableBillableUnitsRowSchema = v.InferOutput<typeof UnstableBillableUnitsRowSchema>

export const UnstableBillableUnitsResponseSchema = v.object({
  data: v.array(UnstableBillableUnitsRowSchema),
  usageRecordedFrom: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'When usage recording started on this deployment. Buckets before it show no usage. Null while nothing has been recorded, and on deployments that count the legacy tables.',
      ),
    ),
  ),
})

export type UnstableBillableUnitsResponseSchema = v.InferOutput<
  typeof UnstableBillableUnitsResponseSchema
>

export const UnstableDashboardWidgetViewSchema = v.picklist([
  'observations',
  'scores-numeric',
  'scores-boolean',
  'scores-categorical',
  'billable-units',
])

export type UnstableDashboardWidgetViewSchema = v.InferOutput<
  typeof UnstableDashboardWidgetViewSchema
>

export const UnstableDashboardWidgetViewWithLegacySchema = v.pipe(
  v.picklist([
    'observations',
    'scores-numeric',
    'scores-boolean',
    'scores-categorical',
    'billable-units',
    'traces',
  ]),
  v.description(
    'Widget data view. Responses may include the legacy `traces` value for\nwidgets created before this API existed.',
  ),
)

export type UnstableDashboardWidgetViewWithLegacySchema = v.InferOutput<
  typeof UnstableDashboardWidgetViewWithLegacySchema
>

export const UnstableDashboardWidgetChartTypeSchema = v.picklist([
  'LINE_TIME_SERIES',
  'AREA_TIME_SERIES',
  'BAR_TIME_SERIES',
  'HORIZONTAL_BAR',
  'VERTICAL_BAR',
  'PIE',
  'NUMBER',
  'HISTOGRAM',
  'PIVOT_TABLE',
])

export type UnstableDashboardWidgetChartTypeSchema = v.InferOutput<
  typeof UnstableDashboardWidgetChartTypeSchema
>

export const UnstableDashboardWidgetMetricAggregationSchema = v.picklist([
  'sum',
  'avg',
  'count',
  'max',
  'min',
  'p50',
  'p75',
  'p90',
  'p95',
  'p99',
  'histogram',
  'uniq',
])

export type UnstableDashboardWidgetMetricAggregationSchema = v.InferOutput<
  typeof UnstableDashboardWidgetMetricAggregationSchema
>

export const UnstableDashboardWidgetDimensionSchema = v.object({ field: v.string() })

export type UnstableDashboardWidgetDimensionSchema = v.InferOutput<
  typeof UnstableDashboardWidgetDimensionSchema
>

export const UnstableDashboardWidgetMetricSchema = v.object({
  measure: v.string(),
  agg: UnstableDashboardWidgetMetricAggregationSchema,
})

export type UnstableDashboardWidgetMetricSchema = v.InferOutput<
  typeof UnstableDashboardWidgetMetricSchema
>

export const UnstableDashboardWidgetFilterSchema = v.pipe(
  v.object({
    column: v.string(),
    operator: v.string(),
    type: v.string(),
    value: v.optional(v.nullable(v.any())),
    key: v.optional(v.nullable(v.string())),
  }),
  v.description(
    'A filter in Langfuse filter-state shape. The `value` shape and the\nallowed operators depend on `type`:\n\n| `type` | `value` | operators |\n|---|---|---|\n| `string` | string | `=`, `contains`, `does not contain`, `starts with`, `ends with` |\n| `number` | number | `=`, `>`, `<`, `>=`, `<=` |\n| `datetime` | ISO datetime string | `>`, `<`, `>=`, `<=` |\n| `boolean` | boolean | `=`, `<>` |\n| `null` | `""` (can be omitted on servers newer than v4.78.0) | `is null`, `is not null` |\n| `stringOptions` | list of strings | `any of`, `none of` |\n| `arrayOptions` | list of strings | `any of`, `none of`, `all of` |\n| `categoryOptions` | list of strings (requires `key`) | `any of`, `none of` |\n| `stringObject` | string (requires `key`, e.g. a metadata key) | same as `string` |\n| `numberObject` | number (requires `key`, e.g. a score name) | same as `number` |\n| `booleanObject` | boolean (requires `key`) | `=`, `<>` |',
  ),
)

export type UnstableDashboardWidgetFilterSchema = v.InferOutput<
  typeof UnstableDashboardWidgetFilterSchema
>

export const UnstableDashboardWidgetSortOrderSchema = v.picklist(['ASC', 'DESC'])

export type UnstableDashboardWidgetSortOrderSchema = v.InferOutput<
  typeof UnstableDashboardWidgetSortOrderSchema
>

export const UnstableDashboardWidgetDefaultSortSchema = v.object({
  column: v.string(),
  order: UnstableDashboardWidgetSortOrderSchema,
})

export type UnstableDashboardWidgetDefaultSortSchema = v.InferOutput<
  typeof UnstableDashboardWidgetDefaultSortSchema
>

export const UnstableDashboardWidgetChartConfigSchema = v.pipe(
  v.object({
    type: UnstableDashboardWidgetChartTypeSchema,
    row_limit: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    show_value_labels: v.optional(v.nullable(v.boolean())),
    bins: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    defaultSort: v.optional(v.nullable(UnstableDashboardWidgetDefaultSortSchema)),
  }),
  v.description(
    'Chart-specific widget configuration.\n\n`type` must match the top-level `chartType`.\n`row_limit` applies to total-value charts and pivot tables.\n`bins` applies to histograms.\n`defaultSort` applies to pivot tables.',
  ),
)

export type UnstableDashboardWidgetChartConfigSchema = v.InferOutput<
  typeof UnstableDashboardWidgetChartConfigSchema
>

export const UnstableDashboardWidgetChartConfigInputSchema = v.pipe(
  v.partial(
    v.object({
      type: v.nullable(UnstableDashboardWidgetChartTypeSchema),
      row_limit: v.nullable(v.pipe(v.number(), v.integer())),
      show_value_labels: v.nullable(v.boolean()),
      bins: v.nullable(v.pipe(v.number(), v.integer())),
      defaultSort: v.nullable(UnstableDashboardWidgetDefaultSortSchema),
    }),
  ),
  v.description(
    "Input-side chart config. `type` is optional and defaults to the\nwidget's `chartType`; when given it must match.",
  ),
)

export type UnstableDashboardWidgetChartConfigInputSchema = v.InferOutput<
  typeof UnstableDashboardWidgetChartConfigInputSchema
>

export const UnstableCreateDashboardWidgetRequestSchema = v.object({
  name: v.string(),
  description: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Defaults to an empty string.')),
  ),
  view: UnstableDashboardWidgetViewSchema,
  dimensions: v.array(UnstableDashboardWidgetDimensionSchema),
  metrics: v.array(UnstableDashboardWidgetMetricSchema),
  filters: v.array(UnstableDashboardWidgetFilterSchema),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  chartConfig: v.optional(
    v.pipe(
      v.nullable(UnstableDashboardWidgetChartConfigInputSchema),
      v.description('Defaults to the plain config for `chartType`.'),
    ),
  ),
})

export type UnstableCreateDashboardWidgetRequestSchema = v.InferOutput<
  typeof UnstableCreateDashboardWidgetRequestSchema
>

export const UnstableUpdateDashboardWidgetRequestSchema = v.partial(
  v.object({
    name: v.nullable(v.string()),
    description: v.nullable(v.string()),
    view: v.nullable(UnstableDashboardWidgetViewSchema),
    dimensions: v.nullable(v.array(UnstableDashboardWidgetDimensionSchema)),
    metrics: v.nullable(v.array(UnstableDashboardWidgetMetricSchema)),
    filters: v.nullable(v.array(UnstableDashboardWidgetFilterSchema)),
    chartType: v.nullable(UnstableDashboardWidgetChartTypeSchema),
    chartConfig: v.nullable(UnstableDashboardWidgetChartConfigInputSchema),
  }),
)

export type UnstableUpdateDashboardWidgetRequestSchema = v.InferOutput<
  typeof UnstableUpdateDashboardWidgetRequestSchema
>

export const UnstableDashboardWidgetSchema = v.object({
  id: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: v.string(),
  description: v.string(),
  view: UnstableDashboardWidgetViewWithLegacySchema,
  dimensions: v.array(UnstableDashboardWidgetDimensionSchema),
  metrics: v.array(UnstableDashboardWidgetMetricSchema),
  filters: v.array(UnstableDashboardWidgetFilterSchema),
  chartType: UnstableDashboardWidgetChartTypeSchema,
  chartConfig: UnstableDashboardWidgetChartConfigSchema,
})

export type UnstableDashboardWidgetSchema = v.InferOutput<typeof UnstableDashboardWidgetSchema>

export const UnstableDashboardWidgetListSchema = v.object({
  data: v.array(UnstableDashboardWidgetSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableDashboardWidgetListSchema = v.InferOutput<
  typeof UnstableDashboardWidgetListSchema
>

export const UnstableDeleteDashboardWidgetResponseSchema = v.object({ message: v.string() })

export type UnstableDeleteDashboardWidgetResponseSchema = v.InferOutput<
  typeof UnstableDeleteDashboardWidgetResponseSchema
>

export const UnstableWidgetPlacementSchema = v.object({
  id: v.string(),
  widgetId: v.string(),
  x: v.pipe(v.number(), v.integer()),
  y: v.pipe(v.number(), v.integer()),
  width: v.pipe(v.number(), v.integer()),
  height: v.pipe(v.number(), v.integer()),
})

export type UnstableWidgetPlacementSchema = v.InferOutput<typeof UnstableWidgetPlacementSchema>

export const UnstablePresetPlacementSchema = v.object({
  id: v.string(),
  presetId: v.string(),
  x: v.pipe(v.number(), v.integer()),
  y: v.pipe(v.number(), v.integer()),
  width: v.pipe(v.number(), v.integer()),
  height: v.pipe(v.number(), v.integer()),
})

export type UnstablePresetPlacementSchema = v.InferOutput<typeof UnstablePresetPlacementSchema>

export const UnstableDashboardPlacementSchema = v.pipe(
  v.union([
    v.intersect([
      v.partial(v.object({ type: v.literal('widget') })),
      UnstableWidgetPlacementSchema,
    ]),
    v.intersect([
      v.partial(v.object({ type: v.literal('preset') })),
      UnstablePresetPlacementSchema,
    ]),
  ]),
  v.description(
    "A tile on the dashboard's 12-column grid. `x`/`y` are the tile's\ntop-left cell (0-based; `y` grows downward), `width`/`height` its size\nin cells. The UI default tile is 6x6 (half width). Overlapping tiles\nare not rejected; prefer appending below existing tiles (or omit the\nposition on create to let the server do it).",
  ),
)

export type UnstableDashboardPlacementSchema = v.InferOutput<
  typeof UnstableDashboardPlacementSchema
>

export const UnstableCreateWidgetPlacementSchema = v.object({
  id: v.optional(v.pipe(v.nullable(v.string()), v.description('Server-generated when omitted.'))),
  widgetId: v.string(),
  x: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Grid column (12-column grid). Defaults to `0`.'),
    ),
  ),
  y: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Grid row. Defaults to the first row below all existing tiles.'),
    ),
  ),
  width: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Width in grid columns. Defaults to `6`.'),
    ),
  ),
  height: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Height in grid rows. Defaults to `6`.'),
    ),
  ),
})

export type UnstableCreateWidgetPlacementSchema = v.InferOutput<
  typeof UnstableCreateWidgetPlacementSchema
>

export const UnstableCreatePresetPlacementSchema = v.object({
  id: v.optional(v.pipe(v.nullable(v.string()), v.description('Server-generated when omitted.'))),
  presetId: v.string(),
  x: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Grid column (12-column grid). Defaults to `0`.'),
    ),
  ),
  y: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Grid row. Defaults to the first row below all existing tiles.'),
    ),
  ),
  width: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Width in grid columns. Defaults to `6`.'),
    ),
  ),
  height: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Height in grid rows. Defaults to `6`.'),
    ),
  ),
})

export type UnstableCreatePresetPlacementSchema = v.InferOutput<
  typeof UnstableCreatePresetPlacementSchema
>

export const UnstableCreateDashboardPlacementRequestSchema = v.union([
  v.intersect([
    v.partial(v.object({ type: v.literal('widget') })),
    UnstableCreateWidgetPlacementSchema,
  ]),
  v.intersect([
    v.partial(v.object({ type: v.literal('preset') })),
    UnstableCreatePresetPlacementSchema,
  ]),
])

export type UnstableCreateDashboardPlacementRequestSchema = v.InferOutput<
  typeof UnstableCreateDashboardPlacementRequestSchema
>

export const UnstableUpdateDashboardPlacementRequestSchema = v.partial(
  v.object({
    x: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Grid column (12-column grid).'),
    ),
    y: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('Grid row.')),
    width: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Width in grid columns.'),
    ),
    height: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Height in grid rows.'),
    ),
  }),
)

export type UnstableUpdateDashboardPlacementRequestSchema = v.InferOutput<
  typeof UnstableUpdateDashboardPlacementRequestSchema
>

export const UnstableDeleteDashboardPlacementResponseSchema = v.object({ message: v.string() })

export type UnstableDeleteDashboardPlacementResponseSchema = v.InferOutput<
  typeof UnstableDeleteDashboardPlacementResponseSchema
>

export const UnstableDashboardDefinitionSchema = v.object({
  widgets: v.array(UnstableDashboardPlacementSchema),
})

export type UnstableDashboardDefinitionSchema = v.InferOutput<
  typeof UnstableDashboardDefinitionSchema
>

export const UnstableDashboardSchema = v.object({
  id: v.string(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  name: v.string(),
  description: v.string(),
  definition: UnstableDashboardDefinitionSchema,
  filters: v.pipe(
    v.array(UnstableDashboardWidgetFilterSchema),
    v.description('Dashboard-level filters applied to all widgets on the dashboard.'),
  ),
})

export type UnstableDashboardSchema = v.InferOutput<typeof UnstableDashboardSchema>

export const UnstableDashboardListSchema = v.object({
  data: v.array(UnstableDashboardSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableDashboardListSchema = v.InferOutput<typeof UnstableDashboardListSchema>

export const UnstableCreateDashboardRequestSchema = v.object({
  name: v.string(),
  description: v.optional(v.nullable(v.string())),
  definition: v.optional(v.nullable(UnstableDashboardDefinitionSchema)),
  filters: v.optional(v.nullable(v.array(UnstableDashboardWidgetFilterSchema))),
})

export type UnstableCreateDashboardRequestSchema = v.InferOutput<
  typeof UnstableCreateDashboardRequestSchema
>

export const UnstableUpdateDashboardRequestSchema = v.partial(
  v.object({
    name: v.nullable(v.string()),
    description: v.nullable(v.string()),
    definition: v.nullable(UnstableDashboardDefinitionSchema),
    filters: v.nullable(v.array(UnstableDashboardWidgetFilterSchema)),
  }),
)

export type UnstableUpdateDashboardRequestSchema = v.InferOutput<
  typeof UnstableUpdateDashboardRequestSchema
>

export const UnstableDeleteDashboardResponseSchema = v.object({ message: v.string() })

export type UnstableDeleteDashboardResponseSchema = v.InferOutput<
  typeof UnstableDeleteDashboardResponseSchema
>

export const UnstablePublicApiErrorCodeSchema = v.pipe(
  v.picklist([
    'authentication_failed',
    'access_denied',
    'invalid_request',
    'invalid_query',
    'invalid_body',
    'resource_not_found',
    'conflict',
    'rate_limited',
    'method_not_allowed',
    'internal_error',
  ]),
  v.description('Machine-readable error code returned by unstable public API endpoints.'),
)

export type UnstablePublicApiErrorCodeSchema = v.InferOutput<
  typeof UnstablePublicApiErrorCodeSchema
>

export const UnstablePublicApiValidationIssueSchema = v.pipe(
  v.object({ code: v.string(), message: v.string(), path: v.array(v.any()) }),
  v.description('A validation issue returned for malformed request bodies or query parameters.'),
)

export type UnstablePublicApiValidationIssueSchema = v.InferOutput<
  typeof UnstablePublicApiValidationIssueSchema
>

export const UnstablePublicApiErrorDetailsSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.nullable(v.array(UnstablePublicApiValidationIssueSchema)),
      field: v.nullable(v.string()),
      column: v.nullable(v.string()),
      invalidValues: v.nullable(v.array(v.string())),
      allowedValues: v.nullable(v.array(v.string())),
      value: v.nullable(v.string()),
      retryAfterSeconds: v.nullable(v.pipe(v.number(), v.integer())),
      limit: v.nullable(v.pipe(v.number(), v.integer())),
      remaining: v.nullable(v.pipe(v.number(), v.integer())),
      resetAt: v.nullable(v.string()),
    }),
  ),
  v.description('Optional structured context attached to an error.'),
)

export type UnstablePublicApiErrorDetailsSchema = v.InferOutput<
  typeof UnstablePublicApiErrorDetailsSchema
>

export const UnstablePublicApiErrorSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Human-readable description of the failure.')),
    code: v.pipe(UnstablePublicApiErrorCodeSchema, v.description('Machine-readable error code.')),
    details: v.optional(
      v.pipe(
        v.nullable(UnstablePublicApiErrorDetailsSchema),
        v.description('Optional structured error context.'),
      ),
    ),
  }),
  v.description('Standard error envelope for unstable public API endpoints.'),
)

export type UnstablePublicApiErrorSchema = v.InferOutput<typeof UnstablePublicApiErrorSchema>

export const UnstableTopicResultsOrderBySchema = v.picklist(['timestamp.desc', 'timestamp.asc'])

export type UnstableTopicResultsOrderBySchema = v.InferOutput<
  typeof UnstableTopicResultsOrderBySchema
>

export const UnstableTopicResultListMetaSchema = v.partial(
  v.object({
    cursor: v.pipe(
      v.nullable(v.string()),
      v.description('Pass as `cursor` to fetch the next page. Null on the last page.'),
    ),
    comment: v.pipe(
      v.nullable(v.string()),
      v.description('Set when the page is shorter than `limit` but more rows may follow.'),
    ),
  }),
)

export type UnstableTopicResultListMetaSchema = v.InferOutput<
  typeof UnstableTopicResultListMetaSchema
>

export const UnstableTopicRuleSchema = v.object({
  id: v.string(),
  name: v.string(),
  filter: v.pipe(
    v.array(EvaluationRuleReadFilterSchema),
    v.description("Observation filter that selects the rule's traces, returned verbatim."),
  ),
  sampling: v.pipe(
    v.number(),
    v.description('Fraction of matching traces that are processed, between `0` and `1`.'),
  ),
  facetIds: v.pipe(v.array(v.string()), v.description('Facets the rule runs.')),
  updatedAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type UnstableTopicRuleSchema = v.InferOutput<typeof UnstableTopicRuleSchema>

export const UnstableTopicRuleListSchema = v.object({
  data: v.array(UnstableTopicRuleSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicRuleListSchema = v.InferOutput<typeof UnstableTopicRuleListSchema>

export const UnstableTopicSummaryStateSchema = v.picklist([
  'complete',
  'not_applicable',
  'insufficient_input',
  'empty_input',
  'input_too_large',
])

export type UnstableTopicSummaryStateSchema = v.InferOutput<typeof UnstableTopicSummaryStateSchema>

export const UnstableTopicSummarySchema = v.object({
  traceId: v.string(),
  traceName: v.string(),
  environment: v.string(),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Trace start time.'),
  ),
  facetId: v.string(),
  facetName: v.string(),
  facetVersion: v.pipe(v.number(), v.integer()),
  state: UnstableTopicSummaryStateSchema,
  summary: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Set when `state` is `complete`.')),
  ),
  summaryTruncated: v.boolean(),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type UnstableTopicSummarySchema = v.InferOutput<typeof UnstableTopicSummarySchema>

export const UnstableTopicWindowSchema = v.object({
  from: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  to: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type UnstableTopicWindowSchema = v.InferOutput<typeof UnstableTopicWindowSchema>

export const UnstableTopicSummaryListSchema = v.object({
  window: UnstableTopicWindowSchema,
  data: v.array(UnstableTopicSummarySchema),
  meta: UnstableTopicResultListMetaSchema,
})

export type UnstableTopicSummaryListSchema = v.InferOutput<typeof UnstableTopicSummaryListSchema>

export const UnstableTopicAssignmentStatusSchema = v.picklist(['assigned', 'outlier'])

export type UnstableTopicAssignmentStatusSchema = v.InferOutput<
  typeof UnstableTopicAssignmentStatusSchema
>

export const UnstableTopicAssignmentTopicSchema = v.object({
  stableId: v.pipe(v.string(), v.description('Stable topic id.')),
  versionId: v.pipe(v.string(), v.description('Id of this topic version.')),
  name: v.string(),
})

export type UnstableTopicAssignmentTopicSchema = v.InferOutput<
  typeof UnstableTopicAssignmentTopicSchema
>

export const UnstableTopicAssignmentSchema = v.object({
  traceId: v.string(),
  timestamp: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Trace start time.'),
  ),
  facetId: v.string(),
  facetName: v.string(),
  facetVersion: v.pipe(v.number(), v.integer()),
  ruleId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The rule whose map assigned the trace. Null when the project has no rule.'),
    ),
  ),
  status: UnstableTopicAssignmentStatusSchema,
  topic: v.optional(
    v.pipe(
      v.nullable(UnstableTopicAssignmentTopicSchema),
      v.description('Set when `status` is `assigned`.'),
    ),
  ),
  mapId: v.optional(
    v.pipe(v.nullable(v.string()), v.description('The map that assigned the trace.')),
  ),
  createdAt: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
})

export type UnstableTopicAssignmentSchema = v.InferOutput<typeof UnstableTopicAssignmentSchema>

export const UnstableTopicAssignmentListSchema = v.object({
  window: UnstableTopicWindowSchema,
  data: v.array(UnstableTopicAssignmentSchema),
  meta: UnstableTopicResultListMetaSchema,
})

export type UnstableTopicAssignmentListSchema = v.InferOutput<
  typeof UnstableTopicAssignmentListSchema
>

export const UnstableTopicsOrderBySchema = v.picklist([
  'traceCount.desc',
  'traceCount.asc',
  'name.asc',
  'name.desc',
])

export type UnstableTopicsOrderBySchema = v.InferOutput<typeof UnstableTopicsOrderBySchema>

export const UnstableTopicFacetPublishedMapSchema = v.object({
  id: v.string(),
  completedAt: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  topicCount: v.pipe(v.number(), v.integer()),
})

export type UnstableTopicFacetPublishedMapSchema = v.InferOutput<
  typeof UnstableTopicFacetPublishedMapSchema
>

export const UnstableTopicFacetSchema = v.object({
  id: v.string(),
  name: v.string(),
  description: v.string(),
  isBuiltIn: v.boolean(),
  active: v.pipe(
    v.boolean(),
    v.description(
      'Whether a Topics rule runs the facet. True for all facets if the project has no rule.',
    ),
  ),
  ruleIds: v.pipe(v.array(v.string()), v.description('The rules that run the facet.')),
  version: v.pipe(v.pipe(v.number(), v.integer()), v.description('Latest facet version.')),
  prompt: v.pipe(v.string(), v.description('Prompt of the latest facet version.')),
  publishedMap: v.optional(
    v.pipe(
      v.nullable(UnstableTopicFacetPublishedMapSchema),
      v.description("The facet's current published topic map. Null before the first map."),
    ),
  ),
})

export type UnstableTopicFacetSchema = v.InferOutput<typeof UnstableTopicFacetSchema>

export const UnstableTopicFacetListSchema = v.object({
  data: v.array(UnstableTopicFacetSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicFacetListSchema = v.InferOutput<typeof UnstableTopicFacetListSchema>

export const UnstableTopicFacetRefSchema = v.object({
  id: v.string(),
  name: v.string(),
  version: v.pipe(v.number(), v.integer()),
})

export type UnstableTopicFacetRefSchema = v.InferOutput<typeof UnstableTopicFacetRefSchema>

export const UnstableTopicSchema = v.object({
  stableId: v.pipe(v.string(), v.description('Stable topic id, kept across map updates.')),
  versionId: v.pipe(v.string(), v.description('Id of this topic version.')),
  name: v.string(),
  description: v.string(),
  facet: UnstableTopicFacetRefSchema,
  ruleId: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description('The rule whose live map has the topic. Null when the project has no rule.'),
    ),
  ),
  mapId: v.pipe(v.string(), v.description('The map that produced this topic version.')),
  traceCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Traces in the window whose current result for the facet is this topic.'),
  ),
})

export type UnstableTopicSchema = v.InferOutput<typeof UnstableTopicSchema>

export const UnstableTopicWithStatusSchema = UnstableTopicSchema

export type UnstableTopicWithStatusSchema = v.InferOutput<typeof UnstableTopicWithStatusSchema>

export const UnstableTopicStatusCountsSchema = v.pipe(
  v.object({
    assigned: v.pipe(v.number(), v.integer()),
    outlier: v.pipe(v.number(), v.integer()),
    awaitingMap: v.pipe(v.number(), v.integer()),
    notApplicable: v.pipe(v.number(), v.integer()),
    insufficientInput: v.pipe(v.number(), v.integer()),
    emptyInput: v.pipe(v.number(), v.integer()),
    inputTooLarge: v.pipe(v.number(), v.integer()),
  }),
  v.description('Traces in the window by their current result for one facet.'),
)

export type UnstableTopicStatusCountsSchema = v.InferOutput<typeof UnstableTopicStatusCountsSchema>

export const UnstableTopicFacetCountsSchema = v.object({
  facet: UnstableTopicFacetRefSchema,
  ruleId: v.optional(v.nullable(v.string())),
  publishedMapId: v.optional(v.nullable(v.string())),
  counts: UnstableTopicStatusCountsSchema,
})

export type UnstableTopicFacetCountsSchema = v.InferOutput<typeof UnstableTopicFacetCountsSchema>

export const UnstableTopicListSchema = v.object({
  window: UnstableTopicWindowSchema,
  data: v.array(UnstableTopicSchema),
  facets: v.array(UnstableTopicFacetCountsSchema),
  meta: UtilsMetaResponseSchema,
})

export type UnstableTopicListSchema = v.InferOutput<typeof UnstableTopicListSchema>
