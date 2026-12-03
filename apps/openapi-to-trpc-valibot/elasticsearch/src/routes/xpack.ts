import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        categories: v.optional(v.array(XpackInfoXPackCategorySchema)),
        accept_enterprise: v.optional(v.boolean()),
        human: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.object({
        build: XpackInfoBuildInformationSchema,
        features: XpackInfoFeaturesSchema,
        license: XpackInfoMinimalLicenseInformationSchema,
        tagline: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getXpackUsage: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(
      v.object({
        aggregate_metric: XpackUsageBaseSchema,
        analytics: XpackUsageAnalyticsSchema,
        archive: XpackUsageArchiveSchema,
        watcher: XpackUsageWatcherSchema,
        ccr: XpackUsageCcrSchema,
        columnar: v.optional(
          v.pipe(
            XpackUsageIndexModeUsageSchema,
            v.description('Usage of the indices with `index.mode` set to `columnar`.'),
          ),
        ),
        data_frame: v.optional(XpackUsageBaseSchema),
        data_science: v.optional(XpackUsageBaseSchema),
        data_lifecycle: v.optional(XpackUsageDataStreamLifecycleUsageSchema),
        data_streams: v.optional(XpackUsageDataStreamsSchema),
        data_tiers: XpackUsageDataTiersSchema,
        enrich: v.optional(XpackUsageBaseSchema),
        eql: XpackUsageEqlSchema,
        esql: XpackUsageEsqlSchema,
        flattened: v.optional(XpackUsageFlattenedSchema),
        graph: XpackUsageBaseSchema,
        gpu_vector_indexing: v.optional(XpackUsageGpuVectorIndexingSchema),
        health_api: v.optional(XpackUsageHealthStatisticsSchema),
        ilm: XpackUsageIlmSchema,
        logging: v.optional(XpackUsageLoggingSchema),
        logsdb_columnar: v.optional(
          v.pipe(
            XpackUsageIndexModeUsageSchema,
            v.description('Usage of the indices with `index.mode` set to `logsdb_columnar`.'),
          ),
        ),
        logstash: XpackUsageBaseSchema,
        ml: XpackUsageMachineLearningSchema,
        monitoring: XpackUsageMonitoringSchema,
        rollup: XpackUsageBaseSchema,
        runtime_fields: v.optional(XpackUsageRuntimeFieldTypesSchema),
        spatial: XpackUsageBaseSchema,
        searchable_snapshots: XpackUsageSearchableSnapshotsSchema,
        security: XpackUsageSecuritySchema,
        slm: XpackUsageSlmSchema,
        sql: XpackUsageSqlSchema,
        transform: XpackUsageBaseSchema,
        vectors: v.optional(XpackUsageVectorSchema),
        vectordb_document: v.optional(XpackUsageVectorDbDocumentSchema),
        vectordb_columnar: v.optional(
          v.pipe(
            XpackUsageVectorDbColumnarSchema,
            v.description(
              'The `vectordb_columnar` index mode is behind a feature flag.\nWithout the flag, this section is still returned, disabled and with zero counts.',
            ),
          ),
        ),
        voting_only: XpackUsageBaseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
