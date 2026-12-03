import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        show_dn: CommonStringifiedBooleanSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonSSLInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroAsynchronousSearch: t.procedure
    .input(
      z.object({
        index: z.string().exactOptional(),
        keep_alive: z.string().exactOptional(),
        keep_on_completion: z.boolean().exactOptional(),
        wait_for_completion_timeout: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aggregations: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        collapse: CoreSearchFieldCollapseSchema.exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'If `true`, returns detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        ext: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'Configuration of search extensions defined by OpenSearch plugins.',
          })
          .exactOptional(),
        from: z
          .number()
          .meta({
            description:
              'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          })
          .exactOptional(),
        highlight: CoreSearchHighlightSchema.exactOptional(),
        track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.number()))
          .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
          .exactOptional(),
        docvalue_fields: z
          .array(CommonQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        min_score: z
          .number()
          .meta({
            description:
              'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
          })
          .exactOptional(),
        post_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        profile: z
          .boolean()
          .meta({
            description:
              'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
          })
          .exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        script_fields: z
          .record(z.string(), CommonScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: CommonSortResultsSchema.exactOptional(),
        size: z
          .number()
          .meta({
            description:
              'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
          })
          .exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
        sort: CommonSortSchema.exactOptional(),
        _source: CoreSearchSourceConfigSchema.exactOptional(),
        fields: z
          .array(CommonQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: CoreSearchSuggesterSchema.exactOptional(),
        terminate_after: z
          .int32()
          .meta({
            description:
              'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
          })
          .exactOptional(),
        timeout: z
          .string()
          .meta({
            description:
              'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
          })
          .exactOptional(),
        track_scores: z
          .boolean()
          .meta({
            description:
              'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
          })
          .exactOptional(),
        version: z
          .boolean()
          .meta({ description: 'If `true`, returns document version as part of a hit.' })
          .exactOptional(),
        seq_no_primary_term: z
          .boolean()
          .meta({
            description:
              'If `true`, returns sequence number and primary term of the last modification of each hit.',
          })
          .exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
        stats: z
          .array(z.string())
          .meta({
            description:
              'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
          })
          .exactOptional(),
      }),
    )
    .output(AsynchronousSearchCommonResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroAsynchronousSearchStats: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(AsynchronousSearchCommonStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroAsynchronousSearchId: t.procedure
    .input(
      z.object({
        id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(AsynchronousSearchCommonResponseBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroAsynchronousSearchId: t.procedure
    .input(
      z.object({
        id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmAdd: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy_id: z.string().meta({ description: 'The ID of the policy to add.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmAddIndex: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy_id: z.string().meta({ description: 'The ID of the policy to add.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmChangePolicy: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy_id: z.string().meta({ description: 'The ID of the new policy.' }),
        state: z.string().meta({ description: 'The state to transition to.' }).exactOptional(),
        include: z
          .array(IsmCommonIncludeStateSchema)
          .meta({ description: 'The states to include in the policy change.' })
          .exactOptional(),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmChangePolicyIndex: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy_id: z.string().meta({ description: 'The ID of the new policy.' }),
        state: z.string().meta({ description: 'The state to transition to.' }).exactOptional(),
        include: z
          .array(IsmCommonIncludeStateSchema)
          .meta({ description: 'The states to include in the policy change.' })
          .exactOptional(),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmExplain: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.any(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmExplain: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.any(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmExplainIndex: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.any(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmExplainIndex: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.any(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmPolicies: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonGetPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroIsmPolicies: t.procedure
    .input(
      z.object({
        if_primary_term: z.number().exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        policyID: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy: IsmCommonPolicySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPutPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      z.object({
        policy_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPolicyWithMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      z.object({
        policy_id: z.string(),
        if_primary_term: z.number().exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy: IsmCommonPolicySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPutPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      z.object({
        policy_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      z.object({
        policy_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRemove: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRemoveIndex: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRetry: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        state: z.string().meta({ description: 'The state to retry.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRetryIndex: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        state: z.string().meta({ description: 'The state to retry.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnStatsStat: t.procedure
    .input(
      z.object({
        stat: z.xor([
          KnnCommonKnnStatNameSchema,
          z
            .array(KnnCommonKnnStatNameSchema)
            .meta({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
        ]),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnWarmupIndex: t.procedure
    .input(
      z.object({
        index: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnNodeIdStatsStat: t.procedure
    .input(
      z.object({
        node_id: z
          .array(z.string())
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        stat: z.xor([
          KnnCommonKnnStatNameSchema,
          z
            .array(KnnCommonKnnStatNameSchema)
            .meta({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
        ]),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPpl: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: z.string().meta({ description: 'The SQL query string to execute.' }).exactOptional(),
        filter: z
          .object({})
          .meta({ description: 'The filter to apply to query results.' })
          .exactOptional(),
        fetch_size: z
          .int()
          .meta({ description: 'The number of results to return in each response.' })
          .exactOptional(),
      }),
    )
    .output(SqlCommonQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPplExplain: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: z.string().meta({ description: 'The SQL query to explain.' }).exactOptional(),
        filter: z
          .object({})
          .meta({ description: 'The filter to apply when explaining the query.' })
          .exactOptional(),
        fetch_size: z
          .int()
          .meta({ description: 'The number of results to analyze.' })
          .exactOptional(),
      }),
    )
    .output(SqlCommonExplainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroPplStats: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPplStats: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        start_time: z
          .string()
          .meta({ description: 'When the query execution started.' })
          .exactOptional(),
        end_time: z
          .object({})
          .meta({ description: 'When the query execution ended.' })
          .exactOptional(),
        cluster_name: z
          .object({})
          .meta({ description: 'The name of the cluster executing the query.' })
          .exactOptional(),
        index: z
          .object({})
          .meta({ description: 'The index information for the query.' })
          .exactOptional(),
        query: z.object({}).meta({ description: 'The query information.' }).exactOptional(),
        user: z.object({}).meta({ description: 'The user information.' }).exactOptional(),
        execution_time: z
          .object({})
          .meta({ description: 'The time taken to execute the query.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRefreshSearchAnalyzersIndex: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonRefreshSearchAnalyzersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroRollupJobsId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(RollupsCommonRollupEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroRollupJobsId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        if_primary_term: z.number().exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        _id: CommonIdSchema.exactOptional(),
        _seq_no: CommonSequenceNumberSchema.exactOptional(),
        _primary_term: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The primary term of the document.' })
          .exactOptional(),
        _version: CommonVersionNumberSchema.exactOptional(),
        rollup: RollupsCommonRollupSchema.exactOptional(),
      }),
    )
    .output(RollupsCommonRollupEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroRollupJobsId: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroRollupJobsIdExplain: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(RollupsCommonExplainEntitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRollupJobsIdStart: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRollupJobsIdStop: t.procedure
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiAccount: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAccountDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAccount: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        current_password: z.string().meta({ description: 'The current password.' }),
        password: z.string().meta({ description: 'The new password to set.' }),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonActionGroupsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        reserved: z.boolean().exactOptional(),
        hidden: z.boolean().exactOptional(),
        allowed_actions: z.array(z.string()).exactOptional(),
        type: z.string().exactOptional(),
        description: z.string().exactOptional(),
        static: z.boolean().exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAuditConfig: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        compliance: SecurityCommonComplianceConfigSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        audit: SecurityCommonAuditLogsConfigSchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiAuthtoken: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiCache: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiCache: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiCache: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiCache: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        password: z.string().exactOptional(),
        hash: z.string().exactOptional(),
        reserved: z.boolean().exactOptional(),
        hidden: z.boolean().exactOptional(),
        backend_roles: z.array(z.string()).exactOptional(),
        attributes: SecurityCommonUserAttributesSchema.exactOptional(),
        description: z.string().exactOptional(),
        opendistro_security_roles: z.array(z.string()).exactOptional(),
        static: z.boolean().exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiInternalusersUsernameAuthtoken: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiMigrate: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiPermissionsinfo: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonPermissionsInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiRolesRole: t.procedure
    .input(
      z.object({
        role: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonRolesMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiRolesRole: t.procedure
    .input(
      z.object({
        role: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        reserved: z.boolean().exactOptional(),
        hidden: z.boolean().exactOptional(),
        description: z.string().exactOptional(),
        cluster_permissions: z.array(z.string()).exactOptional(),
        index_permissions: z.array(SecurityCommonIndexPermissionSchema).exactOptional(),
        tenant_permissions: z.array(SecurityCommonTenantPermissionSchema).exactOptional(),
        static: z.boolean().exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiRolesRole: t.procedure
    .input(
      z.object({
        role: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiRolesRole: t.procedure
    .input(
      z.object({
        role: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      z.object({
        role: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonRoleMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      z.object({
        role: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        hosts: z.array(z.string()).exactOptional(),
        users: z.array(z.string()).exactOptional(),
        reserved: z.boolean().exactOptional(),
        hidden: z.boolean().exactOptional(),
        backend_roles: z.array(z.string()).exactOptional(),
        and_backend_roles: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      z.object({
        role: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      z.object({
        role: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiSecurityconfig: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonSecurityConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiSecurityconfig: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSecurityconfigConfig: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        dynamic: SecurityCommonDynamicOptionsSchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiSslCerts: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonGetCertificatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSslTransportReloadcerts: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSslHttpReloadcerts: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      z.object({
        cluster_name: z.string(),
        show_all: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDistinguishedNamesMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        nodes_dn: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenancyConfig: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonMultiTenancyConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiTenancyConfig: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        default_tenant: z.string().exactOptional(),
        private_tenant_enabled: z.boolean().exactOptional(),
        multitenancy_enabled: z.boolean().exactOptional(),
        sign_in_options: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SecurityCommonMultiTenancyConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenants: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiTenants: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantsMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiUser: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiUserUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiUserUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        password: z.string().exactOptional(),
        hash: z.string().exactOptional(),
        reserved: z.boolean().exactOptional(),
        hidden: z.boolean().exactOptional(),
        backend_roles: z.array(z.string()).exactOptional(),
        attributes: SecurityCommonUserAttributesSchema.exactOptional(),
        description: z.string().exactOptional(),
        opendistro_security_roles: z.array(z.string()).exactOptional(),
        static: z.boolean().exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiUserUsername: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiUserUsernameAuthtoken: t.procedure
    .input(
      z.object({
        username: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiValidate: t.procedure
    .input(
      z.object({
        accept_invalid: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiAllowlist: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAllowlist: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        requests: z
          .record(z.string(), z.array(z.string()))
          .meta({ description: 'An object with APIs as key and array of HTTP methods as values.' })
          .exactOptional(),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiAllowlist: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.array(SecurityCommonPatchOperationSchema),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityAuthinfo: t.procedure
    .input(
      z.object({
        auth_type: z.string().exactOptional(),
        verbose: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAuthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityAuthinfo: t.procedure
    .input(
      z.object({
        auth_type: z.string().exactOptional(),
        verbose: z.boolean().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAuthInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityHealth: t.procedure
    .input(
      z.object({
        mode: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonHealthInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityHealth: t.procedure
    .input(
      z.object({
        mode: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonHealthInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityKibanainfo: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDashboardsInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityKibanainfo: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDashboardsInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityTenantinfo: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityTenantinfo: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSql: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: z.string().meta({ description: 'The SQL query string to execute.' }).exactOptional(),
        filter: z
          .object({})
          .meta({ description: 'The filter to apply to query results.' })
          .exactOptional(),
        fetch_size: z
          .int()
          .meta({ description: 'The number of results to return in each response.' })
          .exactOptional(),
      }),
    )
    .output(SqlCommonQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlExplain: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: z.string().meta({ description: 'The SQL query to explain.' }).exactOptional(),
        filter: z
          .object({})
          .meta({ description: 'The filter to apply when explaining the query.' })
          .exactOptional(),
        fetch_size: z
          .int()
          .meta({ description: 'The number of results to analyze.' })
          .exactOptional(),
      }),
    )
    .output(SqlCommonExplainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlClose: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        cursor: z.string().meta({ description: 'The cursor identifier to close.' }).exactOptional(),
      }),
    )
    .output(SqlCommonSqlCloseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSqlSettings: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.union([SqlCommonSqlSettingsPlainSchema, SqlCommonSqlSettingsSchema]),
      }),
    )
    .output(SqlCommonSqlSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSqlStats: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlStats: t.procedure
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.boolean().default(true).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        start_time: z
          .string()
          .meta({ description: 'When the query execution started.' })
          .exactOptional(),
        end_time: z
          .object({})
          .meta({ description: 'When the query execution ended.' })
          .exactOptional(),
        cluster_name: z
          .object({})
          .meta({ description: 'The name of the cluster executing the query.' })
          .exactOptional(),
        index: z
          .object({})
          .meta({ description: 'The index information for the query.' })
          .exactOptional(),
        query: z.object({}).meta({ description: 'The query information.' }).exactOptional(),
        user: z.object({}).meta({ description: 'The user information.' }).exactOptional(),
        execution_time: z
          .object({})
          .meta({ description: 'The time taken to execute the query.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
