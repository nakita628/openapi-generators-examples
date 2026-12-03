import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema,
  CcrFollowInfoFollowerIndexSchema,
  CcrTypesFollowIndexStatsSchema,
  EqlSearchResultPositionSchema,
  EqlTypesEqlSearchResponseBaseSchema,
  FleetTypesCheckpointSchema,
  GlobalBulkResponseItemSchema,
  GlobalExplainExplanationDetailSchema,
  GlobalFieldCapsFieldCapabilitySchema,
  GlobalGetGetResultSchema,
  GlobalKnnEvalKnnEvalFailureSchema,
  GlobalKnnEvalKnnEvalQuerySourceSchema,
  GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
  GlobalKnnEvalKnnEvalReportedSettingsSchema,
  GlobalKnnEvalKnnEvalResultSchema,
  GlobalKnnEvalKnnEvalSettingsSchema,
  GlobalKnnEvalKnnEvalVectorOpsKindSchema,
  GlobalMgetOperationSchema,
  GlobalMgetResponseItemSchema,
  GlobalMsearchMultiSearchResultSchema,
  GlobalMsearchResponseItemSchema,
  GlobalMtermvectorsOperationSchema,
  GlobalMtermvectorsTermVectorsResultSchema,
  GlobalRankEvalRankEvalMetricDetailSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalTemplateSchema,
  GlobalSearchMvtTypesCoordinateSchema,
  GlobalSearchMvtTypesGridAggregationTypeSchema,
  GlobalSearchMvtTypesGridTypeSchema,
  GlobalSearchMvtTypesZoomLevelSchema,
  GlobalSearchResponseBodySchema,
  GlobalSearchShardsSearchShardsNodeAttributesSchema,
  GlobalSearchShardsShardStoreIndexSchema,
  GlobalSearchTypesFieldCollapseSchema,
  GlobalSearchTypesHighlightSchema,
  GlobalSearchTypesHitsMetadataSchema,
  GlobalSearchTypesPointInTimeReferenceSchema,
  GlobalSearchTypesProfileSchema,
  GlobalSearchTypesRescoreSchema,
  GlobalSearchTypesSourceConfigParamSchema,
  GlobalSearchTypesSuggestSchema,
  GlobalSearchTypesSuggesterSchema,
  GlobalSearchTypesTrackHitsSchema,
  GlobalTermvectorsFilterSchema,
  GlobalTermvectorsTermVectorSchema,
  GlobalUpdateUpdateWriteResponseBaseSchema,
  GraphTypesConnectionSchema,
  GraphTypesExploreControlsSchema,
  GraphTypesHopSchema,
  GraphTypesVertexDefinitionSchema,
  GraphTypesVertexSchema,
  IlmExplainLifecycleLifecycleExplainSchema,
  IndicesAddBlockAddIndicesBlockStatusSchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesCloseCloseIndexResultSchema,
  IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema,
  IndicesFieldUsageStatsFieldsUsageBodySchema,
  IndicesForcemergeTypesForceMergeResponseBodySchema,
  IndicesGetAliasTypesIndexAliasesSchema,
  IndicesGetFeaturesSchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  IndicesRecoveryRecoveryStatusSchema,
  IndicesReloadSearchAnalyzersReloadResultSchema,
  IndicesRemoveBlockRemoveIndicesBlockStatusSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesTypesAliasSchema,
  IndicesTypesAliasesResponseBodySchema,
  IndicesTypesIndexCheckOnStartupSchema,
  IndicesTypesIndexRoutingSchema,
  IndicesTypesIndexSegmentSortSchema,
  IndicesTypesIndexSettingBlocksSchema,
  IndicesTypesIndexSettingsAnalysisSchema,
  IndicesTypesIndexSettingsLifecycleSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesIndexSettingsTimeSeriesSchema,
  IndicesTypesIndexSettingsUnassignedSchema,
  IndicesTypesIndexStateSchema,
  IndicesTypesIndexVersioningSchema,
  IndicesTypesIndexingPressureSchema,
  IndicesTypesIndexingSlowlogSettingsSchema,
  IndicesTypesIndicesBlockOptionsSchema,
  IndicesTypesMappingLimitSettingsSchema,
  IndicesTypesMergeSchema,
  IndicesTypesQueriesSchema,
  IndicesTypesRequestsSchema,
  IndicesTypesSamplingMethodSchema,
  IndicesTypesSettingsAnalyzeSchema,
  IndicesTypesSettingsHighlightSchema,
  IndicesTypesSettingsQueryStringSchema,
  IndicesTypesSettingsSearchSchema,
  IndicesTypesSettingsSimilaritySchema,
  IndicesTypesSoftDeletesSchema,
  IndicesTypesStorageSchema,
  IndicesTypesTranslogSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
  MigrationDeprecationsDeprecationSchema,
  RollupGetRollupIndexCapsIndexCapabilitiesSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  SpecUtilsNullValueSchema,
  SpecUtilsStringifiedEpochTimeUnitMillisSchema,
  SpecUtilsStringifiedintegerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesAnalysisCharFilterSchema,
  TypesAnalysisTokenFilterSchema,
  TypesAnalysisTokenizerSchema,
  TypesBulkByPaginatedSearchFailureSchema,
  TypesByteSizeSchema,
  TypesClusterStatisticsSchema,
  TypesCommonStatsFlagsSchema,
  TypesConflictsSchema,
  TypesDateTimeSchema,
  TypesDurationLargeSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesElasticsearchVersionInfoSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesIdsSchema,
  TypesIndexAliasSchema,
  TypesIndexNameSchema,
  TypesIndicesResponseBaseSchema,
  TypesIndicesSchema,
  TypesInlineGetSchema,
  TypesKnnSearchSchema,
  TypesLevelSchema,
  TypesMapboxVectorTilesSchema,
  TypesMappingDynamicMappingSchema,
  TypesMappingDynamicTemplateSchema,
  TypesMappingFieldNamesFieldSchema,
  TypesMappingPropertySchema,
  TypesMappingRoutingFieldSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesMappingSourceFieldSchema,
  TypesMappingTypeMappingSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesNodeShardSchema,
  TypesOpTypeSchema,
  TypesPipelineNameSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRankContainerSchema,
  TypesRefreshSchema,
  TypesReindexStatusSchema,
  TypesRetriesSchema,
  TypesRetrieverContainerSchema,
  TypesRoutingSchema,
  TypesScriptFieldSchema,
  TypesScriptSchema,
  TypesScriptSourceSchema,
  TypesScrollIdSchema,
  TypesSearchTypeSchema,
  TypesSequenceNumberSchema,
  TypesShardFailureSchema,
  TypesShardStatisticsSchema,
  TypesShardsOperationResponseBaseSchema,
  TypesSlicedScrollSchema,
  TypesSlicesSchema,
  TypesSortResultsSchema,
  TypesSortSchema,
  TypesSuggestModeSchema,
  TypesTaskIdSchema,
  TypesUintSchema,
  TypesUuidSchema,
  TypesVersionNumberSchema,
  TypesVersionTypeSchema,
  TypesWaitForActiveShardsSchema,
  TypesWriteResponseBaseSchema,
} from '../components'

export const postIndexAsyncSearch = os
  .route({
    method: 'POST',
    path: '/{index}/_async_search',
    tags: ['search'],
    summary: 'Run an async search',
    description:
      'When the primary sort of the results is an indexed field, shards get sorted based on minimum and maximum value that they hold for that field. Partial results become available following the sort criteria that was requested.\n\nWarning: Asynchronous search does not support scroll or search requests that include only the suggest section.\n\nBy default, Elasticsearch does not allow you to store an async search response larger than 10Mb and an attempt to do this results in an error.\nThe maximum allowed size for a stored async search response can be set by changing the `search.max_async_search_response_size` cluster level setting.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      wait_for_completion_timeout: v.optional(v.optional(TypesDurationSchema, '1s')),
      keep_alive: v.optional(v.optional(TypesDurationSchema, '5d')),
      keep_on_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      allow_partial_search_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      batched_reduce_size: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      docvalue_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_throttled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      lenient: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max_concurrent_shard_requests: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      preference: v.optional(v.optional(v.string(), 'random')),
      request_cache: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      stats: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      stored_fields: v.optional(TypesFieldsSchema),
      suggest_field: v.optional(TypesFieldSchema),
      suggest_mode: v.optional(v.optional(TypesSuggestModeSchema, 'missing')),
      suggest_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      suggest_text: v.optional(v.string()),
      terminate_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(TypesDurationSchema),
      track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema),
      track_scores: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      seq_no_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      q: v.optional(v.string()),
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
            '10',
          ),
          v.metadata({ default: 10 }),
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
      sort: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
      collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
      ext: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
        ),
      ),
      highlight: v.optional(GlobalSearchTypesHighlightSchema),
      indices_boost: v.optional(
        v.pipe(
          v.array(v.record(v.string(), v.number())),
          v.description('Boosts the _score of documents from specified indices.'),
        ),
      ),
      knn: v.optional(
        v.pipe(
          v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
          v.description('Defines the approximate kNN search to run.'),
        ),
      ),
      min_score: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          ),
        ),
      ),
      post_filter: v.optional(TypesQueryDslQueryContainerSchema),
      profile: v.optional(v.boolean()),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Defines the search definition using the Query DSL.'),
        ),
      ),
      rescore: v.optional(
        v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
      ),
      script_fields: v.optional(
        v.pipe(
          v.record(v.string(), TypesScriptFieldSchema),
          v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
        ),
      ),
      search_after: v.optional(TypesSortResultsSchema),
      slice: v.optional(TypesSlicedScrollSchema),
      fields: v.optional(
        v.pipe(
          v.array(TypesQueryDslFieldAndFormatSchema),
          v.description(
            'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          ),
        ),
      ),
      suggest: v.optional(GlobalSearchTypesSuggesterSchema),
      pit: v.optional(
        v.pipe(
          GlobalSearchTypesPointInTimeReferenceSchema,
          v.description(
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
          ),
        ),
      ),
    }),
  )
  .output(AsyncSearchTypesAsyncSearchDocumentResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexBulk = os
  .route({
    method: 'POST',
    path: '/{index}/_bulk',
    tags: ['document'],
    summary: 'Bulk index or delete documents',
    description:
      'Perform multiple `index`, `create`, `delete`, and `update` actions in a single request.\nThis reduces overhead and can greatly increase indexing speed.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or index alias:\n\n* To use the `create` action, you must have the `create_doc`, `create`, `index`, or `write` index privilege. Data streams support only the `create` action.\n* To use the `index` action, you must have the `create`, `index`, or `write` index privilege.\n* To use the `delete` action, you must have the `delete` or `write` index privilege.\n* To use the `update` action, you must have the `index` or `write` index privilege.\n* To automatically create a data stream or index with a bulk API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege.\n* To make the result of a bulk operation visible to search using the `refresh` parameter, you must have the `maintenance` or `manage` index privilege.\n\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\nThe actions are specified in the request body using a newline delimited JSON (NDJSON) structure:\n\n```\naction_and_meta_data\\n\noptional_source\\n\naction_and_meta_data\\n\noptional_source\\n\n....\naction_and_meta_data\\n\noptional_source\\n\n```\n\nThe `index` and `create` actions expect a source on the next line and have the same semantics as the `op_type` parameter in the standard index API.\nA `create` action fails if a document with the same ID already exists in the target\nAn `index` action adds or replaces a document as necessary.\n\nNOTE: Data streams support only the `create` action.\nTo update or delete a document in a data stream, you must target the backing index containing the document.\n\nAn `update` action expects that the partial doc, upsert, and script and its options are specified on the next line.\n\nA `delete` action does not expect a source on the next line and has the same semantics as the standard delete API.\n\nNOTE: The final line of data must end with a newline character (`\\n`).\nEach newline character may be preceded by a carriage return (`\\r`).\nWhen sending NDJSON data to the `_bulk` endpoint, use a `Content-Type` header of `application/json` or `application/x-ndjson`.\nBecause this format uses literal newline characters (`\\n`) as delimiters, make sure that the JSON actions and sources are not pretty printed.\n\nIf you provide a target in the request path, it is used for any actions that don\'t explicitly specify an `_index` argument.\n\nA note on the format: the idea here is to make processing as fast as possible.\nAs some of the actions are redirected to other shards on other nodes, only `action_meta_data` is parsed on the receiving node side.\n\nClient libraries using this protocol should try and strive to do something similar on the client side, and reduce buffering as much as possible.\n\nThere is no "correct" number of actions to perform in a single bulk request.\nExperiment with different settings to find the optimal size for your particular workload.\nNote that Elasticsearch limits the maximum size of a HTTP request to 100mb by default so clients must ensure that no request exceeds this size.\nIt is not possible to index a single document that exceeds the size limit, so you must pre-process any such documents into smaller pieces before sending them to Elasticsearch.\nFor instance, split documents into pages or chapters before indexing them, or store raw binary data in a system outside Elasticsearch and replace the raw data with a link to the external system in the documents that you send to Elasticsearch.\n\n**Client suppport for bulk requests**\n\nSome of the officially supported clients provide helpers to assist with bulk requests and reindexing:\n\n* Go: Check out `esutil.BulkIndexer`\n* Perl: Check out `Search::Elasticsearch::Client::5_0::Bulk` and `Search::Elasticsearch::Client::5_0::Scroll`\n* Python: Check out `elasticsearch.helpers.*`\n* JavaScript: Check out `client.helpers.*`\n* Java: Check out `co.elastic.clients.elasticsearch._helpers.bulk.BulkIngester`\n* .NET: Check out `BulkAllObservable`\n* PHP: Check out bulk indexing.\n* Ruby: Check out `Elasticsearch::Helpers::BulkHelper`\n\n**Submitting bulk requests with cURL**\n\nIf you\'re providing text file input to `curl`, you must use the `--data-binary` flag instead of plain `-d`.\nThe latter doesn\'t preserve newlines. For example:\n\n```\n$ cat requests\n{ "index" : { "_index" : "test", "_id" : "1" } }\n{ "field1" : "value1" }\n$ curl -s -H "Content-Type: application/x-ndjson" -XPOST localhost:9200/_bulk --data-binary "@requests"; echo\n{"took":7, "errors": false, "items":[{"index":{"_index":"test","_id":"1","_version":1,"result":"created","forced_refresh":false}}]}\n```\n\n**Optimistic concurrency control**\n\nEach `index` and `delete` action within a bulk API call may include the `if_seq_no` and `if_primary_term` parameters in their respective action and meta data lines.\nThe `if_seq_no` and `if_primary_term` parameters control how operations are run, based on the last modification to existing documents. See Optimistic concurrency control for more details.\n\n**Versioning**\n\nEach bulk item can include the version value using the `version` field.\nIt automatically follows the behavior of the index or delete operation based on the `_version` mapping.\nIt also support the `version_type`.\n\n**Routing**\n\nEach bulk item can include the routing value using the `routing` field.\nIt automatically follows the behavior of the index or delete operation based on the `_routing` mapping.\n\nNOTE: Data streams do not support custom routing unless they were created with the `allow_custom_routing` setting enabled in the template.\n\n**Refresh**\n\nControl when the changes made by this request are visible to search.\n\nNOTE: Only the shards that receive the bulk request will be affected by refresh.\nImagine a `_bulk?refresh=wait_for` request with three documents in it that happen to be routed to different shards in an index with five shards.\nThe request will only wait for those three shards to refresh.\nThe other two shards that make up the index do not participate in the `_bulk` request at all.\n\nYou might want to disable the refresh interval temporarily to improve indexing throughput for large bulk requests.\nRefer to the linked documentation for step-by-step instructions using the index settings API.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`create`,`delete`,`index`,`write`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      include_source_on_error: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      list_executed_pipelines: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pipeline: v.optional(v.string()),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      routing: v.optional(TypesRoutingSchema),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      require_data_stream: v.optional(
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
      errors: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, one or more of the operations in the bulk request did not complete successfully.',
        ),
      ),
      items: v.pipe(
        v.array(v.record(v.string(), GlobalBulkResponseItemSchema)),
        v.description(
          'The result of each operation in the bulk request, in the order they were submitted.',
        ),
      ),
      took: v.pipe(
        v.number(),
        v.description('The length of time, in milliseconds, it took to process the bulk request.'),
      ),
      ingest_took: v.optional(v.number()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexBulk = os
  .route({
    method: 'PUT',
    path: '/{index}/_bulk',
    tags: ['document'],
    summary: 'Bulk index or delete documents',
    description:
      'Perform multiple `index`, `create`, `delete`, and `update` actions in a single request.\nThis reduces overhead and can greatly increase indexing speed.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or index alias:\n\n* To use the `create` action, you must have the `create_doc`, `create`, `index`, or `write` index privilege. Data streams support only the `create` action.\n* To use the `index` action, you must have the `create`, `index`, or `write` index privilege.\n* To use the `delete` action, you must have the `delete` or `write` index privilege.\n* To use the `update` action, you must have the `index` or `write` index privilege.\n* To automatically create a data stream or index with a bulk API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege.\n* To make the result of a bulk operation visible to search using the `refresh` parameter, you must have the `maintenance` or `manage` index privilege.\n\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\nThe actions are specified in the request body using a newline delimited JSON (NDJSON) structure:\n\n```\naction_and_meta_data\\n\noptional_source\\n\naction_and_meta_data\\n\noptional_source\\n\n....\naction_and_meta_data\\n\noptional_source\\n\n```\n\nThe `index` and `create` actions expect a source on the next line and have the same semantics as the `op_type` parameter in the standard index API.\nA `create` action fails if a document with the same ID already exists in the target\nAn `index` action adds or replaces a document as necessary.\n\nNOTE: Data streams support only the `create` action.\nTo update or delete a document in a data stream, you must target the backing index containing the document.\n\nAn `update` action expects that the partial doc, upsert, and script and its options are specified on the next line.\n\nA `delete` action does not expect a source on the next line and has the same semantics as the standard delete API.\n\nNOTE: The final line of data must end with a newline character (`\\n`).\nEach newline character may be preceded by a carriage return (`\\r`).\nWhen sending NDJSON data to the `_bulk` endpoint, use a `Content-Type` header of `application/json` or `application/x-ndjson`.\nBecause this format uses literal newline characters (`\\n`) as delimiters, make sure that the JSON actions and sources are not pretty printed.\n\nIf you provide a target in the request path, it is used for any actions that don\'t explicitly specify an `_index` argument.\n\nA note on the format: the idea here is to make processing as fast as possible.\nAs some of the actions are redirected to other shards on other nodes, only `action_meta_data` is parsed on the receiving node side.\n\nClient libraries using this protocol should try and strive to do something similar on the client side, and reduce buffering as much as possible.\n\nThere is no "correct" number of actions to perform in a single bulk request.\nExperiment with different settings to find the optimal size for your particular workload.\nNote that Elasticsearch limits the maximum size of a HTTP request to 100mb by default so clients must ensure that no request exceeds this size.\nIt is not possible to index a single document that exceeds the size limit, so you must pre-process any such documents into smaller pieces before sending them to Elasticsearch.\nFor instance, split documents into pages or chapters before indexing them, or store raw binary data in a system outside Elasticsearch and replace the raw data with a link to the external system in the documents that you send to Elasticsearch.\n\n**Client suppport for bulk requests**\n\nSome of the officially supported clients provide helpers to assist with bulk requests and reindexing:\n\n* Go: Check out `esutil.BulkIndexer`\n* Perl: Check out `Search::Elasticsearch::Client::5_0::Bulk` and `Search::Elasticsearch::Client::5_0::Scroll`\n* Python: Check out `elasticsearch.helpers.*`\n* JavaScript: Check out `client.helpers.*`\n* Java: Check out `co.elastic.clients.elasticsearch._helpers.bulk.BulkIngester`\n* .NET: Check out `BulkAllObservable`\n* PHP: Check out bulk indexing.\n* Ruby: Check out `Elasticsearch::Helpers::BulkHelper`\n\n**Submitting bulk requests with cURL**\n\nIf you\'re providing text file input to `curl`, you must use the `--data-binary` flag instead of plain `-d`.\nThe latter doesn\'t preserve newlines. For example:\n\n```\n$ cat requests\n{ "index" : { "_index" : "test", "_id" : "1" } }\n{ "field1" : "value1" }\n$ curl -s -H "Content-Type: application/x-ndjson" -XPOST localhost:9200/_bulk --data-binary "@requests"; echo\n{"took":7, "errors": false, "items":[{"index":{"_index":"test","_id":"1","_version":1,"result":"created","forced_refresh":false}}]}\n```\n\n**Optimistic concurrency control**\n\nEach `index` and `delete` action within a bulk API call may include the `if_seq_no` and `if_primary_term` parameters in their respective action and meta data lines.\nThe `if_seq_no` and `if_primary_term` parameters control how operations are run, based on the last modification to existing documents. See Optimistic concurrency control for more details.\n\n**Versioning**\n\nEach bulk item can include the version value using the `version` field.\nIt automatically follows the behavior of the index or delete operation based on the `_version` mapping.\nIt also support the `version_type`.\n\n**Routing**\n\nEach bulk item can include the routing value using the `routing` field.\nIt automatically follows the behavior of the index or delete operation based on the `_routing` mapping.\n\nNOTE: Data streams do not support custom routing unless they were created with the `allow_custom_routing` setting enabled in the template.\n\n**Refresh**\n\nControl when the changes made by this request are visible to search.\n\nNOTE: Only the shards that receive the bulk request will be affected by refresh.\nImagine a `_bulk?refresh=wait_for` request with three documents in it that happen to be routed to different shards in an index with five shards.\nThe request will only wait for those three shards to refresh.\nThe other two shards that make up the index do not participate in the `_bulk` request at all.\n\nYou might want to disable the refresh interval temporarily to improve indexing throughput for large bulk requests.\nRefer to the linked documentation for step-by-step instructions using the index settings API.\n\n## Required authorization\n\n* Index privileges: `create_doc`,`create`,`delete`,`index`,`write`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      include_source_on_error: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      list_executed_pipelines: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      pipeline: v.optional(v.string()),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      routing: v.optional(TypesRoutingSchema),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      require_data_stream: v.optional(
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
      errors: v.pipe(
        v.boolean(),
        v.description(
          'If `true`, one or more of the operations in the bulk request did not complete successfully.',
        ),
      ),
      items: v.pipe(
        v.array(v.record(v.string(), GlobalBulkResponseItemSchema)),
        v.description(
          'The result of each operation in the bulk request, in the order they were submitted.',
        ),
      ),
      took: v.pipe(
        v.number(),
        v.description('The length of time, in milliseconds, it took to process the bulk request.'),
      ),
      ingest_took: v.optional(v.number()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexCcrFollow = os
  .route({
    method: 'PUT',
    path: '/{index}/_ccr/follow',
    tags: ['ccr'],
    summary: 'Create a follower',
    description:
      'Create a cross-cluster replication follower index that follows a specific leader index.\nWhen the API returns, the follower index exists and cross-cluster replication starts replicating operations from the leader index to the follower index.\n\n## Required authorization\n\n* Index privileges: `manage_follow_index`\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '0')),
      data_stream_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the leader index is part of a data stream, the name to which the local data stream for the followed index should be renamed.',
          ),
        ),
      ),
      leader_index: v.pipe(
        TypesIndexNameSchema,
        v.description('The name of the index in the leader cluster to follow.'),
      ),
      max_outstanding_read_requests: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The maximum number of outstanding reads requests from the remote cluster.',
          ),
        ),
      ),
      max_outstanding_write_requests: v.optional(
        v.pipe(
          v.number(),
          v.description('The maximum number of outstanding write requests on the follower.'),
        ),
      ),
      max_read_request_operation_count: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The maximum number of operations to pull per read from the remote cluster.',
          ),
        ),
      ),
      max_read_request_size: v.optional(
        v.pipe(
          TypesByteSizeSchema,
          v.description(
            'The maximum size in bytes of per read of a batch of operations pulled from the remote cluster.',
          ),
        ),
      ),
      max_retry_delay: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'The maximum time to wait before retrying an operation that failed exceptionally. An exponential backoff strategy is employed when\nretrying.',
          ),
        ),
      ),
      max_write_buffer_count: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The maximum number of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will be\ndeferred until the number of queued operations goes below the limit.',
          ),
        ),
      ),
      max_write_buffer_size: v.optional(
        v.pipe(
          TypesByteSizeSchema,
          v.description(
            'The maximum total bytes of operations that can be queued for writing. When this limit is reached, reads from the remote cluster will\nbe deferred until the total bytes of queued operations goes below the limit.',
          ),
        ),
      ),
      max_write_request_operation_count: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The maximum number of operations per bulk write request executed on the follower.',
          ),
        ),
      ),
      max_write_request_size: v.optional(
        v.pipe(
          TypesByteSizeSchema,
          v.description(
            'The maximum total bytes of operations per bulk write request executed on the follower.',
          ),
        ),
      ),
      read_poll_timeout: v.optional(
        v.pipe(
          TypesDurationSchema,
          v.description(
            'The maximum time to wait for new operations on the remote cluster when the follower index is synchronized with the leader index.\nWhen the timeout has elapsed, the poll for operations will return to the follower so that it can update some statistics.\nThen the follower will immediately attempt to read from the leader again.',
          ),
        ),
      ),
      remote_cluster: v.pipe(
        v.string(),
        v.description('The remote cluster containing the leader index.'),
      ),
      settings: v.optional(
        v.pipe(
          IndicesTypesIndexSettingsSchema,
          v.description('Settings to override from the leader index.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      follow_index_created: v.boolean(),
      follow_index_shards_acked: v.boolean(),
      index_following_started: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexCcrInfo = os
  .route({
    method: 'GET',
    path: '/{index}/_ccr/info',
    tags: ['ccr'],
    summary: 'Get follower information',
    description:
      'Get information about all cross-cluster replication follower indices.\nFor example, the results include follower index names, leader index names, replication options, and whether the follower indices are active or paused.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.object({ follower_indices: v.array(CcrFollowInfoFollowerIndexSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexCcrStats = os
  .route({
    method: 'GET',
    path: '/{index}/_ccr/stats',
    tags: ['ccr'],
    summary: 'Get follower stats',
    description:
      'Get cross-cluster replication follower stats.\nThe API returns shard-level stats about the "following tasks" associated with each shard for the specified indices.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      indices: v.pipe(
        v.array(CcrTypesFollowIndexStatsSchema),
        v.description('An array of follower index statistics.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCcrForgetFollower = os
  .route({
    method: 'POST',
    path: '/{index}/_ccr/forget_follower',
    tags: ['ccr'],
    summary: 'Forget a follower',
    description:
      'Remove the cross-cluster replication follower retention leases from the leader.\n\nA following index takes out retention leases on its leader index.\nThese leases are used to increase the likelihood that the shards of the leader index retain the history of operations that the shards of the following index need to run replication.\nWhen a follower index is converted to a regular index by the unfollow API (either by directly calling the API or by index lifecycle management tasks), these leases are removed.\nHowever, removal of the leases can fail, for example when the remote cluster containing the leader index is unavailable.\nWhile the leases will eventually expire on their own, their extended existence can cause the leader index to hold more history than necessary and prevent index lifecycle management from performing some operations on the leader index.\nThis API exists to enable manually removing the leases when the unfollow API is unable to do so.\n\nNOTE: This API does not stop replication by a following index. If you use this API with a follower index that is still actively following, the following index will add back retention leases on the leader.\nThe only purpose of this API is to handle the case of failure to remove the following retention leases after the unfollow API is invoked.\n\n## Required authorization\n\n* Index privileges: `manage_leader_index`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      follower_cluster: v.optional(v.string()),
      follower_index: v.optional(TypesIndexNameSchema),
      follower_index_uuid: v.optional(TypesUuidSchema),
      leader_remote_cluster: v.optional(v.string()),
    }),
  )
  .output(v.object({ _shards: TypesShardStatisticsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCcrPauseFollow = os
  .route({
    method: 'POST',
    path: '/{index}/_ccr/pause_follow',
    tags: ['ccr'],
    summary: 'Pause a follower',
    description:
      'Pause a cross-cluster replication follower index.\nThe follower index will not fetch any additional operations from the leader index.\nYou can resume following with the resume follower API.\nYou can pause and resume a follower index to change the configuration of the following task.\n\n## Required authorization\n\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCcrResumeFollow = os
  .route({
    method: 'POST',
    path: '/{index}/_ccr/resume_follow',
    tags: ['ccr'],
    summary: 'Resume a follower',
    description:
      'Resume a cross-cluster replication follower index that was paused.\nThe follower index could have been paused with the pause follower API.\nAlternatively it could be paused due to replication that cannot be retried due to failures during following tasks.\nWhen this API returns, the follower index will resume fetching operations from the leader index.\n\n## Required authorization\n\n* Index privileges: `manage_follow_index`\n* Cluster privileges: `manage_ccr`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      max_outstanding_read_requests: v.optional(v.number()),
      max_outstanding_write_requests: v.optional(v.number()),
      max_read_request_operation_count: v.optional(v.number()),
      max_read_request_size: v.optional(v.string()),
      max_retry_delay: v.optional(TypesDurationSchema),
      max_write_buffer_count: v.optional(v.number()),
      max_write_buffer_size: v.optional(v.string()),
      max_write_request_operation_count: v.optional(v.number()),
      max_write_request_size: v.optional(v.string()),
      read_poll_timeout: v.optional(TypesDurationSchema),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCcrUnfollow = os
  .route({
    method: 'POST',
    path: '/{index}/_ccr/unfollow',
    tags: ['ccr'],
    summary: 'Unfollow an index',
    description:
      'Convert a cross-cluster replication follower index to a regular index.\nThe API stops the following task associated with a follower index and removes index metadata and settings associated with cross-cluster replication.\nThe follower index must be paused and closed before you call the unfollow API.\n\n> info\n> Currently cross-cluster replication does not support converting an existing regular index to a follower index. Converting a follower index to a regular index is an irreversible operation.\n\n## Required authorization\n\n* Index privileges: `manage_follow_index`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexCount = os
  .route({
    method: 'GET',
    path: '/{index}/_count',
    tags: ['search'],
    summary: 'Count search results',
    description:
      'Get the number of documents matching a query.\n\nThe query can be provided either by using a simple query string as a parameter, or by defining Query DSL within the request body.\nThe query is optional. When no query is provided, the API uses `match_all` to count all the documents.\n\nThe count API supports multi-target syntax. You can run a single count API search across multiple data streams and indices.\n\nThe operation is broadcast across all shards.\nFor each shard ID group, a replica is chosen and the search is run against it.\nThis means that replicas increase the scalability of the count.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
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
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      min_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      preference: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
      stats: v.optional(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.string(),
        ]),
      ),
      terminate_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      q: v.optional(v.string()),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), _shards: TypesShardStatisticsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCount = os
  .route({
    method: 'POST',
    path: '/{index}/_count',
    tags: ['search'],
    summary: 'Count search results',
    description:
      'Get the number of documents matching a query.\n\nThe query can be provided either by using a simple query string as a parameter, or by defining Query DSL within the request body.\nThe query is optional. When no query is provided, the API uses `match_all` to count all the documents.\n\nThe count API supports multi-target syntax. You can run a single count API search across multiple data streams and indices.\n\nThe operation is broadcast across all shards.\nFor each shard ID group, a replica is chosen and the search is run against it.\nThis means that replicas increase the scalability of the count.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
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
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      min_score: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      preference: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
      stats: v.optional(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.string(),
        ]),
      ),
      terminate_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      q: v.optional(v.string()),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Defines the search query using Query DSL. A request body query cannot be used\nwith the `q` query string parameter.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ count: v.number(), _shards: TypesShardStatisticsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCreateId = os
  .route({
    method: 'POST',
    path: '/{index}/_create/{id}',
    tags: ['document'],
    summary: 'Create a new document in the index',
    description:
      "You can index a new JSON document with the `/<target>/_doc/` or `/<target>/_create/<_id>` APIs\nUsing `_create` guarantees that the document is indexed only if it does not already exist.\nIt returns a 409 response when a document with a same ID already exists in the index.\nTo update an existing document, you must use the `/<target>/_doc/` API.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or index alias:\n\n* To add a document using the `PUT /<target>/_create/<_id>` or `POST /<target>/_create/<_id>` request formats, you must have the `create_doc`, `create`, `index`, or `write` index privilege.\n* To automatically create a data stream or index with this API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege.\n\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\n**Automatically create data streams and indices**\n\nIf the request's target doesn't exist and matches an index template with a `data_stream` definition, the index operation automatically creates the data stream.\n\nIf the target doesn't exist and doesn't match a data stream template, the operation automatically creates the index and applies any matching index templates.\n\nNOTE: Elasticsearch includes several built-in index templates. To avoid naming collisions with these templates, refer to index pattern documentation.\n\nIf no mapping exists, the index operation creates a dynamic mapping.\nBy default, new fields and objects are automatically added to the mapping if needed.\n\nAutomatic index creation is controlled by the `action.auto_create_index` setting.\nIf it is `true`, any index can be created automatically.\nYou can modify this setting to explicitly allow or block automatic creation of indices that match specified patterns or set it to `false` to turn off automatic index creation entirely.\nSpecify a comma-separated list of patterns you want to allow or prefix each pattern with `+` or `-` to indicate whether it should be allowed or blocked.\nWhen a list is specified, the default behaviour is to disallow.\n\nNOTE: The `action.auto_create_index` setting affects the automatic creation of indices only.\nIt does not affect the creation of data streams.\n\n**Routing**\n\nBy default, shard placement — or routing — is controlled by using a hash of the document's ID value.\nFor more explicit control, the value fed into the hash function used by the router can be directly specified on a per-operation basis using the `routing` parameter.\n\nWhen setting up explicit mapping, you can also use the `_routing` field to direct the index operation to extract the routing value from the document itself.\nThis does come at the (very minimal) cost of an additional document parsing pass.\nIf the `_routing` mapping is defined and set to be required, the index operation will fail if no routing value is provided or extracted.\n\nNOTE: Data streams do not support custom routing unless they were created with the `allow_custom_routing` setting enabled in the template.\n\n**Distributed**\n\nThe index operation is directed to the primary shard based on its route and performed on the actual node containing this shard.\nAfter the primary shard completes the operation, if needed, the update is distributed to applicable replicas.\n\n**Active shards**\n\nTo improve the resiliency of writes to the system, indexing operations can be configured to wait for a certain number of active shard copies before proceeding with the operation.\nIf the requisite number of active shard copies are not available, then the write operation must wait and retry, until either the requisite shard copies have started or a timeout occurs.\nBy default, write operations only wait for the primary shards to be active before proceeding (that is to say `wait_for_active_shards` is `1`).\nThis default can be overridden in the index settings dynamically by setting `index.write.wait_for_active_shards`.\nTo alter this behavior per operation, use the `wait_for_active_shards request` parameter.\n\nValid values are all or any positive integer up to the total number of configured copies per shard in the index (which is `number_of_replicas`+1).\nSpecifying a negative value or a number greater than the number of shard copies will throw an error.\n\nFor example, suppose you have a cluster of three nodes, A, B, and C and you create an index index with the number of replicas set to 3 (resulting in 4 shard copies, one more copy than there are nodes).\nIf you attempt an indexing operation, by default the operation will only ensure the primary copy of each shard is available before proceeding.\nThis means that even if B and C went down and A hosted the primary shard copies, the indexing operation would still proceed with only one copy of the data.\nIf `wait_for_active_shards` is set on the request to `3` (and all three nodes are up), the indexing operation will require 3 active shard copies before proceeding.\nThis requirement should be met because there are 3 active nodes in the cluster, each one holding a copy of the shard.\nHowever, if you set `wait_for_active_shards` to `all` (or to `4`, which is the same in this situation), the indexing operation will not proceed as you do not have all 4 copies of each shard active in the index.\nThe operation will timeout unless a new node is brought up in the cluster to host the fourth copy of the shard.\n\nIt is important to note that this setting greatly reduces the chances of the write operation not writing to the requisite number of shard copies, but it does not completely eliminate the possibility, because this check occurs before the write operation starts.\nAfter the write operation is underway, it is still possible for replication to fail on any number of shard copies but still succeed on the primary.\nThe `_shards` section of the API response reveals the number of shard copies on which replication succeeded and failed.\n\n## Required authorization\n\n* Index privileges: `create`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      include_source_on_error: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      pipeline: v.optional(v.string()),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      require_data_stream: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
    }),
  )
  .output(TypesWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexCreateId = os
  .route({
    method: 'PUT',
    path: '/{index}/_create/{id}',
    tags: ['document'],
    summary: 'Create a new document in the index',
    description:
      "You can index a new JSON document with the `/<target>/_doc/` or `/<target>/_create/<_id>` APIs\nUsing `_create` guarantees that the document is indexed only if it does not already exist.\nIt returns a 409 response when a document with a same ID already exists in the index.\nTo update an existing document, you must use the `/<target>/_doc/` API.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or index alias:\n\n* To add a document using the `PUT /<target>/_create/<_id>` or `POST /<target>/_create/<_id>` request formats, you must have the `create_doc`, `create`, `index`, or `write` index privilege.\n* To automatically create a data stream or index with this API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege.\n\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\n**Automatically create data streams and indices**\n\nIf the request's target doesn't exist and matches an index template with a `data_stream` definition, the index operation automatically creates the data stream.\n\nIf the target doesn't exist and doesn't match a data stream template, the operation automatically creates the index and applies any matching index templates.\n\nNOTE: Elasticsearch includes several built-in index templates. To avoid naming collisions with these templates, refer to index pattern documentation.\n\nIf no mapping exists, the index operation creates a dynamic mapping.\nBy default, new fields and objects are automatically added to the mapping if needed.\n\nAutomatic index creation is controlled by the `action.auto_create_index` setting.\nIf it is `true`, any index can be created automatically.\nYou can modify this setting to explicitly allow or block automatic creation of indices that match specified patterns or set it to `false` to turn off automatic index creation entirely.\nSpecify a comma-separated list of patterns you want to allow or prefix each pattern with `+` or `-` to indicate whether it should be allowed or blocked.\nWhen a list is specified, the default behaviour is to disallow.\n\nNOTE: The `action.auto_create_index` setting affects the automatic creation of indices only.\nIt does not affect the creation of data streams.\n\n**Routing**\n\nBy default, shard placement — or routing — is controlled by using a hash of the document's ID value.\nFor more explicit control, the value fed into the hash function used by the router can be directly specified on a per-operation basis using the `routing` parameter.\n\nWhen setting up explicit mapping, you can also use the `_routing` field to direct the index operation to extract the routing value from the document itself.\nThis does come at the (very minimal) cost of an additional document parsing pass.\nIf the `_routing` mapping is defined and set to be required, the index operation will fail if no routing value is provided or extracted.\n\nNOTE: Data streams do not support custom routing unless they were created with the `allow_custom_routing` setting enabled in the template.\n\n**Distributed**\n\nThe index operation is directed to the primary shard based on its route and performed on the actual node containing this shard.\nAfter the primary shard completes the operation, if needed, the update is distributed to applicable replicas.\n\n**Active shards**\n\nTo improve the resiliency of writes to the system, indexing operations can be configured to wait for a certain number of active shard copies before proceeding with the operation.\nIf the requisite number of active shard copies are not available, then the write operation must wait and retry, until either the requisite shard copies have started or a timeout occurs.\nBy default, write operations only wait for the primary shards to be active before proceeding (that is to say `wait_for_active_shards` is `1`).\nThis default can be overridden in the index settings dynamically by setting `index.write.wait_for_active_shards`.\nTo alter this behavior per operation, use the `wait_for_active_shards request` parameter.\n\nValid values are all or any positive integer up to the total number of configured copies per shard in the index (which is `number_of_replicas`+1).\nSpecifying a negative value or a number greater than the number of shard copies will throw an error.\n\nFor example, suppose you have a cluster of three nodes, A, B, and C and you create an index index with the number of replicas set to 3 (resulting in 4 shard copies, one more copy than there are nodes).\nIf you attempt an indexing operation, by default the operation will only ensure the primary copy of each shard is available before proceeding.\nThis means that even if B and C went down and A hosted the primary shard copies, the indexing operation would still proceed with only one copy of the data.\nIf `wait_for_active_shards` is set on the request to `3` (and all three nodes are up), the indexing operation will require 3 active shard copies before proceeding.\nThis requirement should be met because there are 3 active nodes in the cluster, each one holding a copy of the shard.\nHowever, if you set `wait_for_active_shards` to `all` (or to `4`, which is the same in this situation), the indexing operation will not proceed as you do not have all 4 copies of each shard active in the index.\nThe operation will timeout unless a new node is brought up in the cluster to host the fourth copy of the shard.\n\nIt is important to note that this setting greatly reduces the chances of the write operation not writing to the requisite number of shard copies, but it does not completely eliminate the possibility, because this check occurs before the write operation starts.\nAfter the write operation is underway, it is still possible for replication to fail on any number of shard copies but still succeed on the primary.\nThe `_shards` section of the API response reveals the number of shard copies on which replication succeeded and failed.\n\n## Required authorization\n\n* Index privileges: `create`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      include_source_on_error: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      pipeline: v.optional(v.string()),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      require_data_stream: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
    }),
  )
  .output(TypesWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexDocId = os
  .route({
    method: 'GET',
    path: '/{index}/_doc/{id}',
    tags: ['document'],
    summary: 'Get a document by its ID',
    description:
      "Get a document and its source or stored fields from an index.\n\nBy default, this API is realtime and is not affected by the refresh rate of the index (when data will become visible for search).\nIn the case where stored fields are requested with the `stored_fields` parameter and the document has been updated but is not yet refreshed, the API will have to parse and analyze the source to extract the stored fields.\nTo turn off realtime behavior, set the `realtime` parameter to false.\n\n**Source filtering**\n\nBy default, the API returns the contents of the `_source` field unless you have used the `stored_fields` parameter or the `_source` field is turned off.\nYou can turn off `_source` retrieval by using the `_source` parameter:\n\n```\nGET my-index-000001/_doc/0?_source=false\n```\n\nIf you only need one or two fields from the `_source`, use the `_source_includes` or `_source_excludes` parameters to include or filter out particular fields.\nThis can be helpful with large documents where partial retrieval can save on network overhead\nBoth parameters take a comma separated list of fields or wildcard expressions.\nFor example:\n\n```\nGET my-index-000001/_doc/0?_source_includes=*.id&_source_excludes=entities\n```\n\nIf you only want to specify includes, you can use a shorter notation:\n\n```\nGET my-index-000001/_doc/0?_source=*.id\n```\n\n**Routing**\n\nIf routing is used during indexing, the routing value also needs to be specified to retrieve a document.\nFor example:\n\n```\nGET my-index-000001/_doc/2?routing=user1\n```\n\nThis request gets the document with ID 2, but it is routed based on the user.\nThe document is not fetched if the correct routing is not specified.\n\n**Distributed**\n\nThe GET operation is hashed into a specific shard ID.\nIt is then redirected to one of the replicas within that shard ID and returns the result.\nThe replicas are the primary shard and its replicas within that shard ID group.\nThis means that the more replicas you have, the better your GET scaling will be.\n\n**Versioning support**\n\nYou can use the `version` parameter to retrieve the document only if its current version is equal to the specified one.\n\nInternally, Elasticsearch has marked the old document as deleted and added an entirely new document.\nThe old version of the document doesn't disappear immediately, although you won't be able to access it.\nElasticsearch cleans up deleted documents in the background as you continue to index more data.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_exclude_vectors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source_includes: v.optional(TypesFieldsSchema),
      stored_fields: v.optional(TypesFieldsSchema),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
    }),
  )
  .output(GlobalGetGetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexDocId = os
  .route({
    method: 'POST',
    path: '/{index}/_doc/{id}',
    tags: ['document'],
    summary: 'Create or update a document in an index',
    description:
      "Add a JSON document to the specified data stream or index and make it searchable.\nIf the target is an index and the document already exists, the request updates the document and increments its version.\n\nNOTE: You cannot use this API to send update requests for existing documents in a data stream.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or index alias:\n\n* To add or overwrite a document using the `PUT /<target>/_doc/<_id>` request format, you must have the `create`, `index`, or `write` index privilege.\n* To add a document using the `POST /<target>/_doc/` request format, you must have the `create_doc`, `create`, `index`, or `write` index privilege.\n* To automatically create a data stream or index with this API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege.\n\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\nNOTE: Replica shards might not all be started when an indexing operation returns successfully.\nBy default, only the primary is required. Set `wait_for_active_shards` to change this default behavior (this parameter is not available in Elasticsearch Serverless).\n\n**Automatically create data streams and indices**\n\nIf the request's target doesn't exist and matches an index template with a `data_stream` definition, the index operation automatically creates the data stream.\n\nIf the target doesn't exist and doesn't match a data stream template, the operation automatically creates the index and applies any matching index templates.\n\nNOTE: Elasticsearch includes several built-in index templates. To avoid naming collisions with these templates, refer to index pattern documentation.\n\nIf no mapping exists, the index operation creates a dynamic mapping.\nBy default, new fields and objects are automatically added to the mapping if needed.\n\nAutomatic index creation is controlled by the `action.auto_create_index` setting.\nIf it is `true`, any index can be created automatically.\nYou can modify this setting to explicitly allow or block automatic creation of indices that match specified patterns or set it to `false` to turn off automatic index creation entirely.\nSpecify a comma-separated list of patterns you want to allow or prefix each pattern with `+` or `-` to indicate whether it should be allowed or blocked.\nWhen a list is specified, the default behaviour is to disallow.\n\nNOTE: The `action.auto_create_index` setting affects the automatic creation of indices only.\nIt does not affect the creation of data streams.\n\n**Optimistic concurrency control**\n\nIndex operations can be made conditional and only be performed if the last modification to the document was assigned the sequence number and primary term specified by the `if_seq_no` and `if_primary_term` parameters.\nIf a mismatch is detected, the operation will result in a `VersionConflictException` and a status code of `409`.\n\n**Routing**\n\nBy default, shard placement — or routing — is controlled by using a hash of the document's ID value.\nFor more explicit control, the value fed into the hash function used by the router can be directly specified on a per-operation basis using the `routing` parameter.\n\nWhen setting up explicit mapping, you can also use the `_routing` field to direct the index operation to extract the routing value from the document itself.\nThis does come at the (very minimal) cost of an additional document parsing pass.\nIf the `_routing` mapping is defined and set to be required, the index operation will fail if no routing value is provided or extracted.\n\nNOTE: Data streams do not support custom routing unless they were created with the `allow_custom_routing` setting enabled in the template.\n\n**Distributed**\n\nThe index operation is directed to the primary shard based on its route and performed on the actual node containing this shard.\nAfter the primary shard completes the operation, if needed, the update is distributed to applicable replicas.\n\n**Active shards**\n\nTo improve the resiliency of writes to the system, indexing operations can be configured to wait for a certain number of active shard copies before proceeding with the operation.\nIf the requisite number of active shard copies are not available, then the write operation must wait and retry, until either the requisite shard copies have started or a timeout occurs.\nBy default, write operations only wait for the primary shards to be active before proceeding (that is to say `wait_for_active_shards` is `1`).\nThis default can be overridden in the index settings dynamically by setting `index.write.wait_for_active_shards`.\nTo alter this behavior per operation, use the `wait_for_active_shards request` parameter (this parameter is not available in Elasticsearch Serverless).\n\nValid values are all or any positive integer up to the total number of configured copies per shard in the index (which is `number_of_replicas`+1).\nSpecifying a negative value or a number greater than the number of shard copies will throw an error.\n\nFor example, suppose you have a cluster of three nodes, A, B, and C and you create an index index with the number of replicas set to 3 (resulting in 4 shard copies, one more copy than there are nodes).\nIf you attempt an indexing operation, by default the operation will only ensure the primary copy of each shard is available before proceeding.\nThis means that even if B and C went down and A hosted the primary shard copies, the indexing operation would still proceed with only one copy of the data.\nIf `wait_for_active_shards` is set on the request to `3` (and all three nodes are up), the indexing operation will require 3 active shard copies before proceeding.\nThis requirement should be met because there are 3 active nodes in the cluster, each one holding a copy of the shard.\nHowever, if you set `wait_for_active_shards` to `all` (or to `4`, which is the same in this situation), the indexing operation will not proceed as you do not have all 4 copies of each shard active in the index.\nThe operation will timeout unless a new node is brought up in the cluster to host the fourth copy of the shard.\n\nIt is important to note that this setting greatly reduces the chances of the write operation not writing to the requisite number of shard copies, but it does not completely eliminate the possibility, because this check occurs before the write operation starts.\nAfter the write operation is underway, it is still possible for replication to fail on any number of shard copies but still succeed on the primary.\nThe `_shards` section of the API response reveals the number of shard copies on which replication succeeded and failed.\n\n**No operation (noop) updates**\n\nWhen updating a document by using this API, a new version of the document is always created even if the document hasn't changed.\nIf this isn't acceptable use the `_update` API with `detect_noop` set to `true`.\nThe `detect_noop` option isn't available on this API because it doesn’t fetch the old source and isn't able to compare it against the new source.\n\nThere isn't a definitive rule for when noop updates aren't acceptable.\nIt's a combination of lots of factors like how frequently your data source sends updates that are actually noops and how many queries per second Elasticsearch runs on the shard receiving the updates.\n\n**Versioning**\n\nEach indexed document is given a version number.\nBy default, internal versioning is used that starts at 1 and increments with each update, deletes included.\nOptionally, the version number can be set to an external value (for example, if maintained in a database).\nTo enable this functionality, `version_type` should be set to `external`.\nThe value provided must be a numeric, long value greater than or equal to 0, and less than around `9.2e+18`.\n\nNOTE: Versioning is completely real time, and is not affected by the near real time aspects of search operations.\nIf no version is provided, the operation runs without any version checks.\n\nWhen using the external version type, the system checks to see if the version number passed to the index request is greater than the version of the currently stored document.\nIf true, the document will be indexed and the new version number used.\nIf the value provided is less than or equal to the stored document's version number, a version conflict will occur and the index operation will fail. For example:\n\n```\nPUT my-index-000001/_doc/1?version=2&version_type=external\n{\n  \"user\": {\n    \"id\": \"elkbee\"\n  }\n}\n```\n\nIn this example, the operation will succeed since the supplied version of 2 is higher than the current document version of 1.\nIf the document was already updated and its version was set to 2 or higher, the indexing command will fail and result in a conflict (409 HTTP status code).\n\nA nice side effect is that there is no need to maintain strict ordering of async indexing operations run as a result of changes to a source database, as long as version numbers from the source database are used.\nEven the simple case of updating the Elasticsearch index using data from a database is simplified if external versioning is used, as only the latest version will be used if the index operations arrive out of order.\n\n## Required authorization\n\n* Index privileges: `index`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      if_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      if_seq_no: v.optional(TypesSequenceNumberSchema),
      include_source_on_error: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      op_type: v.optional(TypesOpTypeSchema),
      pipeline: v.optional(v.string()),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      require_data_stream: v.optional(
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
  .output(TypesWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexDocId = os
  .route({
    method: 'PUT',
    path: '/{index}/_doc/{id}',
    tags: ['document'],
    summary: 'Create or update a document in an index',
    description:
      "Add a JSON document to the specified data stream or index and make it searchable.\nIf the target is an index and the document already exists, the request updates the document and increments its version.\n\nNOTE: You cannot use this API to send update requests for existing documents in a data stream.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or index alias:\n\n* To add or overwrite a document using the `PUT /<target>/_doc/<_id>` request format, you must have the `create`, `index`, or `write` index privilege.\n* To add a document using the `POST /<target>/_doc/` request format, you must have the `create_doc`, `create`, `index`, or `write` index privilege.\n* To automatically create a data stream or index with this API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege.\n\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\nNOTE: Replica shards might not all be started when an indexing operation returns successfully.\nBy default, only the primary is required. Set `wait_for_active_shards` to change this default behavior (this parameter is not available in Elasticsearch Serverless).\n\n**Automatically create data streams and indices**\n\nIf the request's target doesn't exist and matches an index template with a `data_stream` definition, the index operation automatically creates the data stream.\n\nIf the target doesn't exist and doesn't match a data stream template, the operation automatically creates the index and applies any matching index templates.\n\nNOTE: Elasticsearch includes several built-in index templates. To avoid naming collisions with these templates, refer to index pattern documentation.\n\nIf no mapping exists, the index operation creates a dynamic mapping.\nBy default, new fields and objects are automatically added to the mapping if needed.\n\nAutomatic index creation is controlled by the `action.auto_create_index` setting.\nIf it is `true`, any index can be created automatically.\nYou can modify this setting to explicitly allow or block automatic creation of indices that match specified patterns or set it to `false` to turn off automatic index creation entirely.\nSpecify a comma-separated list of patterns you want to allow or prefix each pattern with `+` or `-` to indicate whether it should be allowed or blocked.\nWhen a list is specified, the default behaviour is to disallow.\n\nNOTE: The `action.auto_create_index` setting affects the automatic creation of indices only.\nIt does not affect the creation of data streams.\n\n**Optimistic concurrency control**\n\nIndex operations can be made conditional and only be performed if the last modification to the document was assigned the sequence number and primary term specified by the `if_seq_no` and `if_primary_term` parameters.\nIf a mismatch is detected, the operation will result in a `VersionConflictException` and a status code of `409`.\n\n**Routing**\n\nBy default, shard placement — or routing — is controlled by using a hash of the document's ID value.\nFor more explicit control, the value fed into the hash function used by the router can be directly specified on a per-operation basis using the `routing` parameter.\n\nWhen setting up explicit mapping, you can also use the `_routing` field to direct the index operation to extract the routing value from the document itself.\nThis does come at the (very minimal) cost of an additional document parsing pass.\nIf the `_routing` mapping is defined and set to be required, the index operation will fail if no routing value is provided or extracted.\n\nNOTE: Data streams do not support custom routing unless they were created with the `allow_custom_routing` setting enabled in the template.\n\n**Distributed**\n\nThe index operation is directed to the primary shard based on its route and performed on the actual node containing this shard.\nAfter the primary shard completes the operation, if needed, the update is distributed to applicable replicas.\n\n**Active shards**\n\nTo improve the resiliency of writes to the system, indexing operations can be configured to wait for a certain number of active shard copies before proceeding with the operation.\nIf the requisite number of active shard copies are not available, then the write operation must wait and retry, until either the requisite shard copies have started or a timeout occurs.\nBy default, write operations only wait for the primary shards to be active before proceeding (that is to say `wait_for_active_shards` is `1`).\nThis default can be overridden in the index settings dynamically by setting `index.write.wait_for_active_shards`.\nTo alter this behavior per operation, use the `wait_for_active_shards request` parameter (this parameter is not available in Elasticsearch Serverless).\n\nValid values are all or any positive integer up to the total number of configured copies per shard in the index (which is `number_of_replicas`+1).\nSpecifying a negative value or a number greater than the number of shard copies will throw an error.\n\nFor example, suppose you have a cluster of three nodes, A, B, and C and you create an index index with the number of replicas set to 3 (resulting in 4 shard copies, one more copy than there are nodes).\nIf you attempt an indexing operation, by default the operation will only ensure the primary copy of each shard is available before proceeding.\nThis means that even if B and C went down and A hosted the primary shard copies, the indexing operation would still proceed with only one copy of the data.\nIf `wait_for_active_shards` is set on the request to `3` (and all three nodes are up), the indexing operation will require 3 active shard copies before proceeding.\nThis requirement should be met because there are 3 active nodes in the cluster, each one holding a copy of the shard.\nHowever, if you set `wait_for_active_shards` to `all` (or to `4`, which is the same in this situation), the indexing operation will not proceed as you do not have all 4 copies of each shard active in the index.\nThe operation will timeout unless a new node is brought up in the cluster to host the fourth copy of the shard.\n\nIt is important to note that this setting greatly reduces the chances of the write operation not writing to the requisite number of shard copies, but it does not completely eliminate the possibility, because this check occurs before the write operation starts.\nAfter the write operation is underway, it is still possible for replication to fail on any number of shard copies but still succeed on the primary.\nThe `_shards` section of the API response reveals the number of shard copies on which replication succeeded and failed.\n\n**No operation (noop) updates**\n\nWhen updating a document by using this API, a new version of the document is always created even if the document hasn't changed.\nIf this isn't acceptable use the `_update` API with `detect_noop` set to `true`.\nThe `detect_noop` option isn't available on this API because it doesn’t fetch the old source and isn't able to compare it against the new source.\n\nThere isn't a definitive rule for when noop updates aren't acceptable.\nIt's a combination of lots of factors like how frequently your data source sends updates that are actually noops and how many queries per second Elasticsearch runs on the shard receiving the updates.\n\n**Versioning**\n\nEach indexed document is given a version number.\nBy default, internal versioning is used that starts at 1 and increments with each update, deletes included.\nOptionally, the version number can be set to an external value (for example, if maintained in a database).\nTo enable this functionality, `version_type` should be set to `external`.\nThe value provided must be a numeric, long value greater than or equal to 0, and less than around `9.2e+18`.\n\nNOTE: Versioning is completely real time, and is not affected by the near real time aspects of search operations.\nIf no version is provided, the operation runs without any version checks.\n\nWhen using the external version type, the system checks to see if the version number passed to the index request is greater than the version of the currently stored document.\nIf true, the document will be indexed and the new version number used.\nIf the value provided is less than or equal to the stored document's version number, a version conflict will occur and the index operation will fail. For example:\n\n```\nPUT my-index-000001/_doc/1?version=2&version_type=external\n{\n  \"user\": {\n    \"id\": \"elkbee\"\n  }\n}\n```\n\nIn this example, the operation will succeed since the supplied version of 2 is higher than the current document version of 1.\nIf the document was already updated and its version was set to 2 or higher, the indexing command will fail and result in a conflict (409 HTTP status code).\n\nA nice side effect is that there is no need to maintain strict ordering of async indexing operations run as a result of changes to a source database, as long as version numbers from the source database are used.\nEven the simple case of updating the Elasticsearch index using data from a database is simplified if external versioning is used, as only the latest version will be used if the index operations arrive out of order.\n\n## Required authorization\n\n* Index privileges: `index`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      if_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      if_seq_no: v.optional(TypesSequenceNumberSchema),
      include_source_on_error: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      op_type: v.optional(TypesOpTypeSchema),
      pipeline: v.optional(v.string()),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      require_data_stream: v.optional(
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
  .output(TypesWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexDocId = os
  .route({
    method: 'DELETE',
    path: '/{index}/_doc/{id}',
    tags: ['document'],
    summary: 'Delete a document',
    description:
      "Remove a JSON document from the specified index.\n\nNOTE: You cannot send deletion requests directly to a data stream.\nTo delete a document in a data stream, you must target the backing index containing the document.\n\n**Optimistic concurrency control**\n\nDelete operations can be made conditional and only be performed if the last modification to the document was assigned the sequence number and primary term specified by the `if_seq_no` and `if_primary_term` parameters.\nIf a mismatch is detected, the operation will result in a `VersionConflictException` and a status code of `409`.\n\n**Versioning**\n\nEach document indexed is versioned.\nWhen deleting a document, the version can be specified to make sure the relevant document you are trying to delete is actually being deleted and it has not changed in the meantime.\nEvery write operation run on a document, deletes included, causes its version to be incremented.\nThe version number of a deleted document remains available for a short time after deletion to allow for control of concurrent operations.\nThe length of time for which a deleted document's version remains available is determined by the `index.gc_deletes` index setting.\n\n**Routing**\n\nIf routing is used during indexing, the routing value also needs to be specified to delete a document.\n\nIf the `_routing` mapping is set to `required` and no routing value is specified, the delete API throws a `RoutingMissingException` and rejects the request.\n\nFor example:\n\n```\nDELETE /my-index-000001/_doc/1?routing=shard-1\n```\n\nThis request deletes the document with ID 1, but it is routed based on the user.\nThe document is not deleted if the correct routing is not specified.\n\n**Distributed**\n\nThe delete operation gets hashed into a specific shard ID.\nIt then gets redirected into the primary shard within that ID group and replicated (if needed) to shard replicas within that ID group.\n\n## Required authorization\n\n* Index privileges: `delete`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      if_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      if_seq_no: v.optional(TypesSequenceNumberSchema),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
    }),
  )
  .output(TypesWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexDeleteByQuery = os
  .route({
    method: 'POST',
    path: '/{index}/_delete_by_query',
    tags: ['document'],
    summary: 'Delete documents',
    description:
      'Deletes documents that match the specified query.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or alias:\n\n* `read`\n* `delete` or `write`\n\nYou can specify the query criteria in the request URI or the request body using the same syntax as the search API.\nWhen you submit a delete by query request, Elasticsearch gets a snapshot of the data stream or index when it begins processing the request and deletes matching documents using internal versioning.\nIf a document changes between the time that the snapshot is taken and the delete operation is processed, it results in a version conflict and the delete operation fails.\n\nNOTE: Documents with a version equal to 0 cannot be deleted using delete by query because internal versioning does not support 0 as a valid version number.\n\nWhile processing a delete by query request, Elasticsearch performs multiple search requests sequentially to find all of the matching documents to delete.\nA bulk delete request is performed for each batch of matching documents.\nIf a search or bulk request is rejected, the requests are retried up to 10 times, with exponential back off.\nIf the maximum retry limit is reached, processing halts and all failed requests are returned in the response.\nAny delete requests that completed successfully still stick, they are not rolled back.\n\nYou can opt to count version conflicts instead of halting and returning by setting `conflicts` to `proceed`.\nNote that if you opt to count version conflicts the operation could attempt to delete more documents from the source than `max_docs` until it has successfully deleted `max_docs documents`, or it has gone through every document in the source query.\n\n**Throttling delete requests**\n\nTo control the rate at which delete by query issues batches of delete operations, you can set `requests_per_second` to any positive decimal number.\nThis pads each batch with a wait time to throttle the rate.\nSet `requests_per_second` to `-1` to disable throttling.\n\nThrottling uses a wait time between batches so that the internal scroll requests can be given a timeout that takes the request padding into account.\nThe padding time is the difference between the batch size divided by the `requests_per_second` and the time spent writing.\nBy default the batch size is `1000`, so if `requests_per_second` is set to `500`:\n\n```\ntarget_time = 1000 / 500 per second = 2 seconds\nwait_time = target_time - write_time = 2 seconds - .5 seconds = 1.5 seconds\n```\n\nSince the batch is issued as a single `_bulk` request, large batch sizes cause Elasticsearch to create many requests and wait before starting the next set.\nThis is "bursty" instead of "smooth".\n\n**Slicing**\n\nDelete by query supports sliced scroll to parallelize the delete process.\nThis can improve efficiency and provide a convenient way to break the request down into smaller parts.\n\nSetting `slices` to `auto` lets Elasticsearch choose the number of slices to use.\nThis setting will use one slice per shard, up to a certain limit.\nIf there are multiple source data streams or indices, it will choose the number of slices based on the index or backing index with the smallest number of shards.\nAdding slices to the delete by query operation creates sub-requests which means it has some quirks:\n\n* You can see these requests in the tasks APIs. These sub-requests are "child" tasks of the task for the request with slices.\n* Fetching the status of the task for the request with slices only contains the status of completed slices.\n* These sub-requests are individually addressable for things like cancellation and rethrottling.\n* Rethrottling the request with `slices` will rethrottle the unfinished sub-request proportionally.\n* Canceling the request with `slices` will cancel each sub-request.\n* Due to the nature of `slices` each sub-request won\'t get a perfectly even portion of the documents. All documents will be addressed, but some slices may be larger than others. Expect larger slices to have a more even distribution.\n* Parameters like `requests_per_second` and `max_docs` on a request with `slices` are distributed proportionally to each sub-request. Combine that with the earlier point about distribution being uneven and you should conclude that using `max_docs` with `slices` might not result in exactly `max_docs` documents being deleted.\n* Each sub-request gets a slightly different snapshot of the source data stream or index though these are all taken at approximately the same time.\n\nIf you\'re slicing manually or otherwise tuning automatic slicing, keep in mind that:\n\n* Query performance is most efficient when the number of slices is equal to the number of shards in the index or backing index. If that number is large (for example, 500), choose a lower number as too many `slices` hurts performance. Setting `slices` higher than the number of shards generally does not improve efficiency and adds overhead.\n* Delete performance scales linearly across available resources with the number of slices.\n\nWhether query or delete performance dominates the runtime depends on the documents being reindexed and cluster resources.\n\n**Cancel a delete by query operation**\n\nAny delete by query can be canceled using the task cancel API. For example:\n\n```\nPOST _tasks/r1A2WoRbTwKZ516z6NEs5A:36619/_cancel\n```\n\nThe task ID can be found by using the get tasks API.\n\nCancellation should happen quickly but might take a few seconds.\nThe get task status API will continue to list the delete by query task until this task checks that it has been cancelled and terminates itself.\n\n## Required authorization\n\n* Index privileges: `read`,`delete`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      conflicts: v.optional(v.optional(TypesConflictsSchema, 'abort')),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_docs: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      preference: v.optional(v.string()),
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      request_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      requests_per_second: v.optional(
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
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      q: v.optional(v.string()),
      scroll: v.optional(TypesDurationSchema),
      scroll_size: v.optional(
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
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      search_timeout: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      slices: v.optional(v.optional(TypesSlicesSchema, '1')),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      terminate_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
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
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('The documents to delete specified with Query DSL.'),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
            },
          }),
        ),
      ),
      slice: v.optional(
        v.pipe(
          TypesSlicedScrollSchema,
          v.description(
            'Slice the request manually using the provided slice ID and total number of slices.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        batches: v.pipe(
          v.number(),
          v.description('The number of scroll responses pulled back by the delete by query.'),
        ),
        deleted: v.pipe(
          v.number(),
          v.description('The number of documents that were successfully deleted.'),
        ),
        failures: v.pipe(
          v.array(TypesBulkByPaginatedSearchFailureSchema),
          v.description(
            'An array of failures if there were any unrecoverable errors during the process.\nIf this array is not empty, the request ended abnormally because of those failures.\nDelete by query is implemented using batches and any failures cause the entire process to end but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending on version conflicts.',
          ),
        ),
        noops: v.pipe(
          v.number(),
          v.description(
            'This field is always equal to zero for delete by query.\nIt exists only so that delete by query, update by query, and reindex APIs return responses with the same structure.',
          ),
        ),
        requests_per_second: v.pipe(
          v.number(),
          v.description(
            'The number of requests per second effectively run during the delete by query.',
          ),
        ),
        retries: v.pipe(
          TypesRetriesSchema,
          v.description(
            'The number of retries attempted by delete by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
          ),
        ),
        slice_id: v.number(),
        slices: v.pipe(
          v.array(TypesReindexStatusSchema),
          v.description('Status of each slice if the delete by query was sliced'),
        ),
        task: TypesTaskIdSchema,
        throttled: TypesDurationSchema,
        throttled_millis: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description(
            'The number of milliseconds the request slept to conform to `requests_per_second`.',
          ),
        ),
        throttled_until: TypesDurationSchema,
        throttled_until_millis: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description(
            'This field should always be equal to zero in a `_delete_by_query` response.\nIt has meaning only when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
          ),
        ),
        timed_out: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, some requests run during the delete by query operation timed out.',
          ),
        ),
        took: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description('The number of milliseconds from start to end of the whole operation.'),
        ),
        total: v.pipe(
          v.number(),
          v.description('The number of documents that were successfully processed.'),
        ),
        version_conflicts: v.pipe(
          v.number(),
          v.description('The number of version conflicts that the delete by query hit.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexEqlSearch = os
  .route({
    method: 'GET',
    path: '/{index}/_eql/search',
    tags: ['eql'],
    summary: 'Get EQL search results',
    description:
      'Returns search results for an Event Query Language (EQL) query.\nEQL assumes each document in a data stream or index corresponds to an event.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      allow_partial_search_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      allow_partial_sequence_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ccs_minimize_roundtrips: v.optional(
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
          'true',
        ),
      ),
      keep_alive: v.optional(v.optional(TypesDurationSchema, '5d')),
      keep_on_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_completion_timeout: v.optional(TypesDurationSchema),
      query: v.pipe(v.string(), v.description('EQL query you wish to run.')),
      case_sensitive: v.optional(v.boolean()),
      event_category_field: v.optional(
        v.pipe(
          v.optional(TypesFieldSchema, 'event.category'),
          v.description(
            'Field containing the event classification, such as process, file, or network.',
          ),
        ),
      ),
      tiebreaker_field: v.optional(
        v.pipe(
          TypesFieldSchema,
          v.description('Field used to sort hits with the same timestamp in ascending order'),
        ),
      ),
      timestamp_field: v.optional(
        v.pipe(
          v.optional(TypesFieldSchema, '@timestamp'),
          v.description('Field containing event timestamp.'),
        ),
      ),
      fetch_size: v.optional(
        v.pipe(
          v.optional(TypesUintSchema, 1000),
          v.description('Maximum number of events to search at a time for sequence queries.'),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.union([TypesQueryDslQueryContainerSchema, v.array(TypesQueryDslQueryContainerSchema)]),
          v.description(
            'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
          ),
        ),
      ),
      size: v.optional(
        v.pipe(
          TypesUintSchema,
          v.description(
            'For basic queries, the maximum number of matching events to return. Defaults to 10',
          ),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.union([TypesQueryDslFieldAndFormatSchema, v.array(TypesQueryDslFieldAndFormatSchema)]),
          v.description(
            'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
          ),
        ),
      ),
      result_position: v.optional(v.optional(EqlSearchResultPositionSchema, 'tail')),
      runtime_mappings: v.optional(TypesMappingRuntimeFieldsSchema),
      max_samples_per_key: v.optional(
        v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          ),
        ),
      ),
    }),
  )
  .output(EqlTypesEqlSearchResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexEqlSearch = os
  .route({
    method: 'POST',
    path: '/{index}/_eql/search',
    tags: ['eql'],
    summary: 'Get EQL search results',
    description:
      'Returns search results for an Event Query Language (EQL) query.\nEQL assumes each document in a data stream or index corresponds to an event.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      allow_partial_search_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      allow_partial_sequence_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ccs_minimize_roundtrips: v.optional(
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
          'true',
        ),
      ),
      keep_alive: v.optional(v.optional(TypesDurationSchema, '5d')),
      keep_on_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_completion_timeout: v.optional(TypesDurationSchema),
      query: v.pipe(v.string(), v.description('EQL query you wish to run.')),
      case_sensitive: v.optional(v.boolean()),
      event_category_field: v.optional(
        v.pipe(
          v.optional(TypesFieldSchema, 'event.category'),
          v.description(
            'Field containing the event classification, such as process, file, or network.',
          ),
        ),
      ),
      tiebreaker_field: v.optional(
        v.pipe(
          TypesFieldSchema,
          v.description('Field used to sort hits with the same timestamp in ascending order'),
        ),
      ),
      timestamp_field: v.optional(
        v.pipe(
          v.optional(TypesFieldSchema, '@timestamp'),
          v.description('Field containing event timestamp.'),
        ),
      ),
      fetch_size: v.optional(
        v.pipe(
          v.optional(TypesUintSchema, 1000),
          v.description('Maximum number of events to search at a time for sequence queries.'),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.union([TypesQueryDslQueryContainerSchema, v.array(TypesQueryDslQueryContainerSchema)]),
          v.description(
            'Query, written in Query DSL, used to filter the events on which the EQL query runs.',
          ),
        ),
      ),
      size: v.optional(
        v.pipe(
          TypesUintSchema,
          v.description(
            'For basic queries, the maximum number of matching events to return. Defaults to 10',
          ),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.union([TypesQueryDslFieldAndFormatSchema, v.array(TypesQueryDslFieldAndFormatSchema)]),
          v.description(
            'Array of wildcard (*) patterns. The response returns values for field names matching these patterns in the fields property of each hit.',
          ),
        ),
      ),
      result_position: v.optional(v.optional(EqlSearchResultPositionSchema, 'tail')),
      runtime_mappings: v.optional(TypesMappingRuntimeFieldsSchema),
      max_samples_per_key: v.optional(
        v.pipe(
          v.optional(v.number(), 1),
          v.description(
            'By default, the response of a sample query contains up to `10` samples, with one sample per unique set of join keys. Use the `size`\nparameter to get a smaller or larger set of samples. To retrieve more than one sample per set of join keys, use the\n`max_samples_per_key` parameter. Pipes are not supported for sample queries.',
          ),
        ),
      ),
    }),
  )
  .output(EqlTypesEqlSearchResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSourceId = os
  .route({
    method: 'GET',
    path: '/{index}/_source/{id}',
    tags: ['document'],
    summary: "Get a document's source",
    description:
      'Get the source of a document.\nFor example:\n\n```\nGET my-index-000001/_source/1\n```\n\nYou can use the source filtering parameters to control which parts of the `_source` are returned:\n\n```\nGET my-index-000001/_source/1/?_source_includes=*.id&_source_excludes=entities\n```\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexExplainId = os
  .route({
    method: 'GET',
    path: '/{index}/_explain/{id}',
    tags: ['search'],
    summary: 'Explain a document match result',
    description:
      "Get information about why a specific document matches, or doesn't match, a query.\nIt computes a score explanation for a query and a specific document.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      preference: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      stored_fields: v.optional(TypesFieldsSchema),
      q: v.optional(v.string()),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Defines the search definition using the Query DSL.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      _index: TypesIndexNameSchema,
      _id: TypesIdSchema,
      matched: v.boolean(),
      explanation: v.optional(GlobalExplainExplanationDetailSchema),
      get: v.optional(TypesInlineGetSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexExplainId = os
  .route({
    method: 'POST',
    path: '/{index}/_explain/{id}',
    tags: ['search'],
    summary: 'Explain a document match result',
    description:
      "Get information about why a specific document matches, or doesn't match, a query.\nIt computes a score explanation for a query and a specific document.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      preference: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      stored_fields: v.optional(TypesFieldsSchema),
      q: v.optional(v.string()),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Defines the search definition using the Query DSL.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      _index: TypesIndexNameSchema,
      _id: TypesIdSchema,
      matched: v.boolean(),
      explanation: v.optional(GlobalExplainExplanationDetailSchema),
      get: v.optional(TypesInlineGetSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexFieldCaps = os
  .route({
    method: 'GET',
    path: '/{index}/_field_caps',
    tags: ['search'],
    summary: 'Get the field capabilities',
    description:
      'Get information about the capabilities of fields among multiple indices.\n\nFor data streams, the API returns field capabilities among the stream’s backing indices.\nIt returns runtime fields like any other field.\nFor example, a runtime field with a type of keyword is returned the same as any other field that belongs to the `keyword` family.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      fields: v.optional(TypesFieldsSchema),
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
      include_unmapped: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      filters: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_empty_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      index_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      indices: v.pipe(
        TypesIndicesSchema,
        v.description(
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        ),
      ),
      fields: v.record(v.string(), v.record(v.string(), GlobalFieldCapsFieldCapabilitySchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexFieldCaps = os
  .route({
    method: 'POST',
    path: '/{index}/_field_caps',
    tags: ['search'],
    summary: 'Get the field capabilities',
    description:
      'Get information about the capabilities of fields among multiple indices.\n\nFor data streams, the API returns field capabilities among the stream’s backing indices.\nIt returns runtime fields like any other field.\nFor example, a runtime field with a type of keyword is returned the same as any other field that belongs to the `keyword` family.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      fields: v.optional(TypesFieldsSchema),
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
      include_unmapped: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      filters: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      include_empty_fields: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      index_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      indices: v.pipe(
        TypesIndicesSchema,
        v.description(
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        ),
      ),
      fields: v.record(v.string(), v.record(v.string(), GlobalFieldCapsFieldCapabilitySchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexFleetGlobalCheckpoints = os
  .route({
    method: 'GET',
    path: '/{index}/_fleet/global_checkpoints',
    tags: ['fleet'],
    summary: 'Get global checkpoints',
    description:
      'Get the current global checkpoints for an index.\nThis API is designed for internal use by the Fleet server project.\n\n## Required authorization\n\n* Index privileges: `monitor`\n',
  })
  .input(
    v.object({
      index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
      wait_for_advance: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      wait_for_index: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      checkpoints: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FleetTypesCheckpointSchema),
          ),
          [],
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({ global_checkpoints: v.array(FleetTypesCheckpointSchema), timed_out: v.boolean() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexFleetFleetMsearch = os
  .route({
    method: 'GET',
    path: '/{index}/_fleet/_fleet_msearch',
    tags: ['fleet'],
    summary: 'Run multiple Fleet searches',
    description:
      'Run several Fleet searches with a single API request.\nThe API follows the same structure as the multi search API.\nHowever, similar to the Fleet search API, it supports the `wait_for_checkpoints` parameter.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(TypesExpandWildcardsSchema),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      max_concurrent_searches: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      max_concurrent_shard_requests: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      search_type: v.optional(TypesSearchTypeSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      wait_for_checkpoints: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FleetTypesCheckpointSchema),
          ),
          [],
        ),
      ),
      allow_partial_search_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(GlobalMsearchResponseItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexFleetFleetMsearch = os
  .route({
    method: 'POST',
    path: '/{index}/_fleet/_fleet_msearch',
    tags: ['fleet'],
    summary: 'Run multiple Fleet searches',
    description:
      'Run several Fleet searches with a single API request.\nThe API follows the same structure as the multi search API.\nHowever, similar to the Fleet search API, it supports the `wait_for_checkpoints` parameter.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      expand_wildcards: v.optional(TypesExpandWildcardsSchema),
      ignore_throttled: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      max_concurrent_searches: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      max_concurrent_shard_requests: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      search_type: v.optional(TypesSearchTypeSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      wait_for_checkpoints: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FleetTypesCheckpointSchema),
          ),
          [],
        ),
      ),
      allow_partial_search_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(GlobalMsearchResponseItemSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexFleetFleetSearch = os
  .route({
    method: 'GET',
    path: '/{index}/_fleet/_fleet_search',
    tags: ['fleet'],
    summary: 'Run a Fleet search',
    description:
      'The purpose of the Fleet search API is to provide an API where the search will be run only\nafter the provided checkpoint has been processed and is visible for searches inside of Elasticsearch.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      batched_reduce_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      default_operator: v.optional(TypesQueryDslOperatorSchema),
      df: v.optional(v.string()),
      docvalue_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(TypesExpandWildcardsSchema),
      explain: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_throttled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      lenient: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max_concurrent_shard_requests: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      preference: v.optional(v.string()),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      request_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      stats: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      stored_fields: v.optional(TypesFieldsSchema),
      suggest_field: v.optional(TypesFieldSchema),
      suggest_mode: v.optional(TypesSuggestModeSchema),
      suggest_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      suggest_text: v.optional(v.string()),
      terminate_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(TypesDurationSchema),
      track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema),
      track_scores: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      seq_no_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      q: v.optional(v.string()),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      sort: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      wait_for_checkpoints: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FleetTypesCheckpointSchema),
          ),
          [],
        ),
      ),
      wait_for_checkpoints_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      allow_partial_search_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
      collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
      ext: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
        ),
      ),
      highlight: v.optional(GlobalSearchTypesHighlightSchema),
      indices_boost: v.optional(
        v.pipe(
          v.array(v.record(v.string(), v.number())),
          v.description('Boosts the _score of documents from specified indices.'),
        ),
      ),
      min_score: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          ),
        ),
      ),
      post_filter: v.optional(TypesQueryDslQueryContainerSchema),
      profile: v.optional(v.boolean()),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Defines the search definition using the Query DSL.'),
        ),
      ),
      rescore: v.optional(
        v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
      ),
      script_fields: v.optional(
        v.pipe(
          v.record(v.string(), TypesScriptFieldSchema),
          v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
        ),
      ),
      search_after: v.optional(TypesSortResultsSchema),
      slice: v.optional(TypesSlicedScrollSchema),
      fields: v.optional(
        v.pipe(
          v.array(TypesQueryDslFieldAndFormatSchema),
          v.description(
            'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          ),
        ),
      ),
      suggest: v.optional(GlobalSearchTypesSuggesterSchema),
      pit: v.optional(
        v.pipe(
          GlobalSearchTypesPointInTimeReferenceSchema,
          v.description(
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      took: v.number(),
      timed_out: v.boolean(),
      _shards: TypesShardStatisticsSchema,
      hits: GlobalSearchTypesHitsMetadataSchema,
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
      _clusters: v.optional(TypesClusterStatisticsSchema),
      fields: v.optional(v.record(v.string(), v.object({}))),
      max_score: v.optional(v.number()),
      num_reduce_phases: v.optional(v.number()),
      profile: v.optional(GlobalSearchTypesProfileSchema),
      pit_id: v.optional(TypesIdSchema),
      _scroll_id: v.optional(TypesScrollIdSchema),
      suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
      terminated_early: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexFleetFleetSearch = os
  .route({
    method: 'POST',
    path: '/{index}/_fleet/_fleet_search',
    tags: ['fleet'],
    summary: 'Run a Fleet search',
    description:
      'The purpose of the Fleet search API is to provide an API where the search will be run only\nafter the provided checkpoint has been processed and is visible for searches inside of Elasticsearch.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: v.union([TypesIndexNameSchema, TypesIndexAliasSchema]),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      batched_reduce_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      default_operator: v.optional(TypesQueryDslOperatorSchema),
      df: v.optional(v.string()),
      docvalue_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(TypesExpandWildcardsSchema),
      explain: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_throttled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      lenient: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max_concurrent_shard_requests: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      preference: v.optional(v.string()),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      request_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      stats: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      stored_fields: v.optional(TypesFieldsSchema),
      suggest_field: v.optional(TypesFieldSchema),
      suggest_mode: v.optional(TypesSuggestModeSchema),
      suggest_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      suggest_text: v.optional(v.string()),
      terminate_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(TypesDurationSchema),
      track_total_hits: v.optional(GlobalSearchTypesTrackHitsSchema),
      track_scores: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      seq_no_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      q: v.optional(v.string()),
      size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      sort: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      wait_for_checkpoints: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(FleetTypesCheckpointSchema),
          ),
          [],
        ),
      ),
      wait_for_checkpoints_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      allow_partial_search_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregationContainerSchema)),
      collapse: v.optional(GlobalSearchTypesFieldCollapseSchema),
      ext: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
        ),
      ),
      highlight: v.optional(GlobalSearchTypesHighlightSchema),
      indices_boost: v.optional(
        v.pipe(
          v.array(v.record(v.string(), v.number())),
          v.description('Boosts the _score of documents from specified indices.'),
        ),
      ),
      min_score: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Minimum _score for matching documents. Documents with a lower _score are\nnot included in search results and results collected by aggregations.',
          ),
        ),
      ),
      post_filter: v.optional(TypesQueryDslQueryContainerSchema),
      profile: v.optional(v.boolean()),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Defines the search definition using the Query DSL.'),
        ),
      ),
      rescore: v.optional(
        v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
      ),
      script_fields: v.optional(
        v.pipe(
          v.record(v.string(), TypesScriptFieldSchema),
          v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
        ),
      ),
      search_after: v.optional(TypesSortResultsSchema),
      slice: v.optional(TypesSlicedScrollSchema),
      fields: v.optional(
        v.pipe(
          v.array(TypesQueryDslFieldAndFormatSchema),
          v.description(
            'Array of wildcard (*) patterns. The request returns values for field names\nmatching these patterns in the hits.fields property of the response.',
          ),
        ),
      ),
      suggest: v.optional(GlobalSearchTypesSuggesterSchema),
      pit: v.optional(
        v.pipe(
          GlobalSearchTypesPointInTimeReferenceSchema,
          v.description(
            'Limits the search to a point in time (PIT). If you provide a PIT, you\ncannot specify an <index> in the request path.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      took: v.number(),
      timed_out: v.boolean(),
      _shards: TypesShardStatisticsSchema,
      hits: GlobalSearchTypesHitsMetadataSchema,
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
      _clusters: v.optional(TypesClusterStatisticsSchema),
      fields: v.optional(v.record(v.string(), v.object({}))),
      max_score: v.optional(v.number()),
      num_reduce_phases: v.optional(v.number()),
      profile: v.optional(GlobalSearchTypesProfileSchema),
      pit_id: v.optional(TypesIdSchema),
      _scroll_id: v.optional(TypesScrollIdSchema),
      suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
      terminated_early: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexGraphExplore = os
  .route({
    method: 'GET',
    path: '/{index}/_graph/explore',
    tags: ['graph'],
    summary: 'Explore graph analytics',
    description:
      'Extract and summarize information about the documents and terms in an Elasticsearch data stream or index.\nThe easiest way to understand the behavior of this API is to use the Graph UI to explore connections.\nAn initial request to the `_explore` API contains a seed query that identifies the documents of interest and specifies the fields that define the vertices and connections you want to include in the graph.\nSubsequent requests enable you to spider out from one more vertices of interest.\nYou can exclude vertices that have already been returned.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(TypesDurationSchema),
      connections: v.optional(
        v.pipe(
          GraphTypesHopSchema,
          v.description(
            'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
          ),
        ),
      ),
      controls: v.optional(
        v.pipe(
          GraphTypesExploreControlsSchema,
          v.description('Direct the Graph API how to build the graph.'),
        ),
      ),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
          ),
        ),
      ),
      vertices: v.optional(
        v.pipe(
          v.array(GraphTypesVertexDefinitionSchema),
          v.description(
            'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      connections: v.array(GraphTypesConnectionSchema),
      failures: v.array(TypesShardFailureSchema),
      timed_out: v.boolean(),
      took: v.number(),
      vertices: v.array(GraphTypesVertexSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexGraphExplore = os
  .route({
    method: 'POST',
    path: '/{index}/_graph/explore',
    tags: ['graph'],
    summary: 'Explore graph analytics',
    description:
      'Extract and summarize information about the documents and terms in an Elasticsearch data stream or index.\nThe easiest way to understand the behavior of this API is to use the Graph UI to explore connections.\nAn initial request to the `_explore` API contains a seed query that identifies the documents of interest and specifies the fields that define the vertices and connections you want to include in the graph.\nSubsequent requests enable you to spider out from one more vertices of interest.\nYou can exclude vertices that have already been returned.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(TypesDurationSchema),
      connections: v.optional(
        v.pipe(
          GraphTypesHopSchema,
          v.description(
            'Specifies or more fields from which you want to extract terms that are associated with the specified vertices.',
          ),
        ),
      ),
      controls: v.optional(
        v.pipe(
          GraphTypesExploreControlsSchema,
          v.description('Direct the Graph API how to build the graph.'),
        ),
      ),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'A seed query that identifies the documents of interest. Can be any valid Elasticsearch query.',
          ),
        ),
      ),
      vertices: v.optional(
        v.pipe(
          v.array(GraphTypesVertexDefinitionSchema),
          v.description(
            'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      connections: v.array(GraphTypesConnectionSchema),
      failures: v.array(TypesShardFailureSchema),
      timed_out: v.boolean(),
      took: v.number(),
      vertices: v.array(GraphTypesVertexSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexIlmExplain = os
  .route({
    method: 'GET',
    path: '/{index}/_ilm/explain',
    tags: ['ilm'],
    summary: 'Explain the lifecycle state',
    description:
      "Get the current lifecycle status for one or more indices.\nFor data streams, the API retrieves the current lifecycle status for the stream's backing indices.\n\nThe response indicates when the index entered each lifecycle state, provides the definition of the running phase, and information about any failures.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage_ilm`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      only_errors: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      only_managed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.object({ indices: v.record(v.string(), IlmExplainLifecycleLifecycleExplainSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexIlmRemove = os
  .route({
    method: 'POST',
    path: '/{index}/_ilm/remove',
    tags: ['ilm'],
    summary: 'Remove policies from an index',
    description:
      "Remove the assigned lifecycle policies from an index or a data stream's backing indices.\nIt also stops managing the indices.\n\n## Required authorization\n\n* Index privileges: `manage_ilm`\n",
  })
  .input(v.object({ index: TypesIndexNameSchema }))
  .output(v.object({ failed_indexes: v.array(TypesIndexNameSchema), has_failures: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexIlmRetry = os
  .route({
    method: 'POST',
    path: '/{index}/_ilm/retry',
    tags: ['ilm'],
    summary: 'Retry a policy',
    description:
      'Retry running the lifecycle policy for an index that is in the ERROR step.\nThe API sets the policy back to the step where the error occurred and runs the step.\nUse the explain lifecycle state API to determine whether an index is in the ERROR step.\n\n## Required authorization\n\n* Index privileges: `manage_ilm`\n',
  })
  .input(v.object({ index: TypesIndexNameSchema }))
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexDoc = os
  .route({
    method: 'POST',
    path: '/{index}/_doc',
    tags: ['document'],
    summary: 'Create or update a document in an index',
    description:
      "Add a JSON document to the specified data stream or index and make it searchable.\nIf the target is an index and the document already exists, the request updates the document and increments its version.\n\nNOTE: You cannot use this API to send update requests for existing documents in a data stream.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or index alias:\n\n* To add or overwrite a document using the `PUT /<target>/_doc/<_id>` request format, you must have the `create`, `index`, or `write` index privilege.\n* To add a document using the `POST /<target>/_doc/` request format, you must have the `create_doc`, `create`, `index`, or `write` index privilege.\n* To automatically create a data stream or index with this API request, you must have the `auto_configure`, `create_index`, or `manage` index privilege.\n\nAutomatic data stream creation requires a matching index template with data stream enabled.\n\nNOTE: Replica shards might not all be started when an indexing operation returns successfully.\nBy default, only the primary is required. Set `wait_for_active_shards` to change this default behavior (this parameter is not available in Elasticsearch Serverless).\n\n**Automatically create data streams and indices**\n\nIf the request's target doesn't exist and matches an index template with a `data_stream` definition, the index operation automatically creates the data stream.\n\nIf the target doesn't exist and doesn't match a data stream template, the operation automatically creates the index and applies any matching index templates.\n\nNOTE: Elasticsearch includes several built-in index templates. To avoid naming collisions with these templates, refer to index pattern documentation.\n\nIf no mapping exists, the index operation creates a dynamic mapping.\nBy default, new fields and objects are automatically added to the mapping if needed.\n\nAutomatic index creation is controlled by the `action.auto_create_index` setting.\nIf it is `true`, any index can be created automatically.\nYou can modify this setting to explicitly allow or block automatic creation of indices that match specified patterns or set it to `false` to turn off automatic index creation entirely.\nSpecify a comma-separated list of patterns you want to allow or prefix each pattern with `+` or `-` to indicate whether it should be allowed or blocked.\nWhen a list is specified, the default behaviour is to disallow.\n\nNOTE: The `action.auto_create_index` setting affects the automatic creation of indices only.\nIt does not affect the creation of data streams.\n\n**Optimistic concurrency control**\n\nIndex operations can be made conditional and only be performed if the last modification to the document was assigned the sequence number and primary term specified by the `if_seq_no` and `if_primary_term` parameters.\nIf a mismatch is detected, the operation will result in a `VersionConflictException` and a status code of `409`.\n\n**Routing**\n\nBy default, shard placement — or routing — is controlled by using a hash of the document's ID value.\nFor more explicit control, the value fed into the hash function used by the router can be directly specified on a per-operation basis using the `routing` parameter.\n\nWhen setting up explicit mapping, you can also use the `_routing` field to direct the index operation to extract the routing value from the document itself.\nThis does come at the (very minimal) cost of an additional document parsing pass.\nIf the `_routing` mapping is defined and set to be required, the index operation will fail if no routing value is provided or extracted.\n\nNOTE: Data streams do not support custom routing unless they were created with the `allow_custom_routing` setting enabled in the template.\n\n**Distributed**\n\nThe index operation is directed to the primary shard based on its route and performed on the actual node containing this shard.\nAfter the primary shard completes the operation, if needed, the update is distributed to applicable replicas.\n\n**Active shards**\n\nTo improve the resiliency of writes to the system, indexing operations can be configured to wait for a certain number of active shard copies before proceeding with the operation.\nIf the requisite number of active shard copies are not available, then the write operation must wait and retry, until either the requisite shard copies have started or a timeout occurs.\nBy default, write operations only wait for the primary shards to be active before proceeding (that is to say `wait_for_active_shards` is `1`).\nThis default can be overridden in the index settings dynamically by setting `index.write.wait_for_active_shards`.\nTo alter this behavior per operation, use the `wait_for_active_shards request` parameter (this parameter is not available in Elasticsearch Serverless).\n\nValid values are all or any positive integer up to the total number of configured copies per shard in the index (which is `number_of_replicas`+1).\nSpecifying a negative value or a number greater than the number of shard copies will throw an error.\n\nFor example, suppose you have a cluster of three nodes, A, B, and C and you create an index index with the number of replicas set to 3 (resulting in 4 shard copies, one more copy than there are nodes).\nIf you attempt an indexing operation, by default the operation will only ensure the primary copy of each shard is available before proceeding.\nThis means that even if B and C went down and A hosted the primary shard copies, the indexing operation would still proceed with only one copy of the data.\nIf `wait_for_active_shards` is set on the request to `3` (and all three nodes are up), the indexing operation will require 3 active shard copies before proceeding.\nThis requirement should be met because there are 3 active nodes in the cluster, each one holding a copy of the shard.\nHowever, if you set `wait_for_active_shards` to `all` (or to `4`, which is the same in this situation), the indexing operation will not proceed as you do not have all 4 copies of each shard active in the index.\nThe operation will timeout unless a new node is brought up in the cluster to host the fourth copy of the shard.\n\nIt is important to note that this setting greatly reduces the chances of the write operation not writing to the requisite number of shard copies, but it does not completely eliminate the possibility, because this check occurs before the write operation starts.\nAfter the write operation is underway, it is still possible for replication to fail on any number of shard copies but still succeed on the primary.\nThe `_shards` section of the API response reveals the number of shard copies on which replication succeeded and failed.\n\n**No operation (noop) updates**\n\nWhen updating a document by using this API, a new version of the document is always created even if the document hasn't changed.\nIf this isn't acceptable use the `_update` API with `detect_noop` set to `true`.\nThe `detect_noop` option isn't available on this API because it doesn’t fetch the old source and isn't able to compare it against the new source.\n\nThere isn't a definitive rule for when noop updates aren't acceptable.\nIt's a combination of lots of factors like how frequently your data source sends updates that are actually noops and how many queries per second Elasticsearch runs on the shard receiving the updates.\n\n**Versioning**\n\nEach indexed document is given a version number.\nBy default, internal versioning is used that starts at 1 and increments with each update, deletes included.\nOptionally, the version number can be set to an external value (for example, if maintained in a database).\nTo enable this functionality, `version_type` should be set to `external`.\nThe value provided must be a numeric, long value greater than or equal to 0, and less than around `9.2e+18`.\n\nNOTE: Versioning is completely real time, and is not affected by the near real time aspects of search operations.\nIf no version is provided, the operation runs without any version checks.\n\nWhen using the external version type, the system checks to see if the version number passed to the index request is greater than the version of the currently stored document.\nIf true, the document will be indexed and the new version number used.\nIf the value provided is less than or equal to the stored document's version number, a version conflict will occur and the index operation will fail. For example:\n\n```\nPUT my-index-000001/_doc/1?version=2&version_type=external\n{\n  \"user\": {\n    \"id\": \"elkbee\"\n  }\n}\n```\n\nIn this example, the operation will succeed since the supplied version of 2 is higher than the current document version of 1.\nIf the document was already updated and its version was set to 2 or higher, the indexing command will fail and result in a conflict (409 HTTP status code).\n\nA nice side effect is that there is no need to maintain strict ordering of async indexing operations run as a result of changes to a source database, as long as version numbers from the source database are used.\nEven the simple case of updating the Elasticsearch index using data from a database is simplified if external versioning is used, as only the latest version will be used if the index operations arrive out of order.\n\n## Required authorization\n\n* Index privileges: `index`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      if_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      if_seq_no: v.optional(TypesSequenceNumberSchema),
      include_source_on_error: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      op_type: v.optional(TypesOpTypeSchema),
      pipeline: v.optional(v.string()),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      require_data_stream: v.optional(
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
  .output(TypesWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexBlockBlock = os
  .route({
    method: 'PUT',
    path: '/{index}/_block/{block}',
    tags: ['indices'],
    summary: 'Add an index block',
    description:
      'Add an index block to an index.\nIndex blocks limit the operations allowed on an index by blocking specific operation types.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      block: IndicesTypesIndicesBlockOptionsSchema,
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      shards_acknowledged: v.boolean(),
      indices: v.array(IndicesAddBlockAddIndicesBlockStatusSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexBlockBlock = os
  .route({
    method: 'DELETE',
    path: '/{index}/_block/{block}',
    tags: ['indices'],
    summary: 'Remove an index block',
    description:
      'Remove an index block from an index.\nIndex blocks limit the operations allowed on an index by blocking specific operation types.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      block: IndicesTypesIndicesBlockOptionsSchema,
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      indices: v.array(IndicesRemoveBlockRemoveIndicesBlockStatusSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexAnalyze = os
  .route({
    method: 'GET',
    path: '/{index}/_analyze',
    tags: ['indices'],
    summary: 'Get tokens from text analysis',
    description:
      'The analyze API performs analysis on a text string and returns the resulting tokens.\n\nGenerating excessive amount of tokens may cause a node to run out of memory.\nThe `index.analyze.max_token_count` setting enables you to limit the number of tokens that can be produced.\nIf more than this limit of tokens gets generated, an error occurs.\nThe `_analyze` endpoint without a specified index will always use `10000` as its limit.\n\n## Required authorization\n\n* Index privileges: `index`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      analyzer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
          ),
        ),
      ),
      attributes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Array of token attributes used to filter the output of the `explain` parameter.',
          ),
        ),
      ),
      char_filter: v.optional(
        v.pipe(
          v.array(TypesAnalysisCharFilterSchema),
          v.description(
            'Array of character filters used to preprocess characters before the tokenizer.',
          ),
        ),
      ),
      explain: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
      ),
      field: v.optional(
        v.pipe(
          TypesFieldSchema,
          v.description(
            'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.array(TypesAnalysisTokenFilterSchema),
          v.description('Array of token filters used to apply after the tokenizer.'),
        ),
      ),
      normalizer: v.optional(
        v.pipe(v.string(), v.description('Normalizer to use to convert text into a single token.')),
      ),
      text: v.optional(
        v.pipe(
          IndicesAnalyzeTextToAnalyzeSchema,
          v.description(
            'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
          ),
        ),
      ),
      tokenizer: v.optional(
        v.pipe(
          TypesAnalysisTokenizerSchema,
          v.description('Tokenizer to use to convert text into tokens.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema,
        tokens: v.array(IndicesAnalyzeAnalyzeTokenSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexAnalyze = os
  .route({
    method: 'POST',
    path: '/{index}/_analyze',
    tags: ['indices'],
    summary: 'Get tokens from text analysis',
    description:
      'The analyze API performs analysis on a text string and returns the resulting tokens.\n\nGenerating excessive amount of tokens may cause a node to run out of memory.\nThe `index.analyze.max_token_count` setting enables you to limit the number of tokens that can be produced.\nIf more than this limit of tokens gets generated, an error occurs.\nThe `_analyze` endpoint without a specified index will always use `10000` as its limit.\n\n## Required authorization\n\n* Index privileges: `index`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      analyzer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that’s been configured in the index.',
          ),
        ),
      ),
      attributes: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Array of token attributes used to filter the output of the `explain` parameter.',
          ),
        ),
      ),
      char_filter: v.optional(
        v.pipe(
          v.array(TypesAnalysisCharFilterSchema),
          v.description(
            'Array of character filters used to preprocess characters before the tokenizer.',
          ),
        ),
      ),
      explain: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the response includes token attributes and additional details.',
          ),
        ),
      ),
      field: v.optional(
        v.pipe(
          TypesFieldSchema,
          v.description(
            'Field used to derive the analyzer.\nTo use this parameter, you must specify an index.\nIf specified, the `analyzer` parameter overrides this value.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.array(TypesAnalysisTokenFilterSchema),
          v.description('Array of token filters used to apply after the tokenizer.'),
        ),
      ),
      normalizer: v.optional(
        v.pipe(v.string(), v.description('Normalizer to use to convert text into a single token.')),
      ),
      text: v.optional(
        v.pipe(
          IndicesAnalyzeTextToAnalyzeSchema,
          v.description(
            'Text to analyze.\nIf an array of strings is provided, it is analyzed as a multi-value field.',
          ),
        ),
      ),
      tokenizer: v.optional(
        v.pipe(
          TypesAnalysisTokenizerSchema,
          v.description('Tokenizer to use to convert text into tokens.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema,
        tokens: v.array(IndicesAnalyzeAnalyzeTokenSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCacheClear = os
  .route({
    method: 'POST',
    path: '/{index}/_cache/clear',
    tags: ['indices'],
    summary: 'Clear the cache',
    description:
      "Clear the cache of one or more indices.\nFor data streams, the API clears the caches of the stream's backing indices.\n\nBy default, the clear cache API clears all caches.\nTo clear only specific caches, use the `fielddata`, `query`, or `request` parameters.\nTo clear the cache only of specific fields, use the `fields` parameter.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      fielddata: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      fields: v.optional(TypesFieldsSchema),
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
      query: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      request: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexCloneTarget = os
  .route({
    method: 'POST',
    path: '/{index}/_clone/{target}',
    tags: ['indices'],
    summary: 'Clone an index',
    description:
      "Clone an existing index into a new index.\nEach original primary shard is cloned into a new primary shard in the new index.\n\nIMPORTANT: Elasticsearch does not apply index templates to the resulting index.\nThe API also does not copy index metadata from the original index.\nIndex metadata includes aliases, index lifecycle management phase definitions, and cross-cluster replication (CCR) follower information.\nFor example, if you clone a CCR follower index, the resulting clone will not be a follower index.\n\nThe clone API copies most index settings from the source index to the resulting index, with the exception of `index.number_of_replicas` and `index.auto_expand_replicas`.\nTo set the number of replicas in the resulting index, configure these settings in the clone request.\n\nCloning works as follows:\n\n* First, it creates a new target index with the same definition as the source index.\n* Then it hard-links segments from the source index into the target index. If the file system does not support hard-linking, all segments are copied into the new index, which is a much more time consuming process.\n* Finally, it recovers the target index as though it were a closed index which had just been re-opened.\n\nIMPORTANT: Indices can only be cloned if they meet the following requirements:\n\n* The index must be marked as read-only and have a cluster health status of green.\n* The target index must not exist.\n* The source index must have the same number of primary shards as the target index.\n* The node handling the clone process must have sufficient free disk space to accommodate a second copy of the existing index.\n\nThe current write index on a data stream cannot be cloned.\nIn order to clone the current write index, the data stream must first be rolled over so that a new write index is created and then the previous write index can be cloned.\n\nNOTE: Mappings cannot be specified in the `_clone` request. The mappings of the source index will be used for the target index.\n\n**Monitor the cloning process**\n\nThe cloning process can be monitored with the cat recovery API or the cluster health API can be used to wait until all primary shards have been allocated by setting the `wait_for_status` parameter to `yellow`.\n\nThe `_clone` API returns as soon as the target index has been added to the cluster state, before any shards have been allocated.\nAt this point, all shards are in the state unassigned.\nIf, for any reason, the target index can't be allocated, its primary shard will remain unassigned until it can be allocated on that node.\n\nOnce the primary shard is allocated, it moves to state initializing, and the clone process begins.\nWhen the clone operation completes, the shard will become active.\nAt that point, Elasticsearch will try to allocate any replicas and may decide to relocate the primary shard to another node.\n\n**Wait for active shards**\n\nBecause the clone operation creates a new index to clone the shards to, the wait for active shards setting on index creation applies to the clone index action as well.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      target: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('Aliases for the resulting index.'),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration options for the target index.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      index: TypesIndexNameSchema,
      shards_acknowledged: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexCloneTarget = os
  .route({
    method: 'PUT',
    path: '/{index}/_clone/{target}',
    tags: ['indices'],
    summary: 'Clone an index',
    description:
      "Clone an existing index into a new index.\nEach original primary shard is cloned into a new primary shard in the new index.\n\nIMPORTANT: Elasticsearch does not apply index templates to the resulting index.\nThe API also does not copy index metadata from the original index.\nIndex metadata includes aliases, index lifecycle management phase definitions, and cross-cluster replication (CCR) follower information.\nFor example, if you clone a CCR follower index, the resulting clone will not be a follower index.\n\nThe clone API copies most index settings from the source index to the resulting index, with the exception of `index.number_of_replicas` and `index.auto_expand_replicas`.\nTo set the number of replicas in the resulting index, configure these settings in the clone request.\n\nCloning works as follows:\n\n* First, it creates a new target index with the same definition as the source index.\n* Then it hard-links segments from the source index into the target index. If the file system does not support hard-linking, all segments are copied into the new index, which is a much more time consuming process.\n* Finally, it recovers the target index as though it were a closed index which had just been re-opened.\n\nIMPORTANT: Indices can only be cloned if they meet the following requirements:\n\n* The index must be marked as read-only and have a cluster health status of green.\n* The target index must not exist.\n* The source index must have the same number of primary shards as the target index.\n* The node handling the clone process must have sufficient free disk space to accommodate a second copy of the existing index.\n\nThe current write index on a data stream cannot be cloned.\nIn order to clone the current write index, the data stream must first be rolled over so that a new write index is created and then the previous write index can be cloned.\n\nNOTE: Mappings cannot be specified in the `_clone` request. The mappings of the source index will be used for the target index.\n\n**Monitor the cloning process**\n\nThe cloning process can be monitored with the cat recovery API or the cluster health API can be used to wait until all primary shards have been allocated by setting the `wait_for_status` parameter to `yellow`.\n\nThe `_clone` API returns as soon as the target index has been added to the cluster state, before any shards have been allocated.\nAt this point, all shards are in the state unassigned.\nIf, for any reason, the target index can't be allocated, its primary shard will remain unassigned until it can be allocated on that node.\n\nOnce the primary shard is allocated, it moves to state initializing, and the clone process begins.\nWhen the clone operation completes, the shard will become active.\nAt that point, Elasticsearch will try to allocate any replicas and may decide to relocate the primary shard to another node.\n\n**Wait for active shards**\n\nBecause the clone operation creates a new index to clone the shards to, the wait for active shards setting on index creation applies to the clone index action as well.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      target: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('Aliases for the resulting index.'),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration options for the target index.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      index: TypesIndexNameSchema,
      shards_acknowledged: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexClose = os
  .route({
    method: 'POST',
    path: '/{index}/_close',
    tags: ['indices'],
    summary: 'Close an index',
    description:
      'A closed index is blocked for read or write operations and does not allow all operations that opened indices allow.\nIt is not possible to index documents or to search for documents in a closed index.\nClosed indices do not have to maintain internal data structures for indexing or searching documents, which results in a smaller overhead on the cluster.\n\nWhen opening or closing an index, the master node is responsible for restarting the index shards to reflect the new state of the index.\nThe shards will then go through the normal recovery process.\nThe data of opened and closed indices is automatically replicated by the cluster to ensure that enough shard copies are safely kept around at all times.\n\nYou can open and close multiple indices.\nAn error is thrown if the request explicitly refers to a missing index.\nThis behaviour can be turned off using the `ignore_unavailable=true` parameter.\n\nBy default, you must explicitly name the indices you are opening or closing.\nTo open or close indices with `_all`, `*`, or other wildcard expressions, change the` action.destructive_requires_name` setting to `false`. This setting can also be changed with the cluster update settings API.\n\nClosed indices consume a significant amount of disk-space which can cause problems in managed environments.\nClosing indices can be turned off with the cluster settings API by setting `cluster.indices.close.enable` to `false`.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      indices: v.record(v.string(), IndicesCloseCloseIndexResultSchema),
      shards_acknowledged: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndex = os
  .route({
    method: 'GET',
    path: '/{index}',
    tags: ['indices'],
    summary: 'Get index information',
    description:
      'Get information about one or more indices. For data streams, the API returns information about the\nstream’s backing indices.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      features: v.optional(
        v.optional(IndicesGetFeaturesSchema, "['aliases', 'mappings', 'settings']"),
      ),
    }),
  )
  .output(v.record(v.string(), IndicesTypesIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndex = os
  .route({
    method: 'PUT',
    path: '/{index}',
    tags: ['indices'],
    summary: 'Create an index',
    description:
      'You can use the create index API to add a new index to an Elasticsearch cluster.\nWhen creating an index, you can specify the following:\n\n* Settings for the index.\n* Mappings for fields in the index.\n* Index aliases\n\n**Wait for active shards**\n\nBy default, index creation will only return a response to the client when the primary copies of each shard have been started, or the request times out.\nThe index creation response will indicate what happened.\nFor example, `acknowledged` indicates whether the index was successfully created in the cluster, `while shards_acknowledged` indicates whether the requisite number of shard copies were started for each shard in the index before timing out.\nNote that it is still possible for either `acknowledged` or `shards_acknowledged` to be `false`, but for the index creation to be successful.\nThese values simply indicate whether the operation completed before the timeout.\nIf `acknowledged` is false, the request timed out before the cluster state was updated with the newly created index, but it probably will be created sometime soon.\nIf `shards_acknowledged` is false, then the request timed out before the requisite number of shards were started (by default just the primaries), even if the cluster state was successfully updated to reflect the newly created index (that is to say, `acknowledged` is `true`).\n\nYou can change the default of only waiting for the primary shards to start through the index setting `index.write.wait_for_active_shards`.\nNote that changing this setting will also affect the `wait_for_active_shards` value on all subsequent write operations.\n\n## Required authorization\n\n* Index privileges: `create_index`,`manage`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('Aliases for the index.'),
        ),
      ),
      mappings: v.optional(
        v.pipe(
          TypesMappingTypeMappingSchema,
          v.description(
            'Mapping for fields in the index. If specified, this mapping can include:\n- Field names\n- Field data types\n- Mapping parameters',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          IndicesTypesIndexSettingsSchema,
          v.description('Configuration options for the index.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      index: TypesIndexNameSchema,
      shards_acknowledged: v.boolean(),
      acknowledged: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndex = os
  .route({
    method: 'DELETE',
    path: '/{index}',
    tags: ['indices'],
    summary: 'Delete indices',
    description:
      'Deleting an index deletes its documents, shards, and metadata.\nIt does not delete related Kibana components, such as data views, visualizations, or dashboards.\n\nYou cannot delete the current write index of a data stream.\nTo delete the index, you must roll over the data stream so a new write index is created.\nYou can then use the delete index API to delete the previous write index.\n\n## Required authorization\n\n* Index privileges: `delete_index`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open,closed')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(TypesIndicesResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexAliasName = os
  .route({
    method: 'GET',
    path: '/{index}/_alias/{name}',
    tags: ['indices'],
    summary: 'Get aliases',
    description:
      'Retrieves information for one or more data stream or index aliases.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      name: TypesNamesSchema,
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
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'all')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesGetAliasTypesIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexAliasName = os
  .route({
    method: 'POST',
    path: '/{index}/_alias/{name}',
    tags: ['indices'],
    summary: 'Create or update an alias',
    description:
      'Adds a data stream or index to an alias.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Query used to limit documents the alias can access.'),
        ),
      ),
      index_routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
      is_write_index: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          ),
        ),
      ),
      routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
      search_routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
    }),
  )
  .output(IndicesTypesAliasesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexAliasName = os
  .route({
    method: 'PUT',
    path: '/{index}/_alias/{name}',
    tags: ['indices'],
    summary: 'Create or update an alias',
    description:
      'Adds a data stream or index to an alias.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Query used to limit documents the alias can access.'),
        ),
      ),
      index_routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
      is_write_index: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          ),
        ),
      ),
      routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
      search_routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
    }),
  )
  .output(IndicesTypesAliasesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexAliasName = os
  .route({
    method: 'DELETE',
    path: '/{index}/_alias/{name}',
    tags: ['indices'],
    summary: 'Delete an alias',
    description:
      'Removes a data stream or index from an alias.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      name: TypesNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(IndicesTypesAliasesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexAliasesName = os
  .route({
    method: 'POST',
    path: '/{index}/_aliases/{name}',
    tags: ['indices'],
    summary: 'Create or update an alias',
    description:
      'Adds a data stream or index to an alias.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Query used to limit documents the alias can access.'),
        ),
      ),
      index_routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
      is_write_index: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          ),
        ),
      ),
      routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
      search_routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
    }),
  )
  .output(IndicesTypesAliasesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexAliasesName = os
  .route({
    method: 'PUT',
    path: '/{index}/_aliases/{name}',
    tags: ['indices'],
    summary: 'Create or update an alias',
    description:
      'Adds a data stream or index to an alias.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Query used to limit documents the alias can access.'),
        ),
      ),
      index_routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route indexing operations to a specific shard.\nIf specified, this overwrites the `routing` value for indexing operations.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
      is_write_index: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indices or data streams and `is_write_index` isn’t set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn’t set, the index automatically acts as the write index.\nData stream aliases don’t automatically set a write data stream, even if the alias points to one data stream.',
          ),
        ),
      ),
      routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route indexing and search operations to a specific shard.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
      search_routing: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Value used to route search operations to a specific shard.\nIf specified, this overwrites the `routing` value for search operations.\nData stream aliases don’t support this parameter.',
          ),
        ),
      ),
    }),
  )
  .output(IndicesTypesAliasesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndexAliasesName = os
  .route({
    method: 'DELETE',
    path: '/{index}/_aliases/{name}',
    tags: ['indices'],
    summary: 'Delete an alias',
    description:
      'Removes a data stream or index from an alias.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      name: TypesNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(IndicesTypesAliasesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexDiskUsage = os
  .route({
    method: 'POST',
    path: '/{index}/_disk_usage',
    tags: ['indices'],
    summary: 'Analyze the index disk usage',
    description:
      'Analyze the disk usage of each field of an index or data stream.\nThis API might not support indices created in previous Elasticsearch versions.\nThe result of a small index can be inaccurate as some parts of an index might not be analyzed by the API.\n\nNOTE: The total size of fields of the analyzed shards of the index in the response is usually smaller than the index `store_size` value because some small metadata files are ignored and some parts of data files might not be scanned by the API.\nSince stored fields are stored together in a compressed format, the sizes of stored fields are also estimates and can be inaccurate.\nThe stored size of the `_id` field is likely underestimated while the `_source` field is overestimated.\n\nFor usage examples see the External documentation or refer to [Analyze the index disk usage example](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/index-disk-usage) for an example.',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      flush: v.optional(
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
      run_expensive_tasks: v.optional(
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
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexDownsampleTargetIndex = os
  .route({
    method: 'POST',
    path: '/{index}/_downsample/{target_index}',
    tags: ['data stream'],
    summary: 'Downsample an index',
    description:
      'Downsamples a time series (TSDS) index and reduces its size by keeping the last value or by pre-aggregating metrics:\n\n- When running in `aggregate` mode, it pre-calculates and stores statistical summaries (`min`, `max`, `sum`, `value_count` and `avg`)\nfor each metric field grouped by a configured time interval and their dimensions.\n- When running in `last_value` mode, it keeps the last value for each metric in the configured interval and their dimensions.\n\nFor example, a TSDS index that contains metrics sampled every 10 seconds can be downsampled to an hourly index.\nAll documents within an hour interval are summarized and stored as a single document in the downsample index.\n\nNOTE: Only indices in a time series data stream are supported.\nNeither field nor document level security can be defined on the source index.\nThe source index must be read-only (`index.blocks.write: true`).\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      target_index: TypesIndexNameSchema,
      fixed_interval: v.pipe(
        TypesDurationLargeSchema,
        v.description('The interval at which to aggregate the original time series index.'),
      ),
      sampling_method: v.optional(
        v.pipe(
          IndicesTypesSamplingMethodSchema,
          v.description(
            'The sampling method used to reduce the documents; it can be either `aggregate` or `last_value`. Defaults to `aggregate`.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexLifecycleExplain = os
  .route({
    method: 'GET',
    path: '/{index}/_lifecycle/explain',
    tags: ['data stream'],
    summary: 'Get the status for a data stream lifecycle',
    description:
      "Get information about an index or data stream's current data stream lifecycle status, such as time since index creation, time since rollover, the lifecycle configuration managing the index, or any errors encountered during lifecycle execution.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(
    v.object({
      indices: v.record(v.string(), IndicesExplainDataLifecycleDataStreamLifecycleExplainSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexFieldUsageStats = os
  .route({
    method: 'GET',
    path: '/{index}/_field_usage_stats',
    tags: ['indices'],
    summary: 'Get field usage stats',
    description:
      'Get field usage information for each shard and field of an index.\nField usage statistics are automatically captured when queries are running on a cluster.\nA shard-level search request that accesses a given field, even if multiple times during that request, is counted as a single use.\n\nThe response body reports the per-shard usage count of the data structures that back the fields in the index.\nA given request will increment each count by a maximum value of 1, even if the request accesses the same field multiple times.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      fields: v.optional(TypesFieldsSchema),
    }),
  )
  .output(IndicesFieldUsageStatsFieldsUsageBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexFlush = os
  .route({
    method: 'GET',
    path: '/{index}/_flush',
    tags: ['indices'],
    summary: 'Flush data streams or indices',
    description:
      'Flushing a data stream or index is the process of making sure that any data that is currently only stored in the transaction log is also permanently stored in the Lucene index.\nWhen restarting, Elasticsearch replays any unflushed operations from the transaction log into the Lucene index to bring it back into the state that it was in before the restart.\nElasticsearch automatically triggers flushes as needed, using heuristics that trade off the size of the unflushed transaction log against the cost of performing each flush.\n\nAfter each operation has been flushed it is permanently stored in the Lucene index.\nThis may mean that there is no need to maintain an additional copy of it in the transaction log.\nThe transaction log is made up of multiple files, called generations, and Elasticsearch will delete any generation files when they are no longer needed, freeing up disk space.\n\nIt is also possible to trigger a flush on one or more indices using the flush API, although it is rare for users to need to call this API directly.\nIf you call the flush API after indexing some documents then a successful response indicates that Elasticsearch has flushed all the documents that were indexed before the flush API was called.\n\n## Required authorization\n\n* Index privileges: `maintenance`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      force: v.optional(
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
      wait_if_ongoing: v.optional(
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
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexFlush = os
  .route({
    method: 'POST',
    path: '/{index}/_flush',
    tags: ['indices'],
    summary: 'Flush data streams or indices',
    description:
      'Flushing a data stream or index is the process of making sure that any data that is currently only stored in the transaction log is also permanently stored in the Lucene index.\nWhen restarting, Elasticsearch replays any unflushed operations from the transaction log into the Lucene index to bring it back into the state that it was in before the restart.\nElasticsearch automatically triggers flushes as needed, using heuristics that trade off the size of the unflushed transaction log against the cost of performing each flush.\n\nAfter each operation has been flushed it is permanently stored in the Lucene index.\nThis may mean that there is no need to maintain an additional copy of it in the transaction log.\nThe transaction log is made up of multiple files, called generations, and Elasticsearch will delete any generation files when they are no longer needed, freeing up disk space.\n\nIt is also possible to trigger a flush on one or more indices using the flush API, although it is rare for users to need to call this API directly.\nIf you call the flush API after indexing some documents then a successful response indicates that Elasticsearch has flushed all the documents that were indexed before the flush API was called.\n\n## Required authorization\n\n* Index privileges: `maintenance`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      force: v.optional(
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
      wait_if_ongoing: v.optional(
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
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexForcemerge = os
  .route({
    method: 'POST',
    path: '/{index}/_forcemerge',
    tags: ['indices'],
    summary: 'Force a merge',
    description:
      "Perform the force merge operation on the shards of one or more indices.\nFor data streams, the API forces a merge on the shards of the stream's backing indices.\n\nMerging reduces the number of segments in each shard by merging some of them together and also frees up the space used by deleted documents.\nMerging normally happens automatically, but sometimes it is useful to trigger a merge manually.\n\nWARNING: We recommend force merging only a read-only index (meaning the index is no longer receiving writes).\nWhen documents are updated or deleted, the old version is not immediately removed but instead soft-deleted and marked with a \"tombstone\".\nThese soft-deleted documents are automatically cleaned up during regular segment merges.\nBut force merge can cause very large (greater than 5 GB) segments to be produced, which are not eligible for regular merges.\nSo the number of soft-deleted documents can then grow rapidly, resulting in higher disk usage and worse search performance.\nIf you regularly force merge an index receiving writes, this can also make snapshots more expensive, since the new documents can't be backed up incrementally.\n\n**Blocks during a force merge**\n\nCalls to this API block until the merge is complete (unless request contains `wait_for_completion=false`).\nIf the client connection is lost before completion then the force merge process will continue in the background.\nAny new requests to force merge the same indices will also block until the ongoing force merge is complete.\n\n**Running force merge asynchronously**\n\nIf the request contains `wait_for_completion=false`, Elasticsearch performs some preflight checks, launches the request, and returns a task you can use to get the status of the task.\nHowever, you can not cancel this task as the force merge task is not cancelable.\nElasticsearch creates a record of this task as a document at `_tasks/<task_id>`.\n\n**Force merging multiple indices**\n\nYou can force merge multiple indices with a single request by targeting:\n\n* One or more data streams that contain multiple backing indices\n* Multiple indices\n* One or more aliases\n* All data streams and indices in a cluster\n\nEach targeted shard is force-merged separately using the `force_merge` threadpool.\nThe `force_merge` threadpool has a fixed size of `max(1, allocatedProcessors / 8)` per node, which means multiple shards on a node may be force-merged in parallel.\nIf you expand the `force_merge` threadpool on a node then it will force merge its shards with more parallelism.\n\nForce merge makes the storage for the shard being merged temporarily increase, as it may require free space up to triple its size in case `max_num_segments parameter` is set to `1`, to rewrite all segments into a new one.\n\n**Data streams and time-based indices**\n\nForce-merging is useful for managing a data stream's older backing indices and other time-based indices, particularly after a rollover.\nIn these cases, each index only receives indexing traffic for a certain period of time.\nOnce an index receive no more writes, its shards can be force-merged to a single segment.\nThis can be a good idea because single-segment shards can sometimes use simpler and more efficient data structures to perform searches.\nFor example:\n\n```\nPOST /.ds-my-data-stream-2099.03.07-000001/_forcemerge?max_num_segments=1\n```\n\n## Required authorization\n\n* Index privileges: `maintenance`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      flush: v.optional(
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
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      max_num_segments: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      only_expunge_deletes: v.optional(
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
  .output(IndicesForcemergeTypesForceMergeResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexAlias = os
  .route({
    method: 'GET',
    path: '/{index}/_alias',
    tags: ['indices'],
    summary: 'Get aliases',
    description:
      'Retrieves information for one or more data stream or index aliases.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'all')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesGetAliasTypesIndexAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMappingFieldFields = os
  .route({
    method: 'GET',
    path: '/{index}/_mapping/field/{fields}',
    tags: ['indices'],
    summary: 'Get field mapping definitions',
    description:
      "Retrieves mapping definitions for one or more fields.\nFor data streams, the API retrieves field mappings for the stream’s backing indices.\n\nThis API is useful if you don't need a complete mapping or if an index mapping contains a large number of fields.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      fields: TypesFieldsSchema,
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
      include_defaults: v.optional(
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
  .output(v.record(v.string(), IndicesGetFieldMappingTypeFieldMappingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMapping = os
  .route({
    method: 'GET',
    path: '/{index}/_mapping',
    tags: ['indices'],
    summary: 'Get mapping definitions',
    description:
      'For data streams, the API retrieves mappings for the stream’s backing indices.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesGetMappingIndexMappingRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMapping = os
  .route({
    method: 'POST',
    path: '/{index}/_mapping',
    tags: ['indices'],
    summary: 'Update field mappings',
    description:
      "Add new fields to an existing data stream or index.\nYou can use the update mapping API to:\n\n- Add a new field to an existing index\n- Update mappings for multiple indices in a single request\n- Add new properties to an object field\n- Enable multi-fields for an existing field\n- Update supported mapping parameters\n- Change a field's mapping using reindexing\n- Rename a field using a field alias\n\nLearn how to use the update mapping API with practical examples in the [Update mapping API examples](https://www.elastic.co/docs/manage-data/data-store/mapping/update-mappings-examples) guide.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      write_index_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      date_detection: v.optional(
        v.pipe(v.boolean(), v.description('Controls whether dynamic date detection is enabled.')),
      ),
      dynamic: v.optional(
        v.pipe(
          TypesMappingDynamicMappingSchema,
          v.description('Controls whether new fields are added dynamically.'),
        ),
      ),
      dynamic_date_formats: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
          ),
        ),
      ),
      dynamic_templates: v.optional(
        v.pipe(
          v.array(v.record(v.string(), TypesMappingDynamicTemplateSchema)),
          v.description('Specify dynamic templates for the mapping.'),
        ),
      ),
      _field_names: v.optional(
        v.pipe(
          TypesMappingFieldNamesFieldSchema,
          v.description('Control whether field names are enabled for the index.'),
        ),
      ),
      _meta: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
          ),
        ),
      ),
      numeric_detection: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Automatically map strings into numeric data types for all fields.'),
        ),
      ),
      properties: v.optional(
        v.pipe(
          v.record(v.string(), TypesMappingPropertySchema),
          v.description(
            'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          ),
        ),
      ),
      _routing: v.optional(
        v.pipe(
          TypesMappingRoutingFieldSchema,
          v.description('Enable making a routing value required on indexed documents.'),
        ),
      ),
      _source: v.optional(
        v.pipe(
          TypesMappingSourceFieldSchema,
          v.description('Control whether the _source field is enabled on the index.'),
        ),
      ),
      runtime: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description('Mapping of runtime fields for the index.'),
        ),
      ),
    }),
  )
  .output(TypesIndicesResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexMapping = os
  .route({
    method: 'PUT',
    path: '/{index}/_mapping',
    tags: ['indices'],
    summary: 'Update field mappings',
    description:
      "Add new fields to an existing data stream or index.\nYou can use the update mapping API to:\n\n- Add a new field to an existing index\n- Update mappings for multiple indices in a single request\n- Add new properties to an object field\n- Enable multi-fields for an existing field\n- Update supported mapping parameters\n- Change a field's mapping using reindexing\n- Rename a field using a field alias\n\nLearn how to use the update mapping API with practical examples in the [Update mapping API examples](https://www.elastic.co/docs/manage-data/data-store/mapping/update-mappings-examples) guide.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      write_index_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      date_detection: v.optional(
        v.pipe(v.boolean(), v.description('Controls whether dynamic date detection is enabled.')),
      ),
      dynamic: v.optional(
        v.pipe(
          TypesMappingDynamicMappingSchema,
          v.description('Controls whether new fields are added dynamically.'),
        ),
      ),
      dynamic_date_formats: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
          ),
        ),
      ),
      dynamic_templates: v.optional(
        v.pipe(
          v.array(v.record(v.string(), TypesMappingDynamicTemplateSchema)),
          v.description('Specify dynamic templates for the mapping.'),
        ),
      ),
      _field_names: v.optional(
        v.pipe(
          TypesMappingFieldNamesFieldSchema,
          v.description('Control whether field names are enabled for the index.'),
        ),
      ),
      _meta: v.optional(
        v.pipe(
          TypesMetadataSchema,
          v.description(
            'A mapping type can have custom meta data associated with it. These are\nnot used at all by Elasticsearch, but can be used to store\napplication-specific metadata.',
          ),
        ),
      ),
      numeric_detection: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Automatically map strings into numeric data types for all fields.'),
        ),
      ),
      properties: v.optional(
        v.pipe(
          v.record(v.string(), TypesMappingPropertySchema),
          v.description(
            'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          ),
        ),
      ),
      _routing: v.optional(
        v.pipe(
          TypesMappingRoutingFieldSchema,
          v.description('Enable making a routing value required on indexed documents.'),
        ),
      ),
      _source: v.optional(
        v.pipe(
          TypesMappingSourceFieldSchema,
          v.description('Control whether the _source field is enabled on the index.'),
        ),
      ),
      runtime: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description('Mapping of runtime fields for the index.'),
        ),
      ),
    }),
  )
  .output(TypesIndicesResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSettings = os
  .route({
    method: 'GET',
    path: '/{index}/_settings',
    tags: ['indices'],
    summary: 'Get index settings',
    description:
      "Get setting information for one or more indices.\nFor data streams, it returns setting information for the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesTypesIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexSettings = os
  .route({
    method: 'PUT',
    path: '/{index}/_settings',
    tags: ['indices'],
    summary: 'Update index settings',
    description:
      'Changes dynamic index settings in real time.\nFor data streams, index setting changes are applied to all backing indices by default.\n\nTo revert a setting to the default value, use a null value.\nThe list of per-index settings that can be updated dynamically on live indices can be found in index settings documentation.\nTo preserve existing settings from being updated, set the `preserve_existing` parameter to `true`.\n\nFor performance optimization during bulk indexing, you can disable the refresh interval.\nRefer to [disable refresh interval](https://www.elastic.co/docs/deploy-manage/production-guidance/optimize-performance/indexing-speed#disable-refresh-interval) for an example.\nThere are multiple valid ways to represent index settings in the request body. You can specify only the setting, for example:\n\n```\n{\n  "number_of_replicas": 1\n}\n```\n\nOr you can use an `index` setting object:\n```\n{\n  "index": {\n    "number_of_replicas": 1\n  }\n}\n```\n\nOr you can use dot annotation:\n```\n{\n  "index.number_of_replicas": 1\n}\n```\n\nOr you can embed any of the aforementioned options in a `settings` object. For example:\n\n```\n{\n  "settings": {\n    "index": {\n      "number_of_replicas": 1\n    }\n  }\n}\n```\n\nNOTE: You can only define new analyzers on closed indices.\nTo add an analyzer, you must close the index, define the analyzer, and reopen the index.\nYou cannot close the write index of a data stream.\nTo update the analyzer for a data stream\'s write index and future backing indices, update the analyzer in the index template used by the stream.\nThen roll over the data stream to apply the new analyzer to the stream\'s write index and future backing indices.\nThis affects searches and any new data added to the stream after the rollover.\nHowever, it does not affect the data stream\'s backing indices or their existing data.\nTo change the analyzer for existing backing indices, you must create a new data stream and reindex your data into it.\nRefer to [updating analyzers on existing indices](https://www.elastic.co/docs/manage-data/data-store/text-analysis/specify-an-analyzer#update-analyzers-on-existing-indices) for step-by-step examples.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      preserve_existing: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      reopen: v.optional(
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
      mode: v.optional(v.string()),
      routing_path: v.optional(v.union([v.string(), v.array(v.string())])),
      soft_deletes: v.optional(IndicesTypesSoftDeletesSchema),
      sort: v.optional(IndicesTypesIndexSegmentSortSchema),
      number_of_shards: v.optional(v.optional(v.union([v.number(), v.string()]), 1)),
      number_of_replicas: v.optional(v.optional(v.union([v.number(), v.string()]), 0)),
      number_of_routing_shards: v.optional(v.number()),
      check_on_startup: v.optional(v.optional(IndicesTypesIndexCheckOnStartupSchema, 'false')),
      codec: v.optional(v.optional(v.string(), 'LZ4')),
      routing_partition_size: v.optional(v.optional(SpecUtilsStringifiedintegerSchema, 1)),
      load_fixed_bitset_filters_eagerly: v.optional(v.optional(v.boolean(), true)),
      hidden: v.optional(v.optional(v.union([v.boolean(), v.string()]), false)),
      auto_expand_replicas: v.optional(
        v.optional(v.union([v.string(), SpecUtilsNullValueSchema]), 'false'),
      ),
      merge: v.optional(IndicesTypesMergeSchema),
      search: v.optional(IndicesTypesSettingsSearchSchema),
      refresh_interval: v.optional(v.optional(TypesDurationSchema, '1s')),
      max_result_window: v.optional(v.optional(SpecUtilsStringifiedintegerSchema, 10000)),
      max_inner_result_window: v.optional(v.optional(v.number(), 100)),
      max_rescore_window: v.optional(v.optional(v.number(), 10000)),
      max_docvalue_fields_search: v.optional(v.optional(v.number(), 100)),
      max_script_fields: v.optional(v.optional(v.number(), 32)),
      max_ngram_diff: v.optional(v.optional(v.number(), 1)),
      max_shingle_diff: v.optional(v.optional(v.number(), 3)),
      blocks: v.optional(IndicesTypesIndexSettingBlocksSchema),
      max_refresh_listeners: v.optional(v.number()),
      analyze: v.optional(
        v.pipe(
          IndicesTypesSettingsAnalyzeSchema,
          v.description(
            'Settings to define analyzers, tokenizers, token filters and character filters.\nRefer to the linked documentation for step-by-step examples of updating analyzers on existing indices.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/data-store/text-analysis/specify-an-analyzer#update-analyzers-on-existing-indices',
            },
          }),
        ),
      ),
      highlight: v.optional(IndicesTypesSettingsHighlightSchema),
      max_terms_count: v.optional(v.optional(v.number(), 65536)),
      max_regex_length: v.optional(v.optional(v.number(), 1000)),
      routing: v.optional(IndicesTypesIndexRoutingSchema),
      unassigned: v.optional(IndicesTypesIndexSettingsUnassignedSchema),
      gc_deletes: v.optional(v.optional(TypesDurationSchema, '60s')),
      default_pipeline: v.optional(v.optional(TypesPipelineNameSchema, '_none')),
      final_pipeline: v.optional(v.optional(TypesPipelineNameSchema, '_none')),
      lifecycle: v.optional(IndicesTypesIndexSettingsLifecycleSchema),
      provided_name: v.optional(TypesNameSchema),
      creation_date: v.optional(SpecUtilsStringifiedEpochTimeUnitMillisSchema),
      creation_date_string: v.optional(TypesDateTimeSchema),
      uuid: v.optional(TypesUuidSchema),
      version: v.optional(IndicesTypesIndexVersioningSchema),
      verified_before_close: v.optional(v.union([v.boolean(), v.string()])),
      format: v.optional(v.union([v.string(), v.number()])),
      max_slices_per_scroll: v.optional(v.number()),
      translog: v.optional(IndicesTypesTranslogSchema),
      query_string: v.optional(IndicesTypesSettingsQueryStringSchema),
      priority: v.optional(v.union([v.number(), v.string()])),
      top_metrics_max_size: v.optional(v.number()),
      analysis: v.optional(IndicesTypesIndexSettingsAnalysisSchema),
      settings: v.optional(IndicesTypesIndexSettingsSchema),
      time_series: v.optional(IndicesTypesIndexSettingsTimeSeriesSchema),
      queries: v.optional(IndicesTypesQueriesSchema),
      requests: v.optional(IndicesTypesRequestsSchema),
      similarity: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesSettingsSimilaritySchema),
          v.description(
            'Configure custom similarity settings to customize how search results are scored.',
          ),
        ),
      ),
      mapping: v.optional(
        v.pipe(
          IndicesTypesMappingLimitSettingsSchema,
          v.description('Enable or disable dynamic mapping for an index.'),
        ),
      ),
      'indexing.slowlog': v.optional(IndicesTypesIndexingSlowlogSettingsSchema),
      indexing_pressure: v.optional(
        v.pipe(
          IndicesTypesIndexingPressureSchema,
          v.description('Configure indexing back pressure limits.'),
        ),
      ),
      store: v.optional(
        v.pipe(
          IndicesTypesStorageSchema,
          v.description(
            'The store module allows you to control how index data is stored and accessed on disk.',
          ),
        ),
      ),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSettingsName = os
  .route({
    method: 'GET',
    path: '/{index}/_settings/{name}',
    tags: ['indices'],
    summary: 'Get index settings',
    description:
      "Get setting information for one or more indices.\nFor data streams, it returns setting information for the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      name: TypesNamesSchema,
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
      flat_settings: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      include_defaults: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.record(v.string(), IndicesTypesIndexStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexOpen = os
  .route({
    method: 'POST',
    path: '/{index}/_open',
    tags: ['indices'],
    summary: 'Open a closed index',
    description:
      'For data streams, the API opens any closed backing indices.\n\nA closed index is blocked for read/write operations and does not allow all operations that opened indices allow.\nIt is not possible to index documents or to search for documents in a closed index.\nThis allows closed indices to not have to maintain internal data structures for indexing or searching documents, resulting in a smaller overhead on the cluster.\n\nWhen opening or closing an index, the master is responsible for restarting the index shards to reflect the new state of the index.\nThe shards will then go through the normal recovery process.\nThe data of opened or closed indices is automatically replicated by the cluster to ensure that enough shard copies are safely kept around at all times.\n\nYou can open and close multiple indices.\nAn error is thrown if the request explicitly refers to a missing index.\nThis behavior can be turned off by using the `ignore_unavailable=true` parameter.\n\nBy default, you must explicitly name the indices you are opening or closing.\nTo open or close indices with `_all`, `*`, or other wildcard expressions, change the `action.destructive_requires_name` setting to `false`.\nThis setting can also be changed with the cluster update settings API.\n\nClosed indices consume a significant amount of disk-space which can cause problems in managed environments.\nClosing indices can be turned off with the cluster settings API by setting `cluster.indices.close.enable` to `false`.\n\nBecause opening or closing an index allocates its shards, the `wait_for_active_shards` setting on index creation applies to the `_open` and `_close` index actions as well.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'closed')),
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
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
    }),
  )
  .output(v.object({ acknowledged: v.boolean(), shards_acknowledged: v.boolean() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexRecovery = os
  .route({
    method: 'GET',
    path: '/{index}/_recovery',
    tags: ['indices'],
    summary: 'Get index recovery information',
    description:
      "Get information about ongoing and completed shard recoveries for one or more indices.\nFor data streams, the API returns information for the stream's backing indices.\n\nAll recoveries, whether ongoing or complete, are kept in the cluster state and may be reported on at any time.\n\nShard recovery is the process of initializing a shard copy, such as restoring a primary shard from a snapshot or creating a replica shard from a primary shard.\nWhen a shard recovery completes, the recovered shard is available for search and indexing.\n\nRecovery automatically occurs during the following processes:\n\n* When creating an index for the first time.\n* When a node rejoins the cluster and starts up any missing primary shard copies using the data that it holds in its data path.\n* Creation of new replica shard copies from the primary.\n* Relocation of a shard copy to a different node in the same cluster.\n* A snapshot restore operation.\n* A clone, shrink, or split operation.\n\nYou can determine the cause of a shard recovery using the recovery or cat recovery APIs.\n\nThe index recovery API reports information about completed recoveries only for shard copies that currently exist in the cluster.\nIt only reports the last recovery for each shard copy and does not report historical information about earlier recoveries, nor does it report information about the recoveries of shard copies that no longer exist.\nThis means that if a shard copy completes a recovery and then Elasticsearch relocates it onto a different node then the information about the original recovery will not be shown in the recovery API.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      active_only: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      detailed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
    }),
  )
  .output(v.record(v.string(), IndicesRecoveryRecoveryStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexRefresh = os
  .route({
    method: 'GET',
    path: '/{index}/_refresh',
    tags: ['indices'],
    summary: 'Refresh an index',
    description:
      "A refresh makes recent operations performed on one or more indices available for search.\nFor data streams, the API runs the refresh operation on the stream’s backing indices.\n\nBy default, Elasticsearch periodically refreshes indices every second, but only on indices that have received one search request or more in the last 30 seconds.\nYou can change this default interval with the `index.refresh_interval` setting.\n\nIn Elastic Cloud Serverless, the default refresh interval is 5 seconds across all indices.\n\nRefresh requests are synchronous and do not return a response until the refresh operation completes.\n\nRefreshes are resource-intensive.\nTo ensure good cluster performance, it's recommended to wait for Elasticsearch's periodic refresh rather than performing an explicit refresh when possible.\n\nIf your application workflow indexes documents and then runs a search to retrieve the indexed document, it's recommended to use the index API's `refresh=wait_for` query parameter option.\nThis option ensures the indexing operation waits for a periodic refresh before running the search.\n\n## Required authorization\n\n* Index privileges: `maintenance`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
    }),
  )
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexRefresh = os
  .route({
    method: 'POST',
    path: '/{index}/_refresh',
    tags: ['indices'],
    summary: 'Refresh an index',
    description:
      "A refresh makes recent operations performed on one or more indices available for search.\nFor data streams, the API runs the refresh operation on the stream’s backing indices.\n\nBy default, Elasticsearch periodically refreshes indices every second, but only on indices that have received one search request or more in the last 30 seconds.\nYou can change this default interval with the `index.refresh_interval` setting.\n\nIn Elastic Cloud Serverless, the default refresh interval is 5 seconds across all indices.\n\nRefresh requests are synchronous and do not return a response until the refresh operation completes.\n\nRefreshes are resource-intensive.\nTo ensure good cluster performance, it's recommended to wait for Elasticsearch's periodic refresh rather than performing an explicit refresh when possible.\n\nIf your application workflow indexes documents and then runs a search to retrieve the indexed document, it's recommended to use the index API's `refresh=wait_for` query parameter option.\nThis option ensures the indexing operation waits for a periodic refresh before running the search.\n\n## Required authorization\n\n* Index privileges: `maintenance`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
    }),
  )
  .output(TypesShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexReloadSearchAnalyzers = os
  .route({
    method: 'GET',
    path: '/{index}/_reload_search_analyzers',
    tags: ['indices'],
    summary: 'Reload search analyzers',
    description:
      "Reload an index's search analyzers and their resources.\nFor data streams, the API reloads search analyzers and resources for the stream's backing indices.\n\nIMPORTANT: After reloading the search analyzers you should clear the request cache to make sure it doesn't contain responses derived from the previous versions of the analyzer.\n\nYou can use the reload search analyzers API to pick up changes to synonym files used in the `synonym_graph` or `synonym` token filter of a search analyzer.\nTo be eligible, the token filter must have an `updateable` flag of `true` and only be used in search analyzers.\n\nNOTE: This API does not perform a reload for each shard of an index.\nInstead, it performs a reload for each node containing index shards.\nAs a result, the total shard count returned by the API can differ from the number of index shards.\nBecause reloading affects every node with an index shard, it is important to update the synonym file on every data node in the cluster--including nodes that don't contain a shard replica--before using this API.\nThis ensures the synonym file is updated everywhere in the cluster in case shards are relocated in the future.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      resource: v.optional(v.string()),
    }),
  )
  .output(IndicesReloadSearchAnalyzersReloadResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexReloadSearchAnalyzers = os
  .route({
    method: 'POST',
    path: '/{index}/_reload_search_analyzers',
    tags: ['indices'],
    summary: 'Reload search analyzers',
    description:
      "Reload an index's search analyzers and their resources.\nFor data streams, the API reloads search analyzers and resources for the stream's backing indices.\n\nIMPORTANT: After reloading the search analyzers you should clear the request cache to make sure it doesn't contain responses derived from the previous versions of the analyzer.\n\nYou can use the reload search analyzers API to pick up changes to synonym files used in the `synonym_graph` or `synonym` token filter of a search analyzer.\nTo be eligible, the token filter must have an `updateable` flag of `true` and only be used in search analyzers.\n\nNOTE: This API does not perform a reload for each shard of an index.\nInstead, it performs a reload for each node containing index shards.\nAs a result, the total shard count returned by the API can differ from the number of index shards.\nBecause reloading affects every node with an index shard, it is important to update the synonym file on every data node in the cluster--including nodes that don't contain a shard replica--before using this API.\nThis ensures the synonym file is updated everywhere in the cluster in case shards are relocated in the future.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      resource: v.optional(v.string()),
    }),
  )
  .output(IndicesReloadSearchAnalyzersReloadResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAliasRollover = os
  .route({
    method: 'POST',
    path: '/{alias}/_rollover',
    tags: ['indices'],
    summary: 'Roll over to a new index',
    description:
      "TIP: To automate rollovers, use index lifecycle management (ILM) in deployments that support it.\nServerless does not support ILM. For data streams in Serverless, use data stream lifecycle instead.\n\nThe rollover API creates a new index for a data stream or index alias.\nThe API behavior depends on the rollover target.\n\n**Roll over a data stream**\n\nIf you roll over a data stream, the API creates a new write index for the stream.\nThe stream's previous write index becomes a regular backing index.\nA rollover also increments the data stream's generation.\n\n**Roll over an index alias with a write index**\n\nTIP: Prior to Elasticsearch 7.9, you'd typically use an index alias with a write index to manage time series data.\nData streams replace this functionality, require less maintenance, and automatically integrate with data tiers.\n\nIf an index alias points to multiple indices, one of the indices must be a write index.\nThe rollover API creates a new write index for the alias with `is_write_index` set to `true`.\nThe API also `sets is_write_index` to `false` for the previous write index.\n\n**Roll over an index alias with one index**\n\nIf you roll over an index alias that points to only one index, the API creates a new index for the alias and removes the original index from the alias.\n\nNOTE: A rollover creates a new index and is subject to the `wait_for_active_shards` setting.\n\n**Increment index names for an alias**\n\nWhen you roll over an index alias, you can specify a name for the new index.\nIf you don't specify a name and the current index ends with `-` and a number, such as `my-index-000001` or `my-index-3`, the new index name increments that number.\nFor example, if you roll over an alias with a current index of `my-index-000001`, the rollover creates a new index named `my-index-000002`.\nThis number is always six characters and zero-padded, regardless of the previous index's name.\n\nIf you use an index alias for time series data, you can use date math in the index name to track the rollover date.\nFor example, you can create an alias that points to an index named `<my-index-{now/d}-000001>`.\nIf you create the index on May 6, 2099, the index's name is `my-index-2099.05.06-000001`.\nIf you roll over the alias on May 7, 2099, the new index's name is `my-index-2099.05.07-000002`.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      alias: TypesIndexAliasSchema,
      dry_run: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      lazy: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description(
            'Aliases for the target index.\nData streams do not support this parameter.',
          ),
        ),
      ),
      conditions: v.optional(
        v.pipe(
          IndicesRolloverRolloverConditionsSchema,
          v.description(
            'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
          ),
        ),
      ),
      mappings: v.optional(
        v.pipe(
          TypesMappingTypeMappingSchema,
          v.description(
            'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Configuration options for the index.\nData streams do not support this parameter.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      conditions: v.record(v.string(), v.boolean()),
      dry_run: v.boolean(),
      new_index: v.string(),
      old_index: v.string(),
      rolled_over: v.boolean(),
      shards_acknowledged: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAliasRolloverNewIndex = os
  .route({
    method: 'POST',
    path: '/{alias}/_rollover/{new_index}',
    tags: ['indices'],
    summary: 'Roll over to a new index',
    description:
      "TIP: To automate rollovers, use index lifecycle management (ILM) in deployments that support it.\nServerless does not support ILM. For data streams in Serverless, use data stream lifecycle instead.\n\nThe rollover API creates a new index for a data stream or index alias.\nThe API behavior depends on the rollover target.\n\n**Roll over a data stream**\n\nIf you roll over a data stream, the API creates a new write index for the stream.\nThe stream's previous write index becomes a regular backing index.\nA rollover also increments the data stream's generation.\n\n**Roll over an index alias with a write index**\n\nTIP: Prior to Elasticsearch 7.9, you'd typically use an index alias with a write index to manage time series data.\nData streams replace this functionality, require less maintenance, and automatically integrate with data tiers.\n\nIf an index alias points to multiple indices, one of the indices must be a write index.\nThe rollover API creates a new write index for the alias with `is_write_index` set to `true`.\nThe API also `sets is_write_index` to `false` for the previous write index.\n\n**Roll over an index alias with one index**\n\nIf you roll over an index alias that points to only one index, the API creates a new index for the alias and removes the original index from the alias.\n\nNOTE: A rollover creates a new index and is subject to the `wait_for_active_shards` setting.\n\n**Increment index names for an alias**\n\nWhen you roll over an index alias, you can specify a name for the new index.\nIf you don't specify a name and the current index ends with `-` and a number, such as `my-index-000001` or `my-index-3`, the new index name increments that number.\nFor example, if you roll over an alias with a current index of `my-index-000001`, the rollover creates a new index named `my-index-000002`.\nThis number is always six characters and zero-padded, regardless of the previous index's name.\n\nIf you use an index alias for time series data, you can use date math in the index name to track the rollover date.\nFor example, you can create an alias that points to an index named `<my-index-{now/d}-000001>`.\nIf you create the index on May 6, 2099, the index's name is `my-index-2099.05.06-000001`.\nIf you roll over the alias on May 7, 2099, the new index's name is `my-index-2099.05.07-000002`.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      alias: TypesIndexAliasSchema,
      new_index: TypesIndexNameSchema,
      dry_run: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      lazy: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description(
            'Aliases for the target index.\nData streams do not support this parameter.',
          ),
        ),
      ),
      conditions: v.optional(
        v.pipe(
          IndicesRolloverRolloverConditionsSchema,
          v.description(
            'Conditions for the rollover.\nIf specified, Elasticsearch only performs the rollover if the current index satisfies these conditions.\nIf this parameter is not specified, Elasticsearch performs the rollover unconditionally.\nIf conditions are specified, at least one of them must be a `max_*` condition.\nThe index will rollover if any `max_*` condition is satisfied and all `min_*` conditions are satisfied.',
          ),
        ),
      ),
      mappings: v.optional(
        v.pipe(
          TypesMappingTypeMappingSchema,
          v.description(
            'Mapping for fields in the index.\nIf specified, this mapping can include field names, field data types, and mapping paramaters.',
          ),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Configuration options for the index.\nData streams do not support this parameter.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      conditions: v.record(v.string(), v.boolean()),
      dry_run: v.boolean(),
      new_index: v.string(),
      old_index: v.string(),
      rolled_over: v.boolean(),
      shards_acknowledged: v.boolean(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSegments = os
  .route({
    method: 'GET',
    path: '/{index}/_segments',
    tags: ['indices'],
    summary: 'Get index segments',
    description:
      "Get low-level information about the Lucene segments in index shards.\nFor data streams, the API returns information about the stream's backing indices.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      include_auto_calibration: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      vector_formats: v.optional(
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
      indices: v.record(v.string(), IndicesSegmentsIndexSegmentSchema),
      _shards: TypesShardStatisticsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexShardStores = os
  .route({
    method: 'GET',
    path: '/{index}/_shard_stores',
    tags: ['indices'],
    summary: 'Get index shard stores',
    description:
      "Get store information about replica shards in one or more indices.\nFor data streams, the API retrieves store information for the stream's backing indices.\n\nThe index shard stores API returns the following information:\n\n* The node on which each replica shard exists.\n* The allocation ID for each replica shard.\n* A unique ID for each replica shard.\n* Any errors encountered while opening the shard index or from an earlier failure.\n\nBy default, the API returns store information only for primary shards that are unassigned or have one or more unassigned replica shards.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      status: v.optional(
        v.union([
          IndicesShardStoresShardStoreStatusSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(IndicesShardStoresShardStoreStatusSchema),
          ),
        ]),
      ),
    }),
  )
  .output(v.object({ indices: v.record(v.string(), IndicesShardStoresIndicesShardStoresSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexShrinkTarget = os
  .route({
    method: 'POST',
    path: '/{index}/_shrink/{target}',
    tags: ['indices'],
    summary: 'Shrink an index',
    description:
      "Shrink an index into a new index with fewer primary shards.\n\nBefore you can shrink an index:\n\n* The index must be read-only.\n* A copy of every shard in the index must reside on the same node.\n* The index must have a green health status.\n\nTo make shard allocation easier, we recommend you also remove the index's replica shards.\nYou can later re-add replica shards as part of the shrink operation.\n\nThe requested number of primary shards in the target index must be a factor of the number of shards in the source index.\nFor example an index with 8 primary shards can be shrunk into 4, 2 or 1 primary shards or an index with 15 primary shards can be shrunk into 5, 3 or 1.\nIf the number of shards in the index is a prime number it can only be shrunk into a single primary shard\n Before shrinking, a (primary or replica) copy of every shard in the index must be present on the same node.\n\nIMPORTANT: If the source index already has one primary shard, configuring the shrink operation with 'index.number_of_shards: 1' will cause the request to fail. An index with one primary shard cannot be shrunk further.\n\nThe current write index on a data stream cannot be shrunk. In order to shrink the current write index, the data stream must first be rolled over so that a new write index is created and then the previous write index can be shrunk.\n\nA shrink operation:\n\n* Creates a new target index with the same definition as the source index, but with a smaller number of primary shards.\n* Hard-links segments from the source index into the target index. If the file system does not support hard-linking, then all segments are copied into the new index, which is a much more time consuming process. Also if using multiple data paths, shards on different data paths require a full copy of segment files if they are not on the same disk since hardlinks do not work across disks.\n* Recovers the target index as though it were a closed index which had just been re-opened. Recovers shards to the `.routing.allocation.initial_recovery._id` index setting.\n\nIMPORTANT: Indices can only be shrunk if they satisfy the following requirements:\n\n* The target index must not exist.\n* The source index must have more primary shards than the target index.\n* The number of primary shards in the target index must be a factor of the number of primary shards in the source index. The source index must have more primary shards than the target index.\n* The index must not contain more than 2,147,483,519 documents in total across all shards that will be shrunk into a single shard on the target index as this is the maximum number of docs that can fit into a single shard.\n* The node handling the shrink process must have sufficient free disk space to accommodate a second copy of the existing index.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      target: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('The key is the alias name.\nIndex alias names support date math.'),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration options for the target index.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      shards_acknowledged: v.boolean(),
      index: TypesIndexNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexShrinkTarget = os
  .route({
    method: 'PUT',
    path: '/{index}/_shrink/{target}',
    tags: ['indices'],
    summary: 'Shrink an index',
    description:
      "Shrink an index into a new index with fewer primary shards.\n\nBefore you can shrink an index:\n\n* The index must be read-only.\n* A copy of every shard in the index must reside on the same node.\n* The index must have a green health status.\n\nTo make shard allocation easier, we recommend you also remove the index's replica shards.\nYou can later re-add replica shards as part of the shrink operation.\n\nThe requested number of primary shards in the target index must be a factor of the number of shards in the source index.\nFor example an index with 8 primary shards can be shrunk into 4, 2 or 1 primary shards or an index with 15 primary shards can be shrunk into 5, 3 or 1.\nIf the number of shards in the index is a prime number it can only be shrunk into a single primary shard\n Before shrinking, a (primary or replica) copy of every shard in the index must be present on the same node.\n\nIMPORTANT: If the source index already has one primary shard, configuring the shrink operation with 'index.number_of_shards: 1' will cause the request to fail. An index with one primary shard cannot be shrunk further.\n\nThe current write index on a data stream cannot be shrunk. In order to shrink the current write index, the data stream must first be rolled over so that a new write index is created and then the previous write index can be shrunk.\n\nA shrink operation:\n\n* Creates a new target index with the same definition as the source index, but with a smaller number of primary shards.\n* Hard-links segments from the source index into the target index. If the file system does not support hard-linking, then all segments are copied into the new index, which is a much more time consuming process. Also if using multiple data paths, shards on different data paths require a full copy of segment files if they are not on the same disk since hardlinks do not work across disks.\n* Recovers the target index as though it were a closed index which had just been re-opened. Recovers shards to the `.routing.allocation.initial_recovery._id` index setting.\n\nIMPORTANT: Indices can only be shrunk if they satisfy the following requirements:\n\n* The target index must not exist.\n* The source index must have more primary shards than the target index.\n* The number of primary shards in the target index must be a factor of the number of primary shards in the source index. The source index must have more primary shards than the target index.\n* The index must not contain more than 2,147,483,519 documents in total across all shards that will be shrunk into a single shard on the target index as this is the maximum number of docs that can fit into a single shard.\n* The node handling the shrink process must have sufficient free disk space to accommodate a second copy of the existing index.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      target: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('The key is the alias name.\nIndex alias names support date math.'),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration options for the target index.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      shards_acknowledged: v.boolean(),
      index: TypesIndexNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSplitTarget = os
  .route({
    method: 'POST',
    path: '/{index}/_split/{target}',
    tags: ['indices'],
    summary: 'Split an index',
    description:
      "Split an index into a new index with more primary shards.\n* Before you can split an index:\n\n* The index must be read-only.\n* The cluster health status must be green.\n\nYou can do make an index read-only with the following request using the add index block API:\n\n```\nPUT /my_source_index/_block/write\n```\n\nThe current write index on a data stream cannot be split.\nIn order to split the current write index, the data stream must first be rolled over so that a new write index is created and then the previous write index can be split.\n\nThe number of times the index can be split (and the number of shards that each original shard can be split into) is determined by the `index.number_of_routing_shards` setting.\nThe number of routing shards specifies the hashing space that is used internally to distribute documents across shards with consistent hashing.\nFor instance, a 5 shard index with `number_of_routing_shards` set to 30 (5 x 2 x 3) could be split by a factor of 2 or 3.\n\nA split operation:\n\n* Creates a new target index with the same definition as the source index, but with a larger number of primary shards.\n* Hard-links segments from the source index into the target index. If the file system doesn't support hard-linking, all segments are copied into the new index, which is a much more time consuming process.\n* Hashes all documents again, after low level files are created, to delete documents that belong to a different shard.\n* Recovers the target index as though it were a closed index which had just been re-opened.\n\nIMPORTANT: Indices can only be split if they satisfy the following requirements:\n\n* The target index must not exist.\n* The source index must have fewer primary shards than the target index.\n* The number of primary shards in the target index must be a multiple of the number of primary shards in the source index.\n* The number of primary shards in the target index must be a divisor of the source index's `index.number_of_routing_shards`.\n* The node handling the split process must have sufficient free disk space to accommodate a second copy of the existing index.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      target: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('Aliases for the resulting index.'),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration options for the target index.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      shards_acknowledged: v.boolean(),
      index: TypesIndexNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndexSplitTarget = os
  .route({
    method: 'PUT',
    path: '/{index}/_split/{target}',
    tags: ['indices'],
    summary: 'Split an index',
    description:
      "Split an index into a new index with more primary shards.\n* Before you can split an index:\n\n* The index must be read-only.\n* The cluster health status must be green.\n\nYou can do make an index read-only with the following request using the add index block API:\n\n```\nPUT /my_source_index/_block/write\n```\n\nThe current write index on a data stream cannot be split.\nIn order to split the current write index, the data stream must first be rolled over so that a new write index is created and then the previous write index can be split.\n\nThe number of times the index can be split (and the number of shards that each original shard can be split into) is determined by the `index.number_of_routing_shards` setting.\nThe number of routing shards specifies the hashing space that is used internally to distribute documents across shards with consistent hashing.\nFor instance, a 5 shard index with `number_of_routing_shards` set to 30 (5 x 2 x 3) could be split by a factor of 2 or 3.\n\nA split operation:\n\n* Creates a new target index with the same definition as the source index, but with a larger number of primary shards.\n* Hard-links segments from the source index into the target index. If the file system doesn't support hard-linking, all segments are copied into the new index, which is a much more time consuming process.\n* Hashes all documents again, after low level files are created, to delete documents that belong to a different shard.\n* Recovers the target index as though it were a closed index which had just been re-opened.\n\nIMPORTANT: Indices can only be split if they satisfy the following requirements:\n\n* The target index must not exist.\n* The source index must have fewer primary shards than the target index.\n* The number of primary shards in the target index must be a multiple of the number of primary shards in the source index.\n* The number of primary shards in the target index must be a divisor of the source index's `index.number_of_routing_shards`.\n* The node handling the split process must have sufficient free disk space to accommodate a second copy of the existing index.\n\n## Required authorization\n\n* Index privileges: `manage`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      target: TypesIndexNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      aliases: v.optional(
        v.pipe(
          v.record(v.string(), IndicesTypesAliasSchema),
          v.description('Aliases for the resulting index.'),
        ),
      ),
      settings: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration options for the target index.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      acknowledged: v.boolean(),
      shards_acknowledged: v.boolean(),
      index: TypesIndexNameSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexStats = os
  .route({
    method: 'GET',
    path: '/{index}/_stats',
    tags: ['indices'],
    summary: 'Get index statistics',
    description:
      "For data streams, the API retrieves statistics for the stream's backing indices.\n\nBy default, the returned statistics are index-level with `primaries` and `total` aggregations.\n`primaries` are the values for only the primary shards.\n`total` are the accumulated values for both primary and replica shards.\n\nTo get shard-level statistics, set the `level` parameter to `shards`.\n\nNOTE: When moving to another node, the shard-level statistics for a shard are cleared.\nAlthough the shard is no longer part of the node, that node retains any node-level statistics to which the shard contributed.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      completion_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      forbid_closed_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      groups: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      include_auto_calibration: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_unloaded_segments: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesLevelSchema, 'indices')),
    }),
  )
  .output(
    v.object({
      indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
      _shards: TypesShardStatisticsSchema,
      _all: IndicesStatsIndicesStatsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexStatsMetric = os
  .route({
    method: 'GET',
    path: '/{index}/_stats/{metric}',
    tags: ['indices'],
    summary: 'Get index statistics',
    description:
      "For data streams, the API retrieves statistics for the stream's backing indices.\n\nBy default, the returned statistics are index-level with `primaries` and `total` aggregations.\n`primaries` are the values for only the primary shards.\n`total` are the accumulated values for both primary and replica shards.\n\nTo get shard-level statistics, set the `level` parameter to `shards`.\n\nNOTE: When moving to another node, the shard-level statistics for a shard are cleared.\nAlthough the shard is no longer part of the node, that node retains any node-level statistics to which the shard contributed.\n\n## Required authorization\n\n* Index privileges: `monitor`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      metric: TypesCommonStatsFlagsSchema,
      completion_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      fielddata_fields: v.optional(TypesFieldsSchema),
      fields: v.optional(TypesFieldsSchema),
      forbid_closed_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      groups: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      include_auto_calibration: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_segment_file_sizes: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_unloaded_segments: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      level: v.optional(v.optional(TypesLevelSchema, 'indices')),
    }),
  )
  .output(
    v.object({
      indices: v.optional(v.record(v.string(), IndicesStatsIndicesStatsSchema)),
      _shards: TypesShardStatisticsSchema,
      _all: IndicesStatsIndicesStatsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexValidateQuery = os
  .route({
    method: 'GET',
    path: '/{index}/_validate/query',
    tags: ['indices'],
    summary: 'Validate a query',
    description:
      'Validates a query without running it.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      all_shards: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rewrite: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      q: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Query in the Lucene query string syntax.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
      _shards: v.optional(TypesShardStatisticsSchema),
      valid: v.boolean(),
      error: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexValidateQuery = os
  .route({
    method: 'POST',
    path: '/{index}/_validate/query',
    tags: ['indices'],
    summary: 'Validate a query',
    description:
      'Validates a query without running it.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`,`manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      all_shards: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rewrite: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      q: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Query in the Lucene query string syntax.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      explanations: v.optional(v.array(IndicesValidateQueryIndicesValidationExplanationSchema)),
      _shards: v.optional(TypesShardStatisticsSchema),
      valid: v.boolean(),
      error: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['info'],
    summary: 'Get cluster info',
    description:
      'Get basic build, version, and cluster information.\n::: In Serverless, `version.number` always reports the next target Elasticsearch release version at the time of the request. Serverless does not track to a traditional release versioning model; it is continuously updated. The version number is provided to maintain compatibility with existing clients, but it is not meaningful for assessing feature availability. Clients should detect a Serverless environment by checking for `build_flavor: serverless`.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .output(
    v.object({
      cluster_name: v.pipe(TypesNameSchema, v.description("The responding cluster's name.")),
      cluster_uuid: TypesUuidSchema,
      name: v.pipe(TypesNameSchema, v.description("The responding node's name.")),
      tagline: v.string(),
      version: v.pipe(
        TypesElasticsearchVersionInfoSchema,
        v.description(
          'Version information for the Elasticsearch cluster. In Serverless, `version.number` always reports the next target Elasticsearch release version at the time of the request, not an actual deployed version. The version number is provided to maintain client compatibility but is not meaningful for assessing feature availability. Use `build_flavor: serverless` to detect a Serverless environment.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexKnnEval = os
  .route({
    method: 'GET',
    path: '/{index}/_knn_eval',
    tags: ['search'],
    summary: 'Evaluate kNN search settings',
    description:
      "Estimate the recall and cost of approximate kNN search configurations on a `dense_vector` field against a more thorough baseline.\nThe field must use the `bbq_disk` index type, and must not be inside a nested object.\n\nEach `knn_settings` entry reports the mean recall of the baseline's top `k`, not of relevance judgments, plus included and excluded query counts and cost totals.\nA query is excluded from the mean recall when the candidate finds a document scoring above the baseline's lowest top `k` score.\nA baseline returning fewer than `k` hits fails that query, because recall at `k` is undefined.\nAll configurations run against one point in time.\n\nThe default baseline uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.\nAn exact full-precision baseline must be requested explicitly with `allow_exact_baseline`, and is limited to 100 million vector-by-query comparisons.\n\nThe request is refused when the `search.knn_eval.enabled` cluster setting or the `index.knn_eval.enabled` index setting is `false`.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      field: v.pipe(TypesFieldSchema, v.description('The `dense_vector` field to evaluate.')),
      k: v.pipe(
        v.number(),
        v.description('The number of nearest neighbors to compute the recall for, from 1 to 1000.'),
      ),
      query_source: v.pipe(
        GlobalKnnEvalKnnEvalQuerySourceSchema,
        v.description('The source of the query vectors.'),
      ),
      baseline: v.optional(
        v.pipe(
          GlobalKnnEvalKnnEvalSettingsSchema,
          v.description(
            'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
          ),
        ),
      ),
      knn_settings: v.pipe(
        v.array(GlobalKnnEvalKnnEvalSettingsSchema),
        v.description('The kNN search settings to evaluate, from 1 to 32 unique entries.'),
      ),
      allow_exact_baseline: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        query_source: v.pipe(
          GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
          v.description(
            'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        baseline: v.pipe(
          GlobalKnnEvalKnnEvalReportedSettingsSchema,
          v.description(
            'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        baseline_took_ms: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description(
            'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        baseline_vector_ops: v.pipe(
          v.number(),
          v.description(
            'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        baseline_vector_ops_kind: v.pipe(
          GlobalKnnEvalKnnEvalVectorOpsKindSchema,
          v.description(
            'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        results: v.pipe(
          v.array(GlobalKnnEvalKnnEvalResultSchema),
          v.description(
            'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        failures: v.pipe(
          v.record(v.string(), GlobalKnnEvalKnnEvalFailureSchema),
          v.description(
            'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        task: v.pipe(
          TypesTaskIdSchema,
          v.description(
            'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexKnnEval = os
  .route({
    method: 'POST',
    path: '/{index}/_knn_eval',
    tags: ['search'],
    summary: 'Evaluate kNN search settings',
    description:
      "Estimate the recall and cost of approximate kNN search configurations on a `dense_vector` field against a more thorough baseline.\nThe field must use the `bbq_disk` index type, and must not be inside a nested object.\n\nEach `knn_settings` entry reports the mean recall of the baseline's top `k`, not of relevance judgments, plus included and excluded query counts and cost totals.\nA query is excluded from the mean recall when the candidate finds a document scoring above the baseline's lowest top `k` score.\nA baseline returning fewer than `k` hits fails that query, because recall at `k` is undefined.\nAll configurations run against one point in time.\n\nThe default baseline uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.\nAn exact full-precision baseline must be requested explicitly with `allow_exact_baseline`, and is limited to 100 million vector-by-query comparisons.\n\nThe request is refused when the `search.knn_eval.enabled` cluster setting or the `index.knn_eval.enabled` index setting is `false`.\n\n## Required authorization\n\n* Index privileges: `read`,`view_index_metadata`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      field: v.pipe(TypesFieldSchema, v.description('The `dense_vector` field to evaluate.')),
      k: v.pipe(
        v.number(),
        v.description('The number of nearest neighbors to compute the recall for, from 1 to 1000.'),
      ),
      query_source: v.pipe(
        GlobalKnnEvalKnnEvalQuerySourceSchema,
        v.description('The source of the query vectors.'),
      ),
      baseline: v.optional(
        v.pipe(
          GlobalKnnEvalKnnEvalSettingsSchema,
          v.description(
            'The settings of the search that the `knn_settings` entries are compared with.\nIf not specified, it uses a `visit_percentage` of 20 and a `rescore_vector.oversample` of 100.',
          ),
        ),
      ),
      knn_settings: v.pipe(
        v.array(GlobalKnnEvalKnnEvalSettingsSchema),
        v.description('The kNN search settings to evaluate, from 1 to 32 unique entries.'),
      ),
      allow_exact_baseline: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If `true`, the `baseline` can be `exact`.\nAn exact baseline compares every vector at full precision, and can severely slow down other searches.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        query_source: v.pipe(
          GlobalKnnEvalKnnEvalQuerySourceSummarySchema,
          v.description(
            'The source of the query vectors.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        baseline: v.pipe(
          GlobalKnnEvalKnnEvalReportedSettingsSchema,
          v.description(
            'The settings of the baseline search.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        baseline_took_ms: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description(
            'The time the baseline searches took, in milliseconds.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        baseline_vector_ops: v.pipe(
          v.number(),
          v.description(
            'The number of vector operations of the baseline searches.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        baseline_vector_ops_kind: v.pipe(
          GlobalKnnEvalKnnEvalVectorOpsKindSchema,
          v.description(
            'What `baseline_vector_ops` counts.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        results: v.pipe(
          v.array(GlobalKnnEvalKnnEvalResultSchema),
          v.description(
            'The results of each `knn_settings` entry, in the order of the request.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        failures: v.pipe(
          v.record(v.string(), GlobalKnnEvalKnnEvalFailureSchema),
          v.description(
            'The queries that failed, by query identifier.\nNot returned when `wait_for_completion` is `false`.',
          ),
        ),
        task: v.pipe(
          TypesTaskIdSchema,
          v.description(
            'The identifier of the task that runs the evaluation.\nOnly returned when `wait_for_completion` is `false`.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMget = os
  .route({
    method: 'GET',
    path: '/{index}/_mget',
    tags: ['document'],
    summary: 'Get multiple documents',
    description:
      'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      stored_fields: v.optional(v.optional(TypesFieldsSchema, 'false')),
      docs: v.optional(
        v.pipe(
          v.array(GlobalMgetOperationSchema),
          v.description(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        ),
      ),
      ids: v.optional(
        v.pipe(
          TypesIdsSchema,
          v.description(
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      docs: v.pipe(
        v.array(GlobalMgetResponseItemSchema),
        v.description(
          'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMget = os
  .route({
    method: 'POST',
    path: '/{index}/_mget',
    tags: ['document'],
    summary: 'Get multiple documents',
    description:
      'Get multiple JSON documents by ID from one or more indices.\nIf you specify an index in the request URI, you only need to specify the document IDs in the request body.\nTo ensure fast responses, this multi get (mget) API responds with partial results if one or more shards fail.\n\n**Filter source fields**\n\nBy default, the `_source` field is returned for every document (if stored).\nUse the `_source` and `_source_include` or `source_exclude` attributes to filter what fields are returned for a particular document.\nYou can include the `_source`, `_source_includes`, and `_source_excludes` query parameters in the request URI to specify the defaults to use when there are no per-document instructions.\n\n**Get stored fields**\n\nUse the `stored_fields` attribute to specify the set of stored fields you want to retrieve.\nAny requested fields that are not stored are ignored.\nYou can include the `stored_fields` query parameter in the request URI to specify the defaults to use when there are no per-document instructions.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      _source: v.optional(GlobalSearchTypesSourceConfigParamSchema),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      stored_fields: v.optional(v.optional(TypesFieldsSchema, 'false')),
      docs: v.optional(
        v.pipe(
          v.array(GlobalMgetOperationSchema),
          v.description(
            'The documents you want to retrieve. Required if no index is specified in the request URI.',
          ),
        ),
      ),
      ids: v.optional(
        v.pipe(
          TypesIdsSchema,
          v.description(
            'The IDs of the documents you want to retrieve. Allowed when the index is specified in the request URI.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      docs: v.pipe(
        v.array(GlobalMgetResponseItemSchema),
        v.description(
          'The response includes a docs array that contains the documents in the order specified in the request.\nThe structure of the returned documents is similar to that returned by the get API.\nIf there is a failure getting a particular document, the error is included in place of the document.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMigrationDeprecations = os
  .route({
    method: 'GET',
    path: '/{index}/_migration/deprecations',
    tags: ['migration'],
    summary: 'Get deprecation information',
    description:
      'Returns information about deprecated features which are in use in the cluster.\nThe reported features include cluster, node, and index level settings that will be removed or changed in the next major version.\nYou must address the reported issues before upgrading to the next major version.\nHowever, no action is required when upgrading within the current major version.\nDeprecated features remain fully supported and will continue to work in the current version, and when upgrading to a newer minor or patch release in the same major version.\nUse this API to review your usage of these features and migrate away from them at your own pace, before upgrading to a new major version.\n\n> info\n> This API is designed for indirect use by the [Upgrade Assistant](https://www.elastic.co/docs/deploy-manage/upgrade/prepare-to-upgrade/upgrade-assistant).\n> We recommend learning about deprecated features using the Upgrade Assistant rather than calling this API directly.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(v.object({ index: TypesIndexNameSchema }))
  .output(
    v.object({
      cluster_settings: v.pipe(
        v.array(MigrationDeprecationsDeprecationSchema),
        v.description('Cluster-level deprecation warnings.'),
      ),
      index_settings: v.pipe(
        v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
        v.description(
          'Index warnings are sectioned off per index and can be filtered using an index-pattern in the query.\nThis section includes warnings for the backing indices of data streams specified in the request path.',
        ),
      ),
      data_streams: v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
      node_settings: v.pipe(
        v.array(MigrationDeprecationsDeprecationSchema),
        v.description(
          'Node-level deprecation warnings.\nSince only a subset of your nodes might incorporate these settings, it is important to read the details section for more information about which nodes are affected.',
        ),
      ),
      ml_settings: v.pipe(
        v.array(MigrationDeprecationsDeprecationSchema),
        v.description('Machine learning-related deprecation warnings.'),
      ),
      templates: v.pipe(
        v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
        v.description(
          'Template warnings are sectioned off per template and include deprecations for both component templates and\nindex templates.',
        ),
      ),
      ilm_policies: v.pipe(
        v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
        v.description('ILM policy warnings are sectioned off per policy.'),
      ),
      repositories: v.pipe(
        v.record(v.string(), v.array(MigrationDeprecationsDeprecationSchema)),
        v.description('Snapshot repository warnings are sectioned off per repository.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMsearch = os
  .route({
    method: 'GET',
    path: '/{index}/_msearch',
    tags: ['search'],
    summary: 'Run multiple searches',
    description:
      'The format of the request is similar to the bulk API format and makes use of the newline delimited JSON (NDJSON) format.\nThe structure is as follows:\n\n```\nheader\\n\nbody\\n\nheader\\n\nbody\\n\n```\n\nThis structure is specifically optimized to reduce parsing if a specific search ends up redirected to another node.\n\nIMPORTANT: The final line of data must end with a newline character `\\n`.\nEach newline character may be preceded by a carriage return `\\r`.\nWhen sending requests to this endpoint the `Content-Type` header should be set to `application/x-ndjson`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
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
          'false',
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
      include_named_queries_score: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_concurrent_searches: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      max_concurrent_shard_requests: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(GlobalMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMsearch = os
  .route({
    method: 'POST',
    path: '/{index}/_msearch',
    tags: ['search'],
    summary: 'Run multiple searches',
    description:
      'The format of the request is similar to the bulk API format and makes use of the newline delimited JSON (NDJSON) format.\nThe structure is as follows:\n\n```\nheader\\n\nbody\\n\nheader\\n\nbody\\n\n```\n\nThis structure is specifically optimized to reduce parsing if a specific search ends up redirected to another node.\n\nIMPORTANT: The final line of data must end with a newline character `\\n`.\nEach newline character may be preceded by a carriage return `\\r`.\nWhen sending requests to this endpoint the `Content-Type` header should be set to `application/x-ndjson`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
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
          'false',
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
      include_named_queries_score: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_concurrent_searches: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      max_concurrent_shard_requests: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      typed_keys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(GlobalMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMsearchTemplate = os
  .route({
    method: 'GET',
    path: '/{index}/_msearch/template',
    tags: ['search'],
    summary: 'Run multiple templated searches',
    description:
      'Run multiple templated searches with a single request.\nIf you are providing a text file or text input to `curl`, use the `--data-binary` flag instead of `-d` to preserve newlines.\nFor example:\n\n```\n$ cat requests\n{ "index": "my-index" }\n{ "id": "my-search-template", "params": { "query_string": "hello world", "from": 0, "size": 10 }}\n{ "index": "my-other-index" }\n{ "id": "my-other-search-template", "params": { "query_type": "match_all" }}\n\n$ curl -H "Content-Type: application/x-ndjson" -XGET localhost:9200/_msearch/template --data-binary "@requests"; echo\n```\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      max_concurrent_searches: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      search_type: v.optional(TypesSearchTypeSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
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
  .output(GlobalMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMsearchTemplate = os
  .route({
    method: 'POST',
    path: '/{index}/_msearch/template',
    tags: ['search'],
    summary: 'Run multiple templated searches',
    description:
      'Run multiple templated searches with a single request.\nIf you are providing a text file or text input to `curl`, use the `--data-binary` flag instead of `-d` to preserve newlines.\nFor example:\n\n```\n$ cat requests\n{ "index": "my-index" }\n{ "id": "my-search-template", "params": { "query_string": "hello world", "from": 0, "size": 10 }}\n{ "index": "my-other-index" }\n{ "id": "my-other-search-template", "params": { "query_type": "match_all" }}\n\n$ curl -H "Content-Type: application/x-ndjson" -XGET localhost:9200/_msearch/template --data-binary "@requests"; echo\n```\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      max_concurrent_searches: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      search_type: v.optional(TypesSearchTypeSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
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
  .output(GlobalMsearchMultiSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMtermvectors = os
  .route({
    method: 'GET',
    path: '/{index}/_mtermvectors',
    tags: ['document'],
    summary: 'Get multiple term vectors',
    description:
      'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TypesIdSchema),
        ),
      ),
      fields: v.optional(TypesFieldsSchema),
      field_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      offsets: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      payloads: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      positions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      term_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      docs: v.optional(
        v.pipe(
          v.array(GlobalMtermvectorsOperationSchema),
          v.description('An array of existing or artificial documents.'),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(GlobalMtermvectorsTermVectorsResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMtermvectors = os
  .route({
    method: 'POST',
    path: '/{index}/_mtermvectors',
    tags: ['document'],
    summary: 'Get multiple term vectors',
    description:
      'Get multiple term vectors with a single request.\nYou can specify existing documents by index and ID or provide artificial documents in the body of the request.\nYou can specify the index in the request body or request URI.\nThe response contains a `docs` array with all the fetched termvectors.\nEach element has the structure provided by the termvectors API.\n\n**Artificial documents**\n\nYou can also use `mtermvectors` to generate term vectors for artificial documents provided in the body of the request.\nThe mapping used is determined by the specified `_index`.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TypesIdSchema),
        ),
      ),
      fields: v.optional(TypesFieldsSchema),
      field_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      offsets: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      payloads: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      positions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      term_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      docs: v.optional(
        v.pipe(
          v.array(GlobalMtermvectorsOperationSchema),
          v.description('An array of existing or artificial documents.'),
        ),
      ),
    }),
  )
  .output(v.object({ docs: v.array(GlobalMtermvectorsTermVectorsResultSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexPit = os
  .route({
    method: 'POST',
    path: '/{index}/_pit',
    tags: ['search'],
    summary: 'Open a point in time',
    description:
      "A search request by default runs against the most recent visible data of the target indices,\nwhich is called point in time. Elasticsearch pit (point in time) is a lightweight view into the\nstate of the data as it existed when initiated. In some cases, it’s preferred to perform multiple\nsearch requests using the same point in time. For example, if refreshes happen between\n`search_after` requests, then the results of those requests might not be consistent as changes happening\nbetween searches are only visible to the more recent point in time.\n\nA point in time must be opened explicitly before being used in search requests.\n\nA subsequent search request with the `pit` parameter must not specify `index`, `routing`, or `preference` values as these parameters are copied from the point in time.\n\nJust like regular searches, you can use `from` and `size` to page through point in time search results, up to the first 10,000 hits.\nIf you want to retrieve more hits, use PIT with `search_after`.\n\nIMPORTANT: Each search request against a PIT returns in its response a `pit_id` field which may be different from the identifier you originally supplied.\nAlways use the most recently-received PIT identifier for the next request.\nIf you make concurrent search requests against the same PIT, Elasticsearch can return several different `pit_id` values in its responses.\nIn that case, use any of these values for later requests, preferring more recently-received values whenever possible.\n\nWhen a PIT that contains shard failures is used in a search request, the missing are always reported in the search response as a `NoShardAvailableActionException` exception.\nTo get rid of these exceptions, a new PIT needs to be created so that shards missing from the previous PIT can be handled, assuming they become available in the meantime.\n\n**Keeping point in time alive**\n\nThe `keep_alive` parameter, which is passed to a open point in time request and search request, extends the time to live of the corresponding point in time.\nThe value does not need to be long enough to process all data — it just needs to be long enough for the next request.\n\nNormally, the background merge process optimizes the index by merging together smaller segments to create new, bigger segments.\nOnce the smaller segments are no longer needed they are deleted.\nHowever, open point-in-times prevent the old segments from being deleted since they are still in use.\n\nTIP: Keeping older segments alive means that more disk space and file handles are needed.\nEnsure that you have configured your nodes to have ample free file handles.\n\nAdditionally, if a segment contains deleted or updated documents then the point in time must keep track of whether each document in the segment was live at the time of the initial search request.\nEnsure that your nodes have sufficient heap space if you have many open point-in-times on an index that is subject to ongoing deletes or updates.\nNote that a point-in-time doesn't prevent its associated indices from being deleted.\nYou can check how many point-in-times (that is, search contexts) are open with the nodes stats API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      keep_alive: TypesDurationSchema,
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
      preference: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      allow_partial_search_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_concurrent_shard_requests: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      index_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Filter indices if the provided query rewrites to `match_none` on every shard.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      _shards: v.pipe(TypesShardStatisticsSchema, v.description('Shards used to create the PIT')),
      id: TypesIdSchema,
      _clusters: v.optional(
        v.pipe(
          TypesClusterStatisticsSchema,
          v.description(
            'Metadata about the clusters involved in the request, returned when the request targets\none or more remote clusters.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexRankEval = os
  .route({
    method: 'GET',
    path: '/{index}/_rank_eval',
    tags: ['search'],
    summary: 'Evaluate ranked search results',
    description:
      'Evaluate the quality of ranked search results over a set of typical search queries.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      search_type: v.optional(TypesSearchTypeSchema),
      requests: v.pipe(
        v.array(GlobalRankEvalRankEvalRequestItemSchema),
        v.description('A set of typical search requests, together with their provided ratings.'),
      ),
      metric: v.optional(
        v.pipe(
          GlobalRankEvalRankEvalMetricSchema,
          v.description('Definition of the evaluation metric to calculate.'),
        ),
      ),
      templates: v.optional(
        v.pipe(
          v.array(GlobalRankEvalRankEvalTemplateSchema),
          v.description(
            "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      metric_score: v.pipe(
        v.number(),
        v.description('The overall evaluation quality calculated by the defined metric'),
      ),
      details: v.pipe(
        v.record(v.string(), GlobalRankEvalRankEvalMetricDetailSchema),
        v.description(
          'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        ),
      ),
      failures: v.record(v.string(), v.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexRankEval = os
  .route({
    method: 'POST',
    path: '/{index}/_rank_eval',
    tags: ['search'],
    summary: 'Evaluate ranked search results',
    description:
      'Evaluate the quality of ranked search results over a set of typical search queries.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      search_type: v.optional(TypesSearchTypeSchema),
      requests: v.pipe(
        v.array(GlobalRankEvalRankEvalRequestItemSchema),
        v.description('A set of typical search requests, together with their provided ratings.'),
      ),
      metric: v.optional(
        v.pipe(
          GlobalRankEvalRankEvalMetricSchema,
          v.description('Definition of the evaluation metric to calculate.'),
        ),
      ),
      templates: v.optional(
        v.pipe(
          v.array(GlobalRankEvalRankEvalTemplateSchema),
          v.description(
            "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      metric_score: v.pipe(
        v.number(),
        v.description('The overall evaluation quality calculated by the defined metric'),
      ),
      details: v.pipe(
        v.record(v.string(), GlobalRankEvalRankEvalMetricDetailSchema),
        v.description(
          'The details section contains one entry for every query in the original requests section, keyed by the search request id',
        ),
      ),
      failures: v.record(v.string(), v.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexRollupData = os
  .route({
    method: 'GET',
    path: '/{index}/_rollup/data',
    tags: ['rollup'],
    summary: 'Get the rollup index capabilities',
    description:
      'Get the rollup capabilities of all jobs inside of a rollup index.\nA single rollup index may store the data for multiple rollup jobs and may have a variety of capabilities depending on those jobs. This API enables you to determine:\n\n* What jobs are stored in an index (or indices specified via a pattern)?\n* What target indices were rolled up, what fields were used in those rollups, and what aggregations can be performed on each job?\n\n## Required authorization\n\n* Index privileges: `read`\n',
    deprecated: true,
  })
  .input(v.object({ index: TypesIdsSchema }))
  .output(v.record(v.string(), RollupGetRollupIndexCapsIndexCapabilitiesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexRollupSearch = os
  .route({
    method: 'GET',
    path: '/{index}/_rollup_search',
    tags: ['rollup'],
    summary: 'Search rolled-up data',
    description:
      'The rollup search endpoint is needed because, internally, rolled-up documents utilize a different document structure than the original data.\nIt rewrites standard Query DSL into a format that matches the rollup documents then takes the response and rewrites it back to what a client would expect given the original query.\n\nThe request body supports a subset of features from the regular search API.\nThe following functionality is not available:\n\n`size`: Because rollups work on pre-aggregated data, no search hits can be returned and so size must be set to zero or omitted entirely.\n`highlighter`, `suggestors`, `post_filter`, `profile`, `explain`: These are similarly disallowed.\n\nFor more detailed examples of using the rollup search API, including querying rolled-up data only or combining rolled-up and live data, refer to the External documentation.',
    deprecated: true,
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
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
          v.description('Specifies aggregations.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
            },
          }),
        ),
      ),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Specifies a DSL query that is subject to some limitations.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
            },
          }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.number(),
          v.description('Must be zero if set, as rollups work on pre-aggregated data.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      took: v.number(),
      timed_out: v.boolean(),
      terminated_early: v.optional(v.boolean()),
      _shards: TypesShardStatisticsSchema,
      hits: GlobalSearchTypesHitsMetadataSchema,
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexRollupSearch = os
  .route({
    method: 'POST',
    path: '/{index}/_rollup_search',
    tags: ['rollup'],
    summary: 'Search rolled-up data',
    description:
      'The rollup search endpoint is needed because, internally, rolled-up documents utilize a different document structure than the original data.\nIt rewrites standard Query DSL into a format that matches the rollup documents then takes the response and rewrites it back to what a client would expect given the original query.\n\nThe request body supports a subset of features from the regular search API.\nThe following functionality is not available:\n\n`size`: Because rollups work on pre-aggregated data, no search hits can be returned and so size must be set to zero or omitted entirely.\n`highlighter`, `suggestors`, `post_filter`, `profile`, `explain`: These are similarly disallowed.\n\nFor more detailed examples of using the rollup search API, including querying rolled-up data only or combining rolled-up and live data, refer to the External documentation.',
    deprecated: true,
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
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
          v.description('Specifies aggregations.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-aggregation-limitations',
            },
          }),
        ),
      ),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Specifies a DSL query that is subject to some limitations.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/lifecycle/rollup/rollup-search-limitations',
            },
          }),
        ),
      ),
      size: v.optional(
        v.pipe(
          v.number(),
          v.description('Must be zero if set, as rollups work on pre-aggregated data.'),
        ),
      ),
    }),
  )
  .output(
    v.object({
      took: v.number(),
      timed_out: v.boolean(),
      terminated_early: v.optional(v.boolean()),
      _shards: TypesShardStatisticsSchema,
      hits: GlobalSearchTypesHitsMetadataSchema,
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSearch = os
  .route({
    method: 'GET',
    path: '/{index}/_search',
    tags: ['search'],
    summary: 'Run a search',
    description:
      "Get search hits that match the query defined in the request.\nYou can provide search queries using the `q` query string parameter or the request body.\nIf both are specified, only the query parameter is used.\n\nIf the Elasticsearch security features are enabled, you must have the read index privilege for the target data stream, index, or alias. For cross-cluster search, refer to the documentation about configuring CCS privileges.\nTo search a point in time (PIT) for an alias, you must have the `read` index privilege for the alias's data streams or indices.\n\n**Search slicing**\n\nWhen paging through a large number of documents, it can be helpful to split the search into multiple slices to consume them independently with the `slice` and `pit` properties.\nBy default the splitting is done first on the shards, then locally on each shard.\n\nFor instance if the number of shards is equal to 2 and you request 4 slices, the slices 0 and 2 are assigned to the first shard and the slices 1 and 3 are assigned to the second shard.\n\nIMPORTANT: The same point-in-time ID should be used for all slices.\nIf different PIT IDs are used, slices can overlap and miss documents.\nThis situation can occur because, by default, the splitting criterion is based on Lucene document IDs, which are not stable across changes to the index.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      allow_partial_search_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      batched_reduce_size: v.optional(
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
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      docvalue_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
      include_named_queries_score: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_concurrent_shard_requests: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      preference: v.optional(v.string()),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      request_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      stats: v.optional(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.string(),
        ]),
      ),
      stored_fields: v.optional(TypesFieldsSchema),
      suggest_field: v.optional(TypesFieldSchema),
      suggest_mode: v.optional(v.optional(TypesSuggestModeSchema, 'missing')),
      suggest_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      suggest_text: v.optional(v.string()),
      terminate_after: v.optional(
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
      timeout: v.optional(TypesDurationSchema),
      track_total_hits: v.optional(v.optional(GlobalSearchTypesTrackHitsSchema, '10000')),
      track_scores: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source: v.optional(v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true')),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_exclude_vectors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source_includes: v.optional(TypesFieldsSchema),
      seq_no_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      q: v.optional(v.string()),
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
            '10',
          ),
          v.metadata({ default: 10 }),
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
      sort: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      aggregations: v.optional(
        v.pipe(
          v.record(v.string(), TypesAggregationsAggregationContainerSchema),
          v.description('Defines the aggregations that are run as part of the search request.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
            },
          }),
        ),
      ),
      collapse: v.optional(
        v.pipe(
          GlobalSearchTypesFieldCollapseSchema,
          v.description('Collapses search results the values of the specified field.'),
        ),
      ),
      ext: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
        ),
      ),
      highlight: v.optional(
        v.pipe(
          GlobalSearchTypesHighlightSchema,
          v.description(
            'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
            },
          }),
        ),
      ),
      indices_boost: v.optional(
        v.pipe(
          v.array(v.record(v.string(), v.number())),
          v.description(
            'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
            },
          }),
        ),
      ),
      knn: v.optional(
        v.pipe(
          v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
          v.description('The approximate kNN search to run.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
            },
          }),
        ),
      ),
      rank: v.optional(
        v.pipe(TypesRankContainerSchema, v.description('The Reciprocal Rank Fusion (RRF) to use.')),
      ),
      min_score: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
          ),
        ),
      ),
      post_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
            },
          }),
        ),
      ),
      profile: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
        ),
      ),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('The search definition using the Query DSL.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
            },
          }),
        ),
      ),
      rescore: v.optional(
        v.pipe(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
          v.description(
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
            },
          }),
        ),
      ),
      retriever: v.optional(
        v.pipe(
          TypesRetrieverContainerSchema,
          v.description(
            'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
            },
          }),
        ),
      ),
      script_fields: v.optional(
        v.pipe(
          v.record(v.string(), TypesScriptFieldSchema),
          v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
        ),
      ),
      search_after: v.optional(
        v.pipe(
          TypesSortResultsSchema,
          v.description(
            'Used to retrieve the next page of hits using a set of sort values from the previous page.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
            },
          }),
        ),
      ),
      slice: v.optional(
        v.pipe(
          TypesSlicedScrollSchema,
          v.description(
            'Split a scrolled search into multiple slices that can be consumed independently.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
            },
          }),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.array(TypesQueryDslFieldAndFormatSchema),
          v.description(
            'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          ),
        ),
      ),
      suggest: v.optional(
        v.pipe(
          GlobalSearchTypesSuggesterSchema,
          v.description(
            'Defines a suggester that provides similar looking terms based on a provided text.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
            },
          }),
        ),
      ),
      pit: v.optional(
        v.pipe(
          GlobalSearchTypesPointInTimeReferenceSchema,
          v.description(
            'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
            },
          }),
        ),
      ),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSearch = os
  .route({
    method: 'POST',
    path: '/{index}/_search',
    tags: ['search'],
    summary: 'Run a search',
    description:
      "Get search hits that match the query defined in the request.\nYou can provide search queries using the `q` query string parameter or the request body.\nIf both are specified, only the query parameter is used.\n\nIf the Elasticsearch security features are enabled, you must have the read index privilege for the target data stream, index, or alias. For cross-cluster search, refer to the documentation about configuring CCS privileges.\nTo search a point in time (PIT) for an alias, you must have the `read` index privilege for the alias's data streams or indices.\n\n**Search slicing**\n\nWhen paging through a large number of documents, it can be helpful to split the search into multiple slices to consume them independently with the `slice` and `pit` properties.\nBy default the splitting is done first on the shards, then locally on each shard.\n\nFor instance if the number of shards is equal to 2 and you request 4 slices, the slices 0 and 2 are assigned to the first shard and the slices 1 and 3 are assigned to the second shard.\n\nIMPORTANT: The same point-in-time ID should be used for all slices.\nIf different PIT IDs are used, slices can overlap and miss documents.\nThis situation can occur because, by default, the splitting criterion is based on Lucene document IDs, which are not stable across changes to the index.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      allow_partial_search_results: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      batched_reduce_size: v.optional(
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
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
      ),
      ccs_minimize_roundtrips: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      docvalue_fields: v.optional(TypesFieldsSchema),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
      include_named_queries_score: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_concurrent_shard_requests: v.optional(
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
            '5',
          ),
          v.metadata({ default: 5 }),
        ),
      ),
      preference: v.optional(v.string()),
      pre_filter_shard_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      request_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      stats: v.optional(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.string(),
        ]),
      ),
      stored_fields: v.optional(TypesFieldsSchema),
      suggest_field: v.optional(TypesFieldSchema),
      suggest_mode: v.optional(v.optional(TypesSuggestModeSchema, 'missing')),
      suggest_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      suggest_text: v.optional(v.string()),
      terminate_after: v.optional(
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
      timeout: v.optional(TypesDurationSchema),
      track_total_hits: v.optional(v.optional(GlobalSearchTypesTrackHitsSchema, '10000')),
      track_scores: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source: v.optional(v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true')),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_exclude_vectors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      _source_includes: v.optional(TypesFieldsSchema),
      seq_no_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      q: v.optional(v.string()),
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
            '10',
          ),
          v.metadata({ default: 10 }),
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
      sort: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
      aggregations: v.optional(
        v.pipe(
          v.record(v.string(), TypesAggregationsAggregationContainerSchema),
          v.description('Defines the aggregations that are run as part of the search request.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
            },
          }),
        ),
      ),
      collapse: v.optional(
        v.pipe(
          GlobalSearchTypesFieldCollapseSchema,
          v.description('Collapses search results the values of the specified field.'),
        ),
      ),
      ext: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Configuration of search extensions defined by Elasticsearch plugins.'),
        ),
      ),
      highlight: v.optional(
        v.pipe(
          GlobalSearchTypesHighlightSchema,
          v.description(
            'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
            },
          }),
        ),
      ),
      indices_boost: v.optional(
        v.pipe(
          v.array(v.record(v.string(), v.number())),
          v.description(
            'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
            },
          }),
        ),
      ),
      knn: v.optional(
        v.pipe(
          v.union([TypesKnnSearchSchema, v.array(TypesKnnSearchSchema)]),
          v.description('The approximate kNN search to run.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
            },
          }),
        ),
      ),
      rank: v.optional(
        v.pipe(TypesRankContainerSchema, v.description('The Reciprocal Rank Fusion (RRF) to use.')),
      ),
      min_score: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
          ),
        ),
      ),
      post_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description(
            'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
            },
          }),
        ),
      ),
      profile: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
        ),
      ),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('The search definition using the Query DSL.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
            },
          }),
        ),
      ),
      rescore: v.optional(
        v.pipe(
          v.union([GlobalSearchTypesRescoreSchema, v.array(GlobalSearchTypesRescoreSchema)]),
          v.description(
            'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
            },
          }),
        ),
      ),
      retriever: v.optional(
        v.pipe(
          TypesRetrieverContainerSchema,
          v.description(
            'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
            },
          }),
        ),
      ),
      script_fields: v.optional(
        v.pipe(
          v.record(v.string(), TypesScriptFieldSchema),
          v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
        ),
      ),
      search_after: v.optional(
        v.pipe(
          TypesSortResultsSchema,
          v.description(
            'Used to retrieve the next page of hits using a set of sort values from the previous page.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
            },
          }),
        ),
      ),
      slice: v.optional(
        v.pipe(
          TypesSlicedScrollSchema,
          v.description(
            'Split a scrolled search into multiple slices that can be consumed independently.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
            },
          }),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.array(TypesQueryDslFieldAndFormatSchema),
          v.description(
            'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          ),
        ),
      ),
      suggest: v.optional(
        v.pipe(
          GlobalSearchTypesSuggesterSchema,
          v.description(
            'Defines a suggester that provides similar looking terms based on a provided text.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
            },
          }),
        ),
      ),
      pit: v.optional(
        v.pipe(
          GlobalSearchTypesPointInTimeReferenceSchema,
          v.description(
            'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
          ),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
            },
          }),
        ),
      ),
    }),
  )
  .output(GlobalSearchResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexMvtFieldZoomXY = os
  .route({
    method: 'GET',
    path: '/{index}/_mvt/{field}/{zoom}/{x}/{y}',
    tags: ['search'],
    summary: 'Search a vector tile',
    description:
      "Search a vector tile for geospatial values.\nBefore using this API, you should be familiar with the Mapbox vector tile specification.\nThe API returns results as a binary mapbox vector tile.\n\nInternally, Elasticsearch translates a vector tile search API request into a search containing:\n\n* A `geo_bounding_box` query on the `<field>`. The query uses the `<zoom>/<x>/<y>` tile as a bounding box.\n* A `geotile_grid` or `geohex_grid` aggregation on the `<field>`. The `grid_agg` parameter determines the aggregation type. The aggregation uses the `<zoom>/<x>/<y>` tile as a bounding box.\n* Optionally, a `geo_bounds` aggregation on the `<field>`. The search only includes this aggregation if the `exact_bounds` parameter is `true`.\n* If the optional parameter `with_labels` is `true`, the internal search will include a dynamic runtime field that calls the `getLabelPosition` function of the geometry doc value. This enables the generation of new point features containing suggested geometry labels, so that, for example, multi-polygons will have only one label.\n\nThe API returns results as a binary Mapbox vector tile.\nMapbox vector tiles are encoded as Google Protobufs (PBF). By default, the tile contains three layers:\n\n* A `hits` layer containing a feature for each `<field>` value matching the `geo_bounding_box` query.\n* An `aggs` layer containing a feature for each cell of the `geotile_grid` or `geohex_grid`. The layer only contains features for cells with matching data.\n* A meta layer containing:\n  * A feature containing a bounding box. By default, this is the bounding box of the tile.\n  * Value ranges for any sub-aggregations on the `geotile_grid` or `geohex_grid`.\n  * Metadata for the search.\n\nThe API only returns features that can display at its zoom level.\nFor example, if a polygon feature has no area at its zoom level, the API omits it.\nThe API returns errors as UTF-8 encoded JSON.\n\nIMPORTANT: You can specify several options for this API as either a query parameter or request body parameter.\nIf you specify both parameters, the query parameter takes precedence.\n\n**Grid precision for geotile**\n\nFor a `grid_agg` of `geotile`, you can use cells in the `aggs` layer as tiles for lower zoom levels.\n`grid_precision` represents the additional zoom levels available through these cells. The final precision is computed by as follows: `<zoom> + grid_precision`.\nFor example, if `<zoom>` is 7 and `grid_precision` is 8, then the `geotile_grid` aggregation will use a precision of 15.\nThe maximum final precision is 29.\nThe `grid_precision` also determines the number of cells for the grid as follows: `(2^grid_precision) x (2^grid_precision)`.\nFor example, a value of 8 divides the tile into a grid of 256 x 256 cells.\nThe `aggs` layer only contains features for cells with matching data.\n\n**Grid precision for geohex**\n\nFor a `grid_agg` of `geohex`, Elasticsearch uses `<zoom>` and `grid_precision` to calculate a final precision as follows: `<zoom> + grid_precision`.\n\nThis precision determines the H3 resolution of the hexagonal cells produced by the `geohex` aggregation.\nThe following table maps the H3 resolution for each precision.\nFor example, if `<zoom>` is 3 and `grid_precision` is 3, the precision is 6.\nAt a precision of 6, hexagonal cells have an H3 resolution of 2.\nIf `<zoom>` is 3 and `grid_precision` is 4, the precision is 7.\nAt a precision of 7, hexagonal cells have an H3 resolution of 3.\n\n| Precision | Unique tile bins | H3 resolution | Unique hex bins |\tRatio |\n| --------- | ---------------- | ------------- | ----------------| ----- |\n| 1  | 4                  | 0  | 122             | 30.5           |\n| 2  | 16                 | 0  | 122             | 7.625          |\n| 3  | 64                 | 1  | 842             | 13.15625       |\n| 4  | 256                | 1  | 842             | 3.2890625      |\n| 5  | 1024               | 2  | 5882            | 5.744140625    |\n| 6  | 4096               | 2  | 5882            | 1.436035156    |\n| 7  | 16384              | 3  | 41162           | 2.512329102    |\n| 8  | 65536              | 3  | 41162           | 0.6280822754   |\n| 9  | 262144             | 4  | 288122          | 1.099098206    |\n| 10 | 1048576            | 4  | 288122          | 0.2747745514   |\n| 11 | 4194304            | 5  | 2016842         | 0.4808526039   |\n| 12 | 16777216           | 6  | 14117882        | 0.8414913416   |\n| 13 | 67108864           | 6  | 14117882        | 0.2103728354   |\n| 14 | 268435456          | 7  | 98825162        | 0.3681524172   |\n| 15 | 1073741824         | 8  | 691776122       | 0.644266719    |\n| 16 | 4294967296         | 8  | 691776122       | 0.1610666797   |\n| 17 | 17179869184        | 9  | 4842432842      | 0.2818666889   |\n| 18 | 68719476736        | 10 | 33897029882     | 0.4932667053   |\n| 19 | 274877906944       | 11 | 237279209162    | 0.8632167343   |\n| 20 | 1099511627776      | 11 | 237279209162    | 0.2158041836   |\n| 21 | 4398046511104      | 12 | 1660954464122   | 0.3776573213   |\n| 22 | 17592186044416     | 13 | 11626681248842  | 0.6609003122   |\n| 23 | 70368744177664     | 13 | 11626681248842  | 0.165225078    |\n| 24 | 281474976710656    | 14 | 81386768741882  | 0.2891438866   |\n| 25 | 1125899906842620   | 15 | 569707381193162 | 0.5060018015   |\n| 26 | 4503599627370500   | 15 | 569707381193162 | 0.1265004504   |\n| 27 | 18014398509482000  | 15 | 569707381193162 | 0.03162511259  |\n| 28 | 72057594037927900  | 15 | 569707381193162 | 0.007906278149 |\n| 29 | 288230376151712000 | 15 | 569707381193162 | 0.001976569537 |\n\nHexagonal cells don't align perfectly on a vector tile.\nSome cells may intersect more than one vector tile.\nTo compute the H3 resolution for each precision, Elasticsearch compares the average density of hexagonal bins at each resolution with the average density of tile bins at each zoom level.\nElasticsearch uses the H3 resolution that is closest to the corresponding geotile density.\n\nLearn how to use the vector tile search API with practical examples in the [Vector tile search examples](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/vector-tile-search) guide.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      field: TypesFieldSchema,
      zoom: GlobalSearchMvtTypesZoomLevelSchema,
      x: GlobalSearchMvtTypesCoordinateSchema,
      y: GlobalSearchMvtTypesCoordinateSchema,
      exact_bounds: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      extent: v.optional(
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
            '4096',
          ),
          v.metadata({ default: 4096 }),
        ),
      ),
      grid_agg: v.optional(v.optional(GlobalSearchMvtTypesGridAggregationTypeSchema, 'geotile')),
      grid_precision: v.optional(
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
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
      ),
      grid_type: v.optional(v.optional(GlobalSearchMvtTypesGridTypeSchema, 'grid')),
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
      track_total_hits: v.optional(v.optional(GlobalSearchTypesTrackHitsSchema, '10000')),
      with_labels: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      aggs: v.optional(
        v.pipe(
          v.record(v.string(), TypesAggregationsAggregationContainerSchema),
          v.description(
            "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
          ),
        ),
      ),
      buffer: v.optional(
        v.pipe(
          v.optional(v.number(), 5),
          v.description(
            'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          ),
        ),
      ),
      fields: v.optional(
        v.pipe(
          TypesFieldsSchema,
          v.description(
            'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
          ),
        ),
      ),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('The query DSL used to filter documents for the search.'),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          TypesSortSchema,
          v.description(
            "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
          ),
        ),
      ),
    }),
  )
  .output(TypesMapboxVectorTilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexMvtFieldZoomXY = os
  .route({
    method: 'POST',
    path: '/{index}/_mvt/{field}/{zoom}/{x}/{y}',
    tags: ['search'],
    summary: 'Search a vector tile',
    description:
      "Search a vector tile for geospatial values.\nBefore using this API, you should be familiar with the Mapbox vector tile specification.\nThe API returns results as a binary mapbox vector tile.\n\nInternally, Elasticsearch translates a vector tile search API request into a search containing:\n\n* A `geo_bounding_box` query on the `<field>`. The query uses the `<zoom>/<x>/<y>` tile as a bounding box.\n* A `geotile_grid` or `geohex_grid` aggregation on the `<field>`. The `grid_agg` parameter determines the aggregation type. The aggregation uses the `<zoom>/<x>/<y>` tile as a bounding box.\n* Optionally, a `geo_bounds` aggregation on the `<field>`. The search only includes this aggregation if the `exact_bounds` parameter is `true`.\n* If the optional parameter `with_labels` is `true`, the internal search will include a dynamic runtime field that calls the `getLabelPosition` function of the geometry doc value. This enables the generation of new point features containing suggested geometry labels, so that, for example, multi-polygons will have only one label.\n\nThe API returns results as a binary Mapbox vector tile.\nMapbox vector tiles are encoded as Google Protobufs (PBF). By default, the tile contains three layers:\n\n* A `hits` layer containing a feature for each `<field>` value matching the `geo_bounding_box` query.\n* An `aggs` layer containing a feature for each cell of the `geotile_grid` or `geohex_grid`. The layer only contains features for cells with matching data.\n* A meta layer containing:\n  * A feature containing a bounding box. By default, this is the bounding box of the tile.\n  * Value ranges for any sub-aggregations on the `geotile_grid` or `geohex_grid`.\n  * Metadata for the search.\n\nThe API only returns features that can display at its zoom level.\nFor example, if a polygon feature has no area at its zoom level, the API omits it.\nThe API returns errors as UTF-8 encoded JSON.\n\nIMPORTANT: You can specify several options for this API as either a query parameter or request body parameter.\nIf you specify both parameters, the query parameter takes precedence.\n\n**Grid precision for geotile**\n\nFor a `grid_agg` of `geotile`, you can use cells in the `aggs` layer as tiles for lower zoom levels.\n`grid_precision` represents the additional zoom levels available through these cells. The final precision is computed by as follows: `<zoom> + grid_precision`.\nFor example, if `<zoom>` is 7 and `grid_precision` is 8, then the `geotile_grid` aggregation will use a precision of 15.\nThe maximum final precision is 29.\nThe `grid_precision` also determines the number of cells for the grid as follows: `(2^grid_precision) x (2^grid_precision)`.\nFor example, a value of 8 divides the tile into a grid of 256 x 256 cells.\nThe `aggs` layer only contains features for cells with matching data.\n\n**Grid precision for geohex**\n\nFor a `grid_agg` of `geohex`, Elasticsearch uses `<zoom>` and `grid_precision` to calculate a final precision as follows: `<zoom> + grid_precision`.\n\nThis precision determines the H3 resolution of the hexagonal cells produced by the `geohex` aggregation.\nThe following table maps the H3 resolution for each precision.\nFor example, if `<zoom>` is 3 and `grid_precision` is 3, the precision is 6.\nAt a precision of 6, hexagonal cells have an H3 resolution of 2.\nIf `<zoom>` is 3 and `grid_precision` is 4, the precision is 7.\nAt a precision of 7, hexagonal cells have an H3 resolution of 3.\n\n| Precision | Unique tile bins | H3 resolution | Unique hex bins |\tRatio |\n| --------- | ---------------- | ------------- | ----------------| ----- |\n| 1  | 4                  | 0  | 122             | 30.5           |\n| 2  | 16                 | 0  | 122             | 7.625          |\n| 3  | 64                 | 1  | 842             | 13.15625       |\n| 4  | 256                | 1  | 842             | 3.2890625      |\n| 5  | 1024               | 2  | 5882            | 5.744140625    |\n| 6  | 4096               | 2  | 5882            | 1.436035156    |\n| 7  | 16384              | 3  | 41162           | 2.512329102    |\n| 8  | 65536              | 3  | 41162           | 0.6280822754   |\n| 9  | 262144             | 4  | 288122          | 1.099098206    |\n| 10 | 1048576            | 4  | 288122          | 0.2747745514   |\n| 11 | 4194304            | 5  | 2016842         | 0.4808526039   |\n| 12 | 16777216           | 6  | 14117882        | 0.8414913416   |\n| 13 | 67108864           | 6  | 14117882        | 0.2103728354   |\n| 14 | 268435456          | 7  | 98825162        | 0.3681524172   |\n| 15 | 1073741824         | 8  | 691776122       | 0.644266719    |\n| 16 | 4294967296         | 8  | 691776122       | 0.1610666797   |\n| 17 | 17179869184        | 9  | 4842432842      | 0.2818666889   |\n| 18 | 68719476736        | 10 | 33897029882     | 0.4932667053   |\n| 19 | 274877906944       | 11 | 237279209162    | 0.8632167343   |\n| 20 | 1099511627776      | 11 | 237279209162    | 0.2158041836   |\n| 21 | 4398046511104      | 12 | 1660954464122   | 0.3776573213   |\n| 22 | 17592186044416     | 13 | 11626681248842  | 0.6609003122   |\n| 23 | 70368744177664     | 13 | 11626681248842  | 0.165225078    |\n| 24 | 281474976710656    | 14 | 81386768741882  | 0.2891438866   |\n| 25 | 1125899906842620   | 15 | 569707381193162 | 0.5060018015   |\n| 26 | 4503599627370500   | 15 | 569707381193162 | 0.1265004504   |\n| 27 | 18014398509482000  | 15 | 569707381193162 | 0.03162511259  |\n| 28 | 72057594037927900  | 15 | 569707381193162 | 0.007906278149 |\n| 29 | 288230376151712000 | 15 | 569707381193162 | 0.001976569537 |\n\nHexagonal cells don't align perfectly on a vector tile.\nSome cells may intersect more than one vector tile.\nTo compute the H3 resolution for each precision, Elasticsearch compares the average density of hexagonal bins at each resolution with the average density of tile bins at each zoom level.\nElasticsearch uses the H3 resolution that is closest to the corresponding geotile density.\n\nLearn how to use the vector tile search API with practical examples in the [Vector tile search examples](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/vector-tile-search) guide.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      field: TypesFieldSchema,
      zoom: GlobalSearchMvtTypesZoomLevelSchema,
      x: GlobalSearchMvtTypesCoordinateSchema,
      y: GlobalSearchMvtTypesCoordinateSchema,
      exact_bounds: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      extent: v.optional(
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
            '4096',
          ),
          v.metadata({ default: 4096 }),
        ),
      ),
      grid_agg: v.optional(v.optional(GlobalSearchMvtTypesGridAggregationTypeSchema, 'geotile')),
      grid_precision: v.optional(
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
            '8',
          ),
          v.metadata({ default: 8 }),
        ),
      ),
      grid_type: v.optional(v.optional(GlobalSearchMvtTypesGridTypeSchema, 'grid')),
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
      track_total_hits: v.optional(v.optional(GlobalSearchTypesTrackHitsSchema, '10000')),
      with_labels: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      aggs: v.optional(
        v.pipe(
          v.record(v.string(), TypesAggregationsAggregationContainerSchema),
          v.description(
            "Sub-aggregations for the geotile_grid.\n\nIt supports the following aggregation types:\n\n- `avg`\n- `boxplot`\n- `cardinality`\n- `extended stats`\n- `max`\n- `median absolute deviation`\n- `min`\n- `percentile`\n- `percentile-rank`\n- `stats`\n- `sum`\n- `value count`\n\nThe aggregation names can't start with `_mvt_`. The `_mvt_` prefix is reserved for internal aggregations.",
          ),
        ),
      ),
      buffer: v.optional(
        v.pipe(
          v.optional(v.number(), 5),
          v.description(
            'The size, in pixels, of a clipping buffer outside the tile. This allows renderers\nto avoid outline artifacts from geometries that extend past the extent of the tile.',
          ),
        ),
      ),
      fields: v.optional(
        v.pipe(
          TypesFieldsSchema,
          v.description(
            'The fields to return in the `hits` layer.\nIt supports wildcards (`*`).\nThis parameter does not support fields with array values. Fields with array\nvalues may return inconsistent results.',
          ),
        ),
      ),
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('The query DSL used to filter documents for the search.'),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'Defines one or more runtime fields in the search request. These fields take\nprecedence over mapped fields with the same name.',
          ),
        ),
      ),
      sort: v.optional(
        v.pipe(
          TypesSortSchema,
          v.description(
            "Sort the features in the hits layer. By default, the API calculates a bounding\nbox for each feature. It sorts features based on this box's diagonal length,\nfrom longest to shortest.",
          ),
        ),
      ),
    }),
  )
  .output(TypesMapboxVectorTilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSearchShards = os
  .route({
    method: 'GET',
    path: '/{index}/_search_shards',
    tags: ['search'],
    summary: 'Get the search shards',
    description:
      'Get the indices and shards that a search request would be run against.\nThis information can be useful for working out issues or planning optimizations with routing and shard preferences.\nWhen filtered aliases are used, the filter is returned as part of the `indices` section.\n\nIf the Elasticsearch security features are enabled, you must have the `view_index_metadata` or `manage` index privilege for the target data stream, index, or alias.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      preference: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
    }),
  )
  .output(
    v.object({
      nodes: v.record(v.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
      shards: v.array(v.array(TypesNodeShardSchema)),
      indices: v.record(v.string(), GlobalSearchShardsShardStoreIndexSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSearchShards = os
  .route({
    method: 'POST',
    path: '/{index}/_search_shards',
    tags: ['search'],
    summary: 'Get the search shards',
    description:
      'Get the indices and shards that a search request would be run against.\nThis information can be useful for working out issues or planning optimizations with routing and shard preferences.\nWhen filtered aliases are used, the filter is returned as part of the `indices` section.\n\nIf the Elasticsearch security features are enabled, you must have the `view_index_metadata` or `manage` index privilege for the target data stream, index, or alias.\n\n## Required authorization\n\n* Index privileges: `view_index_metadata`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      allow_no_indices: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      local: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      preference: v.optional(v.string()),
      routing: v.optional(TypesRoutingSchema),
    }),
  )
  .output(
    v.object({
      nodes: v.record(v.string(), GlobalSearchShardsSearchShardsNodeAttributesSchema),
      shards: v.array(v.array(TypesNodeShardSchema)),
      indices: v.record(v.string(), GlobalSearchShardsShardStoreIndexSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSearchTemplate = os
  .route({
    method: 'GET',
    path: '/{index}/_search/template',
    tags: ['search'],
    summary: 'Run a search with a search template',
    description: '\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      ccs_minimize_roundtrips: v.optional(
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
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
      preference: v.optional(v.string()),
      profile: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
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
          v.description(
            'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
          ),
        ),
      ),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          TypesScriptSourceSchema,
          v.description(
            "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      took: v.number(),
      timed_out: v.boolean(),
      _shards: TypesShardStatisticsSchema,
      hits: GlobalSearchTypesHitsMetadataSchema,
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
      _clusters: v.optional(TypesClusterStatisticsSchema),
      fields: v.optional(v.record(v.string(), v.object({}))),
      max_score: v.optional(v.number()),
      num_reduce_phases: v.optional(v.number()),
      profile: v.optional(GlobalSearchTypesProfileSchema),
      pit_id: v.optional(TypesIdSchema),
      _scroll_id: v.optional(TypesScrollIdSchema),
      suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
      terminated_early: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSearchTemplate = os
  .route({
    method: 'POST',
    path: '/{index}/_search/template',
    tags: ['search'],
    summary: 'Run a search with a search template',
    description: '\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      ccs_minimize_roundtrips: v.optional(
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
      explain: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
      preference: v.optional(v.string()),
      profile: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      rest_total_hits_as_int: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      typed_keys: v.optional(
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
          v.description(
            'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
          ),
        ),
      ),
      params: v.optional(
        v.pipe(
          v.record(v.string(), v.object({})),
          v.description(
            'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          ),
        ),
      ),
      source: v.optional(
        v.pipe(
          TypesScriptSourceSchema,
          v.description(
            "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      took: v.number(),
      timed_out: v.boolean(),
      _shards: TypesShardStatisticsSchema,
      hits: GlobalSearchTypesHitsMetadataSchema,
      aggregations: v.optional(v.record(v.string(), TypesAggregationsAggregateSchema)),
      _clusters: v.optional(TypesClusterStatisticsSchema),
      fields: v.optional(v.record(v.string(), v.object({}))),
      max_score: v.optional(v.number()),
      num_reduce_phases: v.optional(v.number()),
      profile: v.optional(GlobalSearchTypesProfileSchema),
      pit_id: v.optional(TypesIdSchema),
      _scroll_id: v.optional(TypesScrollIdSchema),
      suggest: v.optional(v.record(v.string(), v.array(GlobalSearchTypesSuggestSchema))),
      terminated_early: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexSearchableSnapshotsCacheClear = os
  .route({
    method: 'POST',
    path: '/{index}/_searchable_snapshots/cache/clear',
    tags: ['searchable_snapshots'],
    summary: 'Clear the searchable snapshots shared cache',
    description:
      'Clear indices and data streams from the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexSearchableSnapshotsStats = os
  .route({
    method: 'GET',
    path: '/{index}/_searchable_snapshots/stats',
    tags: ['searchable_snapshots'],
    summary: 'Get searchable snapshot statistics',
    description:
      '\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      level: v.optional(v.optional(SearchableSnapshotsTypesStatsLevelSchema, 'indices')),
    }),
  )
  .output(v.object({ stats: v.object({}), total: v.object({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexTermsEnum = os
  .route({
    method: 'GET',
    path: '/{index}/_terms_enum',
    tags: ['search'],
    summary: 'Get terms in an index',
    description:
      'Discover terms that match a partial string in an index.\nThis API is designed for low-latency look-ups used in auto-complete scenarios.\n\n> info\n> The terms enum API may return terms from deleted documents. Deleted documents are initially only marked as deleted. It is not until their segments are merged that documents are actually deleted. Until that happens, the terms enum API will return terms from these documents.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      field: v.pipe(
        TypesFieldSchema,
        v.description(
          'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of matching terms to return.'),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          ),
        ),
      ),
      case_insensitive: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the provided search string is matched against index terms without case sensitivity.',
          ),
        ),
      ),
      index_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Filter an index shard if the provided query rewrites to `match_none`.'),
        ),
      ),
      string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
          ),
        ),
      ),
      search_after: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      _shards: TypesShardStatisticsSchema,
      terms: v.array(v.string()),
      complete: v.pipe(
        v.boolean(),
        v.description(
          'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTermsEnum = os
  .route({
    method: 'POST',
    path: '/{index}/_terms_enum',
    tags: ['search'],
    summary: 'Get terms in an index',
    description:
      'Discover terms that match a partial string in an index.\nThis API is designed for low-latency look-ups used in auto-complete scenarios.\n\n> info\n> The terms enum API may return terms from deleted documents. Deleted documents are initially only marked as deleted. It is not until their segments are merged that documents are actually deleted. Until that happens, the terms enum API will return terms from these documents.\n\n## Required authorization\n\n* Index privileges: `read`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
      field: v.pipe(
        TypesFieldSchema,
        v.description(
          'The string to match at the start of indexed terms. If not provided, all terms in the field are considered.',
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(v.number(), 10),
          v.description('The number of matching terms to return.'),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.optional(TypesDurationSchema, '1s'),
          v.description(
            'The maximum length of time to spend collecting results.\nIf the timeout is exceeded the `complete` flag set to `false` in the response and the results may be partial or empty.',
          ),
        ),
      ),
      case_insensitive: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, the provided search string is matched against index terms without case sensitivity.',
          ),
        ),
      ),
      index_filter: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('Filter an index shard if the provided query rewrites to `match_none`.'),
        ),
      ),
      string: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
          ),
        ),
      ),
      search_after: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      _shards: TypesShardStatisticsSchema,
      terms: v.array(v.string()),
      complete: v.pipe(
        v.boolean(),
        v.description(
          'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexTermvectorsId = os
  .route({
    method: 'GET',
    path: '/{index}/_termvectors/{id}',
    tags: ['document'],
    summary: 'Get term vector information',
    description:
      "Get information and statistics about terms in the fields of a particular document.\n\nYou can retrieve term vectors for documents stored in the index or for artificial documents passed in the body of the request.\nYou can specify the fields you are interested in through the `fields` parameter or by adding the fields to the request body.\nFor example:\n\n```\nGET /my-index-000001/_termvectors/1?fields=message\n```\n\nFields can be specified using wildcards, similar to the multi match query.\n\nTerm vectors are real-time by default, not near real-time.\nThis can be changed by setting `realtime` parameter to `false`.\n\nYou can request three types of values: _term information_, _term statistics_, and _field statistics_.\nBy default, all term information and field statistics are returned for all fields but term statistics are excluded.\n\n**Term information**\n\n* term frequency in the field (always returned)\n* term positions (`positions: true`)\n* start and end offsets (`offsets: true`)\n* term payloads (`payloads: true`), as base64 encoded bytes\n\nIf the requested information wasn't stored in the index, it will be computed on the fly if possible.\nAdditionally, term vectors could be computed for documents not even existing in the index, but instead provided by the user.\n\n> warn\n> Start and end offsets assume UTF-16 encoding is being used. If you want to use these offsets in order to get the original text that produced this token, you should make sure that the string you are taking a sub-string of is also encoded using UTF-16.\n\n**Behaviour**\n\nThe term and field statistics are not accurate.\nDeleted documents are not taken into account.\nThe information is only retrieved for the shard the requested document resides in.\nThe term and field statistics are therefore only useful as relative measures whereas the absolute numbers have no meaning in this context.\nBy default, when requesting term vectors of artificial documents, a shard to get the statistics from is randomly selected.\nUse `routing` only to hit a particular shard.\nRefer to the linked documentation for detailed examples of how to use this API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      fields: v.optional(TypesFieldsSchema),
      field_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      offsets: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      payloads: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      positions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      term_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      doc: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          GlobalTermvectorsFilterSchema,
          v.description(
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
            },
          }),
        ),
      ),
      per_field_analyzer: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      found: v.boolean(),
      _id: v.optional(TypesIdSchema),
      _index: TypesIndexNameSchema,
      term_vectors: v.optional(v.record(v.string(), GlobalTermvectorsTermVectorSchema)),
      took: v.number(),
      _version: TypesVersionNumberSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTermvectorsId = os
  .route({
    method: 'POST',
    path: '/{index}/_termvectors/{id}',
    tags: ['document'],
    summary: 'Get term vector information',
    description:
      "Get information and statistics about terms in the fields of a particular document.\n\nYou can retrieve term vectors for documents stored in the index or for artificial documents passed in the body of the request.\nYou can specify the fields you are interested in through the `fields` parameter or by adding the fields to the request body.\nFor example:\n\n```\nGET /my-index-000001/_termvectors/1?fields=message\n```\n\nFields can be specified using wildcards, similar to the multi match query.\n\nTerm vectors are real-time by default, not near real-time.\nThis can be changed by setting `realtime` parameter to `false`.\n\nYou can request three types of values: _term information_, _term statistics_, and _field statistics_.\nBy default, all term information and field statistics are returned for all fields but term statistics are excluded.\n\n**Term information**\n\n* term frequency in the field (always returned)\n* term positions (`positions: true`)\n* start and end offsets (`offsets: true`)\n* term payloads (`payloads: true`), as base64 encoded bytes\n\nIf the requested information wasn't stored in the index, it will be computed on the fly if possible.\nAdditionally, term vectors could be computed for documents not even existing in the index, but instead provided by the user.\n\n> warn\n> Start and end offsets assume UTF-16 encoding is being used. If you want to use these offsets in order to get the original text that produced this token, you should make sure that the string you are taking a sub-string of is also encoded using UTF-16.\n\n**Behaviour**\n\nThe term and field statistics are not accurate.\nDeleted documents are not taken into account.\nThe information is only retrieved for the shard the requested document resides in.\nThe term and field statistics are therefore only useful as relative measures whereas the absolute numbers have no meaning in this context.\nBy default, when requesting term vectors of artificial documents, a shard to get the statistics from is randomly selected.\nUse `routing` only to hit a particular shard.\nRefer to the linked documentation for detailed examples of how to use this API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      fields: v.optional(TypesFieldsSchema),
      field_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      offsets: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      payloads: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      positions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      term_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      doc: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          GlobalTermvectorsFilterSchema,
          v.description(
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
            },
          }),
        ),
      ),
      per_field_analyzer: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      found: v.boolean(),
      _id: v.optional(TypesIdSchema),
      _index: TypesIndexNameSchema,
      term_vectors: v.optional(v.record(v.string(), GlobalTermvectorsTermVectorSchema)),
      took: v.number(),
      _version: TypesVersionNumberSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndexTermvectors = os
  .route({
    method: 'GET',
    path: '/{index}/_termvectors',
    tags: ['document'],
    summary: 'Get term vector information',
    description:
      "Get information and statistics about terms in the fields of a particular document.\n\nYou can retrieve term vectors for documents stored in the index or for artificial documents passed in the body of the request.\nYou can specify the fields you are interested in through the `fields` parameter or by adding the fields to the request body.\nFor example:\n\n```\nGET /my-index-000001/_termvectors/1?fields=message\n```\n\nFields can be specified using wildcards, similar to the multi match query.\n\nTerm vectors are real-time by default, not near real-time.\nThis can be changed by setting `realtime` parameter to `false`.\n\nYou can request three types of values: _term information_, _term statistics_, and _field statistics_.\nBy default, all term information and field statistics are returned for all fields but term statistics are excluded.\n\n**Term information**\n\n* term frequency in the field (always returned)\n* term positions (`positions: true`)\n* start and end offsets (`offsets: true`)\n* term payloads (`payloads: true`), as base64 encoded bytes\n\nIf the requested information wasn't stored in the index, it will be computed on the fly if possible.\nAdditionally, term vectors could be computed for documents not even existing in the index, but instead provided by the user.\n\n> warn\n> Start and end offsets assume UTF-16 encoding is being used. If you want to use these offsets in order to get the original text that produced this token, you should make sure that the string you are taking a sub-string of is also encoded using UTF-16.\n\n**Behaviour**\n\nThe term and field statistics are not accurate.\nDeleted documents are not taken into account.\nThe information is only retrieved for the shard the requested document resides in.\nThe term and field statistics are therefore only useful as relative measures whereas the absolute numbers have no meaning in this context.\nBy default, when requesting term vectors of artificial documents, a shard to get the statistics from is randomly selected.\nUse `routing` only to hit a particular shard.\nRefer to the linked documentation for detailed examples of how to use this API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      fields: v.optional(TypesFieldsSchema),
      field_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      offsets: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      payloads: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      positions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      term_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      doc: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          GlobalTermvectorsFilterSchema,
          v.description(
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
            },
          }),
        ),
      ),
      per_field_analyzer: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      found: v.boolean(),
      _id: v.optional(TypesIdSchema),
      _index: TypesIndexNameSchema,
      term_vectors: v.optional(v.record(v.string(), GlobalTermvectorsTermVectorSchema)),
      took: v.number(),
      _version: TypesVersionNumberSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexTermvectors = os
  .route({
    method: 'POST',
    path: '/{index}/_termvectors',
    tags: ['document'],
    summary: 'Get term vector information',
    description:
      "Get information and statistics about terms in the fields of a particular document.\n\nYou can retrieve term vectors for documents stored in the index or for artificial documents passed in the body of the request.\nYou can specify the fields you are interested in through the `fields` parameter or by adding the fields to the request body.\nFor example:\n\n```\nGET /my-index-000001/_termvectors/1?fields=message\n```\n\nFields can be specified using wildcards, similar to the multi match query.\n\nTerm vectors are real-time by default, not near real-time.\nThis can be changed by setting `realtime` parameter to `false`.\n\nYou can request three types of values: _term information_, _term statistics_, and _field statistics_.\nBy default, all term information and field statistics are returned for all fields but term statistics are excluded.\n\n**Term information**\n\n* term frequency in the field (always returned)\n* term positions (`positions: true`)\n* start and end offsets (`offsets: true`)\n* term payloads (`payloads: true`), as base64 encoded bytes\n\nIf the requested information wasn't stored in the index, it will be computed on the fly if possible.\nAdditionally, term vectors could be computed for documents not even existing in the index, but instead provided by the user.\n\n> warn\n> Start and end offsets assume UTF-16 encoding is being used. If you want to use these offsets in order to get the original text that produced this token, you should make sure that the string you are taking a sub-string of is also encoded using UTF-16.\n\n**Behaviour**\n\nThe term and field statistics are not accurate.\nDeleted documents are not taken into account.\nThe information is only retrieved for the shard the requested document resides in.\nThe term and field statistics are therefore only useful as relative measures whereas the absolute numbers have no meaning in this context.\nBy default, when requesting term vectors of artificial documents, a shard to get the statistics from is randomly selected.\nUse `routing` only to hit a particular shard.\nRefer to the linked documentation for detailed examples of how to use this API.\n\n## Required authorization\n\n* Index privileges: `read`\n",
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      fields: v.optional(TypesFieldsSchema),
      field_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      offsets: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      payloads: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      positions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      preference: v.optional(v.string()),
      realtime: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      term_statistics: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      version: v.optional(TypesVersionNumberSchema),
      version_type: v.optional(TypesVersionTypeSchema),
      doc: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          GlobalTermvectorsFilterSchema,
          v.description(
            'Filter terms based on their tf-idf scores.\nThis could be useful in order find out a good characteristic vector of a document.\nThis feature works in a similar manner to the second phase of the More Like This Query.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/query-languages/query-dsl/query-dsl-mlt-query',
            },
          }),
        ),
      ),
      per_field_analyzer: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Override the default per-field analyzer.\nThis is useful in order to generate term vectors in any fashion, especially when using artificial documents.\nWhen providing an analyzer for a field that already stores term vectors, the term vectors will be regenerated.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      found: v.boolean(),
      _id: v.optional(TypesIdSchema),
      _index: TypesIndexNameSchema,
      term_vectors: v.optional(v.record(v.string(), GlobalTermvectorsTermVectorSchema)),
      took: v.number(),
      _version: TypesVersionNumberSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexUpdateId = os
  .route({
    method: 'POST',
    path: '/{index}/_update/{id}',
    tags: ['document'],
    summary: 'Update a document',
    description:
      'Update a document by running a script or passing a partial document.\n\nIf the Elasticsearch security features are enabled, you must have the `index` or `write` index privilege for the target index or index alias.\n\nThe script can update, delete, or skip modifying the document.\nThe API also supports passing a partial document, which is merged into the existing document.\nTo fully replace an existing document, use the index API.\nThis operation:\n\n* Gets the document (collocated with the shard) from the index.\n* Runs the specified script.\n* Indexes the result.\n\nThe document must still be reindexed, but using this API removes some network roundtrips and reduces chances of version conflicts between the GET and the index operation.\n\nThe `_source` field must be enabled to use this API.\nIn addition to `_source`, you can access the following variables through the `ctx` map: `_index`, `_type`, `_id`, `_version`, `_routing`, and `_now` (the current timestamp).\nFor usage examples such as partial updates, upserts, and scripted updates, see the External documentation.\n\n## Required authorization\n\n* Index privileges: `write`\n',
  })
  .input(
    v.object({
      index: TypesIndexNameSchema,
      id: TypesIdSchema,
      if_primary_term: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      if_seq_no: v.optional(TypesSequenceNumberSchema),
      include_source_on_error: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      lang: v.optional(v.optional(v.string(), 'painless')),
      refresh: v.optional(v.optional(TypesRefreshSchema, 'false')),
      require_alias: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      retry_on_conflict: v.optional(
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
      routing: v.optional(TypesRoutingSchema),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
      _source: v.optional(v.optional(GlobalSearchTypesSourceConfigParamSchema, 'true')),
      _source_excludes: v.optional(TypesFieldsSchema),
      _source_includes: v.optional(TypesFieldsSchema),
      detect_noop: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'If `true`, the `result` in the response is set to `noop` (no operation) when there are no changes to the document.',
          ),
        ),
      ),
      doc: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'A partial update to an existing document.\nIf both `doc` and `script` are specified, `doc` is ignored.',
          ),
        ),
      ),
      doc_as_upsert: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If `true`, use the contents of 'doc' as the value of 'upsert'.\nNOTE: Using ingest pipelines with `doc_as_upsert` is not supported.",
          ),
        ),
      ),
      script: v.optional(
        v.pipe(TypesScriptSchema, v.description('The script to run to update the document.')),
      ),
      scripted_upsert: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('If `true`, run the script whether or not the document exists.'),
        ),
      ),
      upsert: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            "If the document does not already exist, the contents of 'upsert' are inserted as a new document.\nIf the document exists, the 'script' is run.",
          ),
        ),
      ),
    }),
  )
  .output(GlobalUpdateUpdateWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndexUpdateByQuery = os
  .route({
    method: 'POST',
    path: '/{index}/_update_by_query',
    tags: ['document'],
    summary: 'Update documents',
    description:
      'Updates documents that match the specified query.\nIf no query is specified, performs an update on every document in the data stream or index without modifying the source, which is useful for picking up mapping changes.\n\nIf the Elasticsearch security features are enabled, you must have the following index privileges for the target data stream, index, or alias:\n\n* `read`\n* `index` or `write`\n\nYou can specify the query criteria in the request URI or the request body using the same syntax as the search API.\n\nWhen you submit an update by query request, Elasticsearch gets a snapshot of the data stream or index when it begins processing the request and updates matching documents using internal versioning.\nWhen the versions match, the document is updated and the version number is incremented.\nIf a document changes between the time that the snapshot is taken and the update operation is processed, it results in a version conflict and the operation fails.\nYou can opt to count version conflicts instead of halting and returning by setting `conflicts` to `proceed`.\nNote that if you opt to count version conflicts, the operation could attempt to update more documents from the source than `max_docs` until it has successfully updated `max_docs` documents or it has gone through every document in the source query.\n\nNOTE: Documents with a version equal to 0 cannot be updated using update by query because internal versioning does not support 0 as a valid version number.\n\nWhile processing an update by query request, Elasticsearch performs multiple search requests sequentially to find all of the matching documents.\nA bulk update request is performed for each batch of matching documents.\nAny query or update failures cause the update by query request to fail and the failures are shown in the response.\nAny update requests that completed successfully still stick, they are not rolled back.\n\n**Refreshing shards**\n\nSpecifying the `refresh` parameter refreshes all shards once the request completes.\nThis is different to the update API\'s `refresh` parameter, which causes only the shard\nthat received the request to be refreshed. Unlike the update API, it does not support\n`wait_for`.\n\n**Running update by query asynchronously**\n\nIf the request contains `wait_for_completion=false`, Elasticsearch\nperforms some preflight checks, launches the request, and returns a\n[task](https://www.elastic.co/docs/api/doc/elasticsearch/group/endpoint-tasks) you can use to cancel or get the status of the task.\nElasticsearch creates a record of this task as a document at `.tasks/task/${taskId}`.\n\n**Throttling update requests**\n\nTo control the rate at which update by query issues batches of update operations, you can set `requests_per_second` to any positive decimal number.\nThis pads each batch with a wait time to throttle the rate.\nSet `requests_per_second` to `-1` to turn off throttling.\n\nThrottling uses a wait time between batches so that the internal scroll requests can be given a timeout that takes the request padding into account.\nThe padding time is the difference between the batch size divided by the `requests_per_second` and the time spent writing.\nBy default the batch size is 1000, so if `requests_per_second` is set to `500`:\n\n```\ntarget_time = 1000 / 500 per second = 2 seconds\nwait_time = target_time - write_time = 2 seconds - .5 seconds = 1.5 seconds\n```\n\nSince the batch is issued as a single _bulk request, large batch sizes cause Elasticsearch to create many requests and wait before starting the next set.\nThis is "bursty" instead of "smooth".\n\n**Slicing**\n\nUpdate by query supports sliced scroll to parallelize the update process.\nThis can improve efficiency and provide a convenient way to break the request down into smaller parts.\n\nSetting `slices` to `auto` chooses a reasonable number for most data streams and indices.\nThis setting will use one slice per shard, up to a certain limit.\nIf there are multiple source data streams or indices, it will choose the number of slices based on the index or backing index with the smallest number of shards.\n\nAdding `slices` to `_update_by_query` just automates the manual process of creating sub-requests, which means it has some quirks:\n\n* You can see these requests in the tasks APIs. These sub-requests are "child" tasks of the task for the request with slices.\n* Fetching the status of the task for the request with `slices` only contains the status of completed slices.\n* These sub-requests are individually addressable for things like cancellation and rethrottling.\n* Rethrottling the request with `slices` will rethrottle the unfinished sub-request proportionally.\n* Canceling the request with slices will cancel each sub-request.\n* Due to the nature of slices each sub-request won\'t get a perfectly even portion of the documents. All documents will be addressed, but some slices may be larger than others. Expect larger slices to have a more even distribution.\n* Parameters like `requests_per_second` and `max_docs` on a request with slices are distributed proportionally to each sub-request. Combine that with the point above about distribution being uneven and you should conclude that using `max_docs` with `slices` might not result in exactly `max_docs` documents being updated.\n* Each sub-request gets a slightly different snapshot of the source data stream or index though these are all taken at approximately the same time.\n\nIf you\'re slicing manually or otherwise tuning automatic slicing, keep in mind that:\n\n* Query performance is most efficient when the number of slices is equal to the number of shards in the index or backing index. If that number is large (for example, 500), choose a lower number as too many slices hurts performance. Setting slices higher than the number of shards generally does not improve efficiency and adds overhead.\n* Update performance scales linearly across available resources with the number of slices.\n\nWhether query or update performance dominates the runtime depends on the documents being reindexed and cluster resources.\nRefer to the linked documentation for examples of how to update documents using the `_update_by_query` API:\n\n## Required authorization\n\n* Index privileges: `read`,`write`\n',
  })
  .input(
    v.object({
      index: TypesIndicesSchema,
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
      analyzer: v.optional(v.string()),
      analyze_wildcard: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      conflicts: v.optional(v.optional(TypesConflictsSchema, 'abort')),
      default_operator: v.optional(v.optional(TypesQueryDslOperatorSchema, 'or')),
      df: v.optional(v.string()),
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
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
      lenient: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      max_docs: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      pipeline: v.optional(v.string()),
      preference: v.optional(v.string()),
      q: v.optional(v.string()),
      refresh: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      request_cache: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      requests_per_second: v.optional(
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
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
      ),
      routing: v.optional(TypesRoutingSchema),
      scroll: v.optional(v.optional(TypesDurationSchema, '5m')),
      scroll_size: v.optional(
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
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      search_timeout: v.optional(TypesDurationSchema),
      search_type: v.optional(TypesSearchTypeSchema),
      slices: v.optional(v.optional(TypesSlicesSchema, '1')),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      stats: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      terminate_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      timeout: v.optional(v.optional(TypesDurationSchema, '1m')),
      version: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      version_type: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      wait_for_active_shards: v.optional(v.optional(TypesWaitForActiveShardsSchema, '1')),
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
      query: v.optional(
        v.pipe(
          TypesQueryDslQueryContainerSchema,
          v.description('The documents to update using the Query DSL.'),
        ),
      ),
      runtime_mappings: v.optional(
        v.pipe(
          TypesMappingRuntimeFieldsSchema,
          v.description(
            'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
          ),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
            },
          }),
        ),
      ),
      script: v.optional(
        v.pipe(
          TypesScriptSchema,
          v.description(
            'The script to run to update the document source or metadata when updating.',
          ),
        ),
      ),
      slice: v.optional(
        v.pipe(
          TypesSlicedScrollSchema,
          v.description(
            'Slice the request manually using the provided slice ID and total number of slices.',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        batches: v.pipe(
          v.number(),
          v.description('The number of scroll responses pulled back by the update by query.'),
        ),
        failures: v.pipe(
          v.array(TypesBulkByPaginatedSearchFailureSchema),
          v.description(
            'Array of failures if there were any unrecoverable errors during the process.\nIf this is non-empty then the request ended because of those failures.\nUpdate by query is implemented using batches.\nAny failure causes the entire process to end, but all failures in the current batch are collected into the array.\nYou can use the `conflicts` option to prevent reindex from ending when version conflicts occur.',
          ),
        ),
        noops: v.pipe(
          v.number(),
          v.description(
            'The number of documents that were ignored because the script used for the update by query returned a noop value for `ctx.op`.',
          ),
        ),
        deleted: v.pipe(
          v.number(),
          v.description('The number of documents that were successfully deleted.'),
        ),
        requests_per_second: v.pipe(
          v.number(),
          v.description(
            'The number of requests per second effectively run during the update by query.',
          ),
        ),
        retries: v.pipe(
          TypesRetriesSchema,
          v.description(
            'The number of retries attempted by update by query.\n`bulk` is the number of bulk actions retried.\n`search` is the number of search actions retried.',
          ),
        ),
        slices: v.pipe(
          v.array(TypesReindexStatusSchema),
          v.description('Status of each slice if the update by query was sliced'),
        ),
        task: TypesTaskIdSchema,
        timed_out: v.pipe(
          v.boolean(),
          v.description('If true, some requests timed out during the update by query.'),
        ),
        took: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description('The number of milliseconds from start to end of the whole operation.'),
        ),
        total: v.pipe(
          v.number(),
          v.description('The number of documents that were successfully processed.'),
        ),
        updated: v.pipe(
          v.number(),
          v.description('The number of documents that were successfully updated.'),
        ),
        version_conflicts: v.pipe(
          v.number(),
          v.description('The number of version conflicts that the update by query hit.'),
        ),
        throttled: TypesDurationSchema,
        throttled_millis: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description(
            'The number of milliseconds the request slept to conform to `requests_per_second`.',
          ),
        ),
        throttled_until: TypesDurationSchema,
        throttled_until_millis: v.pipe(
          TypesDurationValueUnitMillisSchema,
          v.description(
            'This field should always be equal to zero in an _update_by_query response.\nIt only has meaning when using the task API, where it indicates the next time (in milliseconds since epoch) a throttled request will be run again in order to conform to `requests_per_second`.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
