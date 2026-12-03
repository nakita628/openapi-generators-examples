import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GlobalSearchResponseBodySchema,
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
  TypesAggregationsAggregateSchema,
  TypesAggregationsAggregationContainerSchema,
  TypesClusterStatisticsSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldSchema,
  TypesFieldsSchema,
  TypesIdSchema,
  TypesKnnSearchSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslFieldAndFormatSchema,
  TypesQueryDslOperatorSchema,
  TypesQueryDslQueryContainerSchema,
  TypesRankContainerSchema,
  TypesRetrieverContainerSchema,
  TypesRoutingSchema,
  TypesScriptFieldSchema,
  TypesScriptSourceSchema,
  TypesScrollIdSchema,
  TypesScrollIdsSchema,
  TypesSearchTypeSchema,
  TypesShardStatisticsSchema,
  TypesSlicedScrollSchema,
  TypesSortResultsSchema,
  TypesSuggestModeSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scroll: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1d'))),
          scroll_id: Schema.optionalKey(TypesScrollIdSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scroll: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1d'))),
          scroll_id: Schema.optionalKey(TypesScrollIdSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scroll_id: Schema.optionalKey(
            TypesScrollIdsSchema.annotate({
              description: 'The scroll IDs to clear.\nTo clear all scroll IDs, use `_all`.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          succeeded: Schema.Boolean.annotate({
            description:
              'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
          }),
          num_freed: Schema.Number.annotate({
            description: 'The number of scrolling search requests cleared.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchScrollScrollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scroll_id: TypesScrollIdSchema,
          scroll: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1d'))),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchScrollScrollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scroll_id: TypesScrollIdSchema,
          scroll: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1d'))),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSearchScrollScrollId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scroll_id: TypesScrollIdsSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          succeeded: Schema.Boolean.annotate({
            description:
              'If `true`, the request succeeded.\nThis does not indicate whether any scrolling search requests were cleared.',
          }),
          num_freed: Schema.Number.annotate({
            description: 'The number of scrolling search requests cleared.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          batched_reduce_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(512))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          preference: Schema.optionalKey(Schema.String),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          request_cache: Schema.optionalKey(Schema.Boolean),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: TypesSuggestModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('missing')),
          ),
          suggest_size: Schema.optionalKey(Schema.Number),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: GlobalSearchTypesTrackHitsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('10000')),
          ),
          track_scores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          version: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          _source: GlobalSearchTypesSourceConfigParamSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_exclude_vectors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
          collapse: Schema.optionalKey(
            GlobalSearchTypesFieldCollapseSchema.annotate({
              description: 'Collapses search results the values of the specified field.',
            }),
          ),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(
            GlobalSearchTypesHighlightSchema.annotate({
              description:
                'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description:
                'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
          knn: Schema.optionalKey(
            Schema.Union([TypesKnnSearchSchema, Schema.Array(TypesKnnSearchSchema)]).annotate({
              description: 'The approximate kNN search to run.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
          rank: Schema.optionalKey(
            TypesRankContainerSchema.annotate({
              description: 'The Reciprocal Rank Fusion (RRF) to use.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'The search definition using the Query DSL.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]).annotate({
              description:
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
          retriever: Schema.optionalKey(
            TypesRetrieverContainerSchema.annotate({
              description:
                'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description:
                'Used to retrieve the next page of hits using a set of sort values from the previous page.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
          slice: Schema.optionalKey(
            TypesSlicedScrollSchema.annotate({
              description:
                'Split a scrolled search into multiple slices that can be consumed independently.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(
            GlobalSearchTypesSuggesterSchema.annotate({
              description:
                'Defines a suggester that provides similar looking terms based on a provided text.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          allow_partial_search_results: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          analyzer: Schema.optionalKey(Schema.String),
          analyze_wildcard: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          batched_reduce_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(512))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          default_operator: TypesQueryDslOperatorSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('or')),
          ),
          df: Schema.optionalKey(Schema.String),
          docvalue_fields: Schema.optionalKey(TypesFieldsSchema),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_named_queries_score: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          lenient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_concurrent_shard_requests: Schema.Number.pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          preference: Schema.optionalKey(Schema.String),
          pre_filter_shard_size: Schema.optionalKey(Schema.Number),
          request_cache: Schema.optionalKey(Schema.Boolean),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          stats: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.String])),
          stored_fields: Schema.optionalKey(TypesFieldsSchema),
          suggest_field: Schema.optionalKey(TypesFieldSchema),
          suggest_mode: TypesSuggestModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('missing')),
          ),
          suggest_size: Schema.optionalKey(Schema.Number),
          suggest_text: Schema.optionalKey(Schema.String),
          terminate_after: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          timeout: Schema.optionalKey(TypesDurationSchema),
          track_total_hits: GlobalSearchTypesTrackHitsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('10000')),
          ),
          track_scores: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          version: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          _source: GlobalSearchTypesSourceConfigParamSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
          _source_excludes: Schema.optionalKey(TypesFieldsSchema),
          _source_exclude_vectors: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          _source_includes: Schema.optionalKey(TypesFieldsSchema),
          seq_no_primary_term: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.String),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          sort: Schema.optionalKey(Schema.Union([Schema.String, Schema.Array(Schema.String)])),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/aggregations',
              },
            }),
          ),
          collapse: Schema.optionalKey(
            GlobalSearchTypesFieldCollapseSchema.annotate({
              description: 'Collapses search results the values of the specified field.',
            }),
          ),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by Elasticsearch plugins.',
            }),
          ),
          highlight: Schema.optionalKey(
            GlobalSearchTypesHighlightSchema.annotate({
              description:
                'Specifies the highlighter to use for retrieving highlighted snippets from one or more fields in your search results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/highlighting',
              },
            }),
          ),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description:
                'Boost the `_score` of documents from specified indices.\nThe boost value is the factor by which scores are multiplied.\nA boost value greater than `1.0` increases the score.\nA boost value between `0` and `1.0` decreases the score.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl#relevance-scores',
              },
            }),
          ),
          knn: Schema.optionalKey(
            Schema.Union([TypesKnnSearchSchema, Schema.Array(TypesKnnSearchSchema)]).annotate({
              description: 'The approximate kNN search to run.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/solutions/search/vector/knn#approximate-knn',
              },
            }),
          ),
          rank: Schema.optionalKey(
            TypesRankContainerSchema.annotate({
              description: 'The Reciprocal Rank Fusion (RRF) to use.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in search results and results collected by aggregations.',
            }),
          ),
          post_filter: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description:
                'Use the `post_filter` parameter to filter search results.\nThe search hits are filtered after the aggregations are calculated.\nA post filter has no impact on the aggregation results.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/filter-search-results',
              },
            }),
          ),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-profile',
            },
          }),
          query: Schema.optionalKey(
            TypesQueryDslQueryContainerSchema.annotate({
              description: 'The search definition using the Query DSL.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/explore-analyze/query-filter/languages/querydsl',
              },
            }),
          ),
          rescore: Schema.optionalKey(
            Schema.Union([
              GlobalSearchTypesRescoreSchema,
              Schema.Array(GlobalSearchTypesRescoreSchema),
            ]).annotate({
              description:
                'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/rescore-search-results',
              },
            }),
          ),
          retriever: Schema.optionalKey(
            TypesRetrieverContainerSchema.annotate({
              description:
                'A retriever is a specification to describe top documents returned from a search.\nA retriever replaces other elements of the search API that also return top documents such as `query` and `knn`.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers',
              },
            }),
          ),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, TypesScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(
            TypesSortResultsSchema.annotate({
              description:
                'Used to retrieve the next page of hits using a set of sort values from the previous page.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#search-after',
              },
            }),
          ),
          slice: Schema.optionalKey(
            TypesSlicedScrollSchema.annotate({
              description:
                'Split a scrolled search into multiple slices that can be consumed independently.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/paginate-search-results#slice-scroll',
              },
            }),
          ),
          fields: Schema.optionalKey(
            Schema.Array(TypesQueryDslFieldAndFormatSchema).annotate({
              description:
                'An array of wildcard (`*`) field patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(
            GlobalSearchTypesSuggesterSchema.annotate({
              description:
                'Defines a suggester that provides similar looking terms based on a provided text.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-suggesters',
              },
            }),
          ),
          pit: Schema.optionalKey(
            GlobalSearchTypesPointInTimeReferenceSchema.annotate({
              description:
                'Limit the search to a point in time (PIT).\nIf you provide a PIT, you cannot specify an `<index>` in the request path.',
            }),
          ),
          runtime_mappings: Schema.optionalKey(
            TypesMappingRuntimeFieldsSchema.annotate({
              description:
                'One or more runtime fields in the search request.\nThese fields take precedence over mapped fields with the same name.',
              jsonSchemaExternalDocs: {
                url: 'https://www.elastic.co/docs/manage-data/data-store/mapping/define-runtime-fields-in-search-request',
              },
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GlobalSearchResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          preference: Schema.optionalKey(Schema.String),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Schema.optionalKey(
            TypesScriptSourceSchema.annotate({
              description:
                "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          took: Schema.Number,
          timed_out: Schema.Boolean,
          _shards: TypesShardStatisticsSchema,
          hits: GlobalSearchTypesHitsMetadataSchema,
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregateSchema),
          ),
          _clusters: Schema.optionalKey(TypesClusterStatisticsSchema),
          fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          max_score: Schema.optionalKey(Schema.Number),
          num_reduce_phases: Schema.optionalKey(Schema.Number),
          profile: Schema.optionalKey(GlobalSearchTypesProfileSchema),
          pit_id: Schema.optionalKey(TypesIdSchema),
          _scroll_id: Schema.optionalKey(TypesScrollIdSchema),
          suggest: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(GlobalSearchTypesSuggestSchema)),
          ),
          terminated_early: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ccs_minimize_roundtrips: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          expand_wildcards: TypesExpandWildcardsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          explain: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ignore_throttled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          ignore_unavailable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          preference: Schema.optionalKey(Schema.String),
          profile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          routing: Schema.optionalKey(TypesRoutingSchema),
          scroll: Schema.optionalKey(TypesDurationSchema),
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
          rest_total_hits_as_int: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          typed_keys: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          id: Schema.optionalKey(
            TypesIdSchema.annotate({
              description:
                'The ID of the search template to use. If no `source` is specified,\nthis parameter is required.',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description:
                'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
            }),
          ),
          source: Schema.optionalKey(
            TypesScriptSourceSchema.annotate({
              description:
                "An inline search template. Supports the same parameters as the search API's\nrequest body. It also supports Mustache variables. If no `id` is specified, this\nparameter is required.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          took: Schema.Number,
          timed_out: Schema.Boolean,
          _shards: TypesShardStatisticsSchema,
          hits: GlobalSearchTypesHitsMetadataSchema,
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, TypesAggregationsAggregateSchema),
          ),
          _clusters: Schema.optionalKey(TypesClusterStatisticsSchema),
          fields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
          max_score: Schema.optionalKey(Schema.Number),
          num_reduce_phases: Schema.optionalKey(Schema.Number),
          profile: Schema.optionalKey(GlobalSearchTypesProfileSchema),
          pit_id: Schema.optionalKey(TypesIdSchema),
          _scroll_id: Schema.optionalKey(TypesScrollIdSchema),
          suggest: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(GlobalSearchTypesSuggestSchema)),
          ),
          terminated_early: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
