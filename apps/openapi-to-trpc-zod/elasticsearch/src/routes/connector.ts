import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ connector_id: TypesIdSchema }))
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorConnectorId: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        include_deleted: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ConnectorTypesConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorId: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        description: z.string().exactOptional(),
        index_name: TypesIndexNameSchema.exactOptional(),
        is_native: z.boolean().exactOptional(),
        language: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema, id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorConnectorId: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        delete_sync_jobs: z.boolean().default(false).exactOptional(),
        hard: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnector: t.procedure
    .input(
      z.object({
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        index_name: TypesIndicesSchema.exactOptional(),
        connector_name: TypesNamesSchema.exactOptional(),
        service_type: TypesNamesSchema.exactOptional(),
        include_deleted: z.boolean().default(false).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), results: z.array(ConnectorTypesConnectorSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnector: t.procedure
    .input(
      z.object({
        description: z.string().exactOptional(),
        index_name: TypesIndexNameSchema.exactOptional(),
        is_native: z.boolean().exactOptional(),
        language: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema, id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnector: t.procedure
    .input(
      z.object({
        description: z.string().exactOptional(),
        index_name: TypesIndexNameSchema.exactOptional(),
        is_native: z.boolean().exactOptional(),
        language: z.string().exactOptional(),
        name: z.string().exactOptional(),
        service_type: z.string().exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema, id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdCancel: t.procedure
    .input(z.object({ connector_sync_job_id: TypesIdSchema }))
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdCheckIn: t.procedure
    .input(z.object({ connector_sync_job_id: TypesIdSchema }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdClaim: t.procedure
    .input(
      z.object({
        connector_sync_job_id: TypesIdSchema,
        sync_cursor: z
          .object({})
          .meta({
            description:
              'The cursor object from the last incremental sync job.\nThis should reference the `sync_cursor` field in the connector state for which the job runs.',
          })
          .exactOptional(),
        worker_hostname: z
          .string()
          .meta({ description: 'The host name of the current system that will run the job.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorSyncJobConnectorSyncJobId: t.procedure
    .input(z.object({ connector_sync_job_id: TypesIdSchema }))
    .output(ConnectorTypesConnectorSyncJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectorSyncJobConnectorSyncJobId: t.procedure
    .input(z.object({ connector_sync_job_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdError: t.procedure
    .input(
      z.object({
        connector_sync_job_id: TypesIdSchema,
        error: z
          .string()
          .meta({ description: 'The error for the connector sync job error field.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectorSyncJob: t.procedure
    .input(
      z.object({
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        status: ConnectorTypesSyncStatusSchema.exactOptional(),
        connector_id: TypesIdSchema.exactOptional(),
        job_type: z
          .xor([ConnectorTypesSyncJobTypeSchema, z.array(ConnectorTypesSyncJobTypeSchema)])
          .exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), results: z.array(ConnectorTypesConnectorSyncJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnectorSyncJob: t.procedure
    .input(
      z.object({
        id: TypesIdSchema.meta({ description: 'The id of the associated connector' }),
        job_type: ConnectorTypesSyncJobTypeSchema.exactOptional(),
        trigger_method: ConnectorTypesSyncJobTriggerMethodSchema.exactOptional(),
      }),
    )
    .output(z.object({ id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorSyncJobConnectorSyncJobIdStats: t.procedure
    .input(
      z.object({
        connector_sync_job_id: TypesIdSchema,
        deleted_document_count: z
          .number()
          .meta({ description: 'The number of documents the sync job deleted.' }),
        indexed_document_count: z
          .number()
          .meta({ description: 'The number of documents the sync job indexed.' }),
        indexed_document_volume: z
          .number()
          .meta({ description: 'The total size of the data (in MiB) the sync job indexed.' }),
        last_seen: TypesDurationSchema.meta({
          description:
            'The timestamp to use in the `last_seen` property for the connector sync job.',
        }).exactOptional(),
        metadata: TypesMetadataSchema.meta({
          description: 'The connector-specific metadata.',
        }).exactOptional(),
        total_document_count: z
          .number()
          .meta({
            description:
              'The total number of documents in the target index after the sync job finished.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFilteringActivate: t.procedure
    .input(z.object({ connector_id: TypesIdSchema }))
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdApiKeyId: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        api_key_id: z.string().exactOptional(),
        api_key_secret_id: z.string().exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdConfiguration: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        configuration: ConnectorTypesConnectorConfigurationSchema.exactOptional(),
        values: z.record(z.string(), z.object({})).exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdError: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        error: z.xor([z.string(), SpecUtilsNullValueSchema]),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFeatures: t.procedure
    .input(
      z.object({ connector_id: TypesIdSchema, features: ConnectorTypesConnectorFeaturesSchema }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFiltering: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        filtering: z.array(ConnectorTypesFilteringConfigSchema).exactOptional(),
        rules: z.array(ConnectorTypesFilteringRuleSchema).exactOptional(),
        advanced_snippet: ConnectorTypesFilteringAdvancedSnippetSchema.exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdFilteringValidation: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        validation: ConnectorTypesFilteringRulesValidationSchema,
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdIndexName: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        index_name: z.xor([TypesIndexNameSchema, SpecUtilsNullValueSchema]),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdName: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdNative: t.procedure
    .input(z.object({ connector_id: TypesIdSchema, is_native: z.boolean() }))
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdPipeline: t.procedure
    .input(
      z.object({ connector_id: TypesIdSchema, pipeline: ConnectorTypesIngestPipelineParamsSchema }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdScheduling: t.procedure
    .input(
      z.object({
        connector_id: TypesIdSchema,
        scheduling: ConnectorTypesSchedulingConfigurationSchema,
      }),
    )
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdServiceType: t.procedure
    .input(z.object({ connector_id: TypesIdSchema, service_type: z.string() }))
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectorConnectorIdStatus: t.procedure
    .input(z.object({ connector_id: TypesIdSchema, status: ConnectorTypesConnectorStatusSchema }))
    .output(z.object({ result: TypesResultSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
