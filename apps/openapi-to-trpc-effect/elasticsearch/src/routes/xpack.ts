import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  TypesDurationSchema,
  XpackInfoBuildInformationSchema,
  XpackInfoFeaturesSchema,
  XpackInfoMinimalLicenseInformationSchema,
  XpackInfoXPackCategorySchema,
  XpackUsageAnalyticsSchema,
  XpackUsageArchiveSchema,
  XpackUsageBaseSchema,
  XpackUsageCcrSchema,
  XpackUsageDataStreamLifecycleUsageSchema,
  XpackUsageDataStreamsSchema,
  XpackUsageDataTiersSchema,
  XpackUsageEqlSchema,
  XpackUsageEsqlSchema,
  XpackUsageFlattenedSchema,
  XpackUsageGpuVectorIndexingSchema,
  XpackUsageHealthStatisticsSchema,
  XpackUsageIlmSchema,
  XpackUsageIndexModeUsageSchema,
  XpackUsageLoggingSchema,
  XpackUsageMachineLearningSchema,
  XpackUsageMonitoringSchema,
  XpackUsageRuntimeFieldTypesSchema,
  XpackUsageSearchableSnapshotsSchema,
  XpackUsageSecuritySchema,
  XpackUsageSlmSchema,
  XpackUsageSqlSchema,
  XpackUsageVectorDbColumnarSchema,
  XpackUsageVectorDbDocumentSchema,
  XpackUsageVectorSchema,
  XpackUsageWatcherSchema,
} from '../components'

const t = initTRPC.create()

export const xpackRouter = t.router({
  getXpack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(Schema.Array(XpackInfoXPackCategorySchema)),
          accept_enterprise: Schema.optionalKey(Schema.Boolean),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build: XpackInfoBuildInformationSchema,
          features: XpackInfoFeaturesSchema,
          license: XpackInfoMinimalLicenseInformationSchema,
          tagline: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getXpackUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregate_metric: XpackUsageBaseSchema,
          analytics: XpackUsageAnalyticsSchema,
          archive: XpackUsageArchiveSchema,
          watcher: XpackUsageWatcherSchema,
          ccr: XpackUsageCcrSchema,
          columnar: Schema.optionalKey(
            XpackUsageIndexModeUsageSchema.annotate({
              description: 'Usage of the indices with `index.mode` set to `columnar`.',
            }),
          ),
          data_frame: Schema.optionalKey(XpackUsageBaseSchema),
          data_science: Schema.optionalKey(XpackUsageBaseSchema),
          data_lifecycle: Schema.optionalKey(XpackUsageDataStreamLifecycleUsageSchema),
          data_streams: Schema.optionalKey(XpackUsageDataStreamsSchema),
          data_tiers: XpackUsageDataTiersSchema,
          enrich: Schema.optionalKey(XpackUsageBaseSchema),
          eql: XpackUsageEqlSchema,
          esql: XpackUsageEsqlSchema,
          flattened: Schema.optionalKey(XpackUsageFlattenedSchema),
          graph: XpackUsageBaseSchema,
          gpu_vector_indexing: Schema.optionalKey(XpackUsageGpuVectorIndexingSchema),
          health_api: Schema.optionalKey(XpackUsageHealthStatisticsSchema),
          ilm: XpackUsageIlmSchema,
          logging: Schema.optionalKey(XpackUsageLoggingSchema),
          logsdb_columnar: Schema.optionalKey(
            XpackUsageIndexModeUsageSchema.annotate({
              description: 'Usage of the indices with `index.mode` set to `logsdb_columnar`.',
            }),
          ),
          logstash: XpackUsageBaseSchema,
          ml: XpackUsageMachineLearningSchema,
          monitoring: XpackUsageMonitoringSchema,
          rollup: XpackUsageBaseSchema,
          runtime_fields: Schema.optionalKey(XpackUsageRuntimeFieldTypesSchema),
          spatial: XpackUsageBaseSchema,
          searchable_snapshots: XpackUsageSearchableSnapshotsSchema,
          security: XpackUsageSecuritySchema,
          slm: XpackUsageSlmSchema,
          sql: XpackUsageSqlSchema,
          transform: XpackUsageBaseSchema,
          vectors: Schema.optionalKey(XpackUsageVectorSchema),
          vectordb_document: Schema.optionalKey(XpackUsageVectorDbDocumentSchema),
          vectordb_columnar: Schema.optionalKey(
            XpackUsageVectorDbColumnarSchema.annotate({
              description:
                'The `vectordb_columnar` index mode is behind a feature flag.\nWithout the flag, this section is still returned, disabled and with zero counts.',
            }),
          ),
          voting_only: XpackUsageBaseSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
