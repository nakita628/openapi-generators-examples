import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_dn: Schema.optionalKey(CommonStringifiedBooleanSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonSSLInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroAsynchronousSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.optionalKey(Schema.String),
          keep_alive: Schema.optionalKey(Schema.String),
          keep_on_completion: Schema.optionalKey(Schema.Boolean),
          wait_for_completion_timeout: Schema.optionalKey(Schema.String),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          aggregations: Schema.optionalKey(
            Schema.Record(Schema.String, CommonAggregationsAggregationContainerSchema).annotate({
              description: 'Defines the aggregations that are run as part of the search request.',
            }),
          ),
          collapse: Schema.optionalKey(CoreSearchFieldCollapseSchema),
          explain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, returns detailed information about score computation as part of a hit.',
            }),
          ),
          ext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Struct({})).annotate({
              description: 'Configuration of search extensions defined by OpenSearch plugins.',
            }),
          ),
          from: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Starting document offset.\nNeeds to be non-negative.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            }),
          ),
          highlight: Schema.optionalKey(CoreSearchHighlightSchema),
          track_total_hits: Schema.optionalKey(CoreSearchTrackHitsSchema),
          indices_boost: Schema.optionalKey(
            Schema.Array(Schema.Record(Schema.String, Schema.Number)).annotate({
              description: 'Boosts the `_score` of documents from specified indexes.',
            }),
          ),
          docvalue_fields: Schema.optionalKey(
            Schema.Array(CommonQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns doc values for field names matching these patterns in the `hits.fields` property of the response.',
            }),
          ),
          min_score: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Minimum `_score` for matching documents.\nDocuments with a lower `_score` are not included in the search results.',
            }),
          ),
          post_filter: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          profile: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `true` to return detailed timing information about the execution of individual components in a search request.\nNOTE: This is a debugging tool and adds significant overhead to search execution.',
            }),
          ),
          query: Schema.optionalKey(CommonQueryDslQueryContainerSchema),
          script_fields: Schema.optionalKey(
            Schema.Record(Schema.String, CommonScriptFieldSchema).annotate({
              description: 'Retrieve a script evaluation (based on different fields) for each hit.',
            }),
          ),
          search_after: Schema.optionalKey(CommonSortResultsSchema),
          size: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The number of hits to return.\nBy default, you cannot page through more than 10,000 hits using the `from` and `size` parameters.\nTo page through more hits, use the `search_after` parameter.',
            }),
          ),
          slice: Schema.optionalKey(CommonSlicedScrollSchema),
          sort: Schema.optionalKey(CommonSortSchema),
          _source: Schema.optionalKey(CoreSearchSourceConfigSchema),
          fields: Schema.optionalKey(
            Schema.Array(CommonQueryDslFieldAndFormatSchema).annotate({
              description:
                'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
            }),
          ),
          suggest: Schema.optionalKey(CoreSearchSuggesterSchema),
          terminate_after: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Maximum number of documents to collect for each shard.\nIf a query reaches this limit, OpenSearch terminates the query early.\nOpenSearch collects documents before sorting.\nUse with caution.\nOpenSearch applies this parameter to each shard handling the request.\nWhen possible, let OpenSearch perform early termination automatically.\nAvoid specifying this parameter for requests that target data streams with backing indexes across multiple data tiers.\nIf set to `0` (default), the query does not terminate early.',
            }),
          ),
          timeout: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the period of time to wait for a response from each shard.\nIf no response is received before the timeout expires, the request fails and returns an error.\nDefaults to no timeout.',
            }),
          ),
          track_scores: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, calculate and return document scores, even if the scores are not used for sorting.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, returns document version as part of a hit.',
            }),
          ),
          seq_no_primary_term: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If `true`, returns sequence number and primary term of the last modification of each hit.',
            }),
          ),
          stored_fields: Schema.optionalKey(CommonFieldsSchema),
          pit: Schema.optionalKey(CoreSearchPointInTimeReferenceSchema),
          stats: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Stats groups to associate with the search.\nEach group maintains a statistics aggregation for its associated searches.\nYou can retrieve these stats using the indexes stats API.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousSearchCommonResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroAsynchronousSearchStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousSearchCommonStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroAsynchronousSearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AsynchronousSearchCommonResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroAsynchronousSearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ acknowledged: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          policy_id: Schema.String.annotate({ description: 'The ID of the policy to add.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmAddIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          policy_id: Schema.String.annotate({ description: 'The ID of the policy to add.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmChangePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          policy_id: Schema.String.annotate({ description: 'The ID of the new policy.' }),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: 'The state to transition to.' }),
          ),
          include: Schema.optionalKey(
            Schema.Array(IsmCommonIncludeStateSchema).annotate({
              description: 'The states to include in the policy change.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmChangePolicyIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          policy_id: Schema.String.annotate({ description: 'The ID of the new policy.' }),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: 'The state to transition to.' }),
          ),
          include: Schema.optionalKey(
            Schema.Array(IsmCommonIncludeStateSchema).annotate({
              description: 'The states to include in the policy change.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonExplainIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonExplainIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmExplainIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonExplainIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmExplainIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonExplainIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonGetPoliciesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroIsmPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          policyID: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          policy: Schema.optionalKey(IsmCommonPolicySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonPutPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonPolicyWithMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          policy: Schema.optionalKey(IsmCommonPolicySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonPutPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headOpendistroIsmPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRemoveIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          state: Schema.String.annotate({ description: 'The state to retry.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroIsmRetryIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          state: Schema.String.annotate({ description: 'The state to retry.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonChangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnStatsStat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stat: Schema.Union([
            KnnCommonKnnStatNameSchema,
            Schema.Array(KnnCommonKnnStatNameSchema).annotate({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
          ]),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KnnCommonStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnWarmupIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Array(Schema.String).annotate({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonShardsOperationResponseBaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroKnnNodeIdStatsStat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: Schema.Array(Schema.String).annotate({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
          stat: Schema.Union([
            KnnCommonKnnStatNameSchema,
            Schema.Array(KnnCommonKnnStatNameSchema).annotate({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
          ]),
          timeout: Schema.optionalKey(CommonDurationSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KnnCommonStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPpl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'The SQL query string to execute.' }),
          ),
          filter: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The filter to apply to query results.' }),
          ),
          fetch_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results to return in each response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlCommonQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPplExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'The SQL query to explain.' }),
          ),
          filter: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The filter to apply when explaining the query.',
            }),
          ),
          fetch_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results to analyze.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlCommonExplainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroPplStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroPplStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          start_time: Schema.optionalKey(
            Schema.String.annotate({ description: 'When the query execution started.' }),
          ),
          end_time: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'When the query execution ended.' }),
          ),
          cluster_name: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The name of the cluster executing the query.',
            }),
          ),
          index: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The index information for the query.' }),
          ),
          query: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The query information.' }),
          ),
          user: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The user information.' }),
          ),
          execution_time: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The time taken to execute the query.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRefreshSearchAnalyzersIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: CommonIndexNameSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IsmCommonRefreshSearchAnalyzersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroRollupJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RollupsCommonRollupEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroRollupJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          if_primary_term: Schema.optionalKey(Schema.Number),
          if_seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          _id: Schema.optionalKey(CommonIdSchema),
          _seq_no: Schema.optionalKey(CommonSequenceNumberSchema),
          _primary_term: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The primary term of the document.' }),
          ),
          _version: Schema.optionalKey(CommonVersionNumberSchema),
          rollup: Schema.optionalKey(RollupsCommonRollupSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RollupsCommonRollupEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroRollupJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonWriteResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroRollupJobsIdExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RollupsCommonExplainEntitiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRollupJobsIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroRollupJobsIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: CommonIdSchema,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommonAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonAccountDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          current_password: Schema.String.annotate({ description: 'The current password.' }),
          password: Schema.String.annotate({ description: 'The new password to set.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_group: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonActionGroupsMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_group: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          reserved: Schema.optionalKey(Schema.Boolean),
          hidden: Schema.optionalKey(Schema.Boolean),
          allowed_actions: Schema.optionalKey(Schema.Array(Schema.String)),
          type: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          static: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_group: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiActiongroupsActionGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_group: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAuditConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          compliance: Schema.optionalKey(SecurityCommonComplianceConfigSchema),
          enabled: Schema.optionalKey(Schema.Boolean),
          audit: Schema.optionalKey(SecurityCommonAuditLogsConfigSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiAuthtoken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiCache: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiCache: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiCache: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiCache: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonUsersMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          password: Schema.optionalKey(Schema.String),
          hash: Schema.optionalKey(Schema.String),
          reserved: Schema.optionalKey(Schema.Boolean),
          hidden: Schema.optionalKey(Schema.Boolean),
          backend_roles: Schema.optionalKey(Schema.Array(Schema.String)),
          attributes: Schema.optionalKey(SecurityCommonUserAttributesSchema),
          description: Schema.optionalKey(Schema.String),
          opendistro_security_roles: Schema.optionalKey(Schema.Array(Schema.String)),
          static: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiInternalusersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiInternalusersUsernameAuthtoken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiMigrate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiPermissionsinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonPermissionsInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiRolesRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonRolesMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiRolesRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          reserved: Schema.optionalKey(Schema.Boolean),
          hidden: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(Schema.String),
          cluster_permissions: Schema.optionalKey(Schema.Array(Schema.String)),
          index_permissions: Schema.optionalKey(Schema.Array(SecurityCommonIndexPermissionSchema)),
          tenant_permissions: Schema.optionalKey(
            Schema.Array(SecurityCommonTenantPermissionSchema),
          ),
          static: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiRolesRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiRolesRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonRoleMappingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          hosts: Schema.optionalKey(Schema.Array(Schema.String)),
          users: Schema.optionalKey(Schema.Array(Schema.String)),
          reserved: Schema.optionalKey(Schema.Boolean),
          hidden: Schema.optionalKey(Schema.Boolean),
          backend_roles: Schema.optionalKey(Schema.Array(Schema.String)),
          and_backend_roles: Schema.optionalKey(Schema.Array(Schema.String)),
          description: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiRolesmappingRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiSecurityconfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonSecurityConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiSecurityconfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSecurityconfigConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          dynamic: Schema.optionalKey(SecurityCommonDynamicOptionsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiSslCerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonGetCertificatesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSslTransportReloadcerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiSslHttpReloadcerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_name: Schema.String,
          show_all: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonDistinguishedNamesMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_name: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          nodes_dn: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_name: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiNodesdnClusterName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cluster_name: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenancyConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonMultiTenancyConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiTenancyConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          default_tenant: Schema.optionalKey(Schema.String),
          private_tenant_enabled: Schema.optionalKey(Schema.Boolean),
          multitenancy_enabled: Schema.optionalKey(Schema.Boolean),
          sign_in_options: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonMultiTenancyConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonTenantsMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiTenants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonTenantsMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          description: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiTenantsTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonUsersMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiUserUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonUsersMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiUserUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          password: Schema.optionalKey(Schema.String),
          hash: Schema.optionalKey(Schema.String),
          reserved: Schema.optionalKey(Schema.Boolean),
          hidden: Schema.optionalKey(Schema.Boolean),
          backend_roles: Schema.optionalKey(Schema.Array(Schema.String)),
          attributes: Schema.optionalKey(SecurityCommonUserAttributesSchema),
          description: Schema.optionalKey(Schema.String),
          opendistro_security_roles: Schema.optionalKey(Schema.Array(Schema.String)),
          static: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOpendistroSecurityApiUserUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityApiUserUsernameAuthtoken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept_invalid: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonOkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityApiAllowlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonAllowListConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSecurityApiAllowlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          enabled: Schema.optionalKey(Schema.Boolean),
          requests: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              description: 'An object with APIs as key and array of HTTP methods as values.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonAllowListConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOpendistroSecurityApiAllowlist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Array(SecurityCommonPatchOperationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonAllowListConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityAuthinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_type: Schema.optionalKey(Schema.String),
          verbose: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonAuthInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityAuthinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_type: Schema.optionalKey(Schema.String),
          verbose: Schema.optionalKey(Schema.Boolean),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonAuthInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(Schema.String),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonHealthInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(Schema.String),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonHealthInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityKibanainfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonDashboardsInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityKibanainfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonDashboardsInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSecurityTenantinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonTenantInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSecurityTenantinfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SecurityCommonTenantInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSql: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'The SQL query string to execute.' }),
          ),
          filter: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The filter to apply to query results.' }),
          ),
          fetch_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results to return in each response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlCommonQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlExplain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          query: Schema.optionalKey(
            Schema.String.annotate({ description: 'The SQL query to explain.' }),
          ),
          filter: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The filter to apply when explaining the query.',
            }),
          ),
          fetch_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of results to analyze.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlCommonExplainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlClose: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The cursor identifier to close.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlCommonSqlCloseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOpendistroSqlSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          body: Schema.Union([SqlCommonSqlSettingsPlainSchema, SqlCommonSqlSettingsSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SqlCommonSqlSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOpendistroSqlStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOpendistroSqlStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.String),
          sanitize: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          human: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          error_trace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          source: Schema.optionalKey(Schema.String),
          filter_path: Schema.optionalKey(CommonStringOrStringArraySchema),
          start_time: Schema.optionalKey(
            Schema.String.annotate({ description: 'When the query execution started.' }),
          ),
          end_time: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'When the query execution ended.' }),
          ),
          cluster_name: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The name of the cluster executing the query.',
            }),
          ),
          index: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The index information for the query.' }),
          ),
          query: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The query information.' }),
          ),
          user: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The user information.' }),
          ),
          execution_time: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The time taken to execute the query.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
