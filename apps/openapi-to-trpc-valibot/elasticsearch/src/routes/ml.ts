import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MlEvaluateDataFrameDataframeClassificationSummarySchema,
  MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema,
  MlEvaluateDataFrameDataframeRegressionSummarySchema,
  MlGetCalendarsCalendarSchema,
  MlGetMemoryStatsMemorySchema,
  MlInfoDefaultsSchema,
  MlInfoLimitsSchema,
  MlInfoNativeCodeSchema,
  MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
  MlPutTrainedModelDefinitionSchema,
  MlPutTrainedModelInputSchema,
  MlTypesAdaptiveAllocationsSettingsSchema,
  MlTypesAnalysisConfigReadSchema,
  MlTypesAnalysisConfigSchema,
  MlTypesAnalysisLimitsSchema,
  MlTypesAnalysisMemoryLimitSchema,
  MlTypesAnomalySchema,
  MlTypesBucketSummarySchema,
  MlTypesCalendarEventSchema,
  MlTypesCategorySchema,
  MlTypesChunkingConfigSchema,
  MlTypesCustomSettingsSchema,
  MlTypesDataDescriptionSchema,
  MlTypesDatafeedAuthorizationSchema,
  MlTypesDatafeedConfigSchema,
  MlTypesDatafeedSchema,
  MlTypesDatafeedStatsSchema,
  MlTypesDataframeAnalysisAnalyzedFieldsSchema,
  MlTypesDataframeAnalysisContainerSchema,
  MlTypesDataframeAnalyticsAuthorizationSchema,
  MlTypesDataframeAnalyticsDestinationSchema,
  MlTypesDataframeAnalyticsFieldSelectionSchema,
  MlTypesDataframeAnalyticsMemoryEstimationSchema,
  MlTypesDataframeAnalyticsSchema,
  MlTypesDataframeAnalyticsSourceSchema,
  MlTypesDataframeAnalyticsSummarySchema,
  MlTypesDataframeEvaluationContainerSchema,
  MlTypesDelayedDataCheckConfigSchema,
  MlTypesDeploymentAllocationStateSchema,
  MlTypesDetectorUpdateSchema,
  MlTypesFilterSchema,
  MlTypesIncludeSchema,
  MlTypesInferenceConfigCreateContainerSchema,
  MlTypesInferenceConfigUpdateContainerSchema,
  MlTypesInferenceResponseResultSchema,
  MlTypesInfluencerSchema,
  MlTypesJobConfigSchema,
  MlTypesJobSchema,
  MlTypesJobStatsSchema,
  MlTypesModelPlotConfigSchema,
  MlTypesModelSnapshotSchema,
  MlTypesModelSnapshotUpgradeSchema,
  MlTypesOverallBucketSchema,
  MlTypesPageSchema,
  MlTypesPerPartitionCategorizationSchema,
  MlTypesTrainedModelAssignmentSchema,
  MlTypesTrainedModelConfigSchema,
  MlTypesTrainedModelPrefixStringsSchema,
  MlTypesTrainedModelStatsSchema,
  MlTypesTrainedModelTypeSchema,
  MlTypesTrainingPrioritySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesByteSizeSchema,
  TypesCategoryIdSchema,
  TypesDateTimeSchema,
  TypesDurationSchema,
  TypesEpochTimeUnitMillisSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesHttpHeadersSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesIndicesOptionsSchema,
  TypesIndicesSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNodeIdSchema,
  TypesNodeIdsSchema,
  TypesNodeStatisticsSchema,
  TypesQueryDslQueryContainerSchema,
  TypesScriptFieldSchema,
  TypesVersionStringSchema,
} from '../components'

const t = initTRPC.create()

export const mlRouter = t.router({
  postMlTrainedModelsModelIdDeploymentCacheClear: t.procedure
    .input(v.object({ model_id: TypesIdSchema }))
    .output(v.object({ cleared: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdClose: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        force: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30m'),
      }),
    )
    .output(v.object({ closed: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendarsCalendarId: t.procedure
    .input(
      v.object({
        calendar_id: TypesIdSchema,
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 10000),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description('This object is supported only when you omit the calendar identifier.'),
          ),
        ),
      }),
    )
    .output(v.object({ calendars: v.array(MlGetCalendarsCalendarSchema), count: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlCalendarsCalendarId: t.procedure
    .input(
      v.object({
        calendar_id: TypesIdSchema,
        job_ids: v.optional(
          v.pipe(
            v.array(TypesIdSchema),
            v.description('An array of anomaly detection job identifiers.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the calendar.')),
        ),
      }),
    )
    .output(
      v.object({
        calendar_id: v.pipe(
          TypesIdSchema,
          v.description('A string that uniquely identifies a calendar.'),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the calendar.')),
        ),
        job_ids: v.pipe(
          TypesIdsSchema,
          v.description('A list of anomaly detection job identifiers or group names.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendarsCalendarId: t.procedure
    .input(
      v.object({
        calendar_id: TypesIdSchema,
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 10000),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description('This object is supported only when you omit the calendar identifier.'),
          ),
        ),
      }),
    )
    .output(v.object({ calendars: v.array(MlGetCalendarsCalendarSchema), count: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarId: t.procedure
    .input(v.object({ calendar_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarIdEventsEventId: t.procedure
    .input(v.object({ calendar_id: TypesIdSchema, event_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlCalendarsCalendarIdJobsJobId: t.procedure
    .input(v.object({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }))
    .output(
      v.object({
        calendar_id: v.pipe(
          TypesIdSchema,
          v.description('A string that uniquely identifies a calendar.'),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the calendar.')),
        ),
        job_ids: v.pipe(
          TypesIdsSchema,
          v.description('A list of anomaly detection job identifiers or group names.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarIdJobsJobId: t.procedure
    .input(v.object({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }))
    .output(
      v.object({
        calendar_id: v.pipe(
          TypesIdSchema,
          v.description('A string that uniquely identifies a calendar.'),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the calendar.')),
        ),
        job_ids: v.pipe(
          TypesIdsSchema,
          v.description('A list of anomaly detection job identifiers or group names.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        exclude_generated: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        data_frame_analytics: v.pipe(
          v.array(MlTypesDataframeAnalyticsSummarySchema),
          v.description(
            'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlDataFrameAnalyticsId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        allow_lazy_start: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node. If\nset to `false` and a machine learning node with capacity to run the job\ncannot be immediately found, the API returns an error. If set to `true`,\nthe API does not return an error; the job waits in the `starting` state\nuntil sufficient machine learning node capacity is available. This\nbehavior is also affected by the cluster-wide\n`xpack.ml.max_lazy_ml_nodes` setting.',
          ),
        ),
        analysis: v.pipe(
          MlTypesDataframeAnalysisContainerSchema,
          v.description(
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
          ),
        ),
        analyzed_fields: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema,
            v.description(
              'Specifies `includes` and/or `excludes` patterns to select which fields\nwill be included in the analysis. The patterns specified in `excludes`\nare applied last, therefore `excludes` takes precedence. In other words,\nif the same field is specified in both `includes` and `excludes`, then\nthe field will not be included in the analysis. If `analyzed_fields` is\nnot set, only the relevant fields will be included. For example, all the\nnumeric fields for outlier detection.\nThe supported fields vary for each type of analysis. Outlier detection\nrequires numeric or `boolean` data to analyze. The algorithms don’t\nsupport missing values therefore fields that have data types other than\nnumeric or boolean are ignored. Documents where included fields contain\nmissing values, null values, or an array are also ignored. Therefore the\n`dest` index may contain documents that don’t have an outlier score.\nRegression supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the regression analysis.\nClassification supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the classification analysis.\nClassification analysis can be improved by mapping ordinal variable\nvalues to a single number. For example, in case of age ranges, you can\nmodel the values as `0-14 = 0`, `15-24 = 1`, `25-34 = 2`, and so on.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
        dest: v.pipe(
          MlTypesDataframeAnalyticsDestinationSchema,
          v.description('The destination configuration.'),
        ),
        max_num_threads: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
        ),
        _meta: v.optional(TypesMetadataSchema),
        model_memory_limit: v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
        source: v.pipe(
          MlTypesDataframeAnalyticsSourceSchema,
          v.description('The configuration of how to source the analysis data.'),
        ),
        headers: v.optional(TypesHttpHeadersSchema),
        version: v.optional(TypesVersionStringSchema),
      }),
    )
    .output(
      v.object({
        authorization: v.optional(MlTypesDataframeAnalyticsAuthorizationSchema),
        allow_lazy_start: v.boolean(),
        analysis: MlTypesDataframeAnalysisContainerSchema,
        analyzed_fields: v.optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
        create_time: TypesEpochTimeUnitMillisSchema,
        description: v.optional(v.string()),
        dest: MlTypesDataframeAnalyticsDestinationSchema,
        id: TypesIdSchema,
        max_num_threads: v.number(),
        _meta: v.optional(TypesMetadataSchema),
        model_memory_limit: v.string(),
        source: MlTypesDataframeAnalyticsSourceSchema,
        version: TypesVersionStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDataFrameAnalyticsId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        force: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '1m'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedId: t.procedure
    .input(
      v.object({
        datafeed_id: TypesIdsSchema,
        allow_no_match: v.optional(v.boolean()),
        exclude_generated: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ count: v.number(), datafeeds: v.array(MlTypesDatafeedSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlDatafeedsDatafeedId: t.procedure
    .input(
      v.object({
        datafeed_id: TypesIdSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description(
              'If set, the datafeed performs aggregation searches.\nSupport for aggregations is limited and should be used only with low cardinality data.',
            ),
          ),
        ),
        chunking_config: v.optional(
          v.pipe(
            MlTypesChunkingConfigSchema,
            v.description(
              'Datafeeds might be required to search over long time periods, for several months or years.\nThis search is split into time chunks in order to ensure the load on Elasticsearch is managed.\nChunking configuration controls how the size of these time chunks are calculated;\nit is an advanced configuration option.',
            ),
          ),
        ),
        delayed_data_check_config: v.optional(
          v.pipe(
            MlTypesDelayedDataCheckConfigSchema,
            v.description(
              'Specifies whether the datafeed checks for missing data and the size of the window.\nThe datafeed can optionally search over indices that have already been read in an effort to determine whether\nany data has subsequently been added to the index. If missing data is found, it is a good indication that the\n`query_delay` is set too low and the data is being indexed after the datafeed has passed that moment in time.\nThis check runs only on real-time datafeeds.',
            ),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The interval at which scheduled queries are made while the datafeed runs in real time.\nThe default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible\nfraction of the bucket span. When `frequency` is shorter than the bucket span, interim results for the last\n(partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses\naggregations, this value must be divisible by the interval of the date histogram aggregation.',
            ),
          ),
        ),
        indices: v.optional(
          v.pipe(
            TypesIndicesSchema,
            v.description(
              'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the master\nnodes and the machine learning nodes must have the `remote_cluster_client` role.',
            ),
          ),
        ),
        indices_options: v.optional(
          v.pipe(
            TypesIndicesOptionsSchema,
            v.description('Specifies index expansion options that are used during search'),
          ),
        ),
        job_id: v.optional(
          v.pipe(TypesIdSchema, v.description('Identifier for the anomaly detection job.')),
        ),
        max_empty_searches: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
            ),
          ),
        ),
        max_consecutive_extraction_failures: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
            ),
          ),
        ),
        query: v.pipe(
          v.optional(TypesQueryDslQueryContainerSchema, '{"match_all": {"boost": 1}}'),
          v.description(
            'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch.',
          ),
        ),
        query_delay: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description('Specifies runtime fields for the datafeed search.'),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description(
              'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
            ),
          ),
        ),
        scroll_size: v.pipe(
          v.optional(v.number(), 1000),
          v.description(
            'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`, which is 10,000 by default.',
          ),
        ),
        headers: v.optional(TypesHttpHeadersSchema),
      }),
    )
    .output(
      v.object({
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        authorization: v.optional(MlTypesDatafeedAuthorizationSchema),
        chunking_config: MlTypesChunkingConfigSchema,
        delayed_data_check_config: v.optional(MlTypesDelayedDataCheckConfigSchema),
        datafeed_id: TypesIdSchema,
        frequency: v.optional(TypesDurationSchema),
        indices: v.array(v.string()),
        job_id: TypesIdSchema,
        indices_options: v.optional(TypesIndicesOptionsSchema),
        max_empty_searches: v.optional(v.number()),
        max_consecutive_extraction_failures: v.optional(v.number()),
        query: TypesQueryDslQueryContainerSchema,
        query_delay: TypesDurationSchema,
        runtime_mappings: v.optional(TypesMappingRuntimeFieldsSchema),
        script_fields: v.optional(v.record(v.string(), TypesScriptFieldSchema)),
        scroll_size: v.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDatafeedsDatafeedId: t.procedure
    .input(v.object({ datafeed_id: TypesIdSchema, force: v.optional(v.boolean()) }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDeleteExpiredDataJobId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        requests_per_second: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema, '8h'),
      }),
    )
    .output(v.object({ deleted: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDeleteExpiredData: t.procedure
    .input(
      v.object({
        requests_per_second: v.optional(v.number()),
        timeout: v.optional(TypesDurationSchema, '8h'),
      }),
    )
    .output(v.object({ deleted: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlFiltersFilterId: t.procedure
    .input(
      v.object({
        filter_id: TypesIdsSchema,
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
      }),
    )
    .output(v.object({ count: v.number(), filters: v.array(MlTypesFilterSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlFiltersFilterId: t.procedure
    .input(
      v.object({
        filter_id: TypesIdSchema,
        description: v.optional(v.pipe(v.string(), v.description('A description of the filter.'))),
        items: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The items of the filter. A wildcard `*` can be used at the beginning or the end of an item.\nUp to 10000 items are allowed in each filter.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({ description: v.string(), filter_id: TypesIdSchema, items: v.array(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlFiltersFilterId: t.procedure
    .input(v.object({ filter_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdForecast: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        duration: v.optional(TypesDurationSchema, '1d'),
        expires_in: v.optional(TypesDurationSchema, '14d'),
        max_model_memory: v.optional(v.string(), '20mb'),
      }),
    )
    .output(v.object({ acknowledged: v.boolean(), forecast_id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdForecast: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        allow_no_forecasts: v.optional(v.boolean(), true),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdForecastForecastId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        forecast_id: TypesIdSchema,
        allow_no_forecasts: v.optional(v.boolean(), true),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobId: t.procedure
    .input(
      v.object({
        job_id: TypesIdsSchema,
        allow_no_match: v.optional(v.boolean(), true),
        exclude_generated: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ count: v.number(), jobs: v.array(MlTypesJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlAnomalyDetectorsJobId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        allow_lazy_open: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Advanced configuration option. Specifies whether this job can open when there is insufficient machine learning node capacity for it to be immediately assigned to a node. By default, if a machine learning node with capacity to run the job cannot immediately be found, the open anomaly detection jobs API returns an error. However, this is also subject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this option is set to true, the open anomaly detection jobs API does not return an error and the job waits in the opening state until sufficient machine learning node capacity is available.',
          ),
        ),
        analysis_config: v.pipe(
          MlTypesAnalysisConfigSchema,
          v.description(
            'Specifies how to analyze the data. After you create a job, you cannot change the analysis configuration; all the properties are informational.',
          ),
        ),
        analysis_limits: v.optional(
          v.pipe(
            MlTypesAnalysisLimitsSchema,
            v.description(
              'Limits can be applied for the resources required to hold the mathematical models in memory. These limits are approximate and can be set per job. They do not control the memory used by other processes, for example the Elasticsearch Java processes.',
            ),
          ),
        ),
        background_persist_interval: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'Advanced configuration option. The time between each periodic persistence of the model. The default value is a randomized value between 3 to 4 hours, which avoids all jobs persisting at exactly the same time. The smallest allowed value is 1 hour. For very large models (several GB), persistence could take 10-20 minutes, so do not set the `background_persist_interval` value too low.',
            ),
          ),
        ),
        custom_settings: v.optional(
          v.pipe(
            MlTypesCustomSettingsSchema,
            v.description(
              'Advanced configuration option. Contains custom meta data about the job.',
            ),
          ),
        ),
        daily_model_snapshot_retention_after_days: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies a period of time (in days) after which only the first snapshot per day is retained. This period is relative to the timestamp of the most recent snapshot for this job. Valid values range from 0 to `model_snapshot_retention_days`.',
          ),
        ),
        data_description: v.pipe(
          MlTypesDataDescriptionSchema,
          v.description(
            'Defines the format of the input data when you send data to the job by using the post data API. Note that when configure a datafeed, these properties are automatically set. When data is received via the post data API, it is not stored in Elasticsearch. Only the results for anomaly detection are retained.',
          ),
        ),
        datafeed_config: v.optional(
          v.pipe(
            MlTypesDatafeedConfigSchema,
            v.description(
              'Defines a datafeed for the anomaly detection job. If Elasticsearch security features are enabled, your datafeed remembers which roles the user who created it had at the time of creation and runs the query using those same roles. If you provide secondary authorization headers, those credentials are used instead.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
        groups: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of job groups. A job can belong to no groups or many.'),
          ),
        ),
        model_plot_config: v.optional(
          v.pipe(
            MlTypesModelPlotConfigSchema,
            v.description(
              'This advanced configuration option stores model information along with the results. It provides a more detailed view into anomaly detection. If you enable model plot it can add considerable overhead to the performance of the system; it is not feasible for jobs with many entities. Model plot provides a simplified and indicative view of the model and its bounds. It does not display complex features such as multivariate correlations or multimodal data. As such, anomalies may occasionally be reported which cannot be seen in the model plot. Model plot config can be configured when the job is created or updated later. It must be disabled if performance issues are experienced.',
            ),
          ),
        ),
        model_snapshot_retention_days: v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies the maximum period of time (in days) that snapshots are retained. This period is relative to the timestamp of the most recent snapshot for this job. By default, snapshots ten days older than the newest snapshot are deleted.',
          ),
        ),
        renormalization_window_days: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Advanced configuration option. The period over which adjustments to the score are applied, as new data is seen. The default value is the longer of 30 days or 100 bucket spans.',
            ),
          ),
        ),
        results_index_name: v.pipe(
          v.optional(TypesIndexNameSchema, 'shared'),
          v.description(
            'A text string that affects the name of the machine learning results index. By default, the job generates an index named `.ml-anomalies-shared`.',
          ),
        ),
        results_retention_days: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Advanced configuration option. The period of time (in days) that results are retained. Age is calculated relative to the timestamp of the latest bucket result. If this property has a non-null value, once per day at 00:30 (server time), results that are the specified number of days older than the latest bucket result are deleted from Elasticsearch. The default value is null, which means all results are retained. Annotations generated by the system also count as results for retention purposes; they are deleted after the same number of days as results. Annotations added by users are retained forever.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        allow_lazy_open: v.boolean(),
        analysis_config: MlTypesAnalysisConfigReadSchema,
        analysis_limits: MlTypesAnalysisLimitsSchema,
        background_persist_interval: v.optional(TypesDurationSchema),
        create_time: TypesDateTimeSchema,
        custom_settings: v.optional(MlTypesCustomSettingsSchema),
        daily_model_snapshot_retention_after_days: v.number(),
        data_description: MlTypesDataDescriptionSchema,
        datafeed_config: v.optional(MlTypesDatafeedSchema),
        description: v.optional(v.string()),
        groups: v.optional(v.array(v.string())),
        job_id: TypesIdSchema,
        job_type: v.string(),
        job_version: v.string(),
        model_plot_config: v.optional(MlTypesModelPlotConfigSchema),
        model_snapshot_id: v.optional(TypesIdSchema),
        model_snapshot_retention_days: v.number(),
        renormalization_window_days: v.optional(v.number()),
        results_index_name: v.string(),
        results_retention_days: v.optional(v.number()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        force: v.optional(v.boolean(), false),
        delete_user_annotations: v.optional(v.boolean(), false),
        wait_for_completion: v.optional(v.boolean(), true),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema),
        start: v.optional(TypesDateTimeSchema),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ count: v.number(), model_snapshots: v.array(MlTypesModelSnapshotSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema),
        start: v.optional(TypesDateTimeSchema),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ count: v.number(), model_snapshots: v.array(MlTypesModelSnapshotSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(v.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsModelId: t.procedure
    .input(
      v.object({
        model_id: TypesIdsSchema,
        allow_no_match: v.optional(v.boolean(), true),
        decompress_definition: v.optional(v.boolean(), true),
        exclude_generated: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        include: v.optional(MlTypesIncludeSchema),
        size: v.optional(v.number(), 100),
        tags: v.optional(v.union([v.string(), v.array(v.string())])),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        trained_model_configs: v.pipe(
          v.array(MlTypesTrainedModelConfigSchema),
          v.description(
            'An array of trained model resources, which are sorted by the model_id value in ascending order.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelId: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        defer_definition_decompression: v.optional(v.boolean(), false),
        wait_for_completion: v.optional(v.boolean(), false),
        compressed_definition: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The compressed (GZipped and Base64 encoded) inference definition of the\nmodel. If compressed_definition is specified, then definition cannot be\nspecified.',
            ),
          ),
        ),
        definition: v.optional(
          v.pipe(
            MlPutTrainedModelDefinitionSchema,
            v.description(
              'The inference definition for the model. If definition is specified, then\ncompressed_definition cannot be specified.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A human-readable description of the inference trained model.'),
          ),
        ),
        inference_config: v.optional(
          v.pipe(
            MlTypesInferenceConfigCreateContainerSchema,
            v.description(
              "The default configuration for inference. This can be either a regression\nor classification configuration. It must match the underlying\ndefinition.trained_model's target_type. For pre-packaged models such as\nELSER the config is not required.",
            ),
          ),
        ),
        input: v.optional(
          v.pipe(
            MlPutTrainedModelInputSchema,
            v.description('The input field names for the model definition.'),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.object({}),
            v.description('An object map that contains metadata about the model.'),
          ),
        ),
        model_type: v.pipe(
          v.optional(MlTypesTrainedModelTypeSchema, 'tree_ensemble'),
          v.description('The model type.'),
        ),
        model_size_bytes: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The estimated memory usage in bytes to keep the trained model in memory.\nThis property is supported only if defer_definition_decompression is true\nor the model definition is not supplied.',
            ),
          ),
        ),
        platform_architecture: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The platform architecture (if applicable) of the trained mode. If the model\nonly works on one platform, because it is heavily optimized for a particular\nprocessor architecture and OS combination, then this field specifies which.\nThe format of the string must match the platform identifiers used by Elasticsearch,\nso one of, `linux-x86_64`, `linux-aarch64`, `darwin-aarch64`,\nor `windows-x86_64`. For portable models (those that work independent of processor\narchitecture or OS features), leave this field unset.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(v.array(v.string()), v.description('An array of tags to organize the model.')),
        ),
        prefix_strings: v.optional(
          v.pipe(
            MlTypesTrainedModelPrefixStringsSchema,
            v.description('Optional prefix strings applied at inference'),
          ),
        ),
      }),
    )
    .output(MlTypesTrainedModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlTrainedModelsModelId: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        force: v.optional(v.boolean()),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdModelAliasesModelAlias: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        model_alias: TypesNameSchema,
        reassign: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlTrainedModelsModelIdModelAliasesModelAlias: t.procedure
    .input(v.object({ model_id: TypesIdSchema, model_alias: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsEstimateModelMemory: t.procedure
    .input(
      v.partial(
        v.object({
          analysis_config: v.pipe(
            MlTypesAnalysisConfigSchema,
            v.description(
              'For a list of the properties that you can specify in the\n`analysis_config` component of the body of this API.',
            ),
          ),
          max_bucket_cardinality: v.pipe(
            v.record(v.string(), v.number()),
            v.description(
              'Estimates of the highest cardinality in a single bucket that is observed\nfor influencer fields over the time period that the job analyzes data.\nTo produce a good answer, values must be provided for all influencer\nfields. Providing values for fields that are not listed as `influencers`\nhas no effect on the estimation.',
            ),
          ),
          overall_cardinality: v.pipe(
            v.record(v.string(), v.number()),
            v.description(
              'Estimates of the cardinality that is observed for fields over the whole\ntime period that the job analyzes data. To produce a good answer, values\nmust be provided for fields referenced in the `by_field_name`,\n`over_field_name` and `partition_field_name` of any detectors. Providing\nvalues for other fields has no effect on the estimation. It can be\nomitted from the request if no detectors have a `by_field_name`,\n`over_field_name` or `partition_field_name`.',
            ),
          ),
        }),
      ),
    )
    .output(v.object({ model_memory_estimate: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameEvaluate: t.procedure
    .input(
      v.object({
        evaluation: v.pipe(
          MlTypesDataframeEvaluationContainerSchema,
          v.description('Defines the type of evaluation you want to perform.'),
        ),
        index: v.pipe(
          TypesIndexNameSchema,
          v.description('Defines the `index` in which the evaluation will be performed.'),
        ),
        query: v.optional(
          v.pipe(
            TypesQueryDslQueryContainerSchema,
            v.description('A query clause that retrieves a subset of data from the source index.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          classification: v.pipe(
            MlEvaluateDataFrameDataframeClassificationSummarySchema,
            v.description(
              'Evaluation results for a classification analysis.\nIt outputs a prediction that identifies to which of the classes each document belongs.',
            ),
          ),
          outlier_detection: v.pipe(
            MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema,
            v.description(
              'Evaluation results for an outlier detection analysis.\nIt outputs the probability that each document is an outlier.',
            ),
          ),
          regression: v.pipe(
            MlEvaluateDataFrameDataframeRegressionSummarySchema,
            v.description(
              'Evaluation results for a regression analysis which outputs a prediction of values.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsExplain: t.procedure
    .input(
      v.object({
        source: v.optional(
          v.pipe(
            MlTypesDataframeAnalyticsSourceSchema,
            v.description(
              'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
            ),
          ),
        ),
        dest: v.optional(
          v.pipe(
            MlTypesDataframeAnalyticsDestinationSchema,
            v.description(
              'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
            ),
          ),
        ),
        analysis: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisContainerSchema,
            v.description(
              'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
        model_memory_limit: v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
        max_num_threads: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
        ),
        analyzed_fields: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema,
            v.description(
              'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
            ),
          ),
        ),
        allow_lazy_start: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        field_selection: v.pipe(
          v.array(MlTypesDataframeAnalyticsFieldSelectionSchema),
          v.description(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        ),
        memory_estimation: v.pipe(
          MlTypesDataframeAnalyticsMemoryEstimationSchema,
          v.description(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsExplain: t.procedure
    .input(
      v.object({
        source: v.optional(
          v.pipe(
            MlTypesDataframeAnalyticsSourceSchema,
            v.description(
              'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
            ),
          ),
        ),
        dest: v.optional(
          v.pipe(
            MlTypesDataframeAnalyticsDestinationSchema,
            v.description(
              'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
            ),
          ),
        ),
        analysis: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisContainerSchema,
            v.description(
              'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
        model_memory_limit: v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
        max_num_threads: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
        ),
        analyzed_fields: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema,
            v.description(
              'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
            ),
          ),
        ),
        allow_lazy_start: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        field_selection: v.pipe(
          v.array(MlTypesDataframeAnalyticsFieldSelectionSchema),
          v.description(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        ),
        memory_estimation: v.pipe(
          MlTypesDataframeAnalyticsMemoryEstimationSchema,
          v.description(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdExplain: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        source: v.optional(
          v.pipe(
            MlTypesDataframeAnalyticsSourceSchema,
            v.description(
              'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
            ),
          ),
        ),
        dest: v.optional(
          v.pipe(
            MlTypesDataframeAnalyticsDestinationSchema,
            v.description(
              'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
            ),
          ),
        ),
        analysis: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisContainerSchema,
            v.description(
              'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
        model_memory_limit: v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
        max_num_threads: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
        ),
        analyzed_fields: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema,
            v.description(
              'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
            ),
          ),
        ),
        allow_lazy_start: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        field_selection: v.pipe(
          v.array(MlTypesDataframeAnalyticsFieldSelectionSchema),
          v.description(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        ),
        memory_estimation: v.pipe(
          MlTypesDataframeAnalyticsMemoryEstimationSchema,
          v.description(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdExplain: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        source: v.optional(
          v.pipe(
            MlTypesDataframeAnalyticsSourceSchema,
            v.description(
              'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
            ),
          ),
        ),
        dest: v.optional(
          v.pipe(
            MlTypesDataframeAnalyticsDestinationSchema,
            v.description(
              'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
            ),
          ),
        ),
        analysis: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisContainerSchema,
            v.description(
              'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
        model_memory_limit: v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
        max_num_threads: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
        ),
        analyzed_fields: v.optional(
          v.pipe(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema,
            v.description(
              'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
            ),
          ),
        ),
        allow_lazy_start: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        field_selection: v.pipe(
          v.array(MlTypesDataframeAnalyticsFieldSelectionSchema),
          v.description(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        ),
        memory_estimation: v.pipe(
          MlTypesDataframeAnalyticsMemoryEstimationSchema,
          v.description(
            'An array of objects that explain selection for each field, sorted by the field names.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdFlush: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        advance_time: v.optional(TypesDateTimeSchema),
        calc_interim: v.optional(v.boolean()),
        end: v.optional(TypesDateTimeSchema),
        skip_time: v.optional(TypesDateTimeSchema),
        start: v.optional(TypesDateTimeSchema),
      }),
    )
    .output(
      v.object({
        flushed: v.boolean(),
        last_finalized_bucket_end: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Provides the timestamp (in milliseconds since the epoch) of the end of\nthe last bucket that was processed.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsBucketsTimestamp: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        timestamp: TypesDateTimeSchema,
        anomaly_score: v.optional(v.number(), 0),
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema, '-1'),
        exclude_interim: v.optional(v.boolean(), false),
        expand: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema, 'timestamp'),
        start: v.optional(TypesDateTimeSchema, '-1'),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ buckets: v.array(MlTypesBucketSummarySchema), count: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsBucketsTimestamp: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        timestamp: TypesDateTimeSchema,
        anomaly_score: v.optional(v.number(), 0),
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema, '-1'),
        exclude_interim: v.optional(v.boolean(), false),
        expand: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema, 'timestamp'),
        start: v.optional(TypesDateTimeSchema, '-1'),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ buckets: v.array(MlTypesBucketSummarySchema), count: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsBuckets: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        anomaly_score: v.optional(v.number(), 0),
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema, '-1'),
        exclude_interim: v.optional(v.boolean(), false),
        expand: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema, 'timestamp'),
        start: v.optional(TypesDateTimeSchema, '-1'),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ buckets: v.array(MlTypesBucketSummarySchema), count: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsBuckets: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        anomaly_score: v.optional(v.number(), 0),
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema, '-1'),
        exclude_interim: v.optional(v.boolean(), false),
        expand: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema, 'timestamp'),
        start: v.optional(TypesDateTimeSchema, '-1'),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ buckets: v.array(MlTypesBucketSummarySchema), count: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendarsCalendarIdEvents: t.procedure
    .input(
      v.object({
        calendar_id: TypesIdSchema,
        end: v.optional(TypesDateTimeSchema),
        from: v.optional(v.number(), 0),
        job_id: v.optional(TypesIdSchema),
        size: v.optional(v.number(), 100),
        start: v.optional(TypesDateTimeSchema),
      }),
    )
    .output(v.object({ count: v.number(), events: v.array(MlTypesCalendarEventSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendarsCalendarIdEvents: t.procedure
    .input(
      v.object({
        calendar_id: TypesIdSchema,
        events: v.pipe(
          v.array(MlTypesCalendarEventSchema),
          v.description(
            'A list of one of more scheduled events. The event’s start and end times can be specified as integer milliseconds since the epoch or as a string in ISO 8601 format.',
          ),
        ),
      }),
    )
    .output(v.object({ events: v.array(MlTypesCalendarEventSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendars: t.procedure
    .input(
      v.object({
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 10000),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description('This object is supported only when you omit the calendar identifier.'),
          ),
        ),
      }),
    )
    .output(v.object({ calendars: v.array(MlGetCalendarsCalendarSchema), count: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendars: t.procedure
    .input(
      v.object({
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 10000),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description('This object is supported only when you omit the calendar identifier.'),
          ),
        ),
      }),
    )
    .output(v.object({ calendars: v.array(MlGetCalendarsCalendarSchema), count: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsCategoriesCategoryId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        category_id: TypesCategoryIdSchema,
        from: v.optional(v.number(), 0),
        partition_field_value: v.optional(v.string()),
        size: v.optional(v.number(), 100),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description(
              'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ categories: v.array(MlTypesCategorySchema), count: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsCategoriesCategoryId: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        category_id: TypesCategoryIdSchema,
        from: v.optional(v.number(), 0),
        partition_field_value: v.optional(v.string()),
        size: v.optional(v.number(), 100),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description(
              'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ categories: v.array(MlTypesCategorySchema), count: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsCategories: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        from: v.optional(v.number(), 0),
        partition_field_value: v.optional(v.string()),
        size: v.optional(v.number(), 100),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description(
              'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ categories: v.array(MlTypesCategorySchema), count: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsCategories: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        from: v.optional(v.number(), 0),
        partition_field_value: v.optional(v.string()),
        size: v.optional(v.number(), 100),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description(
              'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ categories: v.array(MlTypesCategorySchema), count: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalytics: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        exclude_generated: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        data_frame_analytics: v.pipe(
          v.array(MlTypesDataframeAnalyticsSummarySchema),
          v.description(
            'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsStats: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        verbose: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        data_frame_analytics: v.pipe(
          v.array(MlTypesDataframeAnalyticsSchema),
          v.description(
            'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdStats: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        verbose: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        data_frame_analytics: v.pipe(
          v.array(MlTypesDataframeAnalyticsSchema),
          v.description(
            'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedIdStats: t.procedure
    .input(v.object({ datafeed_id: TypesIdsSchema, allow_no_match: v.optional(v.boolean()) }))
    .output(v.object({ count: v.number(), datafeeds: v.array(MlTypesDatafeedStatsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsStats: t.procedure
    .input(v.partial(v.object({ allow_no_match: v.boolean() })))
    .output(v.object({ count: v.number(), datafeeds: v.array(MlTypesDatafeedStatsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeeds: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean()),
        exclude_generated: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ count: v.number(), datafeeds: v.array(MlTypesDatafeedSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlFilters: t.procedure
    .input(v.object({ from: v.optional(v.number(), 0), size: v.optional(v.number(), 100) }))
    .output(v.object({ count: v.number(), filters: v.array(MlTypesFilterSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsInfluencers: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema, '-1'),
        exclude_interim: v.optional(v.boolean(), false),
        influencer_score: v.optional(v.number(), 0),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema),
        start: v.optional(TypesDateTimeSchema, '-1'),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description(
              'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        influencers: v.pipe(
          v.array(MlTypesInfluencerSchema),
          v.description('Array of influencer objects'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsInfluencers: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema, '-1'),
        exclude_interim: v.optional(v.boolean(), false),
        influencer_score: v.optional(v.number(), 0),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema),
        start: v.optional(TypesDateTimeSchema, '-1'),
        page: v.optional(
          v.pipe(
            MlTypesPageSchema,
            v.description(
              'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        influencers: v.pipe(
          v.array(MlTypesInfluencerSchema),
          v.description('Array of influencer objects'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsStats: t.procedure
    .input(v.object({ allow_no_match: v.optional(v.boolean(), true) }))
    .output(v.object({ count: v.number(), jobs: v.array(MlTypesJobStatsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdStats: t.procedure
    .input(v.object({ job_id: TypesIdSchema, allow_no_match: v.optional(v.boolean(), true) }))
    .output(v.object({ count: v.number(), jobs: v.array(MlTypesJobStatsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectors: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        exclude_generated: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ count: v.number(), jobs: v.array(MlTypesJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlMemoryStats: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        nodes: v.record(v.string(), MlGetMemoryStatsMemorySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlMemoryNodeIdStats: t.procedure
    .input(
      v.object({
        node_id: TypesIdSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        nodes: v.record(v.string(), MlGetMemoryStatsMemorySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStats: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        model_snapshot_upgrades: v.array(MlTypesModelSnapshotUpgradeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshots: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema),
        start: v.optional(TypesDateTimeSchema),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ count: v.number(), model_snapshots: v.array(MlTypesModelSnapshotSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshots: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema),
        start: v.optional(TypesDateTimeSchema),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ count: v.number(), model_snapshots: v.array(MlTypesModelSnapshotSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsOverallBuckets: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        bucket_span: v.optional(TypesDurationSchema),
        end: v.optional(TypesDateTimeSchema),
        exclude_interim: v.optional(v.boolean(), false),
        overall_score: v.optional(v.number()),
        start: v.optional(TypesDateTimeSchema),
        top_n: v.optional(v.number(), 1),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        overall_buckets: v.pipe(
          v.array(MlTypesOverallBucketSchema),
          v.description('Array of overall bucket objects'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsOverallBuckets: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        bucket_span: v.optional(TypesDurationSchema),
        end: v.optional(TypesDateTimeSchema),
        exclude_interim: v.optional(v.boolean(), false),
        overall_score: v.optional(v.number()),
        start: v.optional(TypesDateTimeSchema),
        top_n: v.optional(v.number(), 1),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        overall_buckets: v.pipe(
          v.array(MlTypesOverallBucketSchema),
          v.description('Array of overall bucket objects'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsRecords: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema, '-1'),
        exclude_interim: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        record_score: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema, 'record_score'),
        start: v.optional(TypesDateTimeSchema, '-1'),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ count: v.number(), records: v.array(MlTypesAnomalySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsRecords: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        desc: v.optional(v.boolean(), false),
        end: v.optional(TypesDateTimeSchema, '-1'),
        exclude_interim: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        record_score: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        sort: v.optional(TypesFieldSchema, 'record_score'),
        start: v.optional(TypesDateTimeSchema, '-1'),
        page: v.optional(MlTypesPageSchema),
      }),
    )
    .output(v.object({ count: v.number(), records: v.array(MlTypesAnomalySchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModels: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        decompress_definition: v.optional(v.boolean(), true),
        exclude_generated: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        include: v.optional(MlTypesIncludeSchema),
        size: v.optional(v.number(), 100),
        tags: v.optional(v.union([v.string(), v.array(v.string())])),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        trained_model_configs: v.pipe(
          v.array(MlTypesTrainedModelConfigSchema),
          v.description(
            'An array of trained model resources, which are sorted by the model_id value in ascending order.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsModelIdStats: t.procedure
    .input(
      v.object({
        model_id: TypesIdsSchema,
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
      }),
    )
    .output(
      v.object({
        count: v.pipe(
          v.number(),
          v.description(
            'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
          ),
        ),
        trained_model_stats: v.pipe(
          v.array(MlTypesTrainedModelStatsSchema),
          v.description(
            'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsStats: t.procedure
    .input(
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
      }),
    )
    .output(
      v.object({
        count: v.pipe(
          v.number(),
          v.description(
            'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
          ),
        ),
        trained_model_stats: v.pipe(
          v.array(MlTypesTrainedModelStatsSchema),
          v.description(
            'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdInfer: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '10s'),
        docs: v.pipe(
          v.array(v.record(v.string(), v.object({}))),
          v.description(
            'An array of objects to pass to the model for inference. The objects should contain a fields matching your\nconfigured trained model input. Typically, for NLP models, the field name is `text_field`.\nCurrently, for NLP models, only a single value is allowed.',
          ),
        ),
        inference_config: v.optional(
          v.pipe(
            MlTypesInferenceConfigUpdateContainerSchema,
            v.description('The inference configuration updates to apply on the API call'),
          ),
        ),
      }),
    )
    .output(v.object({ inference_results: v.array(MlTypesInferenceResponseResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlInfo: t.procedure
    .output(
      v.object({
        defaults: MlInfoDefaultsSchema,
        limits: MlInfoLimitsSchema,
        upgrade_mode: v.boolean(),
        native_code: MlInfoNativeCodeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdOpen: t.procedure
    .input(v.object({ job_id: TypesIdSchema, timeout: v.optional(TypesDurationSchema, '30m') }))
    .output(
      v.object({
        opened: v.boolean(),
        node: v.pipe(
          TypesNodeIdSchema,
          v.description(
            'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdData: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        reset_end: v.optional(TypesDateTimeSchema),
        reset_start: v.optional(TypesDateTimeSchema),
        body: v.array(v.object({})),
      }),
    )
    .output(
      v.object({
        job_id: TypesIdSchema,
        processed_record_count: v.number(),
        processed_field_count: v.number(),
        input_bytes: v.number(),
        input_field_count: v.number(),
        invalid_date_count: v.number(),
        missing_field_count: v.number(),
        out_of_order_timestamp_count: v.number(),
        empty_bucket_count: v.number(),
        sparse_bucket_count: v.number(),
        bucket_count: v.number(),
        earliest_record_timestamp: v.optional(TypesEpochTimeUnitMillisSchema),
        latest_record_timestamp: v.optional(TypesEpochTimeUnitMillisSchema),
        last_data_time: v.optional(TypesEpochTimeUnitMillisSchema),
        latest_empty_bucket_timestamp: v.optional(TypesEpochTimeUnitMillisSchema),
        latest_sparse_bucket_timestamp: v.optional(TypesEpochTimeUnitMillisSchema),
        input_record_count: v.number(),
        log_time: v.optional(TypesEpochTimeUnitMillisSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsPreview: t.procedure
    .input(
      v.partial(
        v.object({
          config: v.pipe(
            MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
            v.description(
              'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
            ),
          ),
        }),
      ),
    )
    .output(
      v.object({
        feature_values: v.pipe(
          v.array(v.record(v.string(), v.string())),
          v.description(
            'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsPreview: t.procedure
    .input(
      v.partial(
        v.object({
          config: v.pipe(
            MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
            v.description(
              'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
            ),
          ),
        }),
      ),
    )
    .output(
      v.object({
        feature_values: v.pipe(
          v.array(v.record(v.string(), v.string())),
          v.description(
            'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdPreview: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        config: v.optional(
          v.pipe(
            MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
            v.description(
              'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        feature_values: v.pipe(
          v.array(v.record(v.string(), v.string())),
          v.description(
            'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdPreview: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        config: v.optional(
          v.pipe(
            MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema,
            v.description(
              'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        feature_values: v.pipe(
          v.array(v.record(v.string(), v.string())),
          v.description(
            'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedIdPreview: t.procedure
    .input(
      v.object({
        datafeed_id: TypesIdSchema,
        start: v.optional(TypesDateTimeSchema),
        end: v.optional(TypesDateTimeSchema),
        datafeed_config: v.optional(
          v.pipe(MlTypesDatafeedConfigSchema, v.description('The datafeed definition to preview.')),
        ),
        job_config: v.optional(
          v.pipe(
            MlTypesJobConfigSchema,
            v.description(
              'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
            ),
          ),
        ),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdPreview: t.procedure
    .input(
      v.object({
        datafeed_id: TypesIdSchema,
        start: v.optional(TypesDateTimeSchema),
        end: v.optional(TypesDateTimeSchema),
        datafeed_config: v.optional(
          v.pipe(MlTypesDatafeedConfigSchema, v.description('The datafeed definition to preview.')),
        ),
        job_config: v.optional(
          v.pipe(
            MlTypesJobConfigSchema,
            v.description(
              'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
            ),
          ),
        ),
      }),
    )
    .output(v.array(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsPreview: t.procedure
    .input(
      v.partial(
        v.object({
          start: TypesDateTimeSchema,
          end: TypesDateTimeSchema,
          datafeed_config: v.pipe(
            MlTypesDatafeedConfigSchema,
            v.description('The datafeed definition to preview.'),
          ),
          job_config: v.pipe(
            MlTypesJobConfigSchema,
            v.description(
              'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
            ),
          ),
        }),
      ),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsPreview: t.procedure
    .input(
      v.partial(
        v.object({
          start: TypesDateTimeSchema,
          end: TypesDateTimeSchema,
          datafeed_config: v.pipe(
            MlTypesDatafeedConfigSchema,
            v.description('The datafeed definition to preview.'),
          ),
          job_config: v.pipe(
            MlTypesJobConfigSchema,
            v.description(
              'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
            ),
          ),
        }),
      ),
    )
    .output(v.array(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdDefinitionPart: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        part: v.number(),
        definition: v.pipe(
          v.string(),
          v.description('The definition part for the model. Must be a base64 encoded string.'),
        ),
        total_definition_length: v.pipe(
          v.number(),
          v.description('The total uncompressed definition length in bytes. Not base64 encoded.'),
        ),
        total_parts: v.pipe(
          v.number(),
          v.description('The total number of parts that will be uploaded. Must be greater than 0.'),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdVocabulary: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        vocabulary: v.pipe(
          v.array(v.string()),
          v.description('The model vocabulary, which must not be empty.'),
        ),
        merges: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The optional model merges if required by the tokenizer.'),
          ),
        ),
        scores: v.optional(
          v.pipe(
            v.array(v.number()),
            v.description('The optional vocabulary value scores if required by the tokenizer.'),
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdReset: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        wait_for_completion: v.optional(v.boolean(), true),
        delete_user_annotations: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevert: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        delete_intervening_results: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ model: MlTypesModelSnapshotSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlSetUpgradeMode: t.procedure
    .input(
      v.object({
        enabled: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdStart: t.procedure
    .input(v.object({ id: TypesIdSchema, timeout: v.optional(TypesDurationSchema, '20s') }))
    .output(
      v.object({
        acknowledged: v.boolean(),
        node: v.pipe(
          TypesNodeIdSchema,
          v.description(
            'The ID of the node that the job was started on. If the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.\nThe node ID of the node the job has been assigned to, or\nan empty string if it hasn\'t been assigned to a node. In\nserverless if the job has been assigned to run then the\nnode ID will be "serverless".',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdStart: t.procedure
    .input(
      v.object({
        datafeed_id: TypesIdSchema,
        end: v.optional(TypesDateTimeSchema),
        start: v.optional(TypesDateTimeSchema),
        timeout: v.optional(TypesDurationSchema, '20s'),
      }),
    )
    .output(
      v.object({
        node: v.pipe(
          TypesNodeIdsSchema,
          v.description(
            'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
          ),
        ),
        started: v.pipe(
          v.boolean(),
          v.description(
            'For a successful response, this value is always `true`. On failure, an exception is returned instead.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentStart: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        cache_size: v.optional(TypesByteSizeSchema),
        deployment_id: v.optional(v.string()),
        number_of_allocations: v.optional(v.number(), 1),
        priority: v.optional(MlTypesTrainingPrioritySchema),
        queue_capacity: v.optional(v.number(), 1024),
        threads_per_allocation: v.optional(v.number(), 1),
        timeout: v.optional(TypesDurationSchema, '20s'),
        wait_for: v.optional(MlTypesDeploymentAllocationStateSchema, 'started'),
        adaptive_allocations: v.optional(
          v.pipe(
            MlTypesAdaptiveAllocationsSettingsSchema,
            v.description(
              'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ assignment: MlTypesTrainedModelAssignmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdStop: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        force: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '20s'),
      }),
    )
    .output(v.object({ stopped: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdStop: t.procedure
    .input(
      v.object({
        datafeed_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        force: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '20s'),
        close_job: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ stopped: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentStop: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        allow_no_match: v.optional(v.boolean(), true),
        force: v.optional(v.boolean(), false),
        id: v.optional(
          v.pipe(
            TypesIdSchema,
            v.description('If provided, must be the same identifier as in the path.'),
          ),
        ),
      }),
    )
    .output(v.object({ stopped: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdUpdate: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
        model_memory_limit: v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
        max_num_threads: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
        ),
        allow_lazy_start: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        authorization: v.optional(MlTypesDataframeAnalyticsAuthorizationSchema),
        allow_lazy_start: v.boolean(),
        analysis: MlTypesDataframeAnalysisContainerSchema,
        analyzed_fields: v.optional(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
        create_time: v.number(),
        description: v.optional(v.string()),
        dest: MlTypesDataframeAnalyticsDestinationSchema,
        id: TypesIdSchema,
        max_num_threads: v.number(),
        model_memory_limit: v.string(),
        source: MlTypesDataframeAnalyticsSourceSchema,
        version: TypesVersionStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdUpdate: t.procedure
    .input(
      v.object({
        datafeed_id: TypesIdSchema,
        allow_no_indices: v.optional(v.boolean(), true),
        expand_wildcards: v.optional(TypesExpandWildcardsSchema, 'open'),
        ignore_throttled: v.optional(v.boolean(), true),
        ignore_unavailable: v.optional(v.boolean(), false),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), TypesAggregationsAggregationContainerSchema),
            v.description(
              'If set, the datafeed performs aggregation searches. Support for aggregations is limited and should be used only\nwith low cardinality data.',
            ),
          ),
        ),
        chunking_config: v.optional(
          v.pipe(
            MlTypesChunkingConfigSchema,
            v.description(
              'Datafeeds might search over long time periods, for several months or years. This search is split into time\nchunks in order to ensure the load on Elasticsearch is managed. Chunking configuration controls how the size of\nthese time chunks are calculated; it is an advanced configuration option.',
            ),
          ),
        ),
        delayed_data_check_config: v.optional(
          v.pipe(
            MlTypesDelayedDataCheckConfigSchema,
            v.description(
              'Specifies whether the datafeed checks for missing data and the size of the window. The datafeed can optionally\nsearch over indices that have already been read in an effort to determine whether any data has subsequently been\nadded to the index. If missing data is found, it is a good indication that the `query_delay` is set too low and\nthe data is being indexed after the datafeed has passed that moment in time. This check runs only on real-time\ndatafeeds.',
            ),
          ),
        ),
        frequency: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is\neither the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket\nspan. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are\nwritten then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value\nmust be divisible by the interval of the date histogram aggregation.',
            ),
          ),
        ),
        indices: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the machine\nlearning nodes must have the `remote_cluster_client` role.',
            ),
          ),
        ),
        indices_options: v.optional(
          v.pipe(
            TypesIndicesOptionsSchema,
            v.description('Specifies index expansion options that are used during search.'),
          ),
        ),
        job_id: v.optional(TypesIdSchema),
        max_empty_searches: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
            ),
          ),
        ),
        max_consecutive_extraction_failures: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
            ),
          ),
        ),
        query: v.pipe(
          v.optional(TypesQueryDslQueryContainerSchema, '{"match_all": {"boost": 1}}'),
          v.description(
            'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch. Note that if you change the query, the analyzed data is also\nchanged. Therefore, the time required to learn might be long and the understandability of the results is\nunpredictable. If you want to make significant changes to the source data, it is recommended that you\nclone the job and datafeed and make the amendments in the clone. Let both run in parallel and close one\nwhen you are satisfied with the results of the job.',
          ),
        ),
        query_delay: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
            ),
          ),
        ),
        runtime_mappings: v.optional(
          v.pipe(
            TypesMappingRuntimeFieldsSchema,
            v.description('Specifies runtime fields for the datafeed search.'),
          ),
        ),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), TypesScriptFieldSchema),
            v.description(
              'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
            ),
          ),
        ),
        scroll_size: v.pipe(
          v.optional(v.number(), 1000),
          v.description(
            'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        authorization: v.optional(MlTypesDatafeedAuthorizationSchema),
        aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
        chunking_config: MlTypesChunkingConfigSchema,
        delayed_data_check_config: v.optional(MlTypesDelayedDataCheckConfigSchema),
        datafeed_id: TypesIdSchema,
        frequency: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket span. For example: `150s`. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value must be divisible by the interval of the date histogram aggregation.',
            ),
          ),
        ),
        indices: v.array(v.string()),
        indices_options: v.optional(TypesIndicesOptionsSchema),
        job_id: TypesIdSchema,
        max_empty_searches: v.optional(v.number()),
        max_consecutive_extraction_failures: v.optional(v.number()),
        query: TypesQueryDslQueryContainerSchema,
        query_delay: TypesDurationSchema,
        runtime_mappings: v.optional(TypesMappingRuntimeFieldsSchema),
        script_fields: v.optional(v.record(v.string(), TypesScriptFieldSchema)),
        scroll_size: v.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlFiltersFilterIdUpdate: t.procedure
    .input(
      v.object({
        filter_id: TypesIdSchema,
        add_items: v.optional(
          v.pipe(v.array(v.string()), v.description('The items to add to the filter.')),
        ),
        description: v.optional(v.pipe(v.string(), v.description('A description for the filter.'))),
        remove_items: v.optional(
          v.pipe(v.array(v.string()), v.description('The items to remove from the filter.')),
        ),
      }),
    )
    .output(
      v.object({ description: v.string(), filter_id: TypesIdSchema, items: v.array(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdUpdate: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        allow_lazy_open: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Advanced configuration option. Specifies whether this job can open when\nthere is insufficient machine learning node capacity for it to be\nimmediately assigned to a node. If `false` and a machine learning node\nwith capacity to run the job cannot immediately be found, the open\nanomaly detection jobs API returns an error. However, this is also\nsubject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this\noption is set to `true`, the open anomaly detection jobs API does not\nreturn an error and the job waits in the opening state until sufficient\nmachine learning node capacity is available.',
          ),
        ),
        analysis_limits: v.optional(MlTypesAnalysisMemoryLimitSchema),
        background_persist_interval: v.optional(
          v.pipe(
            TypesDurationSchema,
            v.description(
              'Advanced configuration option. The time between each periodic persistence\nof the model.\nThe default value is a randomized value between 3 to 4 hours, which\navoids all jobs persisting at exactly the same time. The smallest allowed\nvalue is 1 hour.\nFor very large models (several GB), persistence could take 10-20 minutes,\nso do not set the value too low.\nIf the job is open when you make the update, you must stop the datafeed,\nclose the job, then reopen the job and restart the datafeed for the\nchanges to take effect.',
            ),
          ),
        ),
        custom_settings: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description(
              'Advanced configuration option. Contains custom meta data about the job.\nFor example, it can contain custom URL information as shown in Adding\ncustom URLs to machine learning results.',
            ),
          ),
        ),
        categorization_filters: v.optional(v.array(v.string())),
        description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
        model_plot_config: v.optional(MlTypesModelPlotConfigSchema),
        model_prune_window: v.optional(TypesDurationSchema),
        daily_model_snapshot_retention_after_days: v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies a period of time (in days)\nafter which only the first snapshot per day is retained. This period is\nrelative to the timestamp of the most recent snapshot for this job. Valid\nvalues range from 0 to `model_snapshot_retention_days`. For jobs created\nbefore version 7.8.0, the default value matches\n`model_snapshot_retention_days`.',
          ),
        ),
        model_snapshot_retention_days: v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies the maximum period of time (in\ndays) that snapshots are retained. This period is relative to the\ntimestamp of the most recent snapshot for this job.',
          ),
        ),
        renormalization_window_days: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Advanced configuration option. The period over which adjustments to the\nscore are applied, as new data is seen.',
            ),
          ),
        ),
        results_retention_days: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Advanced configuration option. The period of time (in days) that results\nare retained. Age is calculated relative to the timestamp of the latest\nbucket result. If this property has a non-null value, once per day at\n00:30 (server time), results that are the specified number of days older\nthan the latest bucket result are deleted from Elasticsearch. The default\nvalue is null, which means all results are retained.',
            ),
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of job groups. A job can belong to no groups or many.'),
          ),
        ),
        detectors: v.optional(
          v.pipe(
            v.union([MlTypesDetectorUpdateSchema, v.array(MlTypesDetectorUpdateSchema)]),
            v.description('A detector update object or an array of detector update objects.'),
          ),
        ),
        per_partition_categorization: v.optional(
          v.pipe(
            MlTypesPerPartitionCategorizationSchema,
            v.description(
              'Settings related to how categorization interacts with partition fields.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        allow_lazy_open: v.boolean(),
        analysis_config: MlTypesAnalysisConfigReadSchema,
        analysis_limits: MlTypesAnalysisLimitsSchema,
        background_persist_interval: v.optional(TypesDurationSchema),
        create_time: TypesEpochTimeUnitMillisSchema,
        finished_time: v.optional(TypesEpochTimeUnitMillisSchema),
        custom_settings: v.optional(v.record(v.string(), v.string())),
        daily_model_snapshot_retention_after_days: v.number(),
        data_description: MlTypesDataDescriptionSchema,
        datafeed_config: v.optional(MlTypesDatafeedSchema),
        description: v.optional(v.string()),
        groups: v.optional(v.array(v.string())),
        job_id: TypesIdSchema,
        job_type: v.string(),
        job_version: TypesVersionStringSchema,
        model_plot_config: v.optional(MlTypesModelPlotConfigSchema),
        model_snapshot_id: v.optional(TypesIdSchema),
        model_snapshot_retention_days: v.number(),
        renormalization_window_days: v.optional(v.number()),
        results_index_name: TypesIndexNameSchema,
        results_retention_days: v.optional(v.number()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdate: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the model snapshot.')),
        ),
        retain: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
          ),
        ),
      }),
    )
    .output(v.object({ acknowledged: v.boolean(), model: MlTypesModelSnapshotSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentUpdate: t.procedure
    .input(
      v.object({
        model_id: TypesIdSchema,
        number_of_allocations: v.optional(v.number(), 1),
        adaptive_allocations: v.optional(
          v.pipe(
            MlTypesAdaptiveAllocationsSettingsSchema,
            v.description(
              'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ assignment: MlTypesTrainedModelAssignmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgrade: t.procedure
    .input(
      v.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        wait_for_completion: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30m'),
      }),
    )
    .output(
      v.object({
        node: v.pipe(
          TypesNodeIdSchema,
          v.description(
            'The ID of the node that the upgrade task was started on if it is still running. In serverless this will be the "serverless".',
          ),
        ),
        completed: v.pipe(
          v.boolean(),
          v.description(
            'When true, this means the task is complete. When false, it is still running.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
