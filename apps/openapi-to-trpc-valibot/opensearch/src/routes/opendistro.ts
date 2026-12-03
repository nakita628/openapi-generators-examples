import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AsynchronousSearchCommonResponseBodySchema,
  AsynchronousSearchCommonStatsResponseSchema,
  CommonAcknowledgedResponseBaseSchema,
  CommonAggregationsAggregationContainerSchema,
  CommonDurationSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslQueryContainerSchema,
  CommonScriptFieldSchema,
  CommonSequenceNumberSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonSlicedScrollSchema,
  CommonSortResultsSchema,
  CommonSortSchema,
  CommonStringOrStringArraySchema,
  CommonStringifiedBooleanSchema,
  CommonVersionNumberSchema,
  CommonWriteResponseBaseSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  IsmCommonChangeResponseSchema,
  IsmCommonExplainIndexResponseSchema,
  IsmCommonGetPoliciesResponseSchema,
  IsmCommonIncludeStateSchema,
  IsmCommonPolicySchema,
  IsmCommonPolicyWithMetadataSchema,
  IsmCommonPutPolicyResponseSchema,
  IsmCommonRefreshSearchAnalyzersResponseSchema,
  KnnCommonKnnStatNameSchema,
  KnnCommonStatsSchema,
  RollupsCommonExplainEntitiesSchema,
  RollupsCommonRollupEntitySchema,
  RollupsCommonRollupSchema,
  SecurityCommonAccountDetailsSchema,
  SecurityCommonActionGroupsMapSchema,
  SecurityCommonAllowListConfigSchema,
  SecurityCommonAuditLogsConfigSchema,
  SecurityCommonAuthInfoSchema,
  SecurityCommonComplianceConfigSchema,
  SecurityCommonDashboardsInfoSchema,
  SecurityCommonDistinguishedNamesMapSchema,
  SecurityCommonDynamicOptionsSchema,
  SecurityCommonGetCertificatesSchema,
  SecurityCommonHealthInfoSchema,
  SecurityCommonIndexPermissionSchema,
  SecurityCommonMultiTenancyConfigSchema,
  SecurityCommonOkSchema,
  SecurityCommonPatchOperationSchema,
  SecurityCommonPermissionsInfoSchema,
  SecurityCommonRoleMappingsSchema,
  SecurityCommonRolesMapSchema,
  SecurityCommonSSLInfoSchema,
  SecurityCommonSecurityConfigSchema,
  SecurityCommonTenantInfoSchema,
  SecurityCommonTenantPermissionSchema,
  SecurityCommonTenantsMapSchema,
  SecurityCommonUserAttributesSchema,
  SecurityCommonUsersMapSchema,
  SqlCommonExplainResponseSchema,
  SqlCommonQueryResponseSchema,
  SqlCommonSqlCloseResponseSchema,
  SqlCommonSqlSettingsPlainSchema,
  SqlCommonSqlSettingsResponseSchema,
  SqlCommonSqlSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const opendistroRouter = t.router({
  getOpendistroSecuritySslinfo: t.procedure
    .input(
      v.object({
        show_dn: v.optional(CommonStringifiedBooleanSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonSSLInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroAsynchronousSearch: t.procedure
    .input(
      v.object({
        index: v.optional(v.string()),
        keep_alive: v.optional(v.string()),
        keep_on_completion: v.optional(v.boolean()),
        wait_for_completion_timeout: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        aggregations: v.optional(
          v.pipe(
            v.record(v.string(), CommonAggregationsAggregationContainerSchema),
            v.description('Defines the aggregations that are run as part of the search request.'),
          ),
        ),
        collapse: v.optional(CoreSearchFieldCollapseSchema),
        explain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, returns detailed information about score computation as part of a hit.',
            ),
          ),
        ),
        ext: v.optional(
          v.pipe(
            v.record(v.string(), v.object({})),
            v.description('Configuration of search extensions defined by OpenSearch plugins.'),
          ),
        ),
        from: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            ),
          ),
        ),
        highlight: v.optional(CoreSearchHighlightSchema),
        track_total_hits: v.optional(CoreSearchTrackHitsSchema),
        indices_boost: v.optional(
          v.pipe(
            v.array(v.record(v.string(), v.number())),
            v.description('Boosts the `_score` of documents from specified indexes.'),
          ),
        ),
        docvalue_fields: v.optional(
          v.pipe(
            v.array(CommonQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            ),
          ),
        ),
        post_filter: v.optional(CommonQueryDslQueryContainerSchema),
        profile: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            ),
          ),
        ),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        script_fields: v.optional(
          v.pipe(
            v.record(v.string(), CommonScriptFieldSchema),
            v.description('Retrieve a script evaluation (based on different fields) for each hit.'),
          ),
        ),
        search_after: v.optional(CommonSortResultsSchema),
        size: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            ),
          ),
        ),
        slice: v.optional(CommonSlicedScrollSchema),
        sort: v.optional(CommonSortSchema),
        _source: v.optional(CoreSearchSourceConfigSchema),
        fields: v.optional(
          v.pipe(
            v.array(CommonQueryDslFieldAndFormatSchema),
            v.description(
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            ),
          ),
        ),
        suggest: v.optional(CoreSearchSuggesterSchema),
        terminate_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
            ),
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            ),
          ),
        ),
        track_scores: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If `true`, returns document version as part of a hit.'),
          ),
        ),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, returns sequence number and primary term of the last modification of each hit.',
            ),
          ),
        ),
        stored_fields: v.optional(CommonFieldsSchema),
        pit: v.optional(CoreSearchPointInTimeReferenceSchema),
        stats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
            ),
          ),
        ),
      }),
    )
    .output(AsynchronousSearchCommonResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroAsynchronousSearchStats: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(AsynchronousSearchCommonStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroAsynchronousSearchId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(AsynchronousSearchCommonResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroAsynchronousSearchId: t.procedure
    .input(
      v.object({
        id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.partial(v.object({ acknowledged: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmAdd: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        policy_id: v.pipe(v.string(), v.description('The ID of the policy to add.')),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmAddIndex: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        policy_id: v.pipe(v.string(), v.description('The ID of the policy to add.')),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmChangePolicy: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        policy_id: v.pipe(v.string(), v.description('The ID of the new policy.')),
        state: v.optional(v.pipe(v.string(), v.description('The state to transition to.'))),
        include: v.optional(
          v.pipe(
            v.array(IsmCommonIncludeStateSchema),
            v.description('The states to include in the policy change.'),
          ),
        ),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmChangePolicyIndex: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        policy_id: v.pipe(v.string(), v.description('The ID of the new policy.')),
        state: v.optional(v.pipe(v.string(), v.description('The state to transition to.'))),
        include: v.optional(
          v.pipe(
            v.array(IsmCommonIncludeStateSchema),
            v.description('The states to include in the policy change.'),
          ),
        ),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmExplain: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmExplain: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmExplainIndex: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmExplainIndex: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.any(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmPolicies: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IsmCommonGetPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroIsmPolicies: t.procedure
    .input(
      v.object({
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(CommonSequenceNumberSchema),
        policyID: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        policy: v.optional(IsmCommonPolicySchema),
      }),
    )
    .output(IsmCommonPutPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      v.object({
        policy_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IsmCommonPolicyWithMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      v.object({
        policy_id: v.string(),
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(CommonSequenceNumberSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        policy: v.optional(IsmCommonPolicySchema),
      }),
    )
    .output(IsmCommonPutPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      v.object({
        policy_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      v.object({
        policy_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRemove: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRemoveIndex: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRetry: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        state: v.pipe(v.string(), v.description('The state to retry.')),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRetryIndex: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        state: v.pipe(v.string(), v.description('The state to retry.')),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnStatsStat: t.procedure
    .input(
      v.object({
        stat: v.union([
          KnnCommonKnnStatNameSchema,
          v.pipe(
            v.array(KnnCommonKnnStatNameSchema),
            v.description(
              'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            ),
          ),
        ]),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(KnnCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnWarmupIndex: t.procedure
    .input(
      v.object({
        index: v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnNodeIdStatsStat: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.array(v.string()),
          v.description(
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          ),
        ),
        stat: v.union([
          KnnCommonKnnStatNameSchema,
          v.pipe(
            v.array(KnnCommonKnnStatNameSchema),
            v.description(
              'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            ),
          ),
        ]),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(KnnCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPpl: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(v.pipe(v.string(), v.description('The SQL query string to execute.'))),
        filter: v.optional(
          v.pipe(v.object({}), v.description('The filter to apply to query results.')),
        ),
        fetch_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results to return in each response.'),
          ),
        ),
      }),
    )
    .output(SqlCommonQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPplExplain: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(v.pipe(v.string(), v.description('The SQL query to explain.'))),
        filter: v.optional(
          v.pipe(v.object({}), v.description('The filter to apply when explaining the query.')),
        ),
        fetch_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results to analyze.'),
          ),
        ),
      }),
    )
    .output(SqlCommonExplainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroPplStats: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPplStats: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        start_time: v.optional(
          v.pipe(v.string(), v.description('When the query execution started.')),
        ),
        end_time: v.optional(
          v.pipe(v.object({}), v.description('When the query execution ended.')),
        ),
        cluster_name: v.optional(
          v.pipe(v.object({}), v.description('The name of the cluster executing the query.')),
        ),
        index: v.optional(
          v.pipe(v.object({}), v.description('The index information for the query.')),
        ),
        query: v.optional(v.pipe(v.object({}), v.description('The query information.'))),
        user: v.optional(v.pipe(v.object({}), v.description('The user information.'))),
        execution_time: v.optional(
          v.pipe(v.object({}), v.description('The time taken to execute the query.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRefreshSearchAnalyzersIndex: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(IsmCommonRefreshSearchAnalyzersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroRollupJobsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(RollupsCommonRollupEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroRollupJobsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        if_primary_term: v.optional(v.number()),
        if_seq_no: v.optional(CommonSequenceNumberSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        _id: v.optional(CommonIdSchema),
        _seq_no: v.optional(CommonSequenceNumberSchema),
        _primary_term: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The primary term of the document.'),
          ),
        ),
        _version: v.optional(CommonVersionNumberSchema),
        rollup: v.optional(RollupsCommonRollupSchema),
      }),
    )
    .output(RollupsCommonRollupEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroRollupJobsId: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroRollupJobsIdExplain: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(RollupsCommonExplainEntitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRollupJobsIdStart: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRollupJobsIdStop: t.procedure
    .input(
      v.object({
        id: CommonIdSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiAccount: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonAccountDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAccount: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        current_password: v.pipe(v.string(), v.description('The current password.')),
        password: v.pipe(v.string(), v.description('The new password to set.')),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      v.object({
        action_group: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonActionGroupsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      v.object({
        action_group: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        reserved: v.optional(v.boolean()),
        hidden: v.optional(v.boolean()),
        allowed_actions: v.optional(v.array(v.string())),
        type: v.optional(v.string()),
        description: v.optional(v.string()),
        static: v.optional(v.boolean()),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      v.object({
        action_group: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      v.object({
        action_group: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAuditConfig: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        compliance: v.optional(SecurityCommonComplianceConfigSchema),
        enabled: v.optional(v.boolean()),
        audit: v.optional(SecurityCommonAuditLogsConfigSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiAuthtoken: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiCache: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiCache: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiCache: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiCache: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonUsersMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        password: v.optional(v.string()),
        hash: v.optional(v.string()),
        reserved: v.optional(v.boolean()),
        hidden: v.optional(v.boolean()),
        backend_roles: v.optional(v.array(v.string())),
        attributes: v.optional(SecurityCommonUserAttributesSchema),
        description: v.optional(v.string()),
        opendistro_security_roles: v.optional(v.array(v.string())),
        static: v.optional(v.boolean()),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiInternalusersUsernameAuthtoken: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiMigrate: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiPermissionsinfo: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonPermissionsInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiRolesRole: t.procedure
    .input(
      v.object({
        role: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonRolesMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiRolesRole: t.procedure
    .input(
      v.object({
        role: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        reserved: v.optional(v.boolean()),
        hidden: v.optional(v.boolean()),
        description: v.optional(v.string()),
        cluster_permissions: v.optional(v.array(v.string())),
        index_permissions: v.optional(v.array(SecurityCommonIndexPermissionSchema)),
        tenant_permissions: v.optional(v.array(SecurityCommonTenantPermissionSchema)),
        static: v.optional(v.boolean()),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiRolesRole: t.procedure
    .input(
      v.object({
        role: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiRolesRole: t.procedure
    .input(
      v.object({
        role: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      v.object({
        role: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonRoleMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      v.object({
        role: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        hosts: v.optional(v.array(v.string())),
        users: v.optional(v.array(v.string())),
        reserved: v.optional(v.boolean()),
        hidden: v.optional(v.boolean()),
        backend_roles: v.optional(v.array(v.string())),
        and_backend_roles: v.optional(v.array(v.string())),
        description: v.optional(v.string()),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      v.object({
        role: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      v.object({
        role: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiSecurityconfig: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonSecurityConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiSecurityconfig: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSecurityconfigConfig: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        dynamic: v.optional(SecurityCommonDynamicOptionsSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiSslCerts: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonGetCertificatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSslTransportReloadcerts: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSslHttpReloadcerts: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      v.object({
        cluster_name: v.string(),
        show_all: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonDistinguishedNamesMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      v.object({
        cluster_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        nodes_dn: v.optional(v.array(v.string())),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      v.object({
        cluster_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      v.object({
        cluster_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenancyConfig: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonMultiTenancyConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiTenancyConfig: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        default_tenant: v.optional(v.string()),
        private_tenant_enabled: v.optional(v.boolean()),
        multitenancy_enabled: v.optional(v.boolean()),
        sign_in_options: v.optional(v.array(v.string())),
      }),
    )
    .output(SecurityCommonMultiTenancyConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenants: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonTenantsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiTenants: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonTenantsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        description: v.optional(v.string()),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      v.object({
        tenant: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiUser: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonUsersMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiUserUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonUsersMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiUserUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        password: v.optional(v.string()),
        hash: v.optional(v.string()),
        reserved: v.optional(v.boolean()),
        hidden: v.optional(v.boolean()),
        backend_roles: v.optional(v.array(v.string())),
        attributes: v.optional(SecurityCommonUserAttributesSchema),
        description: v.optional(v.string()),
        opendistro_security_roles: v.optional(v.array(v.string())),
        static: v.optional(v.boolean()),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiUserUsername: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiUserUsernameAuthtoken: t.procedure
    .input(
      v.object({
        username: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiValidate: t.procedure
    .input(
      v.object({
        accept_invalid: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiAllowlist: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAllowlist: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        enabled: v.optional(v.boolean()),
        requests: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description('An object with APIs as key and array of HTTP methods as values.'),
          ),
        ),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiAllowlist: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityAuthinfo: t.procedure
    .input(
      v.object({
        auth_type: v.optional(v.string()),
        verbose: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonAuthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityAuthinfo: t.procedure
    .input(
      v.object({
        auth_type: v.optional(v.string()),
        verbose: v.optional(v.boolean()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonAuthInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityHealth: t.procedure
    .input(
      v.object({
        mode: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonHealthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityHealth: t.procedure
    .input(
      v.object({
        mode: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonHealthInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityKibanainfo: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonDashboardsInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityKibanainfo: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonDashboardsInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityTenantinfo: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonTenantInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityTenantinfo: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonTenantInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSql: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(v.pipe(v.string(), v.description('The SQL query string to execute.'))),
        filter: v.optional(
          v.pipe(v.object({}), v.description('The filter to apply to query results.')),
        ),
        fetch_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results to return in each response.'),
          ),
        ),
      }),
    )
    .output(SqlCommonQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlExplain: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(v.pipe(v.string(), v.description('The SQL query to explain.'))),
        filter: v.optional(
          v.pipe(v.object({}), v.description('The filter to apply when explaining the query.')),
        ),
        fetch_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of results to analyze.'),
          ),
        ),
      }),
    )
    .output(SqlCommonExplainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlClose: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        cursor: v.optional(v.pipe(v.string(), v.description('The cursor identifier to close.'))),
      }),
    )
    .output(SqlCommonSqlCloseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSqlSettings: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.union([SqlCommonSqlSettingsPlainSchema, SqlCommonSqlSettingsSchema]),
      }),
    )
    .output(SqlCommonSqlSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSqlStats: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlStats: t.procedure
    .input(
      v.object({
        format: v.optional(v.string()),
        sanitize: v.optional(v.boolean(), true),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        start_time: v.optional(
          v.pipe(v.string(), v.description('When the query execution started.')),
        ),
        end_time: v.optional(
          v.pipe(v.object({}), v.description('When the query execution ended.')),
        ),
        cluster_name: v.optional(
          v.pipe(v.object({}), v.description('The name of the cluster executing the query.')),
        ),
        index: v.optional(
          v.pipe(v.object({}), v.description('The index information for the query.')),
        ),
        query: v.optional(v.pipe(v.object({}), v.description('The query information.'))),
        user: v.optional(v.pipe(v.object({}), v.description('The user information.'))),
        execution_time: v.optional(
          v.pipe(v.object({}), v.description('The time taken to execute the query.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
