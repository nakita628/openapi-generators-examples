import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ClusterTypesComponentTemplateNodeSchema,
  IndicesTypesIndexTemplateSchema,
  IngestGeoIpStatsGeoIpDownloadStatisticsSchema,
  IngestGeoIpStatsGeoIpNodeDatabasesSchema,
  IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema,
  IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema,
  IngestTypesDatabaseConfigurationSchema,
  IngestTypesDocumentSchema,
  IngestTypesFieldAccessPatternSchema,
  IngestTypesMaxmindSchema,
  IngestTypesPipelineSchema,
  IngestTypesProcessorContainerSchema,
  IngestTypesSimulateDocumentResultSchema,
  SimulateIngestMergeTypeSchema,
  SimulateIngestSimulateIngestDocumentResultSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesPipelineNameSchema,
  TypesVersionNumberSchema,
} from '../components'

const t = initTRPC.create()

export const ingestRouter = t.router({
  getIngestGeoipDatabaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdsSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databases: Schema.Array(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIngestGeoipDatabaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          name: TypesNameSchema.annotate({
            description: 'The provider-assigned name of the IP geolocation database to download.',
          }),
          maxmind: IngestTypesMaxmindSchema.annotate({
            description:
              'The configuration necessary to identify which IP geolocation provider to use to download the database, as well as any provider-specific configuration necessary for such downloading.\nAt present, the only supported provider is maxmind, and the maxmind provider requires that an account_id (string) is configured.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIngestGeoipDatabaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdsSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestIpLocationDatabaseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdsSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databases: Schema.Array(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIngestIpLocationDatabaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          body: IngestTypesDatabaseConfigurationSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIngestIpLocationDatabaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdsSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          summary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IngestTypesPipelineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIngestPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          if_version: Schema.optionalKey(Schema.Number),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({
              description:
                'Optional metadata about the ingest pipeline. May have any contents. This map is not automatically generated by Elasticsearch.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the ingest pipeline.' }),
          ),
          on_failure: Schema.optionalKey(
            Schema.Array(IngestTypesProcessorContainerSchema).annotate({
              description:
                "Processors to run immediately after a processor failure. Each processor supports a processor-level `on_failure` value. If a processor without an `on_failure` value fails, Elasticsearch uses this pipeline-level parameter as a fallback. The processors in this parameter run sequentially in the order specified. Elasticsearch will not attempt to run the pipeline's remaining processors.",
            }),
          ),
          processors: Schema.optionalKey(
            Schema.Array(IngestTypesProcessorContainerSchema).annotate({
              description:
                'Processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
            }),
          ),
          version: Schema.optionalKey(
            TypesVersionNumberSchema.annotate({
              description:
                'Version number used by external systems to track ingest pipelines. This parameter is intended for external systems only. Elasticsearch does not use or validate pipeline version numbers.',
            }),
          ),
          deprecated: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Marks this ingest pipeline as deprecated.\nWhen a deprecated ingest pipeline is referenced as the default or final pipeline when creating or updating a non-deprecated index template, Elasticsearch will emit a deprecation warning.',
          }),
          field_access_pattern: IngestTypesFieldAccessPatternSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('classic')),
          ).annotate({
            description:
              "Controls how processors in this pipeline should read and write data on a document's source.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIngestPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestGeoipStats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stats: IngestGeoIpStatsGeoIpDownloadStatisticsSchema.annotate({
            description: 'Download statistics for all GeoIP2 databases.',
          }),
          nodes: Schema.Record(Schema.String, IngestGeoIpStatsGeoIpNodeDatabasesSchema).annotate({
            description: 'Downloaded GeoIP2 databases for each node.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestGeoipDatabase: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databases: Schema.Array(IngestGetGeoipDatabaseDatabaseConfigurationMetadataSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestIpLocationDatabase: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          databases: Schema.Array(IngestGetIpLocationDatabaseDatabaseConfigurationMetadataSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          summary: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IngestTypesPipelineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestProcessorGrok: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ patterns: Schema.Record(Schema.String, Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          pipeline: Schema.optionalKey(
            IngestTypesPipelineSchema.annotate({
              description:
                "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(IngestTypesSimulateDocumentResultSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngestPipelineSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          pipeline: Schema.optionalKey(
            IngestTypesPipelineSchema.annotate({
              description:
                "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(IngestTypesSimulateDocumentResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestPipelineIdSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          pipeline: Schema.optionalKey(
            IngestTypesPipelineSchema.annotate({
              description:
                "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(IngestTypesSimulateDocumentResultSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngestPipelineIdSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          pipeline: Schema.optionalKey(
            IngestTypesPipelineSchema.annotate({
              description:
                "The pipeline to test.\nIf you don't specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(IngestTypesSimulateDocumentResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pipeline: Schema.optionalKey(TypesPipelineNameSchema),
          merge_type: SimulateIngestMergeTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('index')),
          ),
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          component_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, ClusterTypesComponentTemplateNodeSchema).annotate({
              description:
                'A map of component template names to substitute component template definition objects.',
            }),
          ),
          index_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesIndexTemplateSchema).annotate({
              description:
                'A map of index template names to substitute index template definition objects.',
            }),
          ),
          mapping_addition: Schema.optionalKey(TypesMappingTypeMappingSchema),
          pipeline_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IngestTypesPipelineSchema).annotate({
              description:
                'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(SimulateIngestSimulateIngestDocumentResultSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngestSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pipeline: Schema.optionalKey(TypesPipelineNameSchema),
          merge_type: SimulateIngestMergeTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('index')),
          ),
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          component_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, ClusterTypesComponentTemplateNodeSchema).annotate({
              description:
                'A map of component template names to substitute component template definition objects.',
            }),
          ),
          index_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesIndexTemplateSchema).annotate({
              description:
                'A map of index template names to substitute index template definition objects.',
            }),
          ),
          mapping_addition: Schema.optionalKey(TypesMappingTypeMappingSchema),
          pipeline_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IngestTypesPipelineSchema).annotate({
              description:
                'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(SimulateIngestSimulateIngestDocumentResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIngestIndexSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          pipeline: Schema.optionalKey(TypesPipelineNameSchema),
          merge_type: SimulateIngestMergeTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('index')),
          ),
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          component_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, ClusterTypesComponentTemplateNodeSchema).annotate({
              description:
                'A map of component template names to substitute component template definition objects.',
            }),
          ),
          index_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesIndexTemplateSchema).annotate({
              description:
                'A map of index template names to substitute index template definition objects.',
            }),
          ),
          mapping_addition: Schema.optionalKey(TypesMappingTypeMappingSchema),
          pipeline_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IngestTypesPipelineSchema).annotate({
              description:
                'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(SimulateIngestSimulateIngestDocumentResultSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIngestIndexSimulate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          pipeline: Schema.optionalKey(TypesPipelineNameSchema),
          merge_type: SimulateIngestMergeTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('index')),
          ),
          docs: Schema.Array(IngestTypesDocumentSchema).annotate({
            description: 'Sample documents to test in the pipeline.',
          }),
          component_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, ClusterTypesComponentTemplateNodeSchema).annotate({
              description:
                'A map of component template names to substitute component template definition objects.',
            }),
          ),
          index_template_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IndicesTypesIndexTemplateSchema).annotate({
              description:
                'A map of index template names to substitute index template definition objects.',
            }),
          ),
          mapping_addition: Schema.optionalKey(TypesMappingTypeMappingSchema),
          pipeline_substitutions: Schema.optionalKey(
            Schema.Record(Schema.String, IngestTypesPipelineSchema).annotate({
              description:
                'Pipelines to test.\nIf you don’t specify the `pipeline` request path parameter, this parameter is required.\nIf you specify both this and the request path parameter, the API only uses the request path parameter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ docs: Schema.Array(SimulateIngestSimulateIngestDocumentResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
