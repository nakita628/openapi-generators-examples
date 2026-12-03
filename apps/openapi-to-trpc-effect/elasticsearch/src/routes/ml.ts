import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ model_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ cleared: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30m'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ closed: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendarsCalendarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar_id: TypesIdSchema,
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description: 'This object is supported only when you omit the calendar identifier.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendars: Schema.Array(MlGetCalendarsCalendarSchema),
          count: Schema.Number,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlCalendarsCalendarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar_id: TypesIdSchema,
          job_ids: Schema.optionalKey(
            Schema.Array(TypesIdSchema).annotate({
              description: 'An array of anomaly detection job identifiers.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the calendar.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar_id: TypesIdSchema.annotate({
            description: 'A string that uniquely identifies a calendar.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the calendar.' }),
          ),
          job_ids: TypesIdsSchema.annotate({
            description: 'A list of anomaly detection job identifiers or group names.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendarsCalendarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar_id: TypesIdSchema,
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description: 'This object is supported only when you omit the calendar identifier.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendars: Schema.Array(MlGetCalendarsCalendarSchema),
          count: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ calendar_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarIdEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar_id: TypesIdSchema, event_id: TypesIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlCalendarsCalendarIdJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar_id: TypesIdSchema.annotate({
            description: 'A string that uniquely identifies a calendar.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the calendar.' }),
          ),
          job_ids: TypesIdsSchema.annotate({
            description: 'A list of anomaly detection job identifiers or group names.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlCalendarsCalendarIdJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar_id: TypesIdSchema.annotate({
            description: 'A string that uniquely identifies a calendar.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the calendar.' }),
          ),
          job_ids: TypesIdsSchema.annotate({
            description: 'A list of anomaly detection job identifiers or group names.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          data_frame_analytics: Schema.Array(MlTypesDataframeAnalyticsSummarySchema).annotate({
            description:
              'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlDataFrameAnalyticsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          allow_lazy_start: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node. If\nset to `false` and a machine learning node with capacity to run the job\ncannot be immediately found, the API returns an error. If set to `true`,\nthe API does not return an error; the job waits in the `starting` state\nuntil sufficient machine learning node capacity is available. This\nbehavior is also affected by the cluster-wide\n`xpack.ml.max_lazy_ml_nodes` setting.',
          }),
          analysis: MlTypesDataframeAnalysisContainerSchema.annotate({
            description:
              'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
          }),
          analyzed_fields: Schema.optionalKey(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema.annotate({
              description:
                'Specifies `includes` and/or `excludes` patterns to select which fields\nwill be included in the analysis. The patterns specified in `excludes`\nare applied last, therefore `excludes` takes precedence. In other words,\nif the same field is specified in both `includes` and `excludes`, then\nthe field will not be included in the analysis. If `analyzed_fields` is\nnot set, only the relevant fields will be included. For example, all the\nnumeric fields for outlier detection.\nThe supported fields vary for each type of analysis. Outlier detection\nrequires numeric or `boolean` data to analyze. The algorithms don’t\nsupport missing values therefore fields that have data types other than\nnumeric or boolean are ignored. Documents where included fields contain\nmissing values, null values, or an array are also ignored. Therefore the\n`dest` index may contain documents that don’t have an outlier score.\nRegression supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the regression analysis.\nClassification supports fields that are numeric, `boolean`, `text`,\n`keyword`, and `ip` data types. It is also tolerant of missing values.\nFields that are supported are included in the analysis, other fields are\nignored. Documents where included fields contain an array with two or\nmore values are also ignored. Documents in the `dest` index that don’t\ncontain a results field are not included in the classification analysis.\nClassification analysis can be improved by mapping ordinal variable\nvalues to a single number. For example, in case of age ranges, you can\nmodel the values as `0-14 = 0`, `15-24 = 1`, `25-34 = 2`, and so on.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the job.' }),
          ),
          dest: MlTypesDataframeAnalyticsDestinationSchema.annotate({
            description: 'The destination configuration.',
          }),
          max_num_threads: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          }),
          _meta: Schema.optionalKey(TypesMetadataSchema),
          model_memory_limit: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1gb')),
          ).annotate({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          }),
          source: MlTypesDataframeAnalyticsSourceSchema.annotate({
            description: 'The configuration of how to source the analysis data.',
          }),
          headers: Schema.optionalKey(TypesHttpHeadersSchema),
          version: Schema.optionalKey(TypesVersionStringSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(MlTypesDataframeAnalyticsAuthorizationSchema),
          allow_lazy_start: Schema.Boolean,
          analysis: MlTypesDataframeAnalysisContainerSchema,
          analyzed_fields: Schema.optionalKey(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
          create_time: TypesEpochTimeUnitMillisSchema,
          description: Schema.optionalKey(Schema.String),
          dest: MlTypesDataframeAnalyticsDestinationSchema,
          id: TypesIdSchema,
          max_num_threads: Schema.Number,
          _meta: Schema.optionalKey(TypesMetadataSchema),
          model_memory_limit: Schema.String,
          source: MlTypesDataframeAnalyticsSourceSchema,
          version: TypesVersionStringSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDataFrameAnalyticsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1m'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdsSchema,
          allow_no_match: Schema.optionalKey(Schema.Boolean),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, datafeeds: Schema.Array(MlTypesDatafeedSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlDatafeedsDatafeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description:
                'If set, the datafeed performs aggregation searches.\nSupport for aggregations is limited and should be used only with low cardinality data.',
            }),
          ),
          chunking_config: Schema.optionalKey(
            MlTypesChunkingConfigSchema.annotate({
              description:
                'Datafeeds might be required to search over long time periods, for several months or years.\nThis search is split into time chunks in order to ensure the load on Elasticsearch is managed.\nChunking configuration controls how the size of these time chunks are calculated;\nit is an advanced configuration option.',
            }),
          ),
          delayed_data_check_config: Schema.optionalKey(
            MlTypesDelayedDataCheckConfigSchema.annotate({
              description:
                'Specifies whether the datafeed checks for missing data and the size of the window.\nThe datafeed can optionally search over indices that have already been read in an effort to determine whether\nany data has subsequently been added to the index. If missing data is found, it is a good indication that the\n`query_delay` is set too low and the data is being indexed after the datafeed has passed that moment in time.\nThis check runs only on real-time datafeeds.',
            }),
          ),
          frequency: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The interval at which scheduled queries are made while the datafeed runs in real time.\nThe default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible\nfraction of the bucket span. When `frequency` is shorter than the bucket span, interim results for the last\n(partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses\naggregations, this value must be divisible by the interval of the date histogram aggregation.',
            }),
          ),
          indices: Schema.optionalKey(
            TypesIndicesSchema.annotate({
              description:
                'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the master\nnodes and the machine learning nodes must have the `remote_cluster_client` role.',
            }),
          ),
          indices_options: Schema.optionalKey(
            TypesIndicesOptionsSchema.annotate({
              description: 'Specifies index expansion options that are used during search',
            }),
          ),
          job_id: Schema.optionalKey(
            TypesIdSchema.annotate({ description: 'Identifier for the anomaly detection job.' }),
          ),
          max_empty_searches: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
            }),
          ),
          max_consecutive_extraction_failures: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
            }),
          ),
          query: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('{"match_all": {"boost": 1}}')),
          ).annotate({
            description:
              'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch.',
          }),
          query_delay: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description: 'Specifies runtime fields for the datafeed search.',
            }),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description:
                'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
            }),
          ),
          scroll_size: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ).annotate({
            description:
              'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`, which is 10,000 by default.',
          }),
          headers: Schema.optionalKey(TypesHttpHeadersSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          authorization: Schema.optionalKey(MlTypesDatafeedAuthorizationSchema),
          chunking_config: MlTypesChunkingConfigSchema,
          delayed_data_check_config: Schema.optionalKey(MlTypesDelayedDataCheckConfigSchema),
          datafeed_id: TypesIdSchema,
          frequency: Schema.optionalKey(TypesDurationSchema),
          indices: Schema.Array(Schema.String),
          job_id: TypesIdSchema,
          indices_options: Schema.optionalKey(TypesIndicesOptionsSchema),
          max_empty_searches: Schema.optionalKey(Schema.Number),
          max_consecutive_extraction_failures: Schema.optionalKey(Schema.Number),
          query: TypesQueryDslQueryContainerSchema,
          query_delay: TypesDurationSchema,
          runtime_mappings: Schema.optionalKey(TypesMappingRuntimeFieldsSchema),
          script_fields: Schema.optionalKey(Schema.Record(Schema.String, TypesScriptFieldSchema)),
          scroll_size: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDatafeedsDatafeedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ datafeed_id: TypesIdSchema, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDeleteExpiredDataJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          requests_per_second: Schema.optionalKey(Schema.Number),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('8h'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ deleted: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlDeleteExpiredData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requests_per_second: Schema.optionalKey(Schema.Number),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('8h'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ deleted: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter_id: TypesIdsSchema,
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, filters: Schema.Array(MlTypesFilterSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter_id: TypesIdSchema,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the filter.' }),
          ),
          items: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The items of the filter. A wildcard `*` can be used at the beginning or the end of an item.\nUp to 10000 items are allowed in each filter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.String,
          filter_id: TypesIdSchema,
          items: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlFiltersFilterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filter_id: TypesIdSchema })))
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdForecast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          duration: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1d'))),
          expires_in: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('14d'))),
          max_model_memory: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20mb'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ acknowledged: Schema.Boolean, forecast_id: TypesIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdForecast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          allow_no_forecasts: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdForecastForecastId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          forecast_id: TypesIdSchema,
          allow_no_forecasts: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdsSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, jobs: Schema.Array(MlTypesJobSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlAnomalyDetectorsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          allow_lazy_open: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Advanced configuration option. Specifies whether this job can open when there is insufficient machine learning node capacity for it to be immediately assigned to a node. By default, if a machine learning node with capacity to run the job cannot immediately be found, the open anomaly detection jobs API returns an error. However, this is also subject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this option is set to true, the open anomaly detection jobs API does not return an error and the job waits in the opening state until sufficient machine learning node capacity is available.',
          }),
          analysis_config: MlTypesAnalysisConfigSchema.annotate({
            description:
              'Specifies how to analyze the data. After you create a job, you cannot change the analysis configuration; all the properties are informational.',
          }),
          analysis_limits: Schema.optionalKey(
            MlTypesAnalysisLimitsSchema.annotate({
              description:
                'Limits can be applied for the resources required to hold the mathematical models in memory. These limits are approximate and can be set per job. They do not control the memory used by other processes, for example the Elasticsearch Java processes.',
            }),
          ),
          background_persist_interval: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'Advanced configuration option. The time between each periodic persistence of the model. The default value is a randomized value between 3 to 4 hours, which avoids all jobs persisting at exactly the same time. The smallest allowed value is 1 hour. For very large models (several GB), persistence could take 10-20 minutes, so do not set the `background_persist_interval` value too low.',
            }),
          ),
          custom_settings: Schema.optionalKey(
            MlTypesCustomSettingsSchema.annotate({
              description:
                'Advanced configuration option. Contains custom meta data about the job.',
            }),
          ),
          daily_model_snapshot_retention_after_days: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies a period of time (in days) after which only the first snapshot per day is retained. This period is relative to the timestamp of the most recent snapshot for this job. Valid values range from 0 to `model_snapshot_retention_days`.',
          }),
          data_description: MlTypesDataDescriptionSchema.annotate({
            description:
              'Defines the format of the input data when you send data to the job by using the post data API. Note that when configure a datafeed, these properties are automatically set. When data is received via the post data API, it is not stored in Elasticsearch. Only the results for anomaly detection are retained.',
          }),
          datafeed_config: Schema.optionalKey(
            MlTypesDatafeedConfigSchema.annotate({
              description:
                'Defines a datafeed for the anomaly detection job. If Elasticsearch security features are enabled, your datafeed remembers which roles the user who created it had at the time of creation and runs the query using those same roles. If you provide secondary authorization headers, those credentials are used instead.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the job.' }),
          ),
          groups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of job groups. A job can belong to no groups or many.',
            }),
          ),
          model_plot_config: Schema.optionalKey(
            MlTypesModelPlotConfigSchema.annotate({
              description:
                'This advanced configuration option stores model information along with the results. It provides a more detailed view into anomaly detection. If you enable model plot it can add considerable overhead to the performance of the system; it is not feasible for jobs with many entities. Model plot provides a simplified and indicative view of the model and its bounds. It does not display complex features such as multivariate correlations or multimodal data. As such, anomalies may occasionally be reported which cannot be seen in the model plot. Model plot config can be configured when the job is created or updated later. It must be disabled if performance issues are experienced.',
            }),
          ),
          model_snapshot_retention_days: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ).annotate({
            description:
              'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies the maximum period of time (in days) that snapshots are retained. This period is relative to the timestamp of the most recent snapshot for this job. By default, snapshots ten days older than the newest snapshot are deleted.',
          }),
          renormalization_window_days: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Advanced configuration option. The period over which adjustments to the score are applied, as new data is seen. The default value is the longer of 30 days or 100 bucket spans.',
            }),
          ),
          results_index_name: TypesIndexNameSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('shared')),
          ).annotate({
            description:
              'A text string that affects the name of the machine learning results index. By default, the job generates an index named `.ml-anomalies-shared`.',
          }),
          results_retention_days: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Advanced configuration option. The period of time (in days) that results are retained. Age is calculated relative to the timestamp of the latest bucket result. If this property has a non-null value, once per day at 00:30 (server time), results that are the specified number of days older than the latest bucket result are deleted from Elasticsearch. The default value is null, which means all results are retained. Annotations generated by the system also count as results for retention purposes; they are deleted after the same number of days as results. Annotations added by users are retained forever.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_lazy_open: Schema.Boolean,
          analysis_config: MlTypesAnalysisConfigReadSchema,
          analysis_limits: MlTypesAnalysisLimitsSchema,
          background_persist_interval: Schema.optionalKey(TypesDurationSchema),
          create_time: TypesDateTimeSchema,
          custom_settings: Schema.optionalKey(MlTypesCustomSettingsSchema),
          daily_model_snapshot_retention_after_days: Schema.Number,
          data_description: MlTypesDataDescriptionSchema,
          datafeed_config: Schema.optionalKey(MlTypesDatafeedSchema),
          description: Schema.optionalKey(Schema.String),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          job_id: TypesIdSchema,
          job_type: Schema.String,
          job_version: Schema.String,
          model_plot_config: Schema.optionalKey(MlTypesModelPlotConfigSchema),
          model_snapshot_id: Schema.optionalKey(TypesIdSchema),
          model_snapshot_retention_days: Schema.Number,
          renormalization_window_days: Schema.optionalKey(Schema.Number),
          results_index_name: Schema.String,
          results_retention_days: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          delete_user_annotations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          snapshot_id: TypesIdSchema,
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: Schema.optionalKey(TypesDateTimeSchema),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.optionalKey(TypesFieldSchema),
          start: Schema.optionalKey(TypesDateTimeSchema),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          model_snapshots: Schema.Array(MlTypesModelSnapshotSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          snapshot_id: TypesIdSchema,
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: Schema.optionalKey(TypesDateTimeSchema),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.optionalKey(TypesFieldSchema),
          start: Schema.optionalKey(TypesDateTimeSchema),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          model_snapshots: Schema.Array(MlTypesModelSnapshotSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdsSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          decompress_definition: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          include: Schema.optionalKey(MlTypesIncludeSchema),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          tags: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          trained_model_configs: Schema.Array(MlTypesTrainedModelConfigSchema).annotate({
            description:
              'An array of trained model resources, which are sorted by the model_id value in ascending order.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          defer_definition_decompression: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          compressed_definition: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The compressed (GZipped and Base64 encoded) inference definition of the\nmodel. If compressed_definition is specified, then definition cannot be\nspecified.',
            }),
          ),
          definition: Schema.optionalKey(
            MlPutTrainedModelDefinitionSchema.annotate({
              description:
                'The inference definition for the model. If definition is specified, then\ncompressed_definition cannot be specified.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A human-readable description of the inference trained model.',
            }),
          ),
          inference_config: Schema.optionalKey(
            MlTypesInferenceConfigCreateContainerSchema.annotate({
              description:
                "The default configuration for inference. This can be either a regression\nor classification configuration. It must match the underlying\ndefinition.trained_model's target_type. For pre-packaged models such as\nELSER the config is not required.",
            }),
          ),
          input: Schema.optionalKey(
            MlPutTrainedModelInputSchema.annotate({
              description: 'The input field names for the model definition.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'An object map that contains metadata about the model.',
            }),
          ),
          model_type: MlTypesTrainedModelTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('tree_ensemble')),
          ).annotate({ description: 'The model type.' }),
          model_size_bytes: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The estimated memory usage in bytes to keep the trained model in memory.\nThis property is supported only if defer_definition_decompression is true\nor the model definition is not supplied.',
            }),
          ),
          platform_architecture: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The platform architecture (if applicable) of the trained mode. If the model\nonly works on one platform, because it is heavily optimized for a particular\nprocessor architecture and OS combination, then this field specifies which.\nThe format of the string must match the platform identifiers used by Elasticsearch,\nso one of, `linux-x86_64`, `linux-aarch64`, `darwin-aarch64`,\nor `windows-x86_64`. For portable models (those that work independent of processor\narchitecture or OS features), leave this field unset.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of tags to organize the model.',
            }),
          ),
          prefix_strings: Schema.optionalKey(
            MlTypesTrainedModelPrefixStringsSchema.annotate({
              description: 'Optional prefix strings applied at inference',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MlTypesTrainedModelConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlTrainedModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          force: Schema.optionalKey(Schema.Boolean),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdModelAliasesModelAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          model_alias: TypesNameSchema,
          reassign: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMlTrainedModelsModelIdModelAliasesModelAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ model_id: TypesIdSchema, model_alias: TypesNameSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsEstimateModelMemory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analysis_config: Schema.optionalKey(
            MlTypesAnalysisConfigSchema.annotate({
              description:
                'For a list of the properties that you can specify in the\n`analysis_config` component of the body of this API.',
            }),
          ),
          max_bucket_cardinality: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number).annotate({
              description:
                'Estimates of the highest cardinality in a single bucket that is observed\nfor influencer fields over the time period that the job analyzes data.\nTo produce a good answer, values must be provided for all influencer\nfields. Providing values for fields that are not listed as `influencers`\nhas no effect on the estimation.',
            }),
          ),
          overall_cardinality: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number).annotate({
              description:
                'Estimates of the cardinality that is observed for fields over the whole\ntime period that the job analyzes data. To produce a good answer, values\nmust be provided for fields referenced in the `by_field_name`,\n`over_field_name` and `partition_field_name` of any detectors. Providing\nvalues for other fields has no effect on the estimation. It can be\nomitted from the request if no detectors have a `by_field_name`,\n`over_field_name` or `partition_field_name`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ model_memory_estimate: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameEvaluate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          evaluation: MlTypesDataframeEvaluationContainerSchema.annotate({
            description: 'Defines the type of evaluation you want to perform.',
          }),
          index: TypesIndexNameSchema.annotate({
            description: 'Defines the `index` in which the evaluation will be performed.',
          }),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'A query clause that retrieves a subset of data from the source index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          classification: Schema.optionalKey(
            MlEvaluateDataFrameDataframeClassificationSummarySchema.annotate({
              description:
                'Evaluation results for a classification analysis.\nIt outputs a prediction that identifies to which of the classes each document belongs.',
            }),
          ),
          outlier_detection: Schema.optionalKey(
            MlEvaluateDataFrameDataframeOutlierDetectionSummarySchema.annotate({
              description:
                'Evaluation results for an outlier detection analysis.\nIt outputs the probability that each document is an outlier.',
            }),
          ),
          regression: Schema.optionalKey(
            MlEvaluateDataFrameDataframeRegressionSummarySchema.annotate({
              description:
                'Evaluation results for a regression analysis which outputs a prediction of values.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.optionalKey(
            MlTypesDataframeAnalyticsSourceSchema.annotate({
              description:
                'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
            }),
          ),
          dest: Schema.optionalKey(
            MlTypesDataframeAnalyticsDestinationSchema.annotate({
              description:
                'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
            }),
          ),
          analysis: Schema.optionalKey(
            MlTypesDataframeAnalysisContainerSchema.annotate({
              description:
                'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the job.' }),
          ),
          model_memory_limit: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1gb')),
          ).annotate({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          }),
          max_num_threads: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          }),
          analyzed_fields: Schema.optionalKey(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema.annotate({
              description:
                'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
            }),
          ),
          allow_lazy_start: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_selection: Schema.Array(MlTypesDataframeAnalyticsFieldSelectionSchema).annotate({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
          memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.annotate({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.optionalKey(
            MlTypesDataframeAnalyticsSourceSchema.annotate({
              description:
                'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
            }),
          ),
          dest: Schema.optionalKey(
            MlTypesDataframeAnalyticsDestinationSchema.annotate({
              description:
                'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
            }),
          ),
          analysis: Schema.optionalKey(
            MlTypesDataframeAnalysisContainerSchema.annotate({
              description:
                'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the job.' }),
          ),
          model_memory_limit: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1gb')),
          ).annotate({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          }),
          max_num_threads: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          }),
          analyzed_fields: Schema.optionalKey(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema.annotate({
              description:
                'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
            }),
          ),
          allow_lazy_start: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_selection: Schema.Array(MlTypesDataframeAnalyticsFieldSelectionSchema).annotate({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
          memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.annotate({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          source: Schema.optionalKey(
            MlTypesDataframeAnalyticsSourceSchema.annotate({
              description:
                'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
            }),
          ),
          dest: Schema.optionalKey(
            MlTypesDataframeAnalyticsDestinationSchema.annotate({
              description:
                'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
            }),
          ),
          analysis: Schema.optionalKey(
            MlTypesDataframeAnalysisContainerSchema.annotate({
              description:
                'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the job.' }),
          ),
          model_memory_limit: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1gb')),
          ).annotate({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          }),
          max_num_threads: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          }),
          analyzed_fields: Schema.optionalKey(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema.annotate({
              description:
                'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
            }),
          ),
          allow_lazy_start: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_selection: Schema.Array(MlTypesDataframeAnalyticsFieldSelectionSchema).annotate({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
          memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.annotate({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          source: Schema.optionalKey(
            MlTypesDataframeAnalyticsSourceSchema.annotate({
              description:
                'The configuration of how to source the analysis data. It requires an\nindex. Optionally, query and _source may be specified.',
            }),
          ),
          dest: Schema.optionalKey(
            MlTypesDataframeAnalyticsDestinationSchema.annotate({
              description:
                'The destination configuration, consisting of index and optionally\nresults_field (ml by default).',
            }),
          ),
          analysis: Schema.optionalKey(
            MlTypesDataframeAnalysisContainerSchema.annotate({
              description:
                'The analysis configuration, which contains the information necessary to\nperform one of the following types of analysis: classification, outlier\ndetection, or regression.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the job.' }),
          ),
          model_memory_limit: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1gb')),
          ).annotate({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          }),
          max_num_threads: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          }),
          analyzed_fields: Schema.optionalKey(
            MlTypesDataframeAnalysisAnalyzedFieldsSchema.annotate({
              description:
                'Specify includes and/or excludes patterns to select which fields will be\nincluded in the analysis. The patterns specified in excludes are applied\nlast, therefore excludes takes precedence. In other words, if the same\nfield is specified in both includes and excludes, then the field will not\nbe included in the analysis.',
            }),
          ),
          allow_lazy_start: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_selection: Schema.Array(MlTypesDataframeAnalyticsFieldSelectionSchema).annotate({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
          memory_estimation: MlTypesDataframeAnalyticsMemoryEstimationSchema.annotate({
            description:
              'An array of objects that explain selection for each field, sorted by the field names.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdFlush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          advance_time: Schema.optionalKey(TypesDateTimeSchema),
          calc_interim: Schema.optionalKey(Schema.Boolean),
          end: Schema.optionalKey(TypesDateTimeSchema),
          skip_time: Schema.optionalKey(TypesDateTimeSchema),
          start: Schema.optionalKey(TypesDateTimeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flushed: Schema.Boolean,
          last_finalized_bucket_end: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Provides the timestamp (in milliseconds since the epoch) of the end of\nthe last bucket that was processed.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsBucketsTimestamp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          timestamp: TypesDateTimeSchema,
          anomaly_score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: TypesFieldSchema.pipe(Schema.withDecodingDefault(Effect.succeed('timestamp'))),
          start: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ buckets: Schema.Array(MlTypesBucketSummarySchema), count: Schema.Number }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsBucketsTimestamp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          timestamp: TypesDateTimeSchema,
          anomaly_score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: TypesFieldSchema.pipe(Schema.withDecodingDefault(Effect.succeed('timestamp'))),
          start: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ buckets: Schema.Array(MlTypesBucketSummarySchema), count: Schema.Number }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          anomaly_score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: TypesFieldSchema.pipe(Schema.withDecodingDefault(Effect.succeed('timestamp'))),
          start: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ buckets: Schema.Array(MlTypesBucketSummarySchema), count: Schema.Number }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          anomaly_score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          expand: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: TypesFieldSchema.pipe(Schema.withDecodingDefault(Effect.succeed('timestamp'))),
          start: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ buckets: Schema.Array(MlTypesBucketSummarySchema), count: Schema.Number }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendarsCalendarIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar_id: TypesIdSchema,
          end: Schema.optionalKey(TypesDateTimeSchema),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          job_id: Schema.optionalKey(TypesIdSchema),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          start: Schema.optionalKey(TypesDateTimeSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, events: Schema.Array(MlTypesCalendarEventSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendarsCalendarIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendar_id: TypesIdSchema,
          events: Schema.Array(MlTypesCalendarEventSchema).annotate({
            description:
              'A list of one of more scheduled events. The event’s start and end times can be specified as integer milliseconds since the epoch or as a string in ISO 8601 format.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ events: Schema.Array(MlTypesCalendarEventSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description: 'This object is supported only when you omit the calendar identifier.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendars: Schema.Array(MlGetCalendarsCalendarSchema),
          count: Schema.Number,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10000))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description: 'This object is supported only when you omit the calendar identifier.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          calendars: Schema.Array(MlGetCalendarsCalendarSchema),
          count: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsCategoriesCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          category_id: TypesCategoryIdSchema,
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          partition_field_value: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description:
                'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ categories: Schema.Array(MlTypesCategorySchema), count: Schema.Number }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsCategoriesCategoryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          category_id: TypesCategoryIdSchema,
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          partition_field_value: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description:
                'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ categories: Schema.Array(MlTypesCategorySchema), count: Schema.Number }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          partition_field_value: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description:
                'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ categories: Schema.Array(MlTypesCategorySchema), count: Schema.Number }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          partition_field_value: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description:
                'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ categories: Schema.Array(MlTypesCategorySchema), count: Schema.Number }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalytics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          data_frame_analytics: Schema.Array(MlTypesDataframeAnalyticsSummarySchema).annotate({
            description:
              'An array of data frame analytics job resources, which are sorted by the id value in ascending order.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          data_frame_analytics: Schema.Array(MlTypesDataframeAnalyticsSchema).annotate({
            description:
              'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          data_frame_analytics: Schema.Array(MlTypesDataframeAnalyticsSchema).annotate({
            description:
              'An array of objects that contain usage information for data frame analytics jobs, which are sorted by the id value in ascending order.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdsSchema,
          allow_no_match: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          datafeeds: Schema.Array(MlTypesDatafeedStatsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ allow_no_match: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          datafeeds: Schema.Array(MlTypesDatafeedStatsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.optionalKey(Schema.Boolean),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, datafeeds: Schema.Array(MlTypesDatafeedSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, filters: Schema.Array(MlTypesFilterSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsInfluencers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          influencer_score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.optionalKey(TypesFieldSchema),
          start: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description:
                'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          influencers: Schema.Array(MlTypesInfluencerSchema).annotate({
            description: 'Array of influencer objects',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsInfluencers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          influencer_score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.optionalKey(TypesFieldSchema),
          start: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          page: Schema.optionalKey(
            MlTypesPageSchema.annotate({
              description:
                'Configures pagination.\nThis parameter has the `from` and `size` properties.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          influencers: Schema.Array(MlTypesInfluencerSchema).annotate({
            description: 'Array of influencer objects',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, jobs: Schema.Array(MlTypesJobStatsSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, jobs: Schema.Array(MlTypesJobStatsSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, jobs: Schema.Array(MlTypesJobSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlMemoryStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _nodes: TypesNodeStatisticsSchema,
          cluster_name: TypesNameSchema,
          nodes: Schema.Record(Schema.String, MlGetMemoryStatsMemorySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlMemoryNodeIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: TypesIdSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _nodes: TypesNodeStatisticsSchema,
          cluster_name: TypesNameSchema,
          nodes: Schema.Record(Schema.String, MlGetMemoryStatsMemorySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          snapshot_id: TypesIdSchema,
          allow_no_match: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          model_snapshot_upgrades: Schema.Array(MlTypesModelSnapshotUpgradeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdModelSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: Schema.optionalKey(TypesDateTimeSchema),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.optionalKey(TypesFieldSchema),
          start: Schema.optionalKey(TypesDateTimeSchema),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          model_snapshots: Schema.Array(MlTypesModelSnapshotSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: Schema.optionalKey(TypesDateTimeSchema),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.optionalKey(TypesFieldSchema),
          start: Schema.optionalKey(TypesDateTimeSchema),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          model_snapshots: Schema.Array(MlTypesModelSnapshotSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsOverallBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          bucket_span: Schema.optionalKey(TypesDurationSchema),
          end: Schema.optionalKey(TypesDateTimeSchema),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          overall_score: Schema.optionalKey(Schema.Number),
          start: Schema.optionalKey(TypesDateTimeSchema),
          top_n: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          overall_buckets: Schema.Array(MlTypesOverallBucketSchema).annotate({
            description: 'Array of overall bucket objects',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsOverallBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          bucket_span: Schema.optionalKey(TypesDurationSchema),
          end: Schema.optionalKey(TypesDateTimeSchema),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          overall_score: Schema.optionalKey(Schema.Number),
          start: Schema.optionalKey(TypesDateTimeSchema),
          top_n: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          overall_buckets: Schema.Array(MlTypesOverallBucketSchema).annotate({
            description: 'Array of overall bucket objects',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlAnomalyDetectorsJobIdResultsRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          record_score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: TypesFieldSchema.pipe(Schema.withDecodingDefault(Effect.succeed('record_score'))),
          start: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, records: Schema.Array(MlTypesAnomalySchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdResultsRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          desc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          end: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          exclude_interim: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          record_score: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: TypesFieldSchema.pipe(Schema.withDecodingDefault(Effect.succeed('record_score'))),
          start: TypesDateTimeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('-1'))),
          page: Schema.optionalKey(MlTypesPageSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ count: Schema.Number, records: Schema.Array(MlTypesAnomalySchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          decompress_definition: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          include: Schema.optionalKey(MlTypesIncludeSchema),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          tags: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          trained_model_configs: Schema.Array(MlTypesTrainedModelConfigSchema).annotate({
            description:
              'An array of trained model resources, which are sorted by the model_id value in ascending order.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsModelIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdsSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.annotate({
            description:
              'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
          }),
          trained_model_stats: Schema.Array(MlTypesTrainedModelStatsSchema).annotate({
            description:
              'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlTrainedModelsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.annotate({
            description:
              'The total number of trained model statistics that matched the requested ID patterns. Could be higher than the number of items in the trained_model_stats array as the size of the array is restricted by the supplied size parameter.',
          }),
          trained_model_stats: Schema.Array(MlTypesTrainedModelStatsSchema).annotate({
            description:
              'An array of trained model statistics, which are sorted by the model_id value in ascending order.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdInfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('10s'))),
          docs: Schema.Array(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
            description:
              'An array of objects to pass to the model for inference. The objects should contain a fields matching your\nconfigured trained model input. Typically, for NLP models, the field name is `text_field`.\nCurrently, for NLP models, only a single value is allowed.',
          }),
          inference_config: Schema.optionalKey(
            MlTypesInferenceConfigUpdateContainerSchema.annotate({
              description: 'The inference configuration updates to apply on the API call',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inference_results: Schema.Array(MlTypesInferenceResponseResultSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defaults: MlInfoDefaultsSchema,
          limits: MlInfoLimitsSchema,
          upgrade_mode: Schema.Boolean,
          native_code: MlInfoNativeCodeSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opened: Schema.Boolean,
          node: TypesNodeIdSchema.annotate({
            description:
              'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          reset_end: Schema.optionalKey(TypesDateTimeSchema),
          reset_start: Schema.optionalKey(TypesDateTimeSchema),
          body: Schema.Array(Schema.Struct({})),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          processed_record_count: Schema.Number,
          processed_field_count: Schema.Number,
          input_bytes: Schema.Number,
          input_field_count: Schema.Number,
          invalid_date_count: Schema.Number,
          missing_field_count: Schema.Number,
          out_of_order_timestamp_count: Schema.Number,
          empty_bucket_count: Schema.Number,
          sparse_bucket_count: Schema.Number,
          bucket_count: Schema.Number,
          earliest_record_timestamp: Schema.optionalKey(TypesEpochTimeUnitMillisSchema),
          latest_record_timestamp: Schema.optionalKey(TypesEpochTimeUnitMillisSchema),
          last_data_time: Schema.optionalKey(TypesEpochTimeUnitMillisSchema),
          latest_empty_bucket_timestamp: Schema.optionalKey(TypesEpochTimeUnitMillisSchema),
          latest_sparse_bucket_timestamp: Schema.optionalKey(TypesEpochTimeUnitMillisSchema),
          input_record_count: Schema.Number,
          log_time: Schema.optionalKey(TypesEpochTimeUnitMillisSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.optionalKey(
            MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.annotate({
              description:
                'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature_values: Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
            description:
              'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.optionalKey(
            MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.annotate({
              description:
                'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature_values: Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
            description:
              'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDataFrameAnalyticsIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          config: Schema.optionalKey(
            MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.annotate({
              description:
                'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature_values: Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
            description:
              'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          config: Schema.optionalKey(
            MlPreviewDataFrameAnalyticsDataframePreviewConfigSchema.annotate({
              description:
                'A data frame analytics config as described in create data frame analytics\njobs. Note that `id` and `dest` don’t need to be provided in the context of\nthis API.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          feature_values: Schema.Array(Schema.Record(Schema.String, Schema.String)).annotate({
            description:
              'An array of objects that contain feature name and value pairs. The features have been processed and indicate what will be sent to the model for training.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsDatafeedIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdSchema,
          start: Schema.optionalKey(TypesDateTimeSchema),
          end: Schema.optionalKey(TypesDateTimeSchema),
          datafeed_config: Schema.optionalKey(
            MlTypesDatafeedConfigSchema.annotate({
              description: 'The datafeed definition to preview.',
            }),
          ),
          job_config: Schema.optionalKey(
            MlTypesJobConfigSchema.annotate({
              description:
                'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdSchema,
          start: Schema.optionalKey(TypesDateTimeSchema),
          end: Schema.optionalKey(TypesDateTimeSchema),
          datafeed_config: Schema.optionalKey(
            MlTypesDatafeedConfigSchema.annotate({
              description: 'The datafeed definition to preview.',
            }),
          ),
          job_config: Schema.optionalKey(
            MlTypesJobConfigSchema.annotate({
              description:
                'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMlDatafeedsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(TypesDateTimeSchema),
          end: Schema.optionalKey(TypesDateTimeSchema),
          datafeed_config: Schema.optionalKey(
            MlTypesDatafeedConfigSchema.annotate({
              description: 'The datafeed definition to preview.',
            }),
          ),
          job_config: Schema.optionalKey(
            MlTypesJobConfigSchema.annotate({
              description:
                'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(TypesDateTimeSchema),
          end: Schema.optionalKey(TypesDateTimeSchema),
          datafeed_config: Schema.optionalKey(
            MlTypesDatafeedConfigSchema.annotate({
              description: 'The datafeed definition to preview.',
            }),
          ),
          job_config: Schema.optionalKey(
            MlTypesJobConfigSchema.annotate({
              description:
                'The configuration details for the anomaly detection job that is associated with the datafeed. If the\n`datafeed_config` object does not include a `job_id` that references an existing anomaly detection job, you must\nsupply this `job_config` object. If you include both a `job_id` and a `job_config`, the latter information is\nused. You cannot specify a `job_config` object unless you also supply a `datafeed_config` object.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdDefinitionPart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          part: Schema.Number,
          definition: Schema.String.annotate({
            description: 'The definition part for the model. Must be a base64 encoded string.',
          }),
          total_definition_length: Schema.Number.annotate({
            description: 'The total uncompressed definition length in bytes. Not base64 encoded.',
          }),
          total_parts: Schema.Number.annotate({
            description: 'The total number of parts that will be uploaded. Must be greater than 0.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMlTrainedModelsModelIdVocabulary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          vocabulary: Schema.Array(Schema.String).annotate({
            description: 'The model vocabulary, which must not be empty.',
          }),
          merges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The optional model merges if required by the tokenizer.',
            }),
          ),
          scores: Schema.optionalKey(
            Schema.Array(Schema.Number).annotate({
              description: 'The optional vocabulary value scores if required by the tokenizer.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          delete_user_annotations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          snapshot_id: TypesIdSchema,
          delete_intervening_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ model: MlTypesModelSnapshotSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlSetUpgradeMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('20s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          node: TypesNodeIdSchema.annotate({
            description:
              'The ID of the node that the job was started on. If the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.\nThe node ID of the node the job has been assigned to, or\nan empty string if it hasn\'t been assigned to a node. In\nserverless if the job has been assigned to run then the\nnode ID will be "serverless".',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdSchema,
          end: Schema.optionalKey(TypesDateTimeSchema),
          start: Schema.optionalKey(TypesDateTimeSchema),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('20s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node: TypesNodeIdsSchema.annotate({
            description:
              'The ID of the node that the job was started on. In serverless this will be the "serverless".\nIf the job is allowed to open lazily and has not yet been assigned to a node, this value is an empty string.',
          }),
          started: Schema.Boolean.annotate({
            description:
              'For a successful response, this value is always `true`. On failure, an exception is returned instead.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          cache_size: Schema.optionalKey(TypesByteSizeSchema),
          deployment_id: Schema.optionalKey(Schema.String),
          number_of_allocations: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          priority: Schema.optionalKey(MlTypesTrainingPrioritySchema),
          queue_capacity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1024))),
          threads_per_allocation: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('20s'))),
          wait_for: MlTypesDeploymentAllocationStateSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('started')),
          ),
          adaptive_allocations: Schema.optionalKey(
            MlTypesAdaptiveAllocationsSettingsSchema.annotate({
              description:
                'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ assignment: MlTypesTrainedModelAssignmentSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('20s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ stopped: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('20s'))),
          close_job: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ stopped: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description: 'If provided, must be the same identifier as in the path.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ stopped: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDataFrameAnalyticsIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the job.' }),
          ),
          model_memory_limit: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1gb')),
          ).annotate({
            description:
              'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          }),
          max_num_threads: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          }),
          allow_lazy_start: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(MlTypesDataframeAnalyticsAuthorizationSchema),
          allow_lazy_start: Schema.Boolean,
          analysis: MlTypesDataframeAnalysisContainerSchema,
          analyzed_fields: Schema.optionalKey(MlTypesDataframeAnalysisAnalyzedFieldsSchema),
          create_time: Schema.Number,
          description: Schema.optionalKey(Schema.String),
          dest: MlTypesDataframeAnalyticsDestinationSchema,
          id: TypesIdSchema,
          max_num_threads: Schema.Number,
          model_memory_limit: Schema.String,
          source: MlTypesDataframeAnalyticsSourceSchema,
          version: TypesVersionStringSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlDatafeedsDatafeedIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datafeed_id: TypesIdSchema,
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description:
                'If set, the datafeed performs aggregation searches. Support for aggregations is limited and should be used only\nwith low cardinality data.',
            }),
          ),
          chunking_config: Schema.optionalKey(
            MlTypesChunkingConfigSchema.annotate({
              description:
                'Datafeeds might search over long time periods, for several months or years. This search is split into time\nchunks in order to ensure the load on Elasticsearch is managed. Chunking configuration controls how the size of\nthese time chunks are calculated; it is an advanced configuration option.',
            }),
          ),
          delayed_data_check_config: Schema.optionalKey(
            MlTypesDelayedDataCheckConfigSchema.annotate({
              description:
                'Specifies whether the datafeed checks for missing data and the size of the window. The datafeed can optionally\nsearch over indices that have already been read in an effort to determine whether any data has subsequently been\nadded to the index. If missing data is found, it is a good indication that the `query_delay` is set too low and\nthe data is being indexed after the datafeed has passed that moment in time. This check runs only on real-time\ndatafeeds.',
            }),
          ),
          frequency: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is\neither the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket\nspan. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are\nwritten then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value\nmust be divisible by the interval of the date histogram aggregation.',
            }),
          ),
          indices: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array of index names. Wildcards are supported. If any of the indices are in remote clusters, the machine\nlearning nodes must have the `remote_cluster_client` role.',
            }),
          ),
          indices_options: Schema.optionalKey(
            TypesIndicesOptionsSchema.annotate({
              description: 'Specifies index expansion options that are used during search.',
            }),
          ),
          job_id: Schema.optionalKey(TypesIdSchema),
          max_empty_searches: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'If a real-time datafeed has never seen any data (including during any initial training period), it automatically\nstops and closes the associated job after this many real-time searches return no documents. In other words,\nit stops after `frequency` times `max_empty_searches` of real-time operation. If not set, a datafeed with no\nend time that sees no data remains started until it is explicitly stopped. By default, it is not set.',
            }),
          ),
          max_consecutive_extraction_failures: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The maximum number of consecutive real-time data extraction failures the datafeed tolerates before it\nautomatically stops itself, leaving the associated job open. The consecutive-failure counter resets on any\ncycle that extracts successfully, including empty-data cycles. If not set, the threshold defaults to roughly\none day's worth of searches based on the datafeed `frequency` (floored at 1). Set to `-1` to disable auto-stop\nand retry indefinitely. Values of `0` or less than `-1` are rejected.",
            }),
          ),
          query: TypesQueryDslQueryContainerSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('{"match_all": {"boost": 1}}')),
          ).annotate({
            description:
              'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch. Note that if you change the query, the analyzed data is also\nchanged. Therefore, the time required to learn might be long and the understandability of the results is\nunpredictable. If you want to make significant changes to the source data, it is recommended that you\nclone the job and datafeed and make the amendments in the clone. Let both run in parallel and close one\nwhen you are satisfied with the results of the job.',
          }),
          query_delay: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The number of seconds behind real time that data is queried. For example, if data from 10:04 a.m. might\nnot be searchable in Elasticsearch until 10:06 a.m., set this property to 120 seconds. The default\nvalue is randomly selected between `60s` and `120s`. This randomness improves the query performance\nwhen there are multiple jobs running on the same node.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description: 'Specifies runtime fields for the datafeed search.',
            }),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description:
                'Specifies scripts that evaluate custom expressions and returns script fields to the datafeed.\nThe detector configuration objects in a job can contain functions that use these script fields.',
            }),
          ),
          scroll_size: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ).annotate({
            description:
              'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(MlTypesDatafeedAuthorizationSchema),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema),
          ),
          chunking_config: MlTypesChunkingConfigSchema,
          delayed_data_check_config: Schema.optionalKey(MlTypesDelayedDataCheckConfigSchema),
          datafeed_id: TypesIdSchema,
          frequency: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'The interval at which scheduled queries are made while the datafeed runs in real time. The default value is either the bucket span for short bucket spans, or, for longer bucket spans, a sensible fraction of the bucket span. For example: `150s`. When `frequency` is shorter than the bucket span, interim results for the last (partial) bucket are written then eventually overwritten by the full bucket results. If the datafeed uses aggregations, this value must be divisible by the interval of the date histogram aggregation.',
            }),
          ),
          indices: Schema.Array(Schema.String),
          indices_options: Schema.optionalKey(TypesIndicesOptionsSchema),
          job_id: TypesIdSchema,
          max_empty_searches: Schema.optionalKey(Schema.Number),
          max_consecutive_extraction_failures: Schema.optionalKey(Schema.Number),
          query: TypesQueryDslQueryContainerSchema,
          query_delay: TypesDurationSchema,
          runtime_mappings: Schema.optionalKey(TypesMappingRuntimeFieldsSchema),
          script_fields: Schema.optionalKey(Schema.Record(Schema.String, TypesScriptFieldSchema)),
          scroll_size: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlFiltersFilterIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter_id: TypesIdSchema,
          add_items: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The items to add to the filter.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description for the filter.' }),
          ),
          remove_items: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The items to remove from the filter.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.String,
          filter_id: TypesIdSchema,
          items: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          allow_lazy_open: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Advanced configuration option. Specifies whether this job can open when\nthere is insufficient machine learning node capacity for it to be\nimmediately assigned to a node. If `false` and a machine learning node\nwith capacity to run the job cannot immediately be found, the open\nanomaly detection jobs API returns an error. However, this is also\nsubject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this\noption is set to `true`, the open anomaly detection jobs API does not\nreturn an error and the job waits in the opening state until sufficient\nmachine learning node capacity is available.',
          }),
          analysis_limits: Schema.optionalKey(MlTypesAnalysisMemoryLimitSchema),
          background_persist_interval: Schema.optionalKey(
            TypesDurationSchema.annotate({
              description:
                'Advanced configuration option. The time between each periodic persistence\nof the model.\nThe default value is a randomized value between 3 to 4 hours, which\navoids all jobs persisting at exactly the same time. The smallest allowed\nvalue is 1 hour.\nFor very large models (several GB), persistence could take 10-20 minutes,\nso do not set the value too low.\nIf the job is open when you make the update, you must stop the datafeed,\nclose the job, then reopen the job and restart the datafeed for the\nchanges to take effect.',
            }),
          ),
          custom_settings: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Advanced configuration option. Contains custom meta data about the job.\nFor example, it can contain custom URL information as shown in Adding\ncustom URLs to machine learning results.',
            }),
          ),
          categorization_filters: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the job.' }),
          ),
          model_plot_config: Schema.optionalKey(MlTypesModelPlotConfigSchema),
          model_prune_window: Schema.optionalKey(TypesDurationSchema),
          daily_model_snapshot_retention_after_days: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ).annotate({
            description:
              'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies a period of time (in days)\nafter which only the first snapshot per day is retained. This period is\nrelative to the timestamp of the most recent snapshot for this job. Valid\nvalues range from 0 to `model_snapshot_retention_days`. For jobs created\nbefore version 7.8.0, the default value matches\n`model_snapshot_retention_days`.',
          }),
          model_snapshot_retention_days: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ).annotate({
            description:
              'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies the maximum period of time (in\ndays) that snapshots are retained. This period is relative to the\ntimestamp of the most recent snapshot for this job.',
          }),
          renormalization_window_days: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Advanced configuration option. The period over which adjustments to the\nscore are applied, as new data is seen.',
            }),
          ),
          results_retention_days: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Advanced configuration option. The period of time (in days) that results\nare retained. Age is calculated relative to the timestamp of the latest\nbucket result. If this property has a non-null value, once per day at\n00:30 (server time), results that are the specified number of days older\nthan the latest bucket result are deleted from Elasticsearch. The default\nvalue is null, which means all results are retained.',
            }),
          ),
          groups: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of job groups. A job can belong to no groups or many.',
            }),
          ),
          detectors: Schema.optionalKey(
            Schema.Union([
              MlTypesDetectorUpdateSchema,
              Schema.Array(MlTypesDetectorUpdateSchema),
            ]).annotate({
              description: 'A detector update object or an array of detector update objects.',
            }),
          ),
          per_partition_categorization: Schema.optionalKey(
            MlTypesPerPartitionCategorizationSchema.annotate({
              description:
                'Settings related to how categorization interacts with partition fields.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_lazy_open: Schema.Boolean,
          analysis_config: MlTypesAnalysisConfigReadSchema,
          analysis_limits: MlTypesAnalysisLimitsSchema,
          background_persist_interval: Schema.optionalKey(TypesDurationSchema),
          create_time: TypesEpochTimeUnitMillisSchema,
          finished_time: Schema.optionalKey(TypesEpochTimeUnitMillisSchema),
          custom_settings: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          daily_model_snapshot_retention_after_days: Schema.Number,
          data_description: MlTypesDataDescriptionSchema,
          datafeed_config: Schema.optionalKey(MlTypesDatafeedSchema),
          description: Schema.optionalKey(Schema.String),
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          job_id: TypesIdSchema,
          job_type: Schema.String,
          job_version: TypesVersionStringSchema,
          model_plot_config: Schema.optionalKey(MlTypesModelPlotConfigSchema),
          model_snapshot_id: Schema.optionalKey(TypesIdSchema),
          model_snapshot_retention_days: Schema.Number,
          renormalization_window_days: Schema.optionalKey(Schema.Number),
          results_index_name: TypesIndexNameSchema,
          results_retention_days: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          snapshot_id: TypesIdSchema,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the model snapshot.' }),
          ),
          retain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ acknowledged: Schema.Boolean, model: MlTypesModelSnapshotSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlTrainedModelsModelIdDeploymentUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: TypesIdSchema,
          number_of_allocations: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          adaptive_allocations: Schema.optionalKey(
            MlTypesAdaptiveAllocationsSettingsSchema.annotate({
              description:
                'Adaptive allocations configuration. When enabled, the number of allocations\nis set based on the current load.\nIf adaptive_allocations is enabled, do not set the number of allocations manually.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ assignment: MlTypesTrainedModelAssignmentSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: TypesIdSchema,
          snapshot_id: TypesIdSchema,
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30m'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node: TypesNodeIdSchema.annotate({
            description:
              'The ID of the node that the upgrade task was started on if it is still running. In serverless this will be the "serverless".',
          }),
          completed: Schema.Boolean.annotate({
            description:
              'When true, this means the task is complete. When false, it is still running.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
