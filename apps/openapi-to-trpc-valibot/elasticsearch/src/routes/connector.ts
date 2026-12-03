import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const connectorRouter = t.router({
  putConnectorConnectorIdCheckIn: t.procedure
    .input(v.object({ connector_id: TypesIdSchema }))
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorId: t.procedure
    .input(
      v.object({ connector_id: TypesIdSchema, include_deleted: v.optional(v.boolean(), false) }),
    )
    .output(ConnectorTypesConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorConnectorId: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        delete_sync_jobs: v.optional(v.boolean(), false),
        hard: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnector: t.procedure
    .input(
      v.object({
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        index_name: v.optional(TypesIndicesSchema),
        connector_name: v.optional(TypesNamesSchema),
        service_type: v.optional(TypesNamesSchema),
        include_deleted: v.optional(v.boolean(), false),
        query: v.optional(v.string()),
      }),
    )
    .output(v.object({ count: v.number(), results: v.array(ConnectorTypesConnectorSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnector: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnector: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdCancel: t.procedure
    .input(v.object({ connector_sync_job_id: TypesIdSchema }))
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdCheckIn: t.procedure
    .input(v.object({ connector_sync_job_id: TypesIdSchema }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdClaim: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorSyncJobConnectorSyncJobId: t.procedure
    .input(v.object({ connector_sync_job_id: TypesIdSchema }))
    .output(ConnectorTypesConnectorSyncJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorSyncJobConnectorSyncJobId: t.procedure
    .input(v.object({ connector_sync_job_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdError: t.procedure
    .input(
      v.object({
        connector_sync_job_id: TypesIdSchema,
        error: v.pipe(
          v.string(),
          v.description('The error for the connector sync job error field.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorSyncJob: t.procedure
    .input(
      v.object({
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        status: v.optional(ConnectorTypesSyncStatusSchema),
        connector_id: v.optional(TypesIdSchema),
        job_type: v.optional(
          v.union([ConnectorTypesSyncJobTypeSchema, v.array(ConnectorTypesSyncJobTypeSchema)]),
        ),
      }),
    )
    .output(v.object({ count: v.number(), results: v.array(ConnectorTypesConnectorSyncJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectorSyncJob: t.procedure
    .input(
      v.object({
        id: v.pipe(TypesIdSchema, v.description('The id of the associated connector')),
        job_type: v.optional(ConnectorTypesSyncJobTypeSchema),
        trigger_method: v.optional(ConnectorTypesSyncJobTriggerMethodSchema),
      }),
    )
    .output(v.object({ id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdStats: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFilteringActivate: t.procedure
    .input(v.object({ connector_id: TypesIdSchema }))
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdApiKeyId: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        api_key_id: v.optional(v.string()),
        api_key_secret_id: v.optional(v.string()),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdConfiguration: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        configuration: v.optional(ConnectorTypesConnectorConfigurationSchema),
        values: v.optional(v.record(v.string(), v.object({}))),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdError: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        error: v.union([v.string(), SpecUtilsNullValueSchema]),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFeatures: t.procedure
    .input(
      v.object({ connector_id: TypesIdSchema, features: ConnectorTypesConnectorFeaturesSchema }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFiltering: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        filtering: v.optional(v.array(ConnectorTypesFilteringConfigSchema)),
        rules: v.optional(v.array(ConnectorTypesFilteringRuleSchema)),
        advanced_snippet: v.optional(ConnectorTypesFilteringAdvancedSnippetSchema),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFilteringValidation: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        validation: ConnectorTypesFilteringRulesValidationSchema,
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdIndexName: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        index_name: v.union([TypesIndexNameSchema, SpecUtilsNullValueSchema]),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdName: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        name: v.optional(v.string()),
        description: v.optional(v.string()),
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdNative: t.procedure
    .input(v.object({ connector_id: TypesIdSchema, is_native: v.boolean() }))
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdPipeline: t.procedure
    .input(
      v.object({ connector_id: TypesIdSchema, pipeline: ConnectorTypesIngestPipelineParamsSchema }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdScheduling: t.procedure
    .input(
      v.object({
        connector_id: TypesIdSchema,
        scheduling: ConnectorTypesSchedulingConfigurationSchema,
      }),
    )
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdServiceType: t.procedure
    .input(v.object({ connector_id: TypesIdSchema, service_type: v.string() }))
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdStatus: t.procedure
    .input(v.object({ connector_id: TypesIdSchema, status: ConnectorTypesConnectorStatusSchema }))
    .output(v.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
