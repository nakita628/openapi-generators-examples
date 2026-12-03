import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'categories?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(XpackInfoXPackCategorySchema).array(),
      ),
      'accept_enterprise?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'human?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      build: XpackInfoBuildInformationSchema,
      features: XpackInfoFeaturesSchema,
      license: XpackInfoMinimalLicenseInformationSchema,
      tagline: 'string',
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
  .input(type({ 'master_timeout?': TypesDurationSchema }))
  .output(
    type({
      aggregate_metric: XpackUsageBaseSchema,
      analytics: XpackUsageAnalyticsSchema,
      archive: XpackUsageArchiveSchema,
      watcher: XpackUsageWatcherSchema,
      ccr: XpackUsageCcrSchema,
      'columnar?': XpackUsageIndexModeUsageSchema.describe(
        'Usage of the indices with `index.mode` set to `columnar`.',
      ),
      'data_frame?': XpackUsageBaseSchema,
      'data_science?': XpackUsageBaseSchema,
      'data_lifecycle?': XpackUsageDataStreamLifecycleUsageSchema,
      'data_streams?': XpackUsageDataStreamsSchema,
      data_tiers: XpackUsageDataTiersSchema,
      'enrich?': XpackUsageBaseSchema,
      eql: XpackUsageEqlSchema,
      esql: XpackUsageEsqlSchema,
      'flattened?': XpackUsageFlattenedSchema,
      graph: XpackUsageBaseSchema,
      'gpu_vector_indexing?': XpackUsageGpuVectorIndexingSchema,
      'health_api?': XpackUsageHealthStatisticsSchema,
      ilm: XpackUsageIlmSchema,
      'logging?': XpackUsageLoggingSchema,
      'logsdb_columnar?': XpackUsageIndexModeUsageSchema.describe(
        'Usage of the indices with `index.mode` set to `logsdb_columnar`.',
      ),
      logstash: XpackUsageBaseSchema,
      ml: XpackUsageMachineLearningSchema,
      monitoring: XpackUsageMonitoringSchema,
      rollup: XpackUsageBaseSchema,
      'runtime_fields?': XpackUsageRuntimeFieldTypesSchema,
      spatial: XpackUsageBaseSchema,
      searchable_snapshots: XpackUsageSearchableSnapshotsSchema,
      security: XpackUsageSecuritySchema,
      slm: XpackUsageSlmSchema,
      sql: XpackUsageSqlSchema,
      transform: XpackUsageBaseSchema,
      'vectors?': XpackUsageVectorSchema,
      'vectordb_document?': XpackUsageVectorDbDocumentSchema,
      'vectordb_columnar?': XpackUsageVectorDbColumnarSchema.describe(
        'The `vectordb_columnar` index mode is behind a feature flag.\nWithout the flag, this section is still returned, disabled and with zero counts.',
      ),
      voting_only: XpackUsageBaseSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
