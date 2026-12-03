import { os } from '@orpc/server'
import {
  GoogleV1ProfileSchema,
  QuerierV1AnalyzeQueryRequestSchema,
  QuerierV1AnalyzeQueryResponseSchema,
  QuerierV1DiffRequestSchema,
  QuerierV1DiffResponseSchema,
  QuerierV1ProfileTypesRequestSchema,
  QuerierV1ProfileTypesResponseSchema,
  QuerierV1QueryAnomaliesRequestSchema,
  QuerierV1QueryAnomaliesResponseSchema,
  QuerierV1SelectHeatmapRequestSchema,
  QuerierV1SelectHeatmapResponseSchema,
  QuerierV1SelectMergeProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileRequestSchema,
  QuerierV1SelectMergeSpanProfileResponseSchema,
  QuerierV1SelectMergeStacktracesRequestSchema,
  QuerierV1SelectMergeStacktracesResponseSchema,
  QuerierV1SelectSeriesRequestSchema,
  QuerierV1SelectSeriesResponseSchema,
  QuerierV1SeriesRequestSchema,
  QuerierV1SeriesResponseSchema,
  TypesV1GetProfileStatsRequestSchema,
  TypesV1GetProfileStatsResponseSchema,
  TypesV1LabelNamesRequestSchema,
  TypesV1LabelNamesResponseSchema,
  TypesV1LabelValuesRequestSchema,
  TypesV1LabelValuesResponseSchema,
} from '../components'

export const postQuerierV1QuerierServiceAnalyzeQuery = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/AnalyzeQuery',
    tags: ['scope/internal', 'querier.v1.QuerierService'],
    summary: 'AnalyzeQuery',
    successDescription: 'Success',
  })
  .input(QuerierV1AnalyzeQueryRequestSchema)
  .output(QuerierV1AnalyzeQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceDiff = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/Diff',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary: 'Diff returns a diff of two profiles',
    description: 'Diff returns a diff of two profiles',
    successDescription: 'Success',
  })
  .input(QuerierV1DiffRequestSchema)
  .output(QuerierV1DiffResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceGetProfileStats = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/GetProfileStats',
    tags: ['scope/internal', 'querier.v1.QuerierService'],
    summary: 'GetProfileStats returns profile stats for the current tenant.',
    description: 'GetProfileStats returns profile stats for the current tenant.',
    successDescription: 'Success',
  })
  .input(TypesV1GetProfileStatsRequestSchema)
  .output(TypesV1GetProfileStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceLabelNames = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/LabelNames',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary: 'LabelNames returns a list of the existing label names.',
    description: 'LabelNames returns a list of the existing label names.',
    successDescription: 'Success',
  })
  .input(TypesV1LabelNamesRequestSchema)
  .output(TypesV1LabelNamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceLabelValues = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/LabelValues',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary: 'LabelValues returns the existing label values for the provided label names.',
    description: 'LabelValues returns the existing label values for the provided label names.',
    successDescription: 'Success',
  })
  .input(TypesV1LabelValuesRequestSchema)
  .output(TypesV1LabelValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceProfileTypes = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/ProfileTypes',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary: 'ProfileType returns a list of the existing profile types.',
    description: 'ProfileType returns a list of the existing profile types.',
    successDescription: 'Success',
  })
  .input(QuerierV1ProfileTypesRequestSchema)
  .output(QuerierV1ProfileTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceQueryAnomalies = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/QueryAnomalies',
    tags: ['scope/internal', 'querier.v1.QuerierService'],
    summary:
      '(Experimental) QueryAnomalies returns stacktrace anomalies and detected  time-series changes for matching profiles, according to anomaly_types.',
    description:
      '(Experimental) QueryAnomalies returns stacktrace anomalies and detected\n time-series changes for matching profiles, according to anomaly_types.',
    successDescription: 'Success',
  })
  .input(QuerierV1QueryAnomaliesRequestSchema)
  .output(QuerierV1QueryAnomaliesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceSelectHeatmap = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/SelectHeatmap',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary:
      'SelectHeatmap returns a heatmap visualization for the requested profiles.  Note: This endpoint is only available in the v2 storage layer',
    description:
      'SelectHeatmap returns a heatmap visualization for the requested profiles.\n Note: This endpoint is only available in the v2 storage layer',
    successDescription: 'Success',
  })
  .input(QuerierV1SelectHeatmapRequestSchema)
  .output(QuerierV1SelectHeatmapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceSelectMergeProfile = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/SelectMergeProfile',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary:
      'Deprecated: Use SelectMergeStacktraces with PROFILE_FORMAT_PPROF instead.  This RPC will remain supported in querier.v1 for backward compatibility;  future breaking API changes may be introduced in querier.v2.  SelectMergeProfile returns matching profiles aggregated in pprof format. It  will contain all information stored (so including filenames and line  number, if ingested).',
    description:
      'Deprecated: Use SelectMergeStacktraces with PROFILE_FORMAT_PPROF instead.\n This RPC will remain supported in querier.v1 for backward compatibility;\n future breaking API changes may be introduced in querier.v2.\n SelectMergeProfile returns matching profiles aggregated in pprof format. It\n will contain all information stored (so including filenames and line\n number, if ingested).',
    successDescription: 'Success',
  })
  .input(QuerierV1SelectMergeProfileRequestSchema)
  .output(GoogleV1ProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceSelectMergeSpanProfile = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/SelectMergeSpanProfile',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary:
      'Deprecated: Use SelectMergeStacktraces with span_selector instead.  This RPC will remain supported in querier.v1 for backward compatibility;  future breaking API changes may be introduced in querier.v2.  SelectMergeSpanProfile returns matching profiles aggregated in a flamegraph  format. It will combine samples from within the same callstack, with each  element being grouped by its function name.',
    description:
      'Deprecated: Use SelectMergeStacktraces with span_selector instead.\n This RPC will remain supported in querier.v1 for backward compatibility;\n future breaking API changes may be introduced in querier.v2.\n SelectMergeSpanProfile returns matching profiles aggregated in a flamegraph\n format. It will combine samples from within the same callstack, with each\n element being grouped by its function name.',
    successDescription: 'Success',
  })
  .input(QuerierV1SelectMergeSpanProfileRequestSchema)
  .output(QuerierV1SelectMergeSpanProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceSelectMergeStacktraces = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/SelectMergeStacktraces',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary:
      'SelectMergeStacktraces returns matching profiles aggregated in a flamegraph  format. It will combine samples from within the same callstack, with each  element being grouped by its function name.',
    description:
      'SelectMergeStacktraces returns matching profiles aggregated in a flamegraph\n format. It will combine samples from within the same callstack, with each\n element being grouped by its function name.',
    successDescription: 'Success',
  })
  .input(QuerierV1SelectMergeStacktracesRequestSchema)
  .output(QuerierV1SelectMergeStacktracesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceSelectSeries = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/SelectSeries',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary: 'SelectSeries returns a time series for the total sum of the requested  profiles.',
    description:
      'SelectSeries returns a time series for the total sum of the requested\n profiles.',
    successDescription: 'Success',
  })
  .input(QuerierV1SelectSeriesRequestSchema)
  .output(QuerierV1SelectSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuerierV1QuerierServiceSeries = os
  .route({
    method: 'POST',
    path: '/querier.v1.QuerierService/Series',
    tags: ['scope/public', 'querier.v1.QuerierService'],
    summary:
      'Series returns profiles series matching the request. A series is a unique  label set.',
    description:
      'Series returns profiles series matching the request. A series is a unique\n label set.',
    successDescription: 'Success',
  })
  .input(QuerierV1SeriesRequestSchema)
  .output(QuerierV1SeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
