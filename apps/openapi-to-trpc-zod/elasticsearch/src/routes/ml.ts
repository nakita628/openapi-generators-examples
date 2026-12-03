import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ model_id: TypesIdSchema }))
    .output(z.object({ cleared: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdClose: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30m').exactOptional(),
      }),
    )
    .output(z.object({ closed: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendarsCalendarId: t.procedure
    .input(
      z.object({
        calendar_id: TypesIdSchema,
        from: z.number().default(0).exactOptional(),
        size: z.number().default(10000).exactOptional(),
        page: MlTypesPageSchema.meta({
          description: 'This object is supported only when you omit the calendar identifier.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ calendars: z.array(MlGetCalendarsCalendarSchema), count: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlCalendarsCalendarId: t.procedure
    .input(
      z.object({
        calendar_id: TypesIdSchema,
        job_ids: z
          .array(TypesIdSchema)
          .meta({ description: 'An array of anomaly detection job identifiers.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the calendar.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        calendar_id: TypesIdSchema.meta({
          description: 'A string that uniquely identifies a calendar.',
        }),
        description: z
          .string()
          .meta({ description: 'A description of the calendar.' })
          .exactOptional(),
        job_ids: TypesIdsSchema.meta({
          description: 'A list of anomaly detection job identifiers or group names.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendarsCalendarId: t.procedure
    .input(
      z.object({
        calendar_id: TypesIdSchema,
        from: z.number().default(0).exactOptional(),
        size: z.number().default(10000).exactOptional(),
        page: MlTypesPageSchema.meta({
          description: 'This object is supported only when you omit the calendar identifier.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ calendars: z.array(MlGetCalendarsCalendarSchema), count: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarId: t.procedure
    .input(z.object({ calendar_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarIdEventsEventId: t.procedure
    .input(z.object({ calendar_id: TypesIdSchema, event_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlCalendarsCalendarIdJobsJobId: t.procedure
    .input(z.object({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }))
    .output(
      z.object({
        calendar_id: TypesIdSchema.meta({
          description: 'A string that uniquely identifies a calendar.',
        }),
        description: z
          .string()
          .meta({ description: 'A description of the calendar.' })
          .exactOptional(),
        job_ids: TypesIdsSchema.meta({
          description: 'A list of anomaly detection job identifiers or group names.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarIdJobsJobId: t.procedure
    .input(z.object({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }))
    .output(
      z.object({
        calendar_id: TypesIdSchema.meta({
          description: 'A string that uniquely identifies a calendar.',
        }),
        description: z
          .string()
          .meta({ description: 'A description of the calendar.' })
          .exactOptional(),
        job_ids: TypesIdsSchema.meta({
          description: 'A list of anomaly detection job identifiers or group names.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        data_frame_analytics: z
          .array(MlTypesDataframeAnalyticsSummarySchema)
          .meta({
            description:
              'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlDataFrameAnalyticsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node. If\nset to `false` and a machine learning node with capacity to run the job\ncannot be immediately found, the API returns an error. If set to `true`,\nthe API does not return an error; the job waits in the `starting` state\nuntil sufficient machine learning node capacity is available. This\nbehavior is also affected by the cluster-wide\n`xpack.ml.max_lazy_ml_nodes` setting.',
          })
          .exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specifies `includes` and/or `excludes` patterns to select which fields\nwill be included in the analysis. The patterns specified in `excludes`\nare applied last, therefore `excludes` takes precedence. In other words,\nif the same field is specified in both `includes` and `excludes`, then\nthe field will not be included in the analysis. If `analyzed_fields` is\nnot set, only the relevant fields will be included. For example, all the\nnumeric fields for outlier detection.\nThe supported fields vary for each type of analysis. Outlier detection\nrequires numeric or `boolean` data to analyze. The algorithms don’t\nsupport missing values therefore fields that have data types other than\nnumeric or boolean are ignored. Documents where included fields contain\nmissing values, null values, or an array are also ignored. Therefore the\n`dest` index may contain documents that don’t have an outlier score.\nRegression supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the regression analysis.\nClassification supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the classification analysis.\nClassification analysis can be improved by mapping ordinal variable\nvalues to a single number. For example, in case of age ranges, you can\nmodel the values as `0-14 = 0`, `15-24 = 1`, `25-34 = 2`, and so on.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description: 'The destination configuration.',
        }),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        _meta: TypesMetadataSchema.exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description: 'The configuration of how to source the analysis data.',
        }),
        headers: TypesHttpHeadersSchema.exactOptional(),
        version: TypesVersionStringSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        authorization: MlTypesDataframeAnalyticsAuthorizationSchema.exactOptional(),
        allow_lazy_start: z.boolean(),
        analysis: MlTypesDataframeAnalysisContainerSchema,
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.exactOptional(),
        create_time: TypesEpochTimeUnitMillisSchema,
        description: z.string().exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema,
        id: TypesIdSchema,
        max_num_threads: z.number(),
        _meta: TypesMetadataSchema.exactOptional(),
        model_memory_limit: z.string(),
        source: MlTypesDataframeAnalyticsSourceSchema,
        version: TypesVersionStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDataFrameAnalyticsId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        force: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('1m').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedId: t.procedure
    .input(
      z.object({
        datafeed_id: TypesIdsSchema,
        allow_no_match: z.boolean().exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), datafeeds: z.array(MlTypesDatafeedSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlDatafeedsDatafeedId: t.procedure
    .input(
      z.object({
        datafeed_id: TypesIdSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description:
              'If set, the datafeed performs aggregation searches.\nSupport for aggregations is limited and should be used only with low cardinality data.',
          })
          .exactOptional(),
        chunking_config: MlTypesChunkingConfigSchema.meta({
          description:
            'Datafeeds might be required to search over long time periods, for several months or years.\nThis search is split into time chunks in order to ensure the load on Elasticsearch is managed.\nChunking configuration controls how the size of these time chunks are calculated;\nit is an advanced configuration option.',
        }).exactOptional(),
        delayed_data_check_config: MlTypesDelayedDataCheckConfigSchema.meta({
          description:
            'Specifies whether the datafeed checks for missing data and the size of the window.\nThe datafeed can optionally search over indices that have already been read in an effort to determine whether\nany data has subsequently been added to the index. If missing data is found, it is a good indication that the\n`query_delay` is set too low and the data is being indexed after the datafeed has passed that moment in time.\nThis check runs only on real-time datafeeds.',
        }).exactOptional(),
        frequency: TypesDurationSchema.meta({
          description:
            'The interval at which scheduled queries are made while the datafeed runs in real time.\nThe default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible\nfraction of the bucket span. When `frequency` is shorter than the bucket span, interim results for the last\n(partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses\naggregations, this value must be divisible by the interval of the date histogram aggregation.',
        }).exactOptional(),
        indices: TypesIndicesSchema.meta({
          description:
            'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the master\nnodes and the machine learning nodes must have the `remote_cluster_client` role.',
        }).exactOptional(),
        indices_options: TypesIndicesOptionsSchema.meta({
          description: 'Specifies index expansion options that are used during search',
        }).exactOptional(),
        job_id: TypesIdSchema.meta({
          description: 'Identifier for the anomaly detection job.',
        }).exactOptional(),
        max_empty_searches: z
          .number()
          .meta({
            description:
              'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
          })
          .exactOptional(),
        max_consecutive_extraction_failures: z
          .number()
          .meta({
            description:
              "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.default('{"match_all": {"boost": 1}}')
          .meta({
            description:
              'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch.',
          })
          .exactOptional(),
        query_delay: TypesDurationSchema.meta({
          description:
            'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description: 'Specifies runtime fields for the datafeed search.',
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description:
              'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
          })
          .exactOptional(),
        scroll_size: z
          .number()
          .default(1000)
          .meta({
            description:
              'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`, which is 10,000 by default.',
          })
          .exactOptional(),
        headers: TypesHttpHeadersSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        authorization: MlTypesDatafeedAuthorizationSchema.exactOptional(),
        chunking_config: MlTypesChunkingConfigSchema,
        delayed_data_check_config: MlTypesDelayedDataCheckConfigSchema.exactOptional(),
        datafeed_id: TypesIdSchema,
        frequency: TypesDurationSchema.exactOptional(),
        indices: z.array(z.string()),
        job_id: TypesIdSchema,
        indices_options: TypesIndicesOptionsSchema.exactOptional(),
        max_empty_searches: z.number().exactOptional(),
        max_consecutive_extraction_failures: z.number().exactOptional(),
        query: TypesQueryDslQueryContainerSchema,
        query_delay: TypesDurationSchema,
        runtime_mappings: TypesMappingRuntimeFieldsSchema.exactOptional(),
        script_fields: z.record(z.string(), TypesScriptFieldSchema).exactOptional(),
        scroll_size: z.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDatafeedsDatafeedId: t.procedure
    .input(z.object({ datafeed_id: TypesIdSchema, force: z.boolean().exactOptional() }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDeleteExpiredDataJobId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        requests_per_second: z.number().exactOptional(),
        timeout: TypesDurationSchema.default('8h').exactOptional(),
      }),
    )
    .output(z.object({ deleted: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDeleteExpiredData: t.procedure
    .input(
      z.object({
        requests_per_second: z.number().exactOptional(),
        timeout: TypesDurationSchema.default('8h').exactOptional(),
      }),
    )
    .output(z.object({ deleted: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlFiltersFilterId: t.procedure
    .input(
      z.object({
        filter_id: TypesIdsSchema,
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), filters: z.array(MlTypesFilterSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlFiltersFilterId: t.procedure
    .input(
      z.object({
        filter_id: TypesIdSchema,
        description: z
          .string()
          .meta({ description: 'A description of the filter.' })
          .exactOptional(),
        items: z
          .array(z.string())
          .meta({
            description:
              'The items of the filter. A wildcard `*` can be used at the beginning or the end of an item.\nUp to 10000 items are allowed in each filter.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ description: z.string(), filter_id: TypesIdSchema, items: z.array(z.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlFiltersFilterId: t.procedure
    .input(z.object({ filter_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdForecast: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        duration: TypesDurationSchema.default('1d').exactOptional(),
        expires_in: TypesDurationSchema.default('14d').exactOptional(),
        max_model_memory: z.string().default('20mb').exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean(), forecast_id: TypesIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdForecast: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        allow_no_forecasts: z.boolean().default(true).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdForecastForecastId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        forecast_id: TypesIdSchema,
        allow_no_forecasts: z.boolean().default(true).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobId: t.procedure
    .input(
      z.object({
        job_id: TypesIdsSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), jobs: z.array(MlTypesJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlAnomalyDetectorsJobId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        allow_lazy_open: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Advanced configuration option. Specifies whether this job can open when there is insufficient machine learning node capacity for it to be immediately assigned to a node. By default, if a machine learning node with capacity to run the job cannot immediately be found, the open anomaly detection jobs API returns an error. However, this is also subject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this option is set to true, the open anomaly detection jobs API does not return an error and the job waits in the opening state until sufficient machine learning node capacity is available.',
          })
          .exactOptional(),
        analysis_config: MlTypesAnalysisConfigSchema.meta({
          description:
            'Specifies how to analyze the data. After you create a job, you cannot change the analysis configuration; all the properties are informational.',
        }),
        analysis_limits: MlTypesAnalysisLimitsSchema.meta({
          description:
            'Limits can be applied for the resources required to hold the mathematical models in memory. These limits are approximate and can be set per job. They do not control the memory used by other processes, for example the Elasticsearch Java processes.',
        }).exactOptional(),
        background_persist_interval: TypesDurationSchema.meta({
          description:
            'Advanced configuration option. The time between each periodic persistence of the model. The default value is a randomized value between 3 to 4 hours, which avoids all jobs persisting at exactly the same time. The smallest allowed value is 1 hour. For very large models (several GB), persistence could take 10-20 minutes, so do not set the `background_persist_interval` value too low.',
        }).exactOptional(),
        custom_settings: MlTypesCustomSettingsSchema.meta({
          description: 'Advanced configuration option. Contains custom meta data about the job.',
        }).exactOptional(),
        daily_model_snapshot_retention_after_days: z
          .number()
          .default(1)
          .meta({
            description:
              'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies a period of time (in days) after which only the first snapshot per day is retained. This period is relative to the timestamp of the most recent snapshot for this job. Valid values range from 0 to `model_snapshot_retention_days`.',
          })
          .exactOptional(),
        data_description: MlTypesDataDescriptionSchema.meta({
          description:
            'Defines the format of the input data when you send data to the job by using the post data API. Note that when configure a datafeed, these properties are automatically set. When data is received via the post data API, it is not stored in Elasticsearch. Only the results for anomaly detection are retained.',
        }),
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description:
            'Defines a datafeed for the anomaly detection job. If Elasticsearch security features are enabled, your datafeed remembers which roles the user who created it had at the time of creation and runs the query using those same roles. If you provide secondary authorization headers, those credentials are used instead.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        groups: z
          .array(z.string())
          .meta({ description: 'A list of job groups. A job can belong to no groups or many.' })
          .exactOptional(),
        model_plot_config: MlTypesModelPlotConfigSchema.meta({
          description:
            'This advanced configuration option stores model information along with the results. It provides a more detailed view into anomaly detection. If you enable model plot it can add considerable overhead to the performance of the system; it is not feasible for jobs with many entities. Model plot provides a simplified and indicative view of the model and its bounds. It does not display complex features such as multivariate correlations or multimodal data. As such, anomalies may occasionally be reported which cannot be seen in the model plot. Model plot config can be configured when the job is created or updated later. It must be disabled if performance issues are experienced.',
        }).exactOptional(),
        model_snapshot_retention_days: z
          .number()
          .default(10)
          .meta({
            description:
              'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies the maximum period of time (in days) that snapshots are retained. This period is relative to the timestamp of the most recent snapshot for this job. By default, snapshots ten days older than the newest snapshot are deleted.',
          })
          .exactOptional(),
        renormalization_window_days: z
          .number()
          .meta({
            description:
              'Advanced configuration option. The period over which adjustments to the score are applied, as new data is seen. The default value is the longer of 30 days or 100 bucket spans.',
          })
          .exactOptional(),
        results_index_name: TypesIndexNameSchema.default('shared')
          .meta({
            description:
              'A text string that affects the name of the machine learning results index. By default, the job generates an index named `.ml-anomalies-shared`.',
          })
          .exactOptional(),
        results_retention_days: z
          .number()
          .meta({
            description:
              'Advanced configuration option. The period of time (in days) that results are retained. Age is calculated relative to the timestamp of the latest bucket result. If this property has a non-null value, once per day at 00:30 (server time), results that are the specified number of days older than the latest bucket result are deleted from Elasticsearch. The default value is null, which means all results are retained. Annotations generated by the system also count as results for retention purposes; they are deleted after the same number of days as results. Annotations added by users are retained forever.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        allow_lazy_open: z.boolean(),
        analysis_config: MlTypesAnalysisConfigReadSchema,
        analysis_limits: MlTypesAnalysisLimitsSchema,
        background_persist_interval: TypesDurationSchema.exactOptional(),
        create_time: TypesDateTimeSchema,
        custom_settings: MlTypesCustomSettingsSchema.exactOptional(),
        daily_model_snapshot_retention_after_days: z.number(),
        data_description: MlTypesDataDescriptionSchema,
        datafeed_config: MlTypesDatafeedSchema.exactOptional(),
        description: z.string().exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        job_id: TypesIdSchema,
        job_type: z.string(),
        job_version: z.string(),
        model_plot_config: MlTypesModelPlotConfigSchema.exactOptional(),
        model_snapshot_id: TypesIdSchema.exactOptional(),
        model_snapshot_retention_days: z.number(),
        renormalization_window_days: z.number().exactOptional(),
        results_index_name: z.string(),
        results_retention_days: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        force: z.boolean().default(false).exactOptional(),
        delete_user_annotations: z.boolean().default(false).exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), model_snapshots: z.array(MlTypesModelSnapshotSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), model_snapshots: z.array(MlTypesModelSnapshotSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(z.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsModelId: t.procedure
    .input(
      z.object({
        model_id: TypesIdsSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        decompress_definition: z.boolean().default(true).exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        include: MlTypesIncludeSchema.exactOptional(),
        size: z.number().default(100).exactOptional(),
        tags: z.xor([z.string(), z.array(z.string())]).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        trained_model_configs: z
          .array(MlTypesTrainedModelConfigSchema)
          .meta({
            description:
              'An array of trained model resources, which are sorted by the model_id value in ascending order.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelId: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        defer_definition_decompression: z.boolean().default(false).exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
        compressed_definition: z
          .string()
          .meta({
            description:
              'The compressed (GZipped and Base64 encoded) inference definition of the\nmodel. If compressed_definition is specified, then definition cannot be\nspecified.',
          })
          .exactOptional(),
        definition: MlPutTrainedModelDefinitionSchema.meta({
          description:
            'The inference definition for the model. If definition is specified, then\ncompressed_definition cannot be specified.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A human-readable description of the inference trained model.' })
          .exactOptional(),
        inference_config: MlTypesInferenceConfigCreateContainerSchema.meta({
          description:
            "The default configuration for inference. This can be either a regression\nor classification configuration. It must match the underlying\ndefinition.trained_model's target_type. For pre-packaged models such as\nELSER the config is not required.",
        }).exactOptional(),
        input: MlPutTrainedModelInputSchema.meta({
          description: 'The input field names for the model definition.',
        }).exactOptional(),
        metadata: z
          .object({})
          .meta({ description: 'An object map that contains metadata about the model.' })
          .exactOptional(),
        model_type: MlTypesTrainedModelTypeSchema.default('tree_ensemble')
          .meta({ description: 'The model type.' })
          .exactOptional(),
        model_size_bytes: z
          .number()
          .meta({
            description:
              'The estimated memory usage in bytes to keep the trained model in memory.\nThis property is supported only if defer_definition_decompression is true\nor the model definition is not supplied.',
          })
          .exactOptional(),
        platform_architecture: z
          .string()
          .meta({
            description:
              'The platform architecture (if applicable) of the trained mode. If the model\nonly works on one platform, because it is heavily optimized for a particular\nprocessor architecture and OS combination, then this field specifies which.\nThe format of the string must match the platform identifiers used by Elasticsearch,\nso one of, `linux-x86_64`, `linux-aarch64`, `darwin-aarch64`,\nor `windows-x86_64`. For portable models (those that work independent of processor\narchitecture or OS features), leave this field unset.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'An array of tags to organize the model.' })
          .exactOptional(),
        prefix_strings: MlTypesTrainedModelPrefixStringsSchema.meta({
          description: 'Optional prefix strings applied at inference',
        }).exactOptional(),
      }),
    )
    .output(MlTypesTrainedModelConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlTrainedModelsModelId: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        force: z.boolean().exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdModelAliasesModelAlias: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        model_alias: TypesNameSchema,
        reassign: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlTrainedModelsModelIdModelAliasesModelAlias: t.procedure
    .input(z.object({ model_id: TypesIdSchema, model_alias: TypesNameSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsEstimateModelMemory: t.procedure
    .input(
      z.object({
        analysis_config: MlTypesAnalysisConfigSchema.meta({
          description:
            'For a list of the properties that you can specify in the\n`analysis_config` component of the body of this API.',
        }).exactOptional(),
        max_bucket_cardinality: z
          .record(z.string(), z.number())
          .meta({
            description:
              'Estimates of the highest cardinality in a single bucket that is observed\nfor influencer fields over the time period that the job analyzes data.\nTo produce a good answer, values must be provided for all influencer\nfields. Providing values for fields that are not listed as `influencers`\nhas no effect on the estimation.',
          })
          .exactOptional(),
        overall_cardinality: z
          .record(z.string(), z.number())
          .meta({
            description:
              'Estimates of the cardinality that is observed for fields over the whole\ntime period that the job analyzes data. To produce a good answer, values\nmust be provided for fields referenced in the `by_field_name`,\n`over_field_name` and `partition_field_name` of any detectors. Providing\nvalues for other fields has no effect on the estimation. It can be\nomitted from the request if no detectors have a `by_field_name`,\n`over_field_name` or `partition_field_name`.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ model_memory_estimate: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameEvaluate: t.procedure
    .input(
      z.object({
        evaluation: MlTypesDataframeEvaluationContainerSchema.meta({
          description: 'Defines the type of evaluation you want to perform.',
        }),
        index: TypesIndexNameSchema.meta({
          description: 'Defines the `index` in which the evaluation will be performed.',
        }),
        query: TypesQueryDslQueryContainerSchema.meta({
          description: 'A query clause that retrieves a subset of data from the source index.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        classification: MlEvaluateDataFrameDataframeClassificationSummarySchema.meta({
          description:
            'Evaluation results for a classification analysis.\nIt outputs a prediction that identifies to which of the classes each document belongs.',
        }).exactOptional(),
        outlier_detection: MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema.meta({
          description:
            'Evaluation results for an outlier detection analysis.\nIt outputs the probability that each document is an outlier.',
        }).exactOptional(),
        regression: MlEvaluateDataFrameDataframeRegressionSummarySchema.meta({
          description:
            'Evaluation results for a regression analysis which outputs a prediction of values.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsExplain: t.procedure
    .input(
      z.object({
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description:
            'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description:
            'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        }).exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        }).exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        field_selection: z
          .array(MlTypesDataframeAnalyticsFieldSelectionSchema)
          .meta({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
        memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.meta({
          description:
            'An array of objects that explain selection for each field, sorted by the field names.',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsExplain: t.procedure
    .input(
      z.object({
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description:
            'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description:
            'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        }).exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        }).exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        field_selection: z
          .array(MlTypesDataframeAnalyticsFieldSelectionSchema)
          .meta({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
        memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.meta({
          description:
            'An array of objects that explain selection for each field, sorted by the field names.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdExplain: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description:
            'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description:
            'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        }).exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        }).exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        field_selection: z
          .array(MlTypesDataframeAnalyticsFieldSelectionSchema)
          .meta({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
        memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.meta({
          description:
            'An array of objects that explain selection for each field, sorted by the field names.',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdExplain: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        source: MlTypesDataframeAnalyticsSourceSchema.meta({
          description:
            'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
        }).exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema.meta({
          description:
            'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
        }).exactOptional(),
        analysis: MlTypesDataframeAnalysisContainerSchema.meta({
          description:
            'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
        }).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.meta({
          description:
            'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
        }).exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        field_selection: z
          .array(MlTypesDataframeAnalyticsFieldSelectionSchema)
          .meta({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
        memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.meta({
          description:
            'An array of objects that explain selection for each field, sorted by the field names.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdFlush: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        advance_time: TypesDateTimeSchema.exactOptional(),
        calc_interim: z.boolean().exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        skip_time: TypesDateTimeSchema.exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        flushed: z.boolean(),
        last_finalized_bucket_end: z
          .number()
          .meta({
            description:
              'Provides the timestamp (in milliseconds since the epoch) of the end of\nthe last bucket that was processed.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsBucketsTimestamp: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        timestamp: TypesDateTimeSchema,
        anomaly_score: z.number().default(0).exactOptional(),
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.default('-1').exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        expand: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.default('timestamp').exactOptional(),
        start: TypesDateTimeSchema.default('-1').exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ buckets: z.array(MlTypesBucketSummarySchema), count: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsBucketsTimestamp: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        timestamp: TypesDateTimeSchema,
        anomaly_score: z.number().default(0).exactOptional(),
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.default('-1').exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        expand: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.default('timestamp').exactOptional(),
        start: TypesDateTimeSchema.default('-1').exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ buckets: z.array(MlTypesBucketSummarySchema), count: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsBuckets: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        anomaly_score: z.number().default(0).exactOptional(),
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.default('-1').exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        expand: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.default('timestamp').exactOptional(),
        start: TypesDateTimeSchema.default('-1').exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ buckets: z.array(MlTypesBucketSummarySchema), count: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsBuckets: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        anomaly_score: z.number().default(0).exactOptional(),
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.default('-1').exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        expand: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.default('timestamp').exactOptional(),
        start: TypesDateTimeSchema.default('-1').exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ buckets: z.array(MlTypesBucketSummarySchema), count: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendarsCalendarIdEvents: t.procedure
    .input(
      z.object({
        calendar_id: TypesIdSchema,
        end: TypesDateTimeSchema.exactOptional(),
        from: z.number().default(0).exactOptional(),
        job_id: TypesIdSchema.exactOptional(),
        size: z.number().default(100).exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), events: z.array(MlTypesCalendarEventSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendarsCalendarIdEvents: t.procedure
    .input(
      z.object({
        calendar_id: TypesIdSchema,
        events: z
          .array(MlTypesCalendarEventSchema)
          .meta({
            description:
              'A list of one of more scheduled events. The event’s start and end times can be specified as integer milliseconds since the epoch or as a string in ISO 8601 format.',
          }),
      }),
    )
    .output(z.object({ events: z.array(MlTypesCalendarEventSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendars: t.procedure
    .input(
      z.object({
        from: z.number().default(0).exactOptional(),
        size: z.number().default(10000).exactOptional(),
        page: MlTypesPageSchema.meta({
          description: 'This object is supported only when you omit the calendar identifier.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ calendars: z.array(MlGetCalendarsCalendarSchema), count: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendars: t.procedure
    .input(
      z.object({
        from: z.number().default(0).exactOptional(),
        size: z.number().default(10000).exactOptional(),
        page: MlTypesPageSchema.meta({
          description: 'This object is supported only when you omit the calendar identifier.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ calendars: z.array(MlGetCalendarsCalendarSchema), count: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsCategoriesCategoryId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        category_id: TypesCategoryIdSchema,
        from: z.number().default(0).exactOptional(),
        partition_field_value: z.string().exactOptional(),
        size: z.number().default(100).exactOptional(),
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ categories: z.array(MlTypesCategorySchema), count: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsCategoriesCategoryId: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        category_id: TypesCategoryIdSchema,
        from: z.number().default(0).exactOptional(),
        partition_field_value: z.string().exactOptional(),
        size: z.number().default(100).exactOptional(),
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ categories: z.array(MlTypesCategorySchema), count: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsCategories: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        from: z.number().default(0).exactOptional(),
        partition_field_value: z.string().exactOptional(),
        size: z.number().default(100).exactOptional(),
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ categories: z.array(MlTypesCategorySchema), count: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsCategories: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        from: z.number().default(0).exactOptional(),
        partition_field_value: z.string().exactOptional(),
        size: z.number().default(100).exactOptional(),
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ categories: z.array(MlTypesCategorySchema), count: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalytics: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        data_frame_analytics: z
          .array(MlTypesDataframeAnalyticsSummarySchema)
          .meta({
            description:
              'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsStats: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        verbose: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        data_frame_analytics: z
          .array(MlTypesDataframeAnalyticsSchema)
          .meta({
            description:
              'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdStats: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        verbose: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        data_frame_analytics: z
          .array(MlTypesDataframeAnalyticsSchema)
          .meta({
            description:
              'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedIdStats: t.procedure
    .input(z.object({ datafeed_id: TypesIdsSchema, allow_no_match: z.boolean().exactOptional() }))
    .output(z.object({ count: z.number(), datafeeds: z.array(MlTypesDatafeedStatsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsStats: t.procedure
    .input(z.object({ allow_no_match: z.boolean().exactOptional() }))
    .output(z.object({ count: z.number(), datafeeds: z.array(MlTypesDatafeedStatsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeeds: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), datafeeds: z.array(MlTypesDatafeedSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlFilters: t.procedure
    .input(
      z.object({
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), filters: z.array(MlTypesFilterSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsInfluencers: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.default('-1').exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        influencer_score: z.number().default(0).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: TypesDateTimeSchema.default('-1').exactOptional(),
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        influencers: z
          .array(MlTypesInfluencerSchema)
          .meta({ description: 'Array of influencer objects' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsInfluencers: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.default('-1').exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        influencer_score: z.number().default(0).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: TypesDateTimeSchema.default('-1').exactOptional(),
        page: MlTypesPageSchema.meta({
          description:
            'Configures pagination.\nThis parameter has the `from` and `size` properties.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        influencers: z
          .array(MlTypesInfluencerSchema)
          .meta({ description: 'Array of influencer objects' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsStats: t.procedure
    .input(z.object({ allow_no_match: z.boolean().default(true).exactOptional() }))
    .output(z.object({ count: z.number(), jobs: z.array(MlTypesJobStatsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdStats: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), jobs: z.array(MlTypesJobStatsSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectors: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), jobs: z.array(MlTypesJobSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlMemoryStats: t.procedure
    .input(
      z.object({
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        nodes: z.record(z.string(), MlGetMemoryStatsMemorySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlMemoryNodeIdStats: t.procedure
    .input(
      z.object({
        node_id: TypesIdSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        _nodes: TypesNodeStatisticsSchema,
        cluster_name: TypesNameSchema,
        nodes: z.record(z.string(), MlGetMemoryStatsMemorySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStats: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        allow_no_match: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        model_snapshot_upgrades: z.array(MlTypesModelSnapshotUpgradeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshots: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), model_snapshots: z.array(MlTypesModelSnapshotSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshots: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), model_snapshots: z.array(MlTypesModelSnapshotSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsOverallBuckets: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        bucket_span: TypesDurationSchema.exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        overall_score: z.number().exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
        top_n: z.number().default(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        overall_buckets: z
          .array(MlTypesOverallBucketSchema)
          .meta({ description: 'Array of overall bucket objects' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsOverallBuckets: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        bucket_span: TypesDurationSchema.exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        overall_score: z.number().exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
        top_n: z.number().default(1).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        overall_buckets: z
          .array(MlTypesOverallBucketSchema)
          .meta({ description: 'Array of overall bucket objects' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsRecords: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.default('-1').exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        record_score: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.default('record_score').exactOptional(),
        start: TypesDateTimeSchema.default('-1').exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), records: z.array(MlTypesAnomalySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsRecords: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        desc: z.boolean().default(false).exactOptional(),
        end: TypesDateTimeSchema.default('-1').exactOptional(),
        exclude_interim: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        record_score: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        sort: TypesFieldSchema.default('record_score').exactOptional(),
        start: TypesDateTimeSchema.default('-1').exactOptional(),
        page: MlTypesPageSchema.exactOptional(),
      }),
    )
    .output(z.object({ count: z.number(), records: z.array(MlTypesAnomalySchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModels: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        decompress_definition: z.boolean().default(true).exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        include: MlTypesIncludeSchema.exactOptional(),
        size: z.number().default(100).exactOptional(),
        tags: z.xor([z.string(), z.array(z.string())]).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        trained_model_configs: z
          .array(MlTypesTrainedModelConfigSchema)
          .meta({
            description:
              'An array of trained model resources, which are sorted by the model_id value in ascending order.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsModelIdStats: t.procedure
    .input(
      z.object({
        model_id: TypesIdsSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .number()
          .meta({
            description:
              'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
          }),
        trained_model_stats: z
          .array(MlTypesTrainedModelStatsSchema)
          .meta({
            description:
              'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsStats: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .number()
          .meta({
            description:
              'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
          }),
        trained_model_stats: z
          .array(MlTypesTrainedModelStatsSchema)
          .meta({
            description:
              'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdInfer: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('10s').exactOptional(),
        docs: z
          .array(z.record(z.string(), z.object({})))
          .meta({
            description:
              'An array of objects to pass to the model for inference. The objects should contain a fields matching your\nconfigured trained model input. Typically, for NLP models, the field name is `text_field`.\nCurrently, for NLP models, only a single value is allowed.',
          }),
        inference_config: MlTypesInferenceConfigUpdateContainerSchema.meta({
          description: 'The inference configuration updates to apply on the API call',
        }).exactOptional(),
      }),
    )
    .output(z.object({ inference_results: z.array(MlTypesInferenceResponseResultSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlInfo: t.procedure
    .output(
      z.object({
        defaults: MlInfoDefaultsSchema,
        limits: MlInfoLimitsSchema,
        upgrade_mode: z.boolean(),
        native_code: MlInfoNativeCodeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdOpen: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30m').exactOptional(),
      }),
    )
    .output(
      z.object({
        opened: z.boolean(),
        node: TypesNodeIdSchema.meta({
          description:
            'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdData: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        reset_end: TypesDateTimeSchema.exactOptional(),
        reset_start: TypesDateTimeSchema.exactOptional(),
        body: z.array(z.object({})),
      }),
    )
    .output(
      z.object({
        job_id: TypesIdSchema,
        processed_record_count: z.number(),
        processed_field_count: z.number(),
        input_bytes: z.number(),
        input_field_count: z.number(),
        invalid_date_count: z.number(),
        missing_field_count: z.number(),
        out_of_order_timestamp_count: z.number(),
        empty_bucket_count: z.number(),
        sparse_bucket_count: z.number(),
        bucket_count: z.number(),
        earliest_record_timestamp: TypesEpochTimeUnitMillisSchema.exactOptional(),
        latest_record_timestamp: TypesEpochTimeUnitMillisSchema.exactOptional(),
        last_data_time: TypesEpochTimeUnitMillisSchema.exactOptional(),
        latest_empty_bucket_timestamp: TypesEpochTimeUnitMillisSchema.exactOptional(),
        latest_sparse_bucket_timestamp: TypesEpochTimeUnitMillisSchema.exactOptional(),
        input_record_count: z.number(),
        log_time: TypesEpochTimeUnitMillisSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsPreview: t.procedure
    .input(
      z.object({
        config: MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.meta({
          description:
            'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        feature_values: z
          .array(z.record(z.string(), z.string()))
          .meta({
            description:
              'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsPreview: t.procedure
    .input(
      z.object({
        config: MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.meta({
          description:
            'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        feature_values: z
          .array(z.record(z.string(), z.string()))
          .meta({
            description:
              'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdPreview: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        config: MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.meta({
          description:
            'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        feature_values: z
          .array(z.record(z.string(), z.string()))
          .meta({
            description:
              'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdPreview: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        config: MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.meta({
          description:
            'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        feature_values: z
          .array(z.record(z.string(), z.string()))
          .meta({
            description:
              'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedIdPreview: t.procedure
    .input(
      z.object({
        datafeed_id: TypesIdSchema,
        start: TypesDateTimeSchema.exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description: 'The datafeed definition to preview.',
        }).exactOptional(),
        job_config: MlTypesJobConfigSchema.meta({
          description:
            'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        }).exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdPreview: t.procedure
    .input(
      z.object({
        datafeed_id: TypesIdSchema,
        start: TypesDateTimeSchema.exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description: 'The datafeed definition to preview.',
        }).exactOptional(),
        job_config: MlTypesJobConfigSchema.meta({
          description:
            'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        }).exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsPreview: t.procedure
    .input(
      z.object({
        start: TypesDateTimeSchema.exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description: 'The datafeed definition to preview.',
        }).exactOptional(),
        job_config: MlTypesJobConfigSchema.meta({
          description:
            'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        }).exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsPreview: t.procedure
    .input(
      z.object({
        start: TypesDateTimeSchema.exactOptional(),
        end: TypesDateTimeSchema.exactOptional(),
        datafeed_config: MlTypesDatafeedConfigSchema.meta({
          description: 'The datafeed definition to preview.',
        }).exactOptional(),
        job_config: MlTypesJobConfigSchema.meta({
          description:
            'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
        }).exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdDefinitionPart: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        part: z.number(),
        definition: z
          .string()
          .meta({
            description: 'The definition part for the model. Must be a base64 encoded string.',
          }),
        total_definition_length: z
          .number()
          .meta({
            description: 'The total uncompressed definition length in bytes. Not base64 encoded.',
          }),
        total_parts: z
          .number()
          .meta({
            description: 'The total number of parts that will be uploaded. Must be greater than 0.',
          }),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdVocabulary: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        vocabulary: z
          .array(z.string())
          .meta({ description: 'The model vocabulary, which must not be empty.' }),
        merges: z
          .array(z.string())
          .meta({ description: 'The optional model merges if required by the tokenizer.' })
          .exactOptional(),
        scores: z
          .array(z.number())
          .meta({
            description: 'The optional vocabulary value scores if required by the tokenizer.',
          })
          .exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdReset: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        wait_for_completion: z.boolean().default(true).exactOptional(),
        delete_user_annotations: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevert: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        delete_intervening_results: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ model: MlTypesModelSnapshotSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlSetUpgradeMode: t.procedure
    .input(
      z.object({
        enabled: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdStart: t.procedure
    .input(
      z.object({ id: TypesIdSchema, timeout: TypesDurationSchema.default('20s').exactOptional() }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        node: TypesNodeIdSchema.meta({
          description:
            'The ID of the node that the job was started on. If the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.\nThe node ID of the node the job has been assigned to, or\nan empty string if it hasn\'t been assigned to a node. In\nserverless if the job has been assigned to run then the\nnode ID will be "serverless".',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdStart: t.procedure
    .input(
      z.object({
        datafeed_id: TypesIdSchema,
        end: TypesDateTimeSchema.exactOptional(),
        start: TypesDateTimeSchema.exactOptional(),
        timeout: TypesDurationSchema.default('20s').exactOptional(),
      }),
    )
    .output(
      z.object({
        node: TypesNodeIdsSchema.meta({
          description:
            'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
        }),
        started: z
          .boolean()
          .meta({
            description:
              'For a successful response, this value is always `true`. On failure, an exception is returned instead.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentStart: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        cache_size: TypesByteSizeSchema.exactOptional(),
        deployment_id: z.string().exactOptional(),
        number_of_allocations: z.number().default(1).exactOptional(),
        priority: MlTypesTrainingPrioritySchema.exactOptional(),
        queue_capacity: z.number().default(1024).exactOptional(),
        threads_per_allocation: z.number().default(1).exactOptional(),
        timeout: TypesDurationSchema.default('20s').exactOptional(),
        wait_for: MlTypesDeploymentAllocationStateSchema.default('started').exactOptional(),
        adaptive_allocations: MlTypesAdaptiveAllocationsSettingsSchema.meta({
          description:
            'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ assignment: MlTypesTrainedModelAssignmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdStop: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('20s').exactOptional(),
      }),
    )
    .output(z.object({ stopped: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdStop: t.procedure
    .input(
      z.object({
        datafeed_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('20s').exactOptional(),
        close_job: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ stopped: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentStop: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
        id: TypesIdSchema.meta({
          description: 'If provided, must be the same identifier as in the path.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ stopped: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdUpdate: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_memory_limit: z
          .string()
          .default('1gb')
          .meta({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          })
          .exactOptional(),
        max_num_threads: z
          .number()
          .default(1)
          .meta({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          })
          .exactOptional(),
        allow_lazy_start: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        authorization: MlTypesDataframeAnalyticsAuthorizationSchema.exactOptional(),
        allow_lazy_start: z.boolean(),
        analysis: MlTypesDataframeAnalysisContainerSchema,
        analyzed_fields: MlTypesDataframeAnalysisAnalyzedFieldsSchema.exactOptional(),
        create_time: z.number(),
        description: z.string().exactOptional(),
        dest: MlTypesDataframeAnalyticsDestinationSchema,
        id: TypesIdSchema,
        max_num_threads: z.number(),
        model_memory_limit: z.string(),
        source: MlTypesDataframeAnalyticsSourceSchema,
        version: TypesVersionStringSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdUpdate: t.procedure
    .input(
      z.object({
        datafeed_id: TypesIdSchema,
        allow_no_indices: z.boolean().default(true).exactOptional(),
        expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
        ignore_throttled: z.boolean().default(true).exactOptional(),
        ignore_unavailable: z.boolean().default(false).exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .meta({
            description:
              'If set, the datafeed performs aggregation searches. Support for aggregations is limited and should be used only\nwith low cardinality data.',
          })
          .exactOptional(),
        chunking_config: MlTypesChunkingConfigSchema.meta({
          description:
            'Datafeeds might search over long time periods, for several months or years. This search is split into time\nchunks in order to ensure the load on Elasticsearch is managed. Chunking configuration controls how the size of\nthese time chunks are calculated; it is an advanced configuration option.',
        }).exactOptional(),
        delayed_data_check_config: MlTypesDelayedDataCheckConfigSchema.meta({
          description:
            'Specifies whether the datafeed checks for missing data and the size of the window. The datafeed can optionally\nsearch over indices that have already been read in an effort to determine whether any data has subsequently been\nadded to the index. If missing data is found, it is a good indication that the `query_delay` is set too low and\nthe data is being indexed after the datafeed has passed that moment in time. This check runs only on real-time\ndatafeeds.',
        }).exactOptional(),
        frequency: TypesDurationSchema.meta({
          description:
            'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is\neither the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket\nspan. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are\nwritten then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value\nmust be divisible by the interval of the date histogram aggregation.',
        }).exactOptional(),
        indices: z
          .array(z.string())
          .meta({
            description:
              'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the machine\nlearning nodes must have the `remote_cluster_client` role.',
          })
          .exactOptional(),
        indices_options: TypesIndicesOptionsSchema.meta({
          description: 'Specifies index expansion options that are used during search.',
        }).exactOptional(),
        job_id: TypesIdSchema.exactOptional(),
        max_empty_searches: z
          .number()
          .meta({
            description:
              'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
          })
          .exactOptional(),
        max_consecutive_extraction_failures: z
          .number()
          .meta({
            description:
              "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
          })
          .exactOptional(),
        query: TypesQueryDslQueryContainerSchema.default('{"match_all": {"boost": 1}}')
          .meta({
            description:
              'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch. Note that if you change the query, the analyzed data is also\nchanged. Therefore, the time required to learn might be long and the understandability of the results is\nunpredictable. If you want to make significant changes to the source data, it is recommended that you\nclone the job and datafeed and make the amendments in the clone. Let both run in parallel and close one\nwhen you are satisfied with the results of the job.',
          })
          .exactOptional(),
        query_delay: TypesDurationSchema.meta({
          description:
            'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
        }).exactOptional(),
        runtime_mappings: TypesMappingRuntimeFieldsSchema.meta({
          description: 'Specifies runtime fields for the datafeed search.',
        }).exactOptional(),
        script_fields: z
          .record(z.string(), TypesScriptFieldSchema)
          .meta({
            description:
              'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
          })
          .exactOptional(),
        scroll_size: z
          .number()
          .default(1000)
          .meta({
            description:
              'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        authorization: MlTypesDatafeedAuthorizationSchema.exactOptional(),
        aggregations: z
          .record(z.string(), TypesAggregationsAggregationContainerSchema)
          .exactOptional(),
        chunking_config: MlTypesChunkingConfigSchema,
        delayed_data_check_config: MlTypesDelayedDataCheckConfigSchema.exactOptional(),
        datafeed_id: TypesIdSchema,
        frequency: TypesDurationSchema.meta({
          description:
            'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket span. For example: `150s`. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value must be divisible by the interval of the date histogram aggregation.',
        }).exactOptional(),
        indices: z.array(z.string()),
        indices_options: TypesIndicesOptionsSchema.exactOptional(),
        job_id: TypesIdSchema,
        max_empty_searches: z.number().exactOptional(),
        max_consecutive_extraction_failures: z.number().exactOptional(),
        query: TypesQueryDslQueryContainerSchema,
        query_delay: TypesDurationSchema,
        runtime_mappings: TypesMappingRuntimeFieldsSchema.exactOptional(),
        script_fields: z.record(z.string(), TypesScriptFieldSchema).exactOptional(),
        scroll_size: z.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlFiltersFilterIdUpdate: t.procedure
    .input(
      z.object({
        filter_id: TypesIdSchema,
        add_items: z
          .array(z.string())
          .meta({ description: 'The items to add to the filter.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description for the filter.' })
          .exactOptional(),
        remove_items: z
          .array(z.string())
          .meta({ description: 'The items to remove from the filter.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ description: z.string(), filter_id: TypesIdSchema, items: z.array(z.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdUpdate: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        allow_lazy_open: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Advanced configuration option. Specifies whether this job can open when\nthere is insufficient machine learning node capacity for it to be\nimmediately assigned to a node. If `false` and a machine learning node\nwith capacity to run the job cannot immediately be found, the open\nanomaly detection jobs API returns an error. However, this is also\nsubject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this\noption is set to `true`, the open anomaly detection jobs API does not\nreturn an error and the job waits in the opening state until sufficient\nmachine learning node capacity is available.',
          })
          .exactOptional(),
        analysis_limits: MlTypesAnalysisMemoryLimitSchema.exactOptional(),
        background_persist_interval: TypesDurationSchema.meta({
          description:
            'Advanced configuration option. The time between each periodic persistence\nof the model.\nThe default value is a randomized value between 3 to 4 hours, which\navoids all jobs persisting at exactly the same time. The smallest allowed\nvalue is 1 hour.\nFor very large models (several GB), persistence could take 10-20 minutes,\nso do not set the value too low.\nIf the job is open when you make the update, you must stop the datafeed,\nclose the job, then reopen the job and restart the datafeed for the\nchanges to take effect.',
        }).exactOptional(),
        custom_settings: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Advanced configuration option. Contains custom meta data about the job.\nFor example, it can contain custom URL information as shown in Adding\ncustom URLs to machine learning results.',
          })
          .exactOptional(),
        categorization_filters: z.array(z.string()).exactOptional(),
        description: z.string().meta({ description: 'A description of the job.' }).exactOptional(),
        model_plot_config: MlTypesModelPlotConfigSchema.exactOptional(),
        model_prune_window: TypesDurationSchema.exactOptional(),
        daily_model_snapshot_retention_after_days: z
          .number()
          .default(1)
          .meta({
            description:
              'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies a period of time (in days)\nafter which only the first snapshot per day is retained. This period is\nrelative to the timestamp of the most recent snapshot for this job. Valid\nvalues range from 0 to `model_snapshot_retention_days`. For jobs created\nbefore version 7.8.0, the default value matches\n`model_snapshot_retention_days`.',
          })
          .exactOptional(),
        model_snapshot_retention_days: z
          .number()
          .default(10)
          .meta({
            description:
              'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies the maximum period of time (in\ndays) that snapshots are retained. This period is relative to the\ntimestamp of the most recent snapshot for this job.',
          })
          .exactOptional(),
        renormalization_window_days: z
          .number()
          .meta({
            description:
              'Advanced configuration option. The period over which adjustments to the\nscore are applied, as new data is seen.',
          })
          .exactOptional(),
        results_retention_days: z
          .number()
          .meta({
            description:
              'Advanced configuration option. The period of time (in days) that results\nare retained. Age is calculated relative to the timestamp of the latest\nbucket result. If this property has a non-null value, once per day at\n00:30 (server time), results that are the specified number of days older\nthan the latest bucket result are deleted from Elasticsearch. The default\nvalue is null, which means all results are retained.',
          })
          .exactOptional(),
        groups: z
          .array(z.string())
          .meta({ description: 'A list of job groups. A job can belong to no groups or many.' })
          .exactOptional(),
        detectors: z
          .xor([MlTypesDetectorUpdateSchema, z.array(MlTypesDetectorUpdateSchema)])
          .meta({ description: 'A detector update object or an array of detector update objects.' })
          .exactOptional(),
        per_partition_categorization: MlTypesPerPartitionCategorizationSchema.meta({
          description: 'Settings related to how categorization interacts with partition fields.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        allow_lazy_open: z.boolean(),
        analysis_config: MlTypesAnalysisConfigReadSchema,
        analysis_limits: MlTypesAnalysisLimitsSchema,
        background_persist_interval: TypesDurationSchema.exactOptional(),
        create_time: TypesEpochTimeUnitMillisSchema,
        finished_time: TypesEpochTimeUnitMillisSchema.exactOptional(),
        custom_settings: z.record(z.string(), z.string()).exactOptional(),
        daily_model_snapshot_retention_after_days: z.number(),
        data_description: MlTypesDataDescriptionSchema,
        datafeed_config: MlTypesDatafeedSchema.exactOptional(),
        description: z.string().exactOptional(),
        groups: z.array(z.string()).exactOptional(),
        job_id: TypesIdSchema,
        job_type: z.string(),
        job_version: TypesVersionStringSchema,
        model_plot_config: MlTypesModelPlotConfigSchema.exactOptional(),
        model_snapshot_id: TypesIdSchema.exactOptional(),
        model_snapshot_retention_days: z.number(),
        renormalization_window_days: z.number().exactOptional(),
        results_index_name: TypesIndexNameSchema,
        results_retention_days: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdate: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        description: z
          .string()
          .meta({ description: 'A description of the model snapshot.' })
          .exactOptional(),
        retain: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean(), model: MlTypesModelSnapshotSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentUpdate: t.procedure
    .input(
      z.object({
        model_id: TypesIdSchema,
        number_of_allocations: z.number().default(1).exactOptional(),
        adaptive_allocations: MlTypesAdaptiveAllocationsSettingsSchema.meta({
          description:
            'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
        }).exactOptional(),
      }),
    )
    .output(z.object({ assignment: MlTypesTrainedModelAssignmentSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgrade: t.procedure
    .input(
      z.object({
        job_id: TypesIdSchema,
        snapshot_id: TypesIdSchema,
        wait_for_completion: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30m').exactOptional(),
      }),
    )
    .output(
      z.object({
        node: TypesNodeIdSchema.meta({
          description:
            'The ID of the node that the upgrade task was started on if it is still running. In serverless this will be the "serverless".',
        }),
        completed: z
          .boolean()
          .meta({
            description:
              'When true, this means the task is complete. When false, it is still running.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
