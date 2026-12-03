import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          include_deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorTypesConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          description: Schema.optionalKey(Schema.String),
          index_name: Schema.optionalKey(TypesIndexNameSchema),
          is_native: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema, id: TypesIdSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorConnectorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          delete_sync_jobs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          hard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          index_name: Schema.optionalKey(TypesIndicesSchema),
          connector_name: Schema.optionalKey(TypesNamesSchema),
          service_type: Schema.optionalKey(TypesNamesSchema),
          include_deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          results: Schema.Array(ConnectorTypesConnectorSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          index_name: Schema.optionalKey(TypesIndexNameSchema),
          is_native: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema, id: TypesIdSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          index_name: Schema.optionalKey(TypesIndexNameSchema),
          is_native: Schema.optionalKey(Schema.Boolean),
          language: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          service_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema, id: TypesIdSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdCheckIn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdClaim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_sync_job_id: TypesIdSchema,
          sync_cursor: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
            }),
          ),
          worker_hostname: Schema.String.annotate({
            description: 'The host name of the current system that will run the job.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorSyncJobConnectorSyncJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(ConnectorTypesConnectorSyncJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorSyncJobConnectorSyncJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connector_sync_job_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdError: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_sync_job_id: TypesIdSchema,
          error: Schema.String.annotate({
            description: 'The error for the connector sync job error field.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorSyncJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          status: Schema.optionalKey(ConnectorTypesSyncStatusSchema),
          connector_id: Schema.optionalKey(TypesIdSchema),
          job_type: Schema.optionalKey(
            Schema.Union([
              ConnectorTypesSyncJobTypeSchema,
              Schema.Array(ConnectorTypesSyncJobTypeSchema),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          results: Schema.Array(ConnectorTypesConnectorSyncJobSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectorSyncJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema.annotate({ description: 'The id of the associated connector' }),
          job_type: Schema.optionalKey(ConnectorTypesSyncJobTypeSchema),
          trigger_method: Schema.optionalKey(ConnectorTypesSyncJobTriggerMethodSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_sync_job_id: TypesIdSchema,
          deleted_document_count: Schema.Number.annotate({
            description: 'The number of documents the sync job deleted.',
          }),
          indexed_document_count: Schema.Number.annotate({
            description: 'The number of documents the sync job indexed.',
          }),
          indexed_document_volume: Schema.Number.annotate({
            description: 'The total size of the data (in MiB) the sync job indexed.',
          }),
          last_seen: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The timestamp to use in the `last_seen` property for the connector sync job.',
            }),
          ),
          metadata: Schema.optionalKey(
            TypesMetadataSchema.annotate({ description: 'The connector-specific metadata.' }),
          ),
          total_document_count: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The total number of documents in the target index after the sync job finished.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFilteringActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ connector_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          api_key_id: Schema.optionalKey(Schema.String),
          api_key_secret_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          configuration: Schema.optionalKey(ConnectorTypesConnectorConfigurationSchema),
          values: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdError: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          error: Schema.Union([Schema.String, SpecUtilsNullValueSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          features: ConnectorTypesConnectorFeaturesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFiltering: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          filtering: Schema.optionalKey(Schema.Array(ConnectorTypesFilteringConfigSchema)),
          rules: Schema.optionalKey(Schema.Array(ConnectorTypesFilteringRuleSchema)),
          advanced_snippet: Schema.optionalKey(ConnectorTypesFilteringAdvancedSnippetSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFilteringValidation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          validation: ConnectorTypesFilteringRulesValidationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          index_name: Schema.Union([TypesIndexNameSchema, SpecUtilsNullValueSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdNative: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: TypesIdSchema, is_native: Schema.Boolean }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdPipeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          pipeline: ConnectorTypesIngestPipelineParamsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdScheduling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: TypesIdSchema,
          scheduling: ConnectorTypesSchedulingConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdServiceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: TypesIdSchema, service_type: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: TypesIdSchema, status: ConnectorTypesConnectorStatusSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ result: TypesResultSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
