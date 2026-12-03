import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ConnectorTypesConnectorConfigurationSchema,
  ConnectorTypesConnectorFeaturesSchema,
  ConnectorTypesConnectorSchema,
  ConnectorTypesConnectorStatusSchema,
  ConnectorTypesConnectorSyncJobSchema,
  ConnectorTypesFilteringAdvancedSnippetSchema,
  ConnectorTypesFilteringConfigSchema,
  ConnectorTypesFilteringRuleSchema,
  ConnectorTypesFilteringRulesValidationSchema,
  ConnectorTypesIngestPipelineParamsSchema,
  ConnectorTypesSchedulingConfigurationSchema,
  ConnectorTypesSyncJobTriggerMethodSchema,
  ConnectorTypesSyncJobTypeSchema,
  ConnectorTypesSyncStatusSchema,
  SpecUtilsNullValueSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesMetadataSchema,
  TypesNamesSchema,
  TypesResultSchema,
} from '../components'

export const putConnectorConnectorIdCheckIn = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_check_in',
    tags: ['connector'],
    summary: 'Check in a connector',
    description:
      'Update the `last_seen` field in the connector and set it to the current timestamp.',
  })
  .input(v.object({ connector_id: TypesIdSchema }))
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorConnectorId = os
  .route({
    method: 'GET',
    path: '/_connector/{connector_id}',
    tags: ['connector'],
    summary: 'Get a connector',
    description: 'Get the details about a connector.',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      include_deleted: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(ConnectorTypesConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorId = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}',
    tags: ['connector'],
    summary: 'Create or update a connector',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      description: v.optional(v.string()),
      index_name: v.optional(TypesIndexNameSchema),
      is_native: v.optional(v.boolean()),
      language: v.optional(v.string()),
      name: v.optional(v.string()),
      service_type: v.optional(v.string()),
    }),
  )
  .output(v.object({ result: TypesResultSchema, id: TypesIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectorConnectorId = os
  .route({
    method: 'DELETE',
    path: '/_connector/{connector_id}',
    tags: ['connector'],
    summary: 'Delete a connector',
    description:
      'Removes a connector and associated sync jobs.\nThis is a destructive action that is not recoverable.\nNOTE: This action doesn’t delete any API keys, ingest pipelines, or data indices associated with the connector.\nThese need to be removed manually.',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      delete_sync_jobs: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      hard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnector = os
  .route({
    method: 'GET',
    path: '/_connector',
    tags: ['connector'],
    summary: 'Get all connectors',
    description: 'Get information about all connectors.',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      index_name: v.optional(TypesIndicesSchema),
      connector_name: v.optional(TypesNamesSchema),
      service_type: v.optional(TypesNamesSchema),
      include_deleted: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(v.string()),
    }),
  )
  .output(v.object({ count: v.number(), results: v.array(ConnectorTypesConnectorSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnector = os
  .route({
    method: 'POST',
    path: '/_connector',
    tags: ['connector'],
    summary: 'Create a connector',
    description:
      'Connectors are Elasticsearch integrations that bring content from third-party data sources, which can be deployed on Elastic Cloud or hosted on your own infrastructure.\nElastic managed connectors (Native connectors) are a managed service on Elastic Cloud.\nSelf-managed connectors (Connector clients) are self-managed on your infrastructure.',
  })
  .input(
    v.partial(
      v.object({
        description: v.string(),
        index_name: TypesIndexNameSchema,
        is_native: v.boolean(),
        language: v.string(),
        name: v.string(),
        service_type: v.string(),
      }),
    ),
  )
  .output(v.object({ result: TypesResultSchema, id: TypesIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnector = os
  .route({
    method: 'PUT',
    path: '/_connector',
    tags: ['connector'],
    summary: 'Create or update a connector',
  })
  .input(
    v.partial(
      v.object({
        description: v.string(),
        index_name: TypesIndexNameSchema,
        is_native: v.boolean(),
        language: v.string(),
        name: v.string(),
        service_type: v.string(),
      }),
    ),
  )
  .output(v.object({ result: TypesResultSchema, id: TypesIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorSyncJobConnectorSyncJobIdCancel = os
  .route({
    method: 'PUT',
    path: '/_connector/_sync_job/{connector_sync_job_id}/_cancel',
    tags: ['connector'],
    summary: 'Cancel a connector sync job',
    description:
      'Cancel a connector sync job, which sets the status to cancelling and updates `cancellation_requested_at` to the current time.\nThe connector service is then responsible for setting the status of connector sync jobs to cancelled.',
  })
  .input(v.object({ connector_sync_job_id: TypesIdSchema }))
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorSyncJobConnectorSyncJobIdCheckIn = os
  .route({
    method: 'PUT',
    path: '/_connector/_sync_job/{connector_sync_job_id}/_check_in',
    tags: ['connector'],
    summary: 'Check in a connector sync job',
    description:
      'Check in a connector sync job and set the `last_seen` field to the current time before updating it in the internal index.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
  })
  .input(v.object({ connector_sync_job_id: TypesIdSchema }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorSyncJobConnectorSyncJobIdClaim = os
  .route({
    method: 'PUT',
    path: '/_connector/_sync_job/{connector_sync_job_id}/_claim',
    tags: ['connector'],
    summary: 'Claim a connector sync job',
    description:
      'This action updates the job status to `in_progress` and sets the `last_seen` and `started_at` timestamps to the current time.\nAdditionally, it can set the `sync_cursor` property for the sync job.\n\nThis API is not intended for direct connector management by users.\nIt supports the implementation of services that utilize the connector protocol to communicate with Elasticsearch.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
  })
  .input(
    v.object({
      connector_sync_job_id: TypesIdSchema,
      sync_cursor: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
          ),
        ),
      ),
      worker_hostname: v.pipe(
        v.string(),
        v.description('The host name of the current system that will run the job.'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorSyncJobConnectorSyncJobId = os
  .route({
    method: 'GET',
    path: '/_connector/_sync_job/{connector_sync_job_id}',
    tags: ['connector'],
    summary: 'Get a connector sync job',
  })
  .input(v.object({ connector_sync_job_id: TypesIdSchema }))
  .output(ConnectorTypesConnectorSyncJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectorSyncJobConnectorSyncJobId = os
  .route({
    method: 'DELETE',
    path: '/_connector/_sync_job/{connector_sync_job_id}',
    tags: ['connector'],
    summary: 'Delete a connector sync job',
    description:
      'Remove a connector sync job and its associated data.\nThis is a destructive action that is not recoverable.',
  })
  .input(v.object({ connector_sync_job_id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorSyncJobConnectorSyncJobIdError = os
  .route({
    method: 'PUT',
    path: '/_connector/_sync_job/{connector_sync_job_id}/_error',
    tags: ['connector'],
    summary: 'Set a connector sync job error',
    description:
      'Set the `error` field for a connector sync job and set its `status` to `error`.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
  })
  .input(
    v.object({
      connector_sync_job_id: TypesIdSchema,
      error: v.pipe(v.string(), v.description('The error for the connector sync job error field.')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorSyncJob = os
  .route({
    method: 'GET',
    path: '/_connector/_sync_job',
    tags: ['connector'],
    summary: 'Get all connector sync jobs',
    description:
      'Get information about all stored connector sync jobs listed by their creation date in ascending order.',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      status: v.optional(ConnectorTypesSyncStatusSchema),
      connector_id: v.optional(TypesIdSchema),
      job_type: v.optional(
        v.union([
          ConnectorTypesSyncJobTypeSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConnectorTypesSyncJobTypeSchema),
          ),
        ]),
      ),
    }),
  )
  .output(v.object({ count: v.number(), results: v.array(ConnectorTypesConnectorSyncJobSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectorSyncJob = os
  .route({
    method: 'POST',
    path: '/_connector/_sync_job',
    tags: ['connector'],
    summary: 'Create a connector sync job',
    description:
      'Create a connector sync job document in the internal index and initialize its counters and timestamps with default values.',
  })
  .input(
    v.object({
      id: v.pipe(TypesIdSchema, v.description('The id of the associated connector')),
      job_type: v.optional(ConnectorTypesSyncJobTypeSchema),
      trigger_method: v.optional(ConnectorTypesSyncJobTriggerMethodSchema),
    }),
  )
  .output(v.object({ id: TypesIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorSyncJobConnectorSyncJobIdStats = os
  .route({
    method: 'PUT',
    path: '/_connector/_sync_job/{connector_sync_job_id}/_stats',
    tags: ['connector'],
    summary: 'Set the connector sync job stats',
    description:
      'Stats include: `deleted_document_count`, `indexed_document_count`, `indexed_document_volume`, and `total_document_count`.\nYou can also update `last_seen`.\nThis API is mainly used by the connector service for updating sync job information.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
  })
  .input(
    v.object({
      connector_sync_job_id: TypesIdSchema,
      deleted_document_count: v.pipe(
        v.number(),
        v.description('The number of documents the sync job deleted.'),
      ),
      indexed_document_count: v.pipe(
        v.number(),
        v.description('The number of documents the sync job indexed.'),
      ),
      indexed_document_volume: v.pipe(
        v.number(),
        v.description('The total size of the data (in MiB) the sync job indexed.'),
      ),
      last_seen: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'The timestamp to use in the `last_seen` property for the connector sync job.',
          ),
        ),
      ),
      metadata: v.optional(
        v.pipe(TypesMetadataSchema, v.description('The connector-specific metadata.')),
      ),
      total_document_count: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total number of documents in the target index after the sync job finished.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdFilteringActivate = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_filtering/_activate',
    tags: ['connector'],
    summary: 'Activate the connector draft filter',
    description: 'Activates the valid draft filtering for a connector.',
  })
  .input(v.object({ connector_id: TypesIdSchema }))
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdApiKeyId = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_api_key_id',
    tags: ['connector'],
    summary: 'Update the connector API key ID',
    description:
      'Update the `api_key_id` and `api_key_secret_id` fields of a connector.\nYou can specify the ID of the API key used for authorization and the ID of the connector secret where the API key is stored.\nThe connector secret ID is required only for Elastic managed (native) connectors.\nSelf-managed connectors (connector clients) do not use this field.',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      api_key_id: v.optional(v.string()),
      api_key_secret_id: v.optional(v.string()),
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdConfiguration = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_configuration',
    tags: ['connector'],
    summary: 'Update the connector configuration',
    description: 'Update the configuration field in the connector document.',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      configuration: v.optional(ConnectorTypesConnectorConfigurationSchema),
      values: v.optional(v.record(v.string(), v.object({}))),
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdError = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_error',
    tags: ['connector'],
    summary: 'Update the connector error field',
    description:
      'Set the error field for the connector.\nIf the error provided in the request body is non-null, the connector’s status is updated to error.\nOtherwise, if the error is reset to null, the connector status is updated to connected.',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      error: v.union([v.string(), SpecUtilsNullValueSchema]),
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdFeatures = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_features',
    tags: ['connector'],
    summary: 'Update the connector features',
    description:
      'Update the connector features in the connector document.\nThis API can be used to control the following aspects of a connector:\n\n* document-level security\n* incremental syncs\n* advanced sync rules\n* basic sync rules\n\nNormally, the running connector service automatically manages these features.\nHowever, you can use this API to override the default behavior.\n\nTo sync data using self-managed connectors, you need to deploy the Elastic connector service on your own infrastructure.\nThis service runs automatically on Elastic Cloud for Elastic managed connectors.',
  })
  .input(v.object({ connector_id: TypesIdSchema, features: ConnectorTypesConnectorFeaturesSchema }))
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdFiltering = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_filtering',
    tags: ['connector'],
    summary: 'Update the connector filtering',
    description:
      'Update the draft filtering configuration of a connector and marks the draft validation state as edited.\nThe filtering draft is activated once validated by the running Elastic connector service.\nThe filtering property is used to configure sync rules (both basic and advanced) for a connector.',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      filtering: v.optional(v.array(ConnectorTypesFilteringConfigSchema)),
      rules: v.optional(v.array(ConnectorTypesFilteringRuleSchema)),
      advanced_snippet: v.optional(ConnectorTypesFilteringAdvancedSnippetSchema),
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdFilteringValidation = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_filtering/_validation',
    tags: ['connector'],
    summary: 'Update the connector draft filtering validation',
    description: 'Update the draft filtering validation info for a connector.',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      validation: ConnectorTypesFilteringRulesValidationSchema,
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdIndexName = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_index_name',
    tags: ['connector'],
    summary: 'Update the connector index name',
    description:
      'Update the `index_name` field of a connector, specifying the index where the data ingested by the connector is stored.',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      index_name: v.union([TypesIndexNameSchema, SpecUtilsNullValueSchema]),
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdName = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_name',
    tags: ['connector'],
    summary: 'Update the connector name and description',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      name: v.optional(v.string()),
      description: v.optional(v.string()),
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdNative = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_native',
    tags: ['connector'],
    summary: 'Update the connector is_native flag',
  })
  .input(v.object({ connector_id: TypesIdSchema, is_native: v.boolean() }))
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdPipeline = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_pipeline',
    tags: ['connector'],
    summary: 'Update the connector pipeline',
    description:
      'When you create a new connector, the configuration of an ingest pipeline is populated with default settings.',
  })
  .input(
    v.object({ connector_id: TypesIdSchema, pipeline: ConnectorTypesIngestPipelineParamsSchema }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdScheduling = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_scheduling',
    tags: ['connector'],
    summary: 'Update the connector scheduling',
  })
  .input(
    v.object({
      connector_id: TypesIdSchema,
      scheduling: ConnectorTypesSchedulingConfigurationSchema,
    }),
  )
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdServiceType = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_service_type',
    tags: ['connector'],
    summary: 'Update the connector service type',
  })
  .input(v.object({ connector_id: TypesIdSchema, service_type: v.string() }))
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectorConnectorIdStatus = os
  .route({
    method: 'PUT',
    path: '/_connector/{connector_id}/_status',
    tags: ['connector'],
    summary: 'Update the connector status',
  })
  .input(v.object({ connector_id: TypesIdSchema, status: ConnectorTypesConnectorStatusSchema }))
  .output(v.object({ result: TypesResultSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
