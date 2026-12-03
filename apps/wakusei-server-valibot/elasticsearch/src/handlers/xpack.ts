import { os } from '@orpc/server'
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

export const getXpack = os
  .route({
    method: 'GET',
    path: '/_xpack',
    tags: ['xpack'],
    summary: 'Get information',
    description:
      'The information provided by the API includes:\n\n* Build information including the build number and timestamp.\n* License information about the currently installed license.\n* Feature information for the features that are currently enabled and available under the current license.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    v.object({
      categories: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(XpackInfoXPackCategorySchema),
        ),
      ),
      accept_enterprise: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getXpackUsage = os
  .route({
    method: 'GET',
    path: '/_xpack/usage',
    tags: ['xpack'],
    summary: 'Get usage information',
    description:
      'Get information about the features that are currently enabled and available under the current license.\nThe API also provides some usage statistics.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(v.object({ master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
