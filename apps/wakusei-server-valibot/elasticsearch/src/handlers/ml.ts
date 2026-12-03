import { os } from '@orpc/server'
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

export const postMlTrainedModelsModelIdDeploymentCacheClear = os
  .route({
    method: 'POST',
    path: '/_ml/trained_models/{model_id}/deployment/cache/_clear',
    tags: ['ml trained model'],
    summary: 'Clear trained model deployment cache',
    description:
      'Cache will be cleared on all nodes where the trained model is assigned.\nA trained model deployment may have an inference cache enabled.\nAs requests are handled by each allocated node, their responses may be cached on that individual node.\nCalling this API clears the caches without restarting the deployment.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(v.object({ model_id: TypesIdSchema }))
  .output(v.object({ cleared: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdClose = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/_close',
    tags: ['ml anomaly'],
    summary: 'Close anomaly detection jobs',
    description:
      'A job can be opened and closed multiple times throughout its lifecycle. A closed job cannot receive data or perform analysis operations, but you can still explore and navigate results.\nWhen you close a job, it runs housekeeping tasks such as pruning the model history, flushing buffers, calculating final results and persisting the model snapshots. Depending upon the size of the job, it could take several minutes to close and the equivalent time to re-open. After it is closed, the job has a minimal overhead on the cluster except for maintaining its meta data. Therefore it is a best practice to close jobs that are no longer required to process data.\nIf you close an anomaly detection job whose datafeed is running, the request first tries to stop the datafeed. This behavior is equivalent to calling stop datafeed API with the same timeout and force parameters as the close job request.\nWhen a datafeed that has a specified end date stops, it automatically closes its associated job.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30m')),
    }),
  )
  .output(v.object({ closed: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlCalendarsCalendarId = os
  .route({
    method: 'GET',
    path: '/_ml/calendars/{calendar_id}',
    tags: ['ml anomaly'],
    summary: 'Get calendar configuration info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      calendar_id: TypesIdSchema,
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          MlTypesPageSchema,
          v.description('This object is supported only when you omit the calendar identifier.'),
        ),
      ),
    }),
  )
  .output(v.object({ calendars: v.array(MlGetCalendarsCalendarSchema), count: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlCalendarsCalendarId = os
  .route({
    method: 'POST',
    path: '/_ml/calendars/{calendar_id}',
    tags: ['ml anomaly'],
    summary: 'Get calendar configuration info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      calendar_id: TypesIdSchema,
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          MlTypesPageSchema,
          v.description('This object is supported only when you omit the calendar identifier.'),
        ),
      ),
    }),
  )
  .output(v.object({ calendars: v.array(MlGetCalendarsCalendarSchema), count: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlCalendarsCalendarId = os
  .route({
    method: 'PUT',
    path: '/_ml/calendars/{calendar_id}',
    tags: ['ml anomaly'],
    summary: 'Create a calendar',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      calendar_id: TypesIdSchema,
      job_ids: v.optional(
        v.pipe(
          v.array(TypesIdSchema),
          v.description('An array of anomaly detection job identifiers.'),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('A description of the calendar.'))),
    }),
  )
  .output(
    v.object({
      calendar_id: v.pipe(
        TypesIdSchema,
        v.description('A string that uniquely identifies a calendar.'),
      ),
      description: v.optional(v.pipe(v.string(), v.description('A description of the calendar.'))),
      job_ids: v.pipe(
        TypesIdsSchema,
        v.description('A list of anomaly detection job identifiers or group names.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlCalendarsCalendarId = os
  .route({
    method: 'DELETE',
    path: '/_ml/calendars/{calendar_id}',
    tags: ['ml anomaly'],
    summary: 'Delete a calendar',
    description:
      'Remove all scheduled events from a calendar, then delete it.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(v.object({ calendar_id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlCalendarsCalendarIdEventsEventId = os
  .route({
    method: 'DELETE',
    path: '/_ml/calendars/{calendar_id}/events/{event_id}',
    tags: ['ml anomaly'],
    summary: 'Delete events from a calendar',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(v.object({ calendar_id: TypesIdSchema, event_id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlCalendarsCalendarIdJobsJobId = os
  .route({
    method: 'PUT',
    path: '/_ml/calendars/{calendar_id}/jobs/{job_id}',
    tags: ['ml anomaly'],
    summary: 'Add anomaly detection job to calendar',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(v.object({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }))
  .output(
    v.object({
      calendar_id: v.pipe(
        TypesIdSchema,
        v.description('A string that uniquely identifies a calendar.'),
      ),
      description: v.optional(v.pipe(v.string(), v.description('A description of the calendar.'))),
      job_ids: v.pipe(
        TypesIdsSchema,
        v.description('A list of anomaly detection job identifiers or group names.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlCalendarsCalendarIdJobsJobId = os
  .route({
    method: 'DELETE',
    path: '/_ml/calendars/{calendar_id}/jobs/{job_id}',
    tags: ['ml anomaly'],
    summary: 'Delete anomaly jobs from a calendar',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(v.object({ calendar_id: TypesIdSchema, job_id: TypesIdsSchema }))
  .output(
    v.object({
      calendar_id: v.pipe(
        TypesIdSchema,
        v.description('A string that uniquely identifies a calendar.'),
      ),
      description: v.optional(v.pipe(v.string(), v.description('A description of the calendar.'))),
      job_ids: v.pipe(
        TypesIdsSchema,
        v.description('A list of anomaly detection job identifiers or group names.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDataFrameAnalyticsId = os
  .route({
    method: 'GET',
    path: '/_ml/data_frame/analytics/{id}',
    tags: ['ml data frame'],
    summary: 'Get data frame analytics job configuration info',
    description:
      'You can get information for multiple data frame analytics jobs in a single\nAPI request by using a comma-separated list of data frame analytics jobs or a\nwildcard expression.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      exclude_generated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlDataFrameAnalyticsId = os
  .route({
    method: 'PUT',
    path: '/_ml/data_frame/analytics/{id}',
    tags: ['ml data frame'],
    summary: 'Create a data frame analytics job',
    description:
      'This API creates a data frame analytics job that performs an analysis on the\nsource indices and stores the outcome in a destination index.\nBy default, the query used in the source configuration is `{"match_all": {}}`.\n\nIf the destination index does not exist, it is created automatically when you start the job.\n\nIf you supply only a subset of the regression or classification parameters, hyperparameter optimization occurs. It determines a value for each of the undefined parameters.\n\n## Required authorization\n\n* Index privileges: `create_index`,`index`,`manage`,`read`,`view_index_metadata`\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      allow_lazy_start: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node. If\nset to `false` and a machine learning node with capacity to run the job\ncannot be immediately found, the API returns an error. If set to `true`,\nthe API does not return an error; the job waits in the `starting` state\nuntil sufficient machine learning node capacity is available. This\nbehavior is also affected by the cluster-wide\n`xpack.ml.max_lazy_ml_nodes` setting.',
          ),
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
      max_num_threads: v.optional(
        v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
        ),
      ),
      _meta: v.optional(TypesMetadataSchema),
      model_memory_limit: v.optional(
        v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlDataFrameAnalyticsId = os
  .route({
    method: 'DELETE',
    path: '/_ml/data_frame/analytics/{id}',
    tags: ['ml data frame'],
    summary: 'Delete a data frame analytics job',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDatafeedsDatafeedId = os
  .route({
    method: 'GET',
    path: '/_ml/datafeeds/{datafeed_id}',
    tags: ['ml anomaly'],
    summary: 'Get datafeeds configuration info',
    description:
      'You can get information for multiple datafeeds in a single API request by\nusing a comma-separated list of datafeeds or a wildcard expression. You can\nget information for all datafeeds by using `_all`, by specifying `*` as the\n`<feed_id>`, or by omitting the `<feed_id>`.\nThis API returns a maximum of 10,000 datafeeds.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      datafeed_id: TypesIdsSchema,
      allow_no_match: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exclude_generated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), datafeeds: v.array(MlTypesDatafeedSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlDatafeedsDatafeedId = os
  .route({
    method: 'PUT',
    path: '/_ml/datafeeds/{datafeed_id}',
    tags: ['ml anomaly'],
    summary: 'Create a datafeed',
    description:
      'Datafeeds retrieve data from Elasticsearch for analysis by an anomaly detection job.\nYou can associate only one datafeed with each anomaly detection job.\nThe datafeed contains a query that runs at a defined interval (`frequency`).\nIf you are concerned about delayed data, you can add a delay (`query_delay\') at each interval.\nBy default, the datafeed uses the following query: `{"match_all": {"boost": 1}}`.\n\nWhen Elasticsearch security features are enabled, your datafeed remembers which roles the user who created it had\nat the time of creation and runs the query using those same roles. If you provide secondary authorization headers,\nthose credentials are used instead.\nYou must use Kibana, this API, or the create anomaly detection jobs API to create a datafeed. Do not add a datafeed\ndirectly to the `.ml-config` index. Do not give users `write` privileges on the `.ml-config` index.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      datafeed_id: TypesIdSchema,
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
      query: v.optional(
        v.pipe(
          v.optional(TypesQueryDslQueryContainerSchema, '{"match_all": {"boost": 1}}'),
          v.description(
            'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch.',
          ),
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
      scroll_size: v.optional(
        v.pipe(
          v.optional(v.number(), 1000),
          v.description(
            'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`, which is 10,000 by default.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlDatafeedsDatafeedId = os
  .route({
    method: 'DELETE',
    path: '/_ml/datafeeds/{datafeed_id}',
    tags: ['ml anomaly'],
    summary: 'Delete a datafeed',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      datafeed_id: TypesIdSchema,
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlDeleteExpiredDataJobId = os
  .route({
    method: 'DELETE',
    path: '/_ml/_delete_expired_data/{job_id}',
    tags: ['ml anomaly'],
    summary: 'Delete expired ML data',
    description:
      'Delete all job results, model snapshots and forecast data that have exceeded\ntheir retention days period. Machine learning state documents that are not\nassociated with any job are also deleted.\nYou can limit the request to a single or set of anomaly detection jobs by\nusing a job identifier, a group name, a comma-separated list of jobs, or a\nwildcard expression. You can delete expired data for all anomaly detection\njobs by using `_all`, by specifying `*` as the `<job_id>`, or by omitting the\n`<job_id>`.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      requests_per_second: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '8h')),
    }),
  )
  .output(v.object({ deleted: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlDeleteExpiredData = os
  .route({
    method: 'DELETE',
    path: '/_ml/_delete_expired_data',
    tags: ['ml anomaly'],
    summary: 'Delete expired ML data',
    description:
      'Delete all job results, model snapshots and forecast data that have exceeded\ntheir retention days period. Machine learning state documents that are not\nassociated with any job are also deleted.\nYou can limit the request to a single or set of anomaly detection jobs by\nusing a job identifier, a group name, a comma-separated list of jobs, or a\nwildcard expression. You can delete expired data for all anomaly detection\njobs by using `_all`, by specifying `*` as the `<job_id>`, or by omitting the\n`<job_id>`.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      requests_per_second: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '8h')),
    }),
  )
  .output(v.object({ deleted: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlFiltersFilterId = os
  .route({
    method: 'GET',
    path: '/_ml/filters/{filter_id}',
    tags: ['ml anomaly'],
    summary: 'Get filters',
    description:
      'You can get a single filter or all filters.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      filter_id: TypesIdsSchema,
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), filters: v.array(MlTypesFilterSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlFiltersFilterId = os
  .route({
    method: 'PUT',
    path: '/_ml/filters/{filter_id}',
    tags: ['ml anomaly'],
    summary: 'Create a filter',
    description:
      'A filter contains a list of strings. It can be used by one or more anomaly detection jobs.\nSpecifically, filters are referenced in the `custom_rules` property of detector configuration objects.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlFiltersFilterId = os
  .route({
    method: 'DELETE',
    path: '/_ml/filters/{filter_id}',
    tags: ['ml anomaly'],
    summary: 'Delete a filter',
    description:
      'If an anomaly detection job references the filter, you cannot delete the\nfilter. You must update or delete the job before you can delete the filter.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(v.object({ filter_id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdForecast = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/_forecast',
    tags: ['ml anomaly'],
    summary: 'Predict future behavior of a time series',
    description:
      'Forecasts are not supported for jobs that perform population analysis; an\nerror occurs if you try to create a forecast for a job that has an\n`over_field_name` in its configuration. Forcasts predict future behavior\nbased on historical data.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      duration: v.optional(v.optional(TypesDurationSchema, '1d')),
      expires_in: v.optional(v.optional(TypesDurationSchema, '14d')),
      max_model_memory: v.optional(v.optional(v.string(), '20mb')),
    }),
  )
  .output(v.object({ acknowledged: v.boolean(), forecast_id: TypesIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlAnomalyDetectorsJobIdForecast = os
  .route({
    method: 'DELETE',
    path: '/_ml/anomaly_detectors/{job_id}/_forecast',
    tags: ['ml anomaly'],
    summary: 'Delete forecasts from a job',
    description:
      'By default, forecasts are retained for 14 days. You can specify a\ndifferent retention period with the `expires_in` parameter in the forecast\njobs API. The delete forecast API enables you to delete one or more\nforecasts before they expire.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      allow_no_forecasts: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlAnomalyDetectorsJobIdForecastForecastId = os
  .route({
    method: 'DELETE',
    path: '/_ml/anomaly_detectors/{job_id}/_forecast/{forecast_id}',
    tags: ['ml anomaly'],
    summary: 'Delete forecasts from a job',
    description:
      'By default, forecasts are retained for 14 days. You can specify a\ndifferent retention period with the `expires_in` parameter in the forecast\njobs API. The delete forecast API enables you to delete one or more\nforecasts before they expire.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      forecast_id: TypesIdSchema,
      allow_no_forecasts: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobId = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection jobs configuration info',
    description:
      'You can get information for multiple anomaly detection jobs in a single API\nrequest by using a group name, a comma-separated list of jobs, or a wildcard\nexpression. You can get information for all anomaly detection jobs by using\n`_all`, by specifying `*` as the `<job_id>`, or by omitting the `<job_id>`.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdsSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exclude_generated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), jobs: v.array(MlTypesJobSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlAnomalyDetectorsJobId = os
  .route({
    method: 'PUT',
    path: '/_ml/anomaly_detectors/{job_id}',
    tags: ['ml anomaly'],
    summary: 'Create an anomaly detection job',
    description:
      'If you include a `datafeed_config`, you must have read index privileges on the source index.\nIf you include a `datafeed_config` but do not provide a query, the datafeed uses `{"match_all": {"boost": 1}}`.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      allow_lazy_open: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Advanced configuration option. Specifies whether this job can open when there is insufficient machine learning node capacity for it to be immediately assigned to a node. By default, if a machine learning node with capacity to run the job cannot immediately be found, the open anomaly detection jobs API returns an error. However, this is also subject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this option is set to true, the open anomaly detection jobs API does not return an error and the job waits in the opening state until sufficient machine learning node capacity is available.',
          ),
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
          v.description('Advanced configuration option. Contains custom meta data about the job.'),
        ),
      ),
      daily_model_snapshot_retention_after_days: v.optional(
        v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies a period of time (in days) after which only the first snapshot per day is retained. This period is relative to the timestamp of the most recent snapshot for this job. Valid values range from 0 to `model_snapshot_retention_days`.',
          ),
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
      model_snapshot_retention_days: v.optional(
        v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'Advanced configuration option, which affects the automatic removal of old model snapshots for this job. It specifies the maximum period of time (in days) that snapshots are retained. This period is relative to the timestamp of the most recent snapshot for this job. By default, snapshots ten days older than the newest snapshot are deleted.',
          ),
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
      results_index_name: v.optional(
        v.pipe(
          v.optional(TypesIndexNameSchema, 'shared'),
          v.description(
            'A text string that affects the name of the machine learning results index. By default, the job generates an index named `.ml-anomalies-shared`.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlAnomalyDetectorsJobId = os
  .route({
    method: 'DELETE',
    path: '/_ml/anomaly_detectors/{job_id}',
    tags: ['ml anomaly'],
    summary: 'Delete an anomaly detection job',
    description:
      'All job configuration, model state and results are deleted.\nIt is not currently possible to delete multiple jobs using wildcards or a\ncomma separated list. If you delete a job that has a datafeed, the request\nfirst tries to delete the datafeed. This behavior is equivalent to calling\nthe delete datafeed API with the same timeout and force parameters as the\ndelete job request.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      delete_user_annotations: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_completion: v.optional(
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
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}',
    tags: ['ml anomaly'],
    summary: 'Get model snapshots info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      snapshot_id: TypesIdSchema,
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(TypesDateTimeSchema),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(TypesFieldSchema),
      start: v.optional(TypesDateTimeSchema),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ count: v.number(), model_snapshots: v.array(MlTypesModelSnapshotSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}',
    tags: ['ml anomaly'],
    summary: 'Get model snapshots info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      snapshot_id: TypesIdSchema,
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(TypesDateTimeSchema),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(TypesFieldSchema),
      start: v.optional(TypesDateTimeSchema),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ count: v.number(), model_snapshots: v.array(MlTypesModelSnapshotSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlAnomalyDetectorsJobIdModelSnapshotsSnapshotId = os
  .route({
    method: 'DELETE',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}',
    tags: ['ml anomaly'],
    summary: 'Delete a model snapshot',
    description:
      'You cannot delete the active model snapshot. To delete that snapshot, first\nrevert to a different one. To identify the active model snapshot, refer to\nthe `model_snapshot_id` in the results from the get jobs API.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(v.object({ job_id: TypesIdSchema, snapshot_id: TypesIdSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlTrainedModelsModelId = os
  .route({
    method: 'GET',
    path: '/_ml/trained_models/{model_id}',
    tags: ['ml trained model'],
    summary: 'Get trained model configuration info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdsSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      decompress_definition: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exclude_generated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      include: v.optional(MlTypesIncludeSchema),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      tags: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlTrainedModelsModelId = os
  .route({
    method: 'PUT',
    path: '/_ml/trained_models/{model_id}',
    tags: ['ml trained model'],
    summary: 'Create a trained model',
    description:
      'Enable you to supply a trained model that is not created by data frame analytics.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdSchema,
      defer_definition_decompression: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
      model_type: v.optional(
        v.pipe(
          v.optional(MlTypesTrainedModelTypeSchema, 'tree_ensemble'),
          v.description('The model type.'),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlTrainedModelsModelId = os
  .route({
    method: 'DELETE',
    path: '/_ml/trained_models/{model_id}',
    tags: ['ml trained model'],
    summary: 'Delete an unreferenced trained model',
    description:
      'The request deletes a trained inference model that is not referenced by an ingest pipeline.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdSchema,
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlTrainedModelsModelIdModelAliasesModelAlias = os
  .route({
    method: 'PUT',
    path: '/_ml/trained_models/{model_id}/model_aliases/{model_alias}',
    tags: ['ml trained model'],
    summary: 'Create or update a trained model alias',
    description:
      'A trained model alias is a logical name used to reference a single trained\nmodel.\nYou can use aliases instead of trained model identifiers to make it easier to\nreference your models. For example, you can use aliases in inference\naggregations and processors.\nAn alias must be unique and refer to only a single trained model. However,\nyou can have multiple aliases for each trained model.\nIf you use this API to update an alias such that it references a different\ntrained model ID and the model uses a different type of data frame analytics,\nan error occurs. For example, this situation occurs if you have a trained\nmodel for regression analysis and a trained model for classification\nanalysis; you cannot reassign an alias from one type of trained model to\nanother.\nIf you use this API to update an alias and there are very few input fields in\ncommon between the old and new trained models for the model alias, the API\nreturns a warning.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdSchema,
      model_alias: TypesNameSchema,
      reassign: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMlTrainedModelsModelIdModelAliasesModelAlias = os
  .route({
    method: 'DELETE',
    path: '/_ml/trained_models/{model_id}/model_aliases/{model_alias}',
    tags: ['ml trained model'],
    summary: 'Delete a trained model alias',
    description:
      'This API deletes an existing model alias that refers to a trained model. If\nthe model alias is missing or refers to a model other than the one identified\nby the `model_id`, this API returns an error.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(v.object({ model_id: TypesIdSchema, model_alias: TypesNameSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsEstimateModelMemory = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/_estimate_model_memory',
    tags: ['ml anomaly'],
    summary: 'Estimate job model memory usage',
    description:
      'Make an estimation of the memory usage for an anomaly detection job model.\nThe estimate is based on analysis configuration details for the job and cardinality\nestimates for the fields it references.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDataFrameEvaluate = os
  .route({
    method: 'POST',
    path: '/_ml/data_frame/_evaluate',
    tags: ['ml data frame'],
    summary: 'Evaluate data frame analytics',
    description:
      'The API packages together commonly used evaluation metrics for various types\nof machine learning features. This has been designed for use on indexes\ncreated by data frame analytics. Evaluation requires both a ground truth\nfield and an analytics result field to be present.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDataFrameAnalyticsExplain = os
  .route({
    method: 'GET',
    path: '/_ml/data_frame/analytics/_explain',
    tags: ['ml data frame'],
    summary: 'Explain data frame analytics config',
    description:
      'This API provides explanations for a data frame analytics config that either\nexists already or one that has not been created yet. The following\nexplanations are provided:\n* which fields are included or not in the analysis and why,\n* how much memory is estimated to be required. The estimate can be used when deciding the appropriate value for model_memory_limit setting later on.\nIf you have object fields or fields that are excluded via source filtering, they are not included in the explanation.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDataFrameAnalyticsExplain = os
  .route({
    method: 'POST',
    path: '/_ml/data_frame/analytics/_explain',
    tags: ['ml data frame'],
    summary: 'Explain data frame analytics config',
    description:
      'This API provides explanations for a data frame analytics config that either\nexists already or one that has not been created yet. The following\nexplanations are provided:\n* which fields are included or not in the analysis and why,\n* how much memory is estimated to be required. The estimate can be used when deciding the appropriate value for model_memory_limit setting later on.\nIf you have object fields or fields that are excluded via source filtering, they are not included in the explanation.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDataFrameAnalyticsIdExplain = os
  .route({
    method: 'GET',
    path: '/_ml/data_frame/analytics/{id}/_explain',
    tags: ['ml data frame'],
    summary: 'Explain data frame analytics config',
    description:
      'This API provides explanations for a data frame analytics config that either\nexists already or one that has not been created yet. The following\nexplanations are provided:\n* which fields are included or not in the analysis and why,\n* how much memory is estimated to be required. The estimate can be used when deciding the appropriate value for model_memory_limit setting later on.\nIf you have object fields or fields that are excluded via source filtering, they are not included in the explanation.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
      model_memory_limit: v.optional(
        v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
      ),
      max_num_threads: v.optional(
        v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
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
      allow_lazy_start: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDataFrameAnalyticsIdExplain = os
  .route({
    method: 'POST',
    path: '/_ml/data_frame/analytics/{id}/_explain',
    tags: ['ml data frame'],
    summary: 'Explain data frame analytics config',
    description:
      'This API provides explanations for a data frame analytics config that either\nexists already or one that has not been created yet. The following\nexplanations are provided:\n* which fields are included or not in the analysis and why,\n* how much memory is estimated to be required. The estimate can be used when deciding the appropriate value for model_memory_limit setting later on.\nIf you have object fields or fields that are excluded via source filtering, they are not included in the explanation.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
      model_memory_limit: v.optional(
        v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try to\ncreate data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
      ),
      max_num_threads: v.optional(
        v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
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
      allow_lazy_start: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdFlush = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/_flush',
    tags: ['ml anomaly'],
    summary: 'Force buffered data to be processed',
    description:
      'The flush jobs API is only applicable when sending data for analysis using\nthe post data API. Depending on the content of the buffer, then it might\nadditionally calculate new results. Both flush and close operations are\nsimilar, however the flush is more efficient if you are expecting to send\nmore data for analysis. When flushing, the job remains open and is available\nto continue analyzing data. A close operation additionally prunes and\npersists the model state to disk and the job must be opened again before\nanalyzing further data.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
    deprecated: true,
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      advance_time: v.optional(TypesDateTimeSchema),
      calc_interim: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdResultsBucketsTimestamp = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/results/buckets/{timestamp}',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for buckets',
    description:
      'The API presents a chronological view of the records, grouped by bucket.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      timestamp: TypesDateTimeSchema,
      anomaly_score: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(TypesFieldSchema, 'timestamp')),
      start: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ buckets: v.array(MlTypesBucketSummarySchema), count: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdResultsBucketsTimestamp = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/results/buckets/{timestamp}',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for buckets',
    description:
      'The API presents a chronological view of the records, grouped by bucket.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      timestamp: TypesDateTimeSchema,
      anomaly_score: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(TypesFieldSchema, 'timestamp')),
      start: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ buckets: v.array(MlTypesBucketSummarySchema), count: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdResultsBuckets = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/results/buckets',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for buckets',
    description:
      'The API presents a chronological view of the records, grouped by bucket.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      anomaly_score: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(TypesFieldSchema, 'timestamp')),
      start: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ buckets: v.array(MlTypesBucketSummarySchema), count: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdResultsBuckets = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/results/buckets',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for buckets',
    description:
      'The API presents a chronological view of the records, grouped by bucket.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      anomaly_score: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(TypesFieldSchema, 'timestamp')),
      start: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ buckets: v.array(MlTypesBucketSummarySchema), count: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlCalendarsCalendarIdEvents = os
  .route({
    method: 'GET',
    path: '/_ml/calendars/{calendar_id}/events',
    tags: ['ml anomaly'],
    summary: 'Get info about events in calendars',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      calendar_id: TypesIdSchema,
      end: v.optional(TypesDateTimeSchema),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      job_id: v.optional(TypesIdSchema),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      start: v.optional(TypesDateTimeSchema),
    }),
  )
  .output(v.object({ count: v.number(), events: v.array(MlTypesCalendarEventSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlCalendarsCalendarIdEvents = os
  .route({
    method: 'POST',
    path: '/_ml/calendars/{calendar_id}/events',
    tags: ['ml anomaly'],
    summary: 'Add scheduled events to the calendar',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlCalendars = os
  .route({
    method: 'GET',
    path: '/_ml/calendars',
    tags: ['ml anomaly'],
    summary: 'Get calendar configuration info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          MlTypesPageSchema,
          v.description('This object is supported only when you omit the calendar identifier.'),
        ),
      ),
    }),
  )
  .output(v.object({ calendars: v.array(MlGetCalendarsCalendarSchema), count: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlCalendars = os
  .route({
    method: 'POST',
    path: '/_ml/calendars',
    tags: ['ml anomaly'],
    summary: 'Get calendar configuration info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10000',
          ),
          v.metadata({ default: 10000 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          MlTypesPageSchema,
          v.description('This object is supported only when you omit the calendar identifier.'),
        ),
      ),
    }),
  )
  .output(v.object({ calendars: v.array(MlGetCalendarsCalendarSchema), count: v.number() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdResultsCategoriesCategoryId = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/results/categories/{category_id}',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for categories',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      category_id: TypesCategoryIdSchema,
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      partition_field_value: v.optional(v.string()),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdResultsCategoriesCategoryId = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/results/categories/{category_id}',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for categories',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      category_id: TypesCategoryIdSchema,
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      partition_field_value: v.optional(v.string()),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdResultsCategories = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/results/categories',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for categories',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      partition_field_value: v.optional(v.string()),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdResultsCategories = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/results/categories',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for categories',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      partition_field_value: v.optional(v.string()),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDataFrameAnalytics = os
  .route({
    method: 'GET',
    path: '/_ml/data_frame/analytics',
    tags: ['ml data frame'],
    summary: 'Get data frame analytics job configuration info',
    description:
      'You can get information for multiple data frame analytics jobs in a single\nAPI request by using a comma-separated list of data frame analytics jobs or a\nwildcard expression.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      exclude_generated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDataFrameAnalyticsStats = os
  .route({
    method: 'GET',
    path: '/_ml/data_frame/analytics/_stats',
    tags: ['ml data frame'],
    summary: 'Get data frame analytics job stats',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      verbose: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDataFrameAnalyticsIdStats = os
  .route({
    method: 'GET',
    path: '/_ml/data_frame/analytics/{id}/_stats',
    tags: ['ml data frame'],
    summary: 'Get data frame analytics job stats',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      verbose: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDatafeedsDatafeedIdStats = os
  .route({
    method: 'GET',
    path: '/_ml/datafeeds/{datafeed_id}/_stats',
    tags: ['ml anomaly'],
    summary: 'Get datafeed stats',
    description:
      'You can get statistics for multiple datafeeds in a single API request by\nusing a comma-separated list of datafeeds or a wildcard expression. You can\nget statistics for all datafeeds by using `_all`, by specifying `*` as the\n`<feed_id>`, or by omitting the `<feed_id>`. If the datafeed is stopped, the\nonly information you receive is the `datafeed_id` and the `state`.\nThis API returns a maximum of 10,000 datafeeds.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      datafeed_id: TypesIdsSchema,
      allow_no_match: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), datafeeds: v.array(MlTypesDatafeedStatsSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDatafeedsStats = os
  .route({
    method: 'GET',
    path: '/_ml/datafeeds/_stats',
    tags: ['ml anomaly'],
    summary: 'Get datafeed stats',
    description:
      'You can get statistics for multiple datafeeds in a single API request by\nusing a comma-separated list of datafeeds or a wildcard expression. You can\nget statistics for all datafeeds by using `_all`, by specifying `*` as the\n`<feed_id>`, or by omitting the `<feed_id>`. If the datafeed is stopped, the\nonly information you receive is the `datafeed_id` and the `state`.\nThis API returns a maximum of 10,000 datafeeds.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), datafeeds: v.array(MlTypesDatafeedStatsSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDatafeeds = os
  .route({
    method: 'GET',
    path: '/_ml/datafeeds',
    tags: ['ml anomaly'],
    summary: 'Get datafeeds configuration info',
    description:
      'You can get information for multiple datafeeds in a single API request by\nusing a comma-separated list of datafeeds or a wildcard expression. You can\nget information for all datafeeds by using `_all`, by specifying `*` as the\n`<feed_id>`, or by omitting the `<feed_id>`.\nThis API returns a maximum of 10,000 datafeeds.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      exclude_generated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), datafeeds: v.array(MlTypesDatafeedSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlFilters = os
  .route({
    method: 'GET',
    path: '/_ml/filters',
    tags: ['ml anomaly'],
    summary: 'Get filters',
    description:
      'You can get a single filter or all filters.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), filters: v.array(MlTypesFilterSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdResultsInfluencers = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/results/influencers',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for influencers',
    description:
      'Influencers are the entities that have contributed to, or are to blame for,\nthe anomalies. Influencer results are available only if an\n`influencer_field_name` is specified in the job configuration.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      influencer_score: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(TypesFieldSchema),
      start: v.optional(v.optional(TypesDateTimeSchema, '-1')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdResultsInfluencers = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/results/influencers',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job results for influencers',
    description:
      'Influencers are the entities that have contributed to, or are to blame for,\nthe anomalies. Influencer results are available only if an\n`influencer_field_name` is specified in the job configuration.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      influencer_score: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(TypesFieldSchema),
      start: v.optional(v.optional(TypesDateTimeSchema, '-1')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsStats = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/_stats',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job stats',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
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
  .output(v.object({ count: v.number(), jobs: v.array(MlTypesJobStatsSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdStats = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/_stats',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job stats',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      allow_no_match: v.optional(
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
  .output(v.object({ count: v.number(), jobs: v.array(MlTypesJobStatsSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectors = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection jobs configuration info',
    description:
      'You can get information for multiple anomaly detection jobs in a single API\nrequest by using a group name, a comma-separated list of jobs, or a wildcard\nexpression. You can get information for all anomaly detection jobs by using\n`_all`, by specifying `*` as the `<job_id>`, or by omitting the `<job_id>`.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exclude_generated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), jobs: v.array(MlTypesJobSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlMemoryStats = os
  .route({
    method: 'GET',
    path: '/_ml/memory/_stats',
    tags: ['ml'],
    summary: 'Get machine learning memory usage info',
    description:
      'Get information about how machine learning jobs and trained models are using memory,\non each node, both within the JVM heap, and natively, outside of the JVM.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      _nodes: TypesNodeStatisticsSchema,
      cluster_name: TypesNameSchema,
      nodes: v.record(v.string(), MlGetMemoryStatsMemorySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlMemoryNodeIdStats = os
  .route({
    method: 'GET',
    path: '/_ml/memory/{node_id}/_stats',
    tags: ['ml'],
    summary: 'Get machine learning memory usage info',
    description:
      'Get information about how machine learning jobs and trained models are using memory,\non each node, both within the JVM heap, and natively, outside of the JVM.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      node_id: TypesIdSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      _nodes: TypesNodeStatisticsSchema,
      cluster_name: TypesNameSchema,
      nodes: v.record(v.string(), MlGetMemoryStatsMemorySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgradeStats = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}/_upgrade/_stats',
    tags: ['ml anomaly'],
    summary: 'Get anomaly detection job model snapshot upgrade usage info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      snapshot_id: TypesIdSchema,
      allow_no_match: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.object({
      count: v.number(),
      model_snapshot_upgrades: v.array(MlTypesModelSnapshotUpgradeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdModelSnapshots = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots',
    tags: ['ml anomaly'],
    summary: 'Get model snapshots info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(TypesDateTimeSchema),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(TypesFieldSchema),
      start: v.optional(TypesDateTimeSchema),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ count: v.number(), model_snapshots: v.array(MlTypesModelSnapshotSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdModelSnapshots = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots',
    tags: ['ml anomaly'],
    summary: 'Get model snapshots info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(TypesDateTimeSchema),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(TypesFieldSchema),
      start: v.optional(TypesDateTimeSchema),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ count: v.number(), model_snapshots: v.array(MlTypesModelSnapshotSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdResultsOverallBuckets = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/results/overall_buckets',
    tags: ['ml anomaly'],
    summary: 'Get overall bucket results',
    description:
      "Retrievs overall bucket results that summarize the bucket results of\nmultiple anomaly detection jobs.\n\nThe `overall_score` is calculated by combining the scores of all the\nbuckets within the overall bucket span. First, the maximum\n`anomaly_score` per anomaly detection job in the overall bucket is\ncalculated. Then the `top_n` of those scores are averaged to result in\nthe `overall_score`. This means that you can fine-tune the\n`overall_score` so that it is more or less sensitive to the number of\njobs that detect an anomaly at the same time. For example, if you set\n`top_n` to `1`, the `overall_score` is the maximum bucket score in the\noverall bucket. Alternatively, if you set `top_n` to the number of jobs,\nthe `overall_score` is high only when all jobs detect anomalies in that\noverall bucket. If you set the `bucket_span` parameter (to a value\ngreater than its default), the `overall_score` is the maximum\n`overall_score` of the overall buckets that have a span equal to the\njobs' largest bucket span.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n",
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      bucket_span: v.optional(TypesDurationSchema),
      end: v.optional(TypesDateTimeSchema),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      overall_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      start: v.optional(TypesDateTimeSchema),
      top_n: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdResultsOverallBuckets = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/results/overall_buckets',
    tags: ['ml anomaly'],
    summary: 'Get overall bucket results',
    description:
      "Retrievs overall bucket results that summarize the bucket results of\nmultiple anomaly detection jobs.\n\nThe `overall_score` is calculated by combining the scores of all the\nbuckets within the overall bucket span. First, the maximum\n`anomaly_score` per anomaly detection job in the overall bucket is\ncalculated. Then the `top_n` of those scores are averaged to result in\nthe `overall_score`. This means that you can fine-tune the\n`overall_score` so that it is more or less sensitive to the number of\njobs that detect an anomaly at the same time. For example, if you set\n`top_n` to `1`, the `overall_score` is the maximum bucket score in the\noverall bucket. Alternatively, if you set `top_n` to the number of jobs,\nthe `overall_score` is high only when all jobs detect anomalies in that\noverall bucket. If you set the `bucket_span` parameter (to a value\ngreater than its default), the `overall_score` is the maximum\n`overall_score` of the overall buckets that have a span equal to the\njobs' largest bucket span.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n",
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      bucket_span: v.optional(TypesDurationSchema),
      end: v.optional(TypesDateTimeSchema),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      overall_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      start: v.optional(TypesDateTimeSchema),
      top_n: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlAnomalyDetectorsJobIdResultsRecords = os
  .route({
    method: 'GET',
    path: '/_ml/anomaly_detectors/{job_id}/results/records',
    tags: ['ml anomaly'],
    summary: 'Get anomaly records for an anomaly detection job',
    description:
      'Records contain the detailed analytical results. They describe the anomalous\nactivity that has been identified in the input data based on the detector\nconfiguration.\nThere can be many anomaly records depending on the characteristics and size\nof the input data. In practice, there are often too many to be able to\nmanually process them. The machine learning features therefore perform a\nsophisticated aggregation of the anomaly records into buckets.\nThe number of record results depends on the number of anomalies found in each\nbucket, which relates to the number of time series being modeled and the\nnumber of detectors.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      record_score: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(TypesFieldSchema, 'record_score')),
      start: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ count: v.number(), records: v.array(MlTypesAnomalySchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdResultsRecords = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/results/records',
    tags: ['ml anomaly'],
    summary: 'Get anomaly records for an anomaly detection job',
    description:
      'Records contain the detailed analytical results. They describe the anomalous\nactivity that has been identified in the input data based on the detector\nconfiguration.\nThere can be many anomaly records depending on the characteristics and size\nof the input data. In practice, there are often too many to be able to\nmanually process them. The machine learning features therefore perform a\nsophisticated aggregation of the anomaly records into buckets.\nThe number of record results depends on the number of anomalies found in each\nbucket, which relates to the number of time series being modeled and the\nnumber of detectors.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      desc: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      end: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      exclude_interim: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      record_score: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      sort: v.optional(v.optional(TypesFieldSchema, 'record_score')),
      start: v.optional(v.optional(TypesDateTimeSchema, '-1')),
      page: v.optional(MlTypesPageSchema),
    }),
  )
  .output(v.object({ count: v.number(), records: v.array(MlTypesAnomalySchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlTrainedModels = os
  .route({
    method: 'GET',
    path: '/_ml/trained_models',
    tags: ['ml trained model'],
    summary: 'Get trained model configuration info',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      decompress_definition: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      exclude_generated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      include: v.optional(MlTypesIncludeSchema),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      tags: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlTrainedModelsModelIdStats = os
  .route({
    method: 'GET',
    path: '/_ml/trained_models/{model_id}/_stats',
    tags: ['ml trained model'],
    summary: 'Get trained models usage info',
    description:
      'You can get usage information for multiple trained\nmodels in a single API request by using a comma-separated list of model IDs or a wildcard expression.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdsSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlTrainedModelsStats = os
  .route({
    method: 'GET',
    path: '/_ml/trained_models/_stats',
    tags: ['ml trained model'],
    summary: 'Get trained models usage info',
    description:
      'You can get usage information for multiple trained\nmodels in a single API request by using a comma-separated list of model IDs or a wildcard expression.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlTrainedModelsModelIdInfer = os
  .route({
    method: 'POST',
    path: '/_ml/trained_models/{model_id}/_infer',
    tags: ['ml trained model'],
    summary: 'Evaluate a trained model',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '10s')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlInfo = os
  .route({
    method: 'GET',
    path: '/_ml/info',
    tags: ['ml'],
    summary: 'Get machine learning information',
    description:
      'Get defaults and limits used by machine learning.\nThis endpoint is designed to be used by a user interface that needs to fully\nunderstand machine learning configurations where some options are not\nspecified, meaning that the defaults should be used. This endpoint may be\nused to find out what those defaults are. It also provides information about\nthe maximum size of machine learning jobs that could run in the current\ncluster configuration.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
  .output(
    v.object({
      defaults: MlInfoDefaultsSchema,
      limits: MlInfoLimitsSchema,
      upgrade_mode: v.boolean(),
      native_code: MlInfoNativeCodeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdOpen = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/_open',
    tags: ['ml anomaly'],
    summary: 'Open anomaly detection jobs',
    description:
      'An anomaly detection job must be opened to be ready to receive and analyze\ndata. It can be opened and closed multiple times throughout its lifecycle.\nWhen you open a new job, it starts with an empty model.\nWhen you open an existing job, the most recent model state is automatically\nloaded. The job is ready to resume its analysis from where it left off, once\nnew data is received.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30m')),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdData = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/_data',
    tags: ['ml anomaly'],
    summary: 'Send data to an anomaly detection job for analysis',
    description:
      'IMPORTANT: For each job, data can be accepted from only a single connection at a time.\nIt is not currently possible to post data to multiple jobs using wildcards or a comma-separated list.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
    deprecated: true,
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      reset_end: v.optional(TypesDateTimeSchema),
      reset_start: v.optional(TypesDateTimeSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDataFrameAnalyticsPreview = os
  .route({
    method: 'GET',
    path: '/_ml/data_frame/analytics/_preview',
    tags: ['ml data frame'],
    summary: 'Preview features used by data frame analytics',
    description:
      'Preview the extracted features used by a data frame analytics config.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDataFrameAnalyticsPreview = os
  .route({
    method: 'POST',
    path: '/_ml/data_frame/analytics/_preview',
    tags: ['ml data frame'],
    summary: 'Preview features used by data frame analytics',
    description:
      'Preview the extracted features used by a data frame analytics config.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDataFrameAnalyticsIdPreview = os
  .route({
    method: 'GET',
    path: '/_ml/data_frame/analytics/{id}/_preview',
    tags: ['ml data frame'],
    summary: 'Preview features used by data frame analytics',
    description:
      'Preview the extracted features used by a data frame analytics config.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDataFrameAnalyticsIdPreview = os
  .route({
    method: 'POST',
    path: '/_ml/data_frame/analytics/{id}/_preview',
    tags: ['ml data frame'],
    summary: 'Preview features used by data frame analytics',
    description:
      'Preview the extracted features used by a data frame analytics config.\n\n## Required authorization\n\n* Cluster privileges: `monitor_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDatafeedsDatafeedIdPreview = os
  .route({
    method: 'GET',
    path: '/_ml/datafeeds/{datafeed_id}/_preview',
    tags: ['ml anomaly'],
    summary: 'Preview a datafeed',
    description:
      'This API returns the first "page" of search results from a datafeed.\nYou can preview an existing datafeed or provide configuration details for a datafeed\nand anomaly detection job in the API. The preview shows the structure of the data\nthat will be passed to the anomaly detection engine.\nIMPORTANT: When Elasticsearch security features are enabled, the preview uses the credentials of the user that\ncalled the API. However, when the datafeed starts it uses the roles of the last user that created or updated the\ndatafeed. To get a preview that accurately reflects the behavior of the datafeed, use the appropriate credentials.\nYou can also use secondary authorization headers to supply the credentials.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDatafeedsDatafeedIdPreview = os
  .route({
    method: 'POST',
    path: '/_ml/datafeeds/{datafeed_id}/_preview',
    tags: ['ml anomaly'],
    summary: 'Preview a datafeed',
    description:
      'This API returns the first "page" of search results from a datafeed.\nYou can preview an existing datafeed or provide configuration details for a datafeed\nand anomaly detection job in the API. The preview shows the structure of the data\nthat will be passed to the anomaly detection engine.\nIMPORTANT: When Elasticsearch security features are enabled, the preview uses the credentials of the user that\ncalled the API. However, when the datafeed starts it uses the roles of the last user that created or updated the\ndatafeed. To get a preview that accurately reflects the behavior of the datafeed, use the appropriate credentials.\nYou can also use secondary authorization headers to supply the credentials.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMlDatafeedsPreview = os
  .route({
    method: 'GET',
    path: '/_ml/datafeeds/_preview',
    tags: ['ml anomaly'],
    summary: 'Preview a datafeed',
    description:
      'This API returns the first "page" of search results from a datafeed.\nYou can preview an existing datafeed or provide configuration details for a datafeed\nand anomaly detection job in the API. The preview shows the structure of the data\nthat will be passed to the anomaly detection engine.\nIMPORTANT: When Elasticsearch security features are enabled, the preview uses the credentials of the user that\ncalled the API. However, when the datafeed starts it uses the roles of the last user that created or updated the\ndatafeed. To get a preview that accurately reflects the behavior of the datafeed, use the appropriate credentials.\nYou can also use secondary authorization headers to supply the credentials.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDatafeedsPreview = os
  .route({
    method: 'POST',
    path: '/_ml/datafeeds/_preview',
    tags: ['ml anomaly'],
    summary: 'Preview a datafeed',
    description:
      'This API returns the first "page" of search results from a datafeed.\nYou can preview an existing datafeed or provide configuration details for a datafeed\nand anomaly detection job in the API. The preview shows the structure of the data\nthat will be passed to the anomaly detection engine.\nIMPORTANT: When Elasticsearch security features are enabled, the preview uses the credentials of the user that\ncalled the API. However, when the datafeed starts it uses the roles of the last user that created or updated the\ndatafeed. To get a preview that accurately reflects the behavior of the datafeed, use the appropriate credentials.\nYou can also use secondary authorization headers to supply the credentials.\n\n## Required authorization\n\n* Index privileges: `read`\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlTrainedModelsModelIdDefinitionPart = os
  .route({
    method: 'PUT',
    path: '/_ml/trained_models/{model_id}/definition/{part}',
    tags: ['ml trained model'],
    summary: 'Create part of a trained model definition',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdSchema,
      part: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMlTrainedModelsModelIdVocabulary = os
  .route({
    method: 'PUT',
    path: '/_ml/trained_models/{model_id}/vocabulary',
    tags: ['ml trained model'],
    summary: 'Create a trained model vocabulary',
    description:
      'This API is supported only for natural language processing (NLP) models.\nThe vocabulary is stored in the index as described in `inference_config.*.vocabulary` of the trained model definition.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdReset = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/_reset',
    tags: ['ml anomaly'],
    summary: 'Reset an anomaly detection job',
    description:
      'All model state and results are deleted. The job is ready to start over as if\nit had just been created.\nIt is not currently possible to reset multiple jobs using wildcards or a\ncomma separated list.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      delete_user_annotations: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdRevert = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}/_revert',
    tags: ['ml anomaly'],
    summary: 'Revert to a snapshot',
    description:
      'The machine learning features react quickly to anomalous input, learning new\nbehaviors in data. Highly anomalous input increases the variance in the\nmodels whilst the system learns whether this is a new step-change in behavior\nor a one-off event. In the case where this anomalous input is known to be a\none-off, then it might be appropriate to reset the model state to a time\nbefore this event. For example, you might consider reverting to a saved\nsnapshot after Black Friday or a critical system failure.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      snapshot_id: TypesIdSchema,
      delete_intervening_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ model: MlTypesModelSnapshotSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlSetUpgradeMode = os
  .route({
    method: 'POST',
    path: '/_ml/set_upgrade_mode',
    tags: ['ml'],
    summary: 'Set upgrade_mode for ML indices',
    description:
      'Sets a cluster wide upgrade_mode setting that prepares machine learning\nindices for an upgrade.\nWhen upgrading your cluster, in some circumstances you must restart your\nnodes and reindex your machine learning indices. In those circumstances,\nthere must be no machine learning jobs running. You can close the machine\nlearning jobs, do the upgrade, then open all the jobs again. Alternatively,\nyou can use this API to temporarily halt tasks associated with the jobs and\ndatafeeds and prevent new jobs from opening. You can also use this API\nduring upgrades that do not require you to reindex your machine learning\nindices, though stopping jobs is not a requirement in that case.\nYou can see the current value for the upgrade_mode setting by using the get\nmachine learning info API.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      enabled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDataFrameAnalyticsIdStart = os
  .route({
    method: 'POST',
    path: '/_ml/data_frame/analytics/{id}/_start',
    tags: ['ml data frame'],
    summary: 'Start a data frame analytics job',
    description:
      'A data frame analytics job can be started and stopped multiple times\nthroughout its lifecycle.\nIf the destination index does not exist, it is created automatically the\nfirst time you start the data frame analytics job. The\n`index.number_of_shards` and `index.number_of_replicas` settings for the\ndestination index are copied from the source index. If there are multiple\nsource indices, the destination index copies the highest setting values. The\nmappings for the destination index are also copied from the source indices.\nIf there are any mapping conflicts, the job fails to start.\nIf the destination index exists, it is used as is. You can therefore set up\nthe destination index in advance with custom settings and mappings.\n\n## Required authorization\n\n* Index privileges: `create_index`,`index`,`manage`,`read`,`view_index_metadata`\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({ id: TypesIdSchema, timeout: v.optional(v.optional(TypesDurationSchema, '20s')) }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDatafeedsDatafeedIdStart = os
  .route({
    method: 'POST',
    path: '/_ml/datafeeds/{datafeed_id}/_start',
    tags: ['ml anomaly'],
    summary: 'Start datafeeds',
    description:
      'A datafeed must be started in order to retrieve data from Elasticsearch. A datafeed can be started and stopped\nmultiple times throughout its lifecycle.\n\nBefore you can start a datafeed, the anomaly detection job must be open. Otherwise, an error occurs.\n\nIf you restart a stopped datafeed, it continues processing input data from the next millisecond after it was stopped.\nIf new data was indexed for that exact millisecond between stopping and starting, it will be ignored.\n\nWhen Elasticsearch security features are enabled, your datafeed remembers which roles the last user to create or\nupdate it had at the time of creation or update and runs the query using those same roles. If you provided secondary\nauthorization headers when you created or updated the datafeed, those credentials are used instead.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      datafeed_id: TypesIdSchema,
      end: v.optional(TypesDateTimeSchema),
      start: v.optional(TypesDateTimeSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '20s')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlTrainedModelsModelIdDeploymentStart = os
  .route({
    method: 'POST',
    path: '/_ml/trained_models/{model_id}/deployment/_start',
    tags: ['ml trained model'],
    summary: 'Start a trained model deployment',
    description:
      'It allocates the model to every machine learning node.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdSchema,
      cache_size: v.optional(TypesByteSizeSchema),
      deployment_id: v.optional(v.string()),
      number_of_allocations: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      priority: v.optional(MlTypesTrainingPrioritySchema),
      queue_capacity: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1024',
          ),
          v.metadata({ default: 1024 }),
        ),
      ),
      threads_per_allocation: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '20s')),
      wait_for: v.optional(v.optional(MlTypesDeploymentAllocationStateSchema, 'started')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDataFrameAnalyticsIdStop = os
  .route({
    method: 'POST',
    path: '/_ml/data_frame/analytics/{id}/_stop',
    tags: ['ml data frame'],
    summary: 'Stop data frame analytics jobs',
    description:
      'A data frame analytics job can be started and stopped multiple times\nthroughout its lifecycle.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '20s')),
    }),
  )
  .output(v.object({ stopped: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDatafeedsDatafeedIdStop = os
  .route({
    method: 'POST',
    path: '/_ml/datafeeds/{datafeed_id}/_stop',
    tags: ['ml anomaly'],
    summary: 'Stop datafeeds',
    description:
      'A datafeed that is stopped ceases to retrieve data from Elasticsearch. A datafeed can be started and stopped\nmultiple times throughout its lifecycle.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      datafeed_id: TypesIdSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '20s')),
      close_job: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.object({ stopped: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlTrainedModelsModelIdDeploymentStop = os
  .route({
    method: 'POST',
    path: '/_ml/trained_models/{model_id}/deployment/_stop',
    tags: ['ml trained model'],
    summary: 'Stop a trained model deployment',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdSchema,
      allow_no_match: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      force: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      id: v.optional(
        v.pipe(
          TypesIdSchema,
          v.description('If provided, must be the same identifier as in the path.'),
        ),
      ),
    }),
  )
  .output(v.object({ stopped: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDataFrameAnalyticsIdUpdate = os
  .route({
    method: 'POST',
    path: '/_ml/data_frame/analytics/{id}/_update',
    tags: ['ml data frame'],
    summary: 'Update a data frame analytics job',
    description:
      '\n\n## Required authorization\n\n* Index privileges: `read`,`create_index`,`manage`,`index`,`view_index_metadata`\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      id: TypesIdSchema,
      description: v.optional(v.pipe(v.string(), v.description('A description of the job.'))),
      model_memory_limit: v.optional(
        v.pipe(
          v.optional(v.string(), '1gb'),
          v.description(
            'The approximate maximum amount of memory resources that are permitted for\nanalytical processing. If your `elasticsearch.yml` file contains an\n`xpack.ml.max_model_memory_limit` setting, an error occurs when you try\nto create data frame analytics jobs that have `model_memory_limit` values\ngreater than that setting.',
          ),
        ),
      ),
      max_num_threads: v.optional(
        v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'The maximum number of threads to be used by the analysis. Using more\nthreads may decrease the time necessary to complete the analysis at the\ncost of using more CPU. Note that the process may use additional threads\nfor operational functionality other than the analysis itself.',
          ),
        ),
      ),
      allow_lazy_start: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether this job can start when there is insufficient machine\nlearning node capacity for it to be immediately assigned to a node.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlDatafeedsDatafeedIdUpdate = os
  .route({
    method: 'POST',
    path: '/_ml/datafeeds/{datafeed_id}/_update',
    tags: ['ml anomaly'],
    summary: 'Update a datafeed',
    description:
      'You must stop and start the datafeed for the changes to be applied.\nWhen Elasticsearch security features are enabled, your datafeed remembers which roles the user who updated it had at\nthe time of the update and runs the query using those same roles. If you provide secondary authorization headers,\nthose credentials are used instead.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      datafeed_id: TypesIdSchema,
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      ignore_unavailable: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
      query: v.optional(
        v.pipe(
          v.optional(TypesQueryDslQueryContainerSchema, '{"match_all": {"boost": 1}}'),
          v.description(
            'The Elasticsearch query domain-specific language (DSL). This value corresponds to the query object in an\nElasticsearch search POST body. All the options that are supported by Elasticsearch can be used, as this\nobject is passed verbatim to Elasticsearch. Note that if you change the query, the analyzed data is also\nchanged. Therefore, the time required to learn might be long and the understandability of the results is\nunpredictable. If you want to make significant changes to the source data, it is recommended that you\nclone the job and datafeed and make the amendments in the clone. Let both run in parallel and close one\nwhen you are satisfied with the results of the job.',
          ),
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
      scroll_size: v.optional(
        v.pipe(
          v.optional(v.number(), 1000),
          v.description(
            'The size parameter that is used in Elasticsearch searches when the datafeed does not use aggregations.\nThe maximum value is the value of `index.max_result_window`.',
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlFiltersFilterIdUpdate = os
  .route({
    method: 'POST',
    path: '/_ml/filters/{filter_id}/_update',
    tags: ['ml anomaly'],
    summary: 'Update a filter',
    description:
      'Updates the description of a filter, adds items, or removes items from the list.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdUpdate = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/_update',
    tags: ['ml anomaly'],
    summary: 'Update an anomaly detection job',
    description:
      'Updates certain properties of an anomaly detection job.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      allow_lazy_open: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Advanced configuration option. Specifies whether this job can open when\nthere is insufficient machine learning node capacity for it to be\nimmediately assigned to a node. If `false` and a machine learning node\nwith capacity to run the job cannot immediately be found, the open\nanomaly detection jobs API returns an error. However, this is also\nsubject to the cluster-wide `xpack.ml.max_lazy_ml_nodes` setting. If this\noption is set to `true`, the open anomaly detection jobs API does not\nreturn an error and the job waits in the opening state until sufficient\nmachine learning node capacity is available.',
          ),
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
      daily_model_snapshot_retention_after_days: v.optional(
        v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies a period of time (in days)\nafter which only the first snapshot per day is retained. This period is\nrelative to the timestamp of the most recent snapshot for this job. Valid\nvalues range from 0 to `model_snapshot_retention_days`. For jobs created\nbefore version 7.8.0, the default value matches\n`model_snapshot_retention_days`.',
          ),
        ),
      ),
      model_snapshot_retention_days: v.optional(
        v.pipe(
          v.optional(v.number(), 10),
          v.description(
            'Advanced configuration option, which affects the automatic removal of old\nmodel snapshots for this job. It specifies the maximum period of time (in\ndays) that snapshots are retained. This period is relative to the\ntimestamp of the most recent snapshot for this job.',
          ),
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
          v.description('Settings related to how categorization interacts with partition fields.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpdate = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}/_update',
    tags: ['ml anomaly'],
    summary: 'Update a snapshot',
    description:
      'Updates certain properties of a snapshot.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      snapshot_id: TypesIdSchema,
      description: v.optional(
        v.pipe(v.string(), v.description('A description of the model snapshot.')),
      ),
      retain: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, this snapshot will not be deleted during automatic cleanup of\nsnapshots older than `model_snapshot_retention_days`. However, this\nsnapshot will be deleted when the job is deleted.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ acknowledged: v.boolean(), model: MlTypesModelSnapshotSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlTrainedModelsModelIdDeploymentUpdate = os
  .route({
    method: 'POST',
    path: '/_ml/trained_models/{model_id}/deployment/_update',
    tags: ['ml trained model'],
    summary: 'Update a trained model deployment',
    description: '\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      model_id: TypesIdSchema,
      number_of_allocations: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMlAnomalyDetectorsJobIdModelSnapshotsSnapshotIdUpgrade = os
  .route({
    method: 'POST',
    path: '/_ml/anomaly_detectors/{job_id}/model_snapshots/{snapshot_id}/_upgrade',
    tags: ['ml anomaly'],
    summary: 'Upgrade a snapshot',
    description:
      'Upgrade an anomaly detection model snapshot to the latest major version.\nOver time, older snapshot formats are deprecated and removed. Anomaly\ndetection jobs support only snapshots that are from the current or previous\nmajor version.\nThis API provides a means to upgrade a snapshot to the current major version.\nThis aids in preparing the cluster for an upgrade to the next major version.\nOnly one snapshot per anomaly detection job can be upgraded at a time and the\nupgraded snapshot cannot be the current snapshot of the anomaly detection\njob.\n\n## Required authorization\n\n* Cluster privileges: `manage_ml`\n',
  })
  .input(
    v.object({
      job_id: TypesIdSchema,
      snapshot_id: TypesIdSchema,
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30m')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
