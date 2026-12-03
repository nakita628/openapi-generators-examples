import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        categories: z.array(XpackInfoXPackCategorySchema).exactOptional(),
        accept_enterprise: z.boolean().exactOptional(),
        human: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        build: XpackInfoBuildInformationSchema,
        features: XpackInfoFeaturesSchema,
        license: XpackInfoMinimalLicenseInformationSchema,
        tagline: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getXpackUsage: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(
      z.object({
        aggregate_metric: XpackUsageBaseSchema,
        analytics: XpackUsageAnalyticsSchema,
        archive: XpackUsageArchiveSchema,
        watcher: XpackUsageWatcherSchema,
        ccr: XpackUsageCcrSchema,
        columnar: XpackUsageIndexModeUsageSchema.meta({
          description: 'Usage of the indices with `index.mode` set to `columnar`.',
        }).exactOptional(),
        data_frame: XpackUsageBaseSchema.exactOptional(),
        data_science: XpackUsageBaseSchema.exactOptional(),
        data_lifecycle: XpackUsageDataStreamLifecycleUsageSchema.exactOptional(),
        data_streams: XpackUsageDataStreamsSchema.exactOptional(),
        data_tiers: XpackUsageDataTiersSchema,
        enrich: XpackUsageBaseSchema.exactOptional(),
        eql: XpackUsageEqlSchema,
        esql: XpackUsageEsqlSchema,
        flattened: XpackUsageFlattenedSchema.exactOptional(),
        graph: XpackUsageBaseSchema,
        gpu_vector_indexing: XpackUsageGpuVectorIndexingSchema.exactOptional(),
        health_api: XpackUsageHealthStatisticsSchema.exactOptional(),
        ilm: XpackUsageIlmSchema,
        logging: XpackUsageLoggingSchema.exactOptional(),
        logsdb_columnar: XpackUsageIndexModeUsageSchema.meta({
          description: 'Usage of the indices with `index.mode` set to `logsdb_columnar`.',
        }).exactOptional(),
        logstash: XpackUsageBaseSchema,
        ml: XpackUsageMachineLearningSchema,
        monitoring: XpackUsageMonitoringSchema,
        rollup: XpackUsageBaseSchema,
        runtime_fields: XpackUsageRuntimeFieldTypesSchema.exactOptional(),
        spatial: XpackUsageBaseSchema,
        searchable_snapshots: XpackUsageSearchableSnapshotsSchema,
        security: XpackUsageSecuritySchema,
        slm: XpackUsageSlmSchema,
        sql: XpackUsageSqlSchema,
        transform: XpackUsageBaseSchema,
        vectors: XpackUsageVectorSchema.exactOptional(),
        vectordb_document: XpackUsageVectorDbDocumentSchema.exactOptional(),
        vectordb_columnar: XpackUsageVectorDbColumnarSchema.meta({
          description:
            'The `vectordb_columnar` index mode is behind a feature flag.\nWithout the flag, this section is still returned, disabled and with zero counts.',
        }).exactOptional(),
        voting_only: XpackUsageBaseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
