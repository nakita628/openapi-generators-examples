import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AsynchronousSearchCommonResponseBodySchema,
  AsynchronousSearchCommonStatsResponseSchema,
  CommonAcknowledgedResponseBaseSchema,
  CommonAggregationsAggregationContainerSchema,
  CommonDurationSchema,
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonIdSchema,
  CommonIndexAliasSchema,
  CommonIndexNameSchema,
  CommonNameSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonScriptFieldSchema,
  CommonSearchTypeSchema,
  CommonSequenceNumberSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonSlicedScrollSchema,
  CommonSortOrderSchema,
  CommonSortResultsSchema,
  CommonSortSchema,
  CommonStringOrStringArraySchema,
  CommonSuggestModeSchema,
  CommonVersionNumberSchema,
  CommonVersionStringSchema,
  CommonWriteResponseBaseSchema,
  CoreBulkBulkResponseSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchSearchResultJsonValueSchema,
  CoreSearchSearchResultSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  FlowFrameworkCommonAllSchema,
  FlowFrameworkCommonAllowDeleteSchema,
  FlowFrameworkCommonFlowFrameworkGetResponseSchema,
  FlowFrameworkCommonProvisionSchema,
  FlowFrameworkCommonReprovisionSchema,
  FlowFrameworkCommonUpdateFieldsSchema,
  FlowFrameworkCommonUseCaseSchema,
  FlowFrameworkCommonUserProvidedSubstitutionExpressionsSchema,
  FlowFrameworkCommonValidationSchema,
  FlowFrameworkCommonVersionSchema,
  FlowFrameworkCommonWorkFlowStatusDefaultResponseSchema,
  FlowFrameworkCommonWorkFlowStatusFullResponseSchema,
  FlowFrameworkCommonWorkflowIDResponseSchema,
  FlowFrameworkCommonWorkflowIDSchema,
  FlowFrameworkCommonWorkflowSearchResponseSchema,
  FlowFrameworkCommonWorkflowSearchStateResponseSchema,
  FlowFrameworkCommonWorkflowStepNameSchema,
  FlowFrameworkCommonWorkflowStepsSchema,
  GeospatialCommonGeoJSONDataSchema,
  GeospatialCommonGeoSpatialGeojsonUploadResponseSchema,
  GeospatialCommonGeoSpatialUploadStatsSchema,
  GeospatialCommonGeospatialFieldTypeSchema,
  GeospatialCommonGetDataSourceResponseSchema,
  IsmCommonChangeResponseSchema,
  IsmCommonExplainIndexResponseSchema,
  IsmCommonGetPoliciesResponseSchema,
  IsmCommonIncludeStateSchema,
  IsmCommonPolicySchema,
  IsmCommonPolicyWithMetadataSchema,
  IsmCommonPutPolicyResponseSchema,
  IsmCommonRefreshSearchAnalyzersResponseSchema,
  KnnCommonDeletedModelSchema,
  KnnCommonKnnMethodSchema,
  KnnCommonKnnStatNameSchema,
  KnnCommonStatsSchema,
  LtrCommonLtrStatNameSchema,
  LtrCommonStatsSchema,
  MlCommonActionSchema,
  MlCommonAdditionalInfoSchema,
  MlCommonAggregationSchema,
  MlCommonClientConfigSchema,
  MlCommonConnectorProtocolSchema,
  MlCommonCredentialSchema,
  MlCommonDeleteAgenticMemoryResponseSchema,
  MlCommonExecuteAlgorithmResponseSchema,
  MlCommonExecuteToolResponseSchema,
  MlCommonFunctionNameSchema,
  MlCommonGetAgentResponseSchema,
  MlCommonGetAgenticMemoryResponseSchema,
  MlCommonGetConnectorResponseSchema,
  MlCommonGetMemoryContainerResponseSchema,
  MlCommonGetProfileResponseSchema,
  MlCommonGetStatsResponseSchema,
  MlCommonGuardrailsSchema,
  MlCommonInputQuerySchema,
  MlCommonLLMSchema,
  MlCommonLocalSampleCalculatorOperationSchema,
  MlCommonMemoryContainerConfigurationSchema,
  MlCommonMemorySchema,
  MlCommonMemoryTypeSchema,
  MlCommonMessageSchema,
  MlCommonMetadataSchema,
  MlCommonMlStatNameSchema,
  MlCommonMlTaskTypeSchema,
  MlCommonModelConfigSchema,
  MlCommonModelFormatSchema,
  MlCommonModelGroupAccessModeSchema,
  MlCommonModelGroupRegistrationSchema,
  MlCommonModelGroupSchema,
  MlCommonModelSchema,
  MlCommonNamespaceSchema,
  MlCommonParametersSchema,
  MlCommonPredictModelResponseSchema,
  MlCommonPredictResponseSchema,
  MlCommonPredictionResultSchema,
  MlCommonRateLimiterSchema,
  MlCommonSearchResponseSchema,
  MlCommonStatusSchema,
  MlCommonTaskSchema,
  MlCommonToolItemsSchema,
  MlCommonToolNameSchema,
  MlCommonToolSchema,
  MlCommonTrainParametersSchema,
  MlCommonTrainPredictResponseSchema,
  MlCommonTrainResponseSchema,
  MlCommonUndeployModelResponseSchema,
  MlCommonUnloadModelResponseSchema,
  MlCommonUpdateModelGroupResponseSchema,
  NeuralCommonNeuralStatNameSchema,
  NeuralCommonNeuralStatsSchema,
  NodesCommonNodesResponseBaseSchema,
  NotificationsCommonDeleteConfigsResponseSchema,
  NotificationsCommonEventSourceSchema,
  NotificationsCommonEventStatusSchema,
  NotificationsCommonGetConfigsResponseSchema,
  NotificationsCommonNotificationChannelSchema,
  NotificationsCommonNotificationConfigTypeSchema,
  NotificationsCommonNotificationsConfigItemSchema,
  NotificationsCommonNotificationsPluginFeaturesMapSchema,
  NotificationsCommonTotalHitRelationSchema,
  ObservabilityCommonObservabilityObjectListSchema,
  ObservabilityCommonOperationalPanelSchema,
  ObservabilityCommonSavedQuerySchema,
  ObservabilityCommonSavedVisualizationSchema,
  QueryCommonDataSourceConfigurationSchema,
  QueryCommonDataSourceListSchema,
  QueryCommonDataSourceRetrieveSchema,
  ReplicationCommonAutoFollowStatusSchema,
  ReplicationCommonFollowerStatusSchema,
  ReplicationCommonLeaderStatusSchema,
  ReplicationCommonSettingsBodySchema,
  ReplicationCommonStatusSchema,
  ReplicationCommonUseRolesSchema,
  RollupsCommonExplainEntitiesSchema,
  RollupsCommonRollupEntitySchema,
  RollupsCommonRollupSchema,
  SearchRelevanceCommonPostQuerySetsResponseSchema,
  SearchRelevanceCommonPostScheduledExperimentsResponseSchema,
  SearchRelevanceCommonPutExperimentResponseSchema,
  SearchRelevanceCommonPutHybridOptimizerExperimentRequestSchema,
  SearchRelevanceCommonPutImportJudgmentsRequestSchema,
  SearchRelevanceCommonPutJudgmentsResponseSchema,
  SearchRelevanceCommonPutLLMJudgmentsRequestSchema,
  SearchRelevanceCommonPutPairwiseExperimentRequestSchema,
  SearchRelevanceCommonPutPointwiseExperimentRequestSchema,
  SearchRelevanceCommonPutQuerySetsResponseSchema,
  SearchRelevanceCommonPutSearchConfigurationResponseSchema,
  SearchRelevanceCommonPutUBIJudgmentsRequestSchema,
  SecurityAnalyticsAlertsAlertSeverityLevelSchema,
  SecurityAnalyticsAlertsAlertStateSchema,
  SecurityAnalyticsAlertsGetAlertsResponseSchema,
  SecurityAnalyticsFindingsDetectionTypeSchema,
  SecurityAnalyticsFindingsGetFindingsResponseSchema,
  SecurityAnalyticsFindingsRuleSeveritySchema,
  SecurityAnalyticsFindingsSearchFindingCorrelationsResponseSchema,
  SecurityCommonAccountDetailsSchema,
  SecurityCommonActionGroupsMapSchema,
  SecurityCommonAllowListConfigSchema,
  SecurityCommonAuditConfigWithReadOnlySchema,
  SecurityCommonAuditLogsConfigSchema,
  SecurityCommonAuthInfoSchema,
  SecurityCommonComplianceConfigSchema,
  SecurityCommonDashboardsInfoSchema,
  SecurityCommonDistinguishedNamesMapSchema,
  SecurityCommonDynamicOptionsSchema,
  SecurityCommonGenerateOBOTokenSchema,
  SecurityCommonGetCertificatesNewSchema,
  SecurityCommonGetCertificatesSchema,
  SecurityCommonHealthInfoSchema,
  SecurityCommonIndexPermissionSchema,
  SecurityCommonMultiTenancyConfigSchema,
  SecurityCommonOkSchema,
  SecurityCommonPatchOperationSchema,
  SecurityCommonPermissionsInfoSchema,
  SecurityCommonRoleMappingsSchema,
  SecurityCommonRolesMapSchema,
  SecurityCommonSecurityConfigSchema,
  SecurityCommonTenantInfoSchema,
  SecurityCommonTenantPermissionSchema,
  SecurityCommonTenantsMapSchema,
  SecurityCommonUpgradeCheckSchema,
  SecurityCommonUpgradePerformSchema,
  SecurityCommonUserAttributesSchema,
  SecurityCommonUsersMapSchema,
  SecurityCommonWhoAmISchema,
  SmCommonCreationConfigSchema,
  SmCommonDeletionConfigSchema,
  SmCommonGetPoliciesResponseSchema,
  SmCommonNotificationConfigSchema,
  SmCommonPolicyExplanationSchema,
  SmCommonPolicyResponseSchema,
  SmCommonSnapshotConfigSchema,
  SqlCommonExplainResponseSchema,
  SqlCommonQueryResponseSchema,
  SqlCommonSqlCloseResponseSchema,
  SqlCommonSqlSettingsPlainSchema,
  SqlCommonSqlSettingsResponseSchema,
  SqlCommonSqlSettingsSchema,
  TransformsCommonExplainResponseSchema,
  TransformsCommonPreviewSchema,
  TransformsCommonTransformResponseSchema,
  TransformsCommonTransformSchema,
  TransformsCommonTransformsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  postPluginsAsynchronousSearch: t.procedure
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
  getPluginsAsynchronousSearchId: t.procedure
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
  deletePluginsAsynchronousSearchId: t.procedure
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
  getPluginsAsynchronousSearchStats: t.procedure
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
  postPluginsFlowFrameworkWorkflow: t.procedure
    .input(
      v.object({
        provision: v.optional(FlowFrameworkCommonProvisionSchema),
        reprovision: v.optional(FlowFrameworkCommonReprovisionSchema),
        update_fields: v.optional(FlowFrameworkCommonUpdateFieldsSchema),
        use_case: v.optional(FlowFrameworkCommonUseCaseSchema),
        validation: v.optional(FlowFrameworkCommonValidationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.pipe(v.string(), v.description('The name of the workflow.')),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the workflow.')),
        ),
        version: v.optional(FlowFrameworkCommonVersionSchema),
        workflows: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'A map of workflows. Presently, only the provision key is supported. The value for the workflow key is a key-value map that includes fields for `user_params` and lists of nodes and edges.',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ workflow_id: v.pipe(v.string(), v.description('The ID of the workflow.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(
          v.pipe(
            CommonQueryDslQueryContainerSchema,
            v.description('The query used to search for workflows.'),
          ),
        ),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsFlowFrameworkWorkflowSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(
          v.pipe(
            CommonQueryDslQueryContainerSchema,
            v.description('The query used to search for workflows.'),
          ),
        ),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowSteps: t.procedure
    .input(
      v.object({
        workflow_step: v.optional(
          v.pipe(
            FlowFrameworkCommonWorkflowStepNameSchema,
            v.description('The name of the step to retrieve.'),
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(FlowFrameworkCommonWorkflowStepsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowWorkflowId: t.procedure
    .input(
      v.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(FlowFrameworkCommonFlowFrameworkGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsFlowFrameworkWorkflowWorkflowId: t.procedure
    .input(
      v.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        provision: v.optional(FlowFrameworkCommonProvisionSchema),
        reprovision: v.optional(FlowFrameworkCommonReprovisionSchema),
        update_fields: v.optional(FlowFrameworkCommonUpdateFieldsSchema),
        use_case: v.optional(FlowFrameworkCommonUseCaseSchema),
        validation: v.optional(FlowFrameworkCommonValidationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(v.pipe(v.string(), v.description('The name of the workflow.'))),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the workflow.')),
        ),
        workflows: v.optional(v.object({})),
        version: v.optional(FlowFrameworkCommonVersionSchema),
      }),
    )
    .output(
      v.object({
        workflow_id: v.pipe(
          v.string(),
          v.description('The ID of the workflow to be updated. Required for the PUT method.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsFlowFrameworkWorkflowWorkflowId: t.procedure
    .input(
      v.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        clear_status: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to delete the workflow state without deprovisioning resources. OpenSearch deletes the workflow state only if the provisioning status is not `IN_PROGRESS`. .',
          ),
        ),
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
  postPluginsFlowFrameworkWorkflowWorkflowIdDeprovision: t.procedure
    .input(
      v.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        allow_delete: v.optional(FlowFrameworkCommonAllowDeleteSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(FlowFrameworkCommonWorkflowIDResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsFlowFrameworkWorkflowWorkflowIdProvision: t.procedure
    .input(
      v.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: FlowFrameworkCommonUserProvidedSubstitutionExpressionsSchema,
      }),
    )
    .output(FlowFrameworkCommonWorkflowIDResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowWorkflowIdStatus: t.procedure
    .input(
      v.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        all: v.optional(FlowFrameworkCommonAllSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.union([
        FlowFrameworkCommonWorkFlowStatusFullResponseSchema,
        FlowFrameworkCommonWorkFlowStatusDefaultResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowStateSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(
          v.pipe(
            CommonQueryDslQueryContainerSchema,
            v.description('The query used to search for workflows.'),
          ),
        ),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsFlowFrameworkWorkflowStateSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(
          v.pipe(
            CommonQueryDslQueryContainerSchema,
            v.description('The query used to search for workflows.'),
          ),
        ),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsIsmAdd: t.procedure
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
  postPluginsIsmAddIndex: t.procedure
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
  postPluginsIsmChangePolicy: t.procedure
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
  postPluginsIsmChangePolicyIndex: t.procedure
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
  getPluginsIsmExplain: t.procedure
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
  postPluginsIsmExplain: t.procedure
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
  getPluginsIsmExplainIndex: t.procedure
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
  postPluginsIsmExplainIndex: t.procedure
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
  getPluginsIsmPolicies: t.procedure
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
  putPluginsIsmPolicies: t.procedure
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
  getPluginsIsmPoliciesPolicyId: t.procedure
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
  putPluginsIsmPoliciesPolicyId: t.procedure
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
  deletePluginsIsmPoliciesPolicyId: t.procedure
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
  headPluginsIsmPoliciesPolicyId: t.procedure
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
  postPluginsIsmRemove: t.procedure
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
  postPluginsIsmRemoveIndex: t.procedure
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
  postPluginsIsmRetry: t.procedure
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
  postPluginsIsmRetryIndex: t.procedure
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
  getPluginsKnnNodeIdStats: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.array(v.string()),
          v.description(
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          ),
        ),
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
  getPluginsKnnNodeIdStatsStat: t.procedure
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
  getPluginsKnnModelsSearch: t.procedure
    .input(
      v.object({
        _source: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Set to `true` or `false` to return the `_source` field or not, or a list of fields to return.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of fields to exclude from the returned `_source` field.'),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of fields to extract and return from the `_source` field.'),
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            ),
          ),
        ),
        allow_partial_search_results: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Indicate if an error should be returned if there is a partial search failure or timeout.',
          ),
        ),
        analyze_wildcard: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Specify whether wildcard and prefix queries should be analyzed.'),
        ),
        analyzer: v.optional(
          v.pipe(v.string(), v.description('The analyzer to use for the query string.')),
        ),
        batched_reduce_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            512,
          ),
          v.description(
            'The number of shard results that should be reduced at once on the coordinating node. This value should be used as a protection mechanism to reduce the memory overhead per search request if the potential number of shards in the request can be large.',
          ),
        ),
        ccs_minimize_roundtrips: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Indicates whether network round-trips should be minimized as part of cross-cluster search requests execution.',
          ),
        ),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The field to use as default where no field prefix is given in the query string.',
            ),
          ),
        ),
        docvalue_fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of fields to return as the docvalue representation of a field for each hit.',
            ),
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether to return detailed information about score computation as part of a hit.',
            ),
          ),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description('Starting offset.'),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete, expanded or aliased indexes should be ignored when throttled.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            ),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether format-based query failures (such as providing text to a numeric field) should be ignored.',
            ),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            5,
          ),
          v.description(
            'The number of concurrent shard requests per node this search executes concurrently. This value should be used to limit the impact of the search on the cluster in order to limit the number of concurrent shard requests.',
          ),
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Threshold that enforces a pre-filter round-trip to prefilter search shards based on query rewriting if the number of shards the search request expands to exceeds the threshold. This filter round-trip can limit the number of shards significantly if for instance a shard can not match any documents based on its rewrite method, that is if date filters are mandatory to match but the shard bounds and the query are disjoint.',
            ),
          ),
        ),
        preference: v.pipe(
          v.optional(v.string(), 'random'),
          v.description('Specify the node or shard the operation should be performed on.'),
        ),
        q: v.optional(
          v.pipe(v.string(), v.description('Query in the Lucene query string syntax.')),
        ),
        request_cache: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify if request cache should be used for this request or not, defaults to index level setting.',
            ),
          ),
        ),
        rest_total_hits_as_int: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether `hits.total` should be rendered as an integer or an object in the rest search response.',
          ),
        ),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_type: v.optional(CommonSearchTypeSchema),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether to return sequence number and primary term of the last modification of each hit.',
            ),
          ),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.description('Number of hits to return.'),
        ),
        sort: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of <field>:<direction> pairs.'),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("Specific 'tag' of the request for logging and statistical purposes."),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of stored fields to return.'),
          ),
        ),
        suggest_field: v.optional(
          v.pipe(v.string(), v.description('Specify which field to use for suggestions.')),
        ),
        suggest_mode: v.optional(CommonSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('How many suggestions to return in response.'),
          ),
        ),
        suggest_text: v.optional(
          v.pipe(
            v.string(),
            v.description('The source text for which the suggestions should be returned.'),
          ),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of documents to collect for each shard, upon reaching which the query execution will terminate early.',
            ),
          ),
        ),
        timeout: v.optional(CommonDurationSchema),
        track_scores: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to calculate and return scores even if they are not used for sorting.',
            ),
          ),
        ),
        track_total_hits: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicate if the number of documents that match the query should be tracked.',
            ),
          ),
        ),
        typed_keys: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether aggregation and suggester names should be prefixed by their respective types in the response.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to return document version as part of a hit.'),
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.object({}),
      }),
    )
    .output(v.intersect([CoreSearchSearchResultJsonValueSchema, v.partial(v.object({}))]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsKnnModelsSearch: t.procedure
    .input(
      v.object({
        _source: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Set to `true` or `false` to return the `_source` field or not, or a list of fields to return.',
            ),
          ),
        ),
        _source_excludes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of fields to exclude from the returned `_source` field.'),
          ),
        ),
        _source_includes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of fields to extract and return from the `_source` field.'),
          ),
        ),
        allow_no_indices: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
            ),
          ),
        ),
        allow_partial_search_results: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Indicate if an error should be returned if there is a partial search failure or timeout.',
          ),
        ),
        analyze_wildcard: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Specify whether wildcard and prefix queries should be analyzed.'),
        ),
        analyzer: v.optional(
          v.pipe(v.string(), v.description('The analyzer to use for the query string.')),
        ),
        batched_reduce_size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            512,
          ),
          v.description(
            'The number of shard results that should be reduced at once on the coordinating node. This value should be used as a protection mechanism to reduce the memory overhead per search request if the potential number of shards in the request can be large.',
          ),
        ),
        ccs_minimize_roundtrips: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Indicates whether network round-trips should be minimized as part of cross-cluster search requests execution.',
          ),
        ),
        default_operator: v.optional(CommonQueryDslOperatorSchema),
        df: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The field to use as default where no field prefix is given in the query string.',
            ),
          ),
        ),
        docvalue_fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A comma-separated list of fields to return as the docvalue representation of a field for each hit.',
            ),
          ),
        ),
        expand_wildcards: v.optional(CommonExpandWildcardsSchema),
        explain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether to return detailed information about score computation as part of a hit.',
            ),
          ),
        ),
        from: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          v.description('Starting offset.'),
        ),
        ignore_throttled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete, expanded or aliased indexes should be ignored when throttled.',
            ),
          ),
        ),
        ignore_unavailable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
            ),
          ),
        ),
        lenient: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether format-based query failures (such as providing text to a numeric field) should be ignored.',
            ),
          ),
        ),
        max_concurrent_shard_requests: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            5,
          ),
          v.description(
            'The number of concurrent shard requests per node this search executes concurrently. This value should be used to limit the impact of the search on the cluster in order to limit the number of concurrent shard requests.',
          ),
        ),
        pre_filter_shard_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Threshold that enforces a pre-filter round-trip to prefilter search shards based on query rewriting if the number of shards the search request expands to exceeds the threshold. This filter round-trip can limit the number of shards significantly if for instance a shard can not match any documents based on its rewrite method, that is if date filters are mandatory to match but the shard bounds and the query are disjoint.',
            ),
          ),
        ),
        preference: v.pipe(
          v.optional(v.string(), 'random'),
          v.description('Specify the node or shard the operation should be performed on.'),
        ),
        q: v.optional(
          v.pipe(v.string(), v.description('Query in the Lucene query string syntax.')),
        ),
        request_cache: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify if request cache should be used for this request or not, defaults to index level setting.',
            ),
          ),
        ),
        rest_total_hits_as_int: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether `hits.total` should be rendered as an integer or an object in the rest search response.',
          ),
        ),
        routing: v.optional(CommonStringOrStringArraySchema),
        scroll: v.optional(CommonDurationSchema),
        search_type: v.optional(CommonSearchTypeSchema),
        seq_no_primary_term: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether to return sequence number and primary term of the last modification of each hit.',
            ),
          ),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            10,
          ),
          v.description('Number of hits to return.'),
        ),
        sort: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of <field>:<direction> pairs.'),
          ),
        ),
        stats: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("Specific 'tag' of the request for logging and statistical purposes."),
          ),
        ),
        stored_fields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A comma-separated list of stored fields to return.'),
          ),
        ),
        suggest_field: v.optional(
          v.pipe(v.string(), v.description('Specify which field to use for suggestions.')),
        ),
        suggest_mode: v.optional(CommonSuggestModeSchema),
        suggest_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('How many suggestions to return in response.'),
          ),
        ),
        suggest_text: v.optional(
          v.pipe(
            v.string(),
            v.description('The source text for which the suggestions should be returned.'),
          ),
        ),
        terminate_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of documents to collect for each shard, upon reaching which the query execution will terminate early.',
            ),
          ),
        ),
        timeout: v.optional(CommonDurationSchema),
        track_scores: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to calculate and return scores even if they are not used for sorting.',
            ),
          ),
        ),
        track_total_hits: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicate if the number of documents that match the query should be tracked.',
            ),
          ),
        ),
        typed_keys: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Specify whether aggregation and suggester names should be prefixed by their respective types in the response.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to return document version as part of a hit.'),
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.object({}),
      }),
    )
    .output(v.intersect([CoreSearchSearchResultJsonValueSchema, v.partial(v.object({}))]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsKnnModelsTrain: t.procedure
    .input(
      v.object({
        preference: v.optional(
          v.pipe(v.string(), v.description('Preferred node to execute training.')),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        training_index: v.string(),
        training_field: v.string(),
        dimension: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        max_training_vector_count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        search_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        description: v.optional(v.string()),
        mode: v.optional(v.string()),
        compression_level: v.optional(v.string()),
        method: v.optional(KnnCommonKnnMethodSchema),
        spaceType: v.optional(v.string()),
      }),
    )
    .output(v.object({ model_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsKnnModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.pipe(v.string(), v.description('The id of the model.')),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsKnnModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.pipe(v.string(), v.description('The id of the model.')),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(KnnCommonDeletedModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsKnnModelsModelIdTrain: t.procedure
    .input(
      v.object({
        model_id: v.pipe(v.string(), v.description('The id of the model.')),
        preference: v.optional(
          v.pipe(v.string(), v.description('Preferred node to execute training.')),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        training_index: v.string(),
        training_field: v.string(),
        dimension: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        max_training_vector_count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        search_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        description: v.optional(v.string()),
        mode: v.optional(v.string()),
        compression_level: v.optional(v.string()),
        method: v.optional(KnnCommonKnnMethodSchema),
        spaceType: v.optional(v.string()),
      }),
    )
    .output(v.object({ model_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsKnnStats: t.procedure
    .input(
      v.object({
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
  getPluginsKnnStatsStat: t.procedure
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
  getPluginsKnnWarmupIndex: t.procedure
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
  getPluginsLtrNodeIdStats: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.array(v.string()),
          v.description(
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          ),
        ),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsLtrNodeIdStatsStat: t.procedure
    .input(
      v.object({
        node_id: v.pipe(
          v.array(v.string()),
          v.description(
            "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          ),
        ),
        stat: v.union([
          LtrCommonLtrStatNameSchema,
          v.pipe(
            v.array(LtrCommonLtrStatNameSchema),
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
    .output(LtrCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsLtrStats: t.procedure
    .input(
      v.object({
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(LtrCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsLtrStatsStat: t.procedure
    .input(
      v.object({
        stat: v.union([
          LtrCommonLtrStatNameSchema,
          v.pipe(
            v.array(LtrCommonLtrStatNameSchema),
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
    .output(LtrCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlExecuteAlgorithmName: t.procedure
    .input(
      v.object({
        algorithm_name: MlCommonFunctionNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        operation: v.optional(
          v.pipe(
            MlCommonLocalSampleCalculatorOperationSchema,
            v.description('The calculator operation.'),
          ),
        ),
        input_data: v.optional(v.pipe(v.array(v.number()), v.description('The input data.'))),
        index_name: v.optional(v.pipe(v.string(), v.description('The index name.'))),
        attribute_field_names: v.optional(
          v.pipe(v.array(v.string()), v.description('The attribute field names')),
        ),
        aggregations: v.optional(v.array(MlCommonAggregationSchema)),
        time_field_name: v.optional(v.pipe(v.string(), v.description('The time field name.'))),
        start_time: v.optional(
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
            v.description('The start time.'),
          ),
        ),
        end_time: v.optional(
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
            v.description('The end time.'),
          ),
        ),
        min_time_interval: v.optional(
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
            v.description('The minimum time interval.'),
          ),
        ),
        num_outputs: v.optional(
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
            v.description('The number of outputs.'),
          ),
        ),
        metrics: v.optional(
          v.pipe(v.array(v.array(v.number())), v.description('The metrics input.')),
        ),
      }),
    )
    .output(MlCommonExecuteAlgorithmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlPredictAlgorithmNameModelId: t.procedure
    .input(
      v.object({
        algorithm_name: v.string(),
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        input_query: v.optional(MlCommonInputQuerySchema),
        input_index: v.optional(v.pipe(v.array(v.string()), v.description('The input index.'))),
        text_docs: v.optional(v.pipe(v.array(v.string()), v.description('The text documents.'))),
        return_number: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return bytes in model output.')),
        ),
        target_response: v.optional(
          v.pipe(v.array(v.string()), v.description('The target response.')),
        ),
      }),
    )
    .output(MlCommonPredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlTrainPredictAlgorithmName: t.procedure
    .input(
      v.object({
        algorithm_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        parameters: v.optional(MlCommonTrainParametersSchema),
        input_query: v.optional(MlCommonInputQuerySchema),
        input_index: v.optional(v.pipe(v.array(v.string()), v.description('The input index.'))),
        input_data: v.optional(MlCommonPredictionResultSchema),
      }),
    )
    .output(MlCommonTrainPredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlTrainAlgorithmName: t.procedure
    .input(
      v.object({
        algorithm_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        parameters: v.optional(MlCommonTrainParametersSchema),
        input_query: v.optional(MlCommonInputQuerySchema),
        input_index: v.optional(v.pipe(v.array(v.string()), v.description('The input index.'))),
      }),
    )
    .output(MlCommonTrainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlNodeIdStats: t.procedure
    .input(
      v.object({
        node_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonGetStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlNodeIdStatsStat: t.procedure
    .input(
      v.object({
        node_id: v.string(),
        stat: v.union([MlCommonMlStatNameSchema, v.array(MlCommonMlStatNameSchema)]),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonGetStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlAgentsRegister: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.string(),
        type: v.string(),
        description: v.optional(v.string()),
        tools: v.optional(v.array(MlCommonToolItemsSchema)),
        parameters: v.optional(MlCommonParametersSchema),
        app_type: v.optional(v.string()),
        memory: v.optional(MlCommonMemorySchema),
        llm: v.optional(MlCommonLLMSchema),
      }),
    )
    .output(v.partial(v.object({ agent_id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlAgentsSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of agents to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlAgentsSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of agents to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonGetAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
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
  postPluginsMlAgentsAgentIdExecute: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        parameters: MlCommonParametersSchema,
        'parameters.verbose': v.optional(
          v.pipe(v.boolean(), v.description('Whether to provide verbose output.')),
        ),
      }),
    )
    .output(MlCommonPredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlAgentsAgentIdExecuteStream: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        parameters: MlCommonParametersSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlConnectorsCreate: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.string(),
        description: v.string(),
        version: v.pipe(v.number(), v.integer()),
        protocol: MlCommonConnectorProtocolSchema,
        credential: MlCommonCredentialSchema,
        parameters: MlCommonParametersSchema,
        client_config: v.optional(MlCommonClientConfigSchema),
        actions: v.array(MlCommonActionSchema),
      }),
    )
    .output(v.partial(v.object({ connector_id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlConnectorsSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of connectors to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlConnectorsSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of connectors to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlConnectorsConnectorId: t.procedure
    .input(
      v.object({
        connector_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonGetConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlConnectorsConnectorId: t.procedure
    .input(
      v.object({
        connector_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(CommonNameSchema),
        description: v.optional(v.pipe(v.string(), v.description('The connector description.'))),
        version: v.optional(CommonVersionNumberSchema),
        protocol: v.optional(MlCommonConnectorProtocolSchema),
        parameters: v.optional(MlCommonParametersSchema),
        credential: v.optional(MlCommonCredentialSchema),
        actions: v.optional(v.array(MlCommonActionSchema)),
        backend_roles: v.optional(v.pipe(v.array(v.string()), v.description('The backend roles.'))),
        access_mode: v.optional(MlCommonModelGroupAccessModeSchema),
        'parameters.skip_validating_missing_parameters': v.optional(
          v.pipe(v.boolean(), v.description('Whether to skip validating missing parameters.')),
        ),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlConnectorsConnectorId: t.procedure
    .input(
      v.object({
        connector_id: v.string(),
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
  getPluginsMlControllersModelId: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          user_rate_limiter: v.record(v.string(), MlCommonRateLimiterSchema),
          model_id: CommonNameSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlControllersModelId: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        user_rate_limiter: v.optional(v.record(v.string(), MlCommonRateLimiterSchema)),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlControllersModelId: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        user_rate_limiter: v.optional(v.record(v.string(), MlCommonRateLimiterSchema)),
      }),
    )
    .output(v.partial(v.object({ model_id: CommonNameSchema, status: MlCommonStatusSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlControllersModelId: t.procedure
    .input(
      v.object({
        model_id: v.string(),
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
  getPluginsMlMemory: t.procedure
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of results to return. If there are fewer memories than the number set in `max_results`, the response returns only the number of memories that exist. Default is `10`.',
            ),
          ),
        ),
        next_token: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The index of the first memory in the sorted list of memories to return. Memories are ordered by `create_time`. For example, if memories `A`, `B`, and `C` exist, `next_token=1` returns memories `B` and `C`. Default is `0` (return all memories).',
            ),
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        memories: v.array(MlCommonMemorySchema),
        next_token: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The index of the next memory after the last memory in the returned list.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemory: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(CommonNameSchema),
      }),
    )
    .output(v.object({ memory_id: CommonNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryContainersCreate: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: CommonNameSchema,
        description: v.optional(v.string()),
        configuration: MlCommonMemoryContainerConfigurationSchema,
      }),
    )
    .output(v.partial(v.object({ status: v.string(), memory_container_id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryContainersSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of memory containers to return.'),
          ),
        ),
        sort: v.optional(CommonSortSchema),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryContainersSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of memory containers to return.'),
          ),
        ),
        sort: v.optional(CommonSortSchema),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryContainersMemoryContainerId: t.procedure
    .input(
      v.object({
        memory_container_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonGetMemoryContainerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlMemoryContainersMemoryContainerId: t.procedure
    .input(
      v.object({
        memory_container_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(CommonNameSchema),
        description: v.optional(v.string()),
        configuration: v.optional(MlCommonMemoryContainerConfigurationSchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlMemoryContainersMemoryContainerId: t.procedure
    .input(
      v.object({
        memory_container_id: v.string(),
        delete_all_memories: v.optional(v.boolean(), false),
        delete_memories: v.optional(v.array(MlCommonMemoryTypeSchema)),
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
  postPluginsMlMemoryContainersMemoryContainerIdMemories: t.procedure
    .input(
      v.object({
        memory_container_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        messages: v.optional(v.array(MlCommonMessageSchema)),
        structured_data: v.optional(v.any()),
        binary_data: v.optional(
          v.pipe(v.string(), v.description('Binary data content encoded as Base64 string.')),
        ),
        payload_type: v.optional(v.pipe(v.string(), v.description('The type of payload.'))),
        namespace: v.optional(MlCommonNamespaceSchema),
        metadata: v.optional(MlCommonMetadataSchema),
        tags: v.optional(v.any()),
        infer: v.optional(
          v.pipe(v.boolean(), v.description('Whether to use LLM to extract key information.')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          session_id: v.pipe(v.string(), v.description('Session ID associated with the memory.')),
          working_memory_id: v.pipe(
            v.string(),
            v.description('The ID for the creating working memory entry.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeDeleteByQuery: t.procedure
    .input(
      v.object({
        memory_container_id: v.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
      }),
    )
    .output(MlCommonDeleteAgenticMemoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeSearch: t.procedure
    .input(
      v.object({
        memory_container_id: v.string(),
        type: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of memory containers to return.'),
          ),
        ),
        sort: v.optional(CommonSortSchema),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: t.procedure
    .input(
      v.object({
        id: v.string(),
        memory_container_id: v.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonGetAgenticMemoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: t.procedure
    .input(
      v.object({
        id: v.string(),
        memory_container_id: v.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        additional_info: v.optional(MlCommonAdditionalInfoSchema),
        agents: v.optional(v.any()),
        binary_data: v.optional(v.any()),
        memory: v.optional(v.pipe(v.string(), v.description('The updated memory content.'))),
        messages: v.optional(v.array(MlCommonMessageSchema)),
        metadata: v.optional(MlCommonMetadataSchema),
        structured_data: v.optional(v.any()),
        summary: v.optional(v.pipe(v.string(), v.description('The summary of the session.'))),
        tags: v.optional(v.any()),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: t.procedure
    .input(
      v.object({
        id: v.string(),
        memory_container_id: v.string(),
        type: MlCommonMemoryTypeSchema,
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
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesSessions: t.procedure
    .input(
      v.object({
        memory_container_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        session_id: v.optional(v.pipe(v.string(), v.description('Custom session ID.'))),
        summary: v.optional(v.pipe(v.string(), v.description('Session summary or description.'))),
        metadata: v.optional(MlCommonMetadataSchema),
        namespace: v.optional(MlCommonNamespaceSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          session_id: v.pipe(v.string(), v.description('The ID of the created session.')),
          status: v.pipe(v.string(), v.description('Satus of the creation operation.')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemorySearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of memories to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemorySearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of memories to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMemoryId: t.procedure
    .input(
      v.object({
        memory_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonMemorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlMemoryMemoryId: t.procedure
    .input(
      v.object({
        memory_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(CommonNameSchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlMemoryMemoryId: t.procedure
    .input(
      v.object({
        memory_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        success: v.pipe(v.boolean(), v.description('Whether the memory was deleted successfully.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMemoryIdSearch: t.procedure
    .input(
      v.object({
        memory_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of messages to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryMemoryIdSearch: t.procedure
    .input(
      v.object({
        memory_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of messages to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMemoryIdMessages: t.procedure
    .input(
      v.object({
        memory_id: v.string(),
        max_results: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        next_token: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        messages: v.array(MlCommonMessageSchema),
        next_token: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The index of the next message after the last message in the returned list.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryMemoryIdMessages: t.procedure
    .input(
      v.object({
        memory_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        input: v.optional(v.pipe(v.string(), v.description('The question in the message.'))),
        prompt_template: v.optional(v.pipe(v.string(), v.description('The prompt template.'))),
        response: v.optional(v.pipe(v.string(), v.description('The answer to the question.'))),
        origin: v.optional(
          v.pipe(v.string(), v.description('The system name that generated the response.')),
        ),
        additional_info: v.optional(MlCommonAdditionalInfoSchema),
      }),
    )
    .output(v.object({ message_id: CommonNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMessageMessageId: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlMemoryMessageMessageId: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        input: v.optional(v.pipe(v.string(), v.description('The question in the message.'))),
        prompt_template: v.optional(v.pipe(v.string(), v.description('The prompt template.'))),
        response: v.optional(v.pipe(v.string(), v.description('The answer to the question.'))),
        origin: v.optional(
          v.pipe(v.string(), v.description('The system name that generated the response.')),
        ),
        additional_info: v.optional(MlCommonAdditionalInfoSchema),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMessageMessageIdTraces: t.procedure
    .input(
      v.object({
        message_id: v.string(),
        max_results: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        next_token: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({
        traces: v.array(MlCommonMessageSchema),
        next_token: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelGroupsRegister: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.pipe(v.string(), v.description('The model group name.')),
        description: v.optional(v.pipe(v.string(), v.description('The model group description.'))),
        access_mode: v.optional(
          v.pipe(MlCommonModelGroupAccessModeSchema, v.description('The model group access mode.')),
        ),
        backend_roles: v.optional(v.pipe(v.array(v.string()), v.description('The backend roles.'))),
        add_all_backend_roles: v.optional(
          v.pipe(v.boolean(), v.description('The add all backend roles.')),
        ),
      }),
    )
    .output(MlCommonModelGroupRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlModelGroupsSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of model groups to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelGroupsSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of model groups to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlModelGroupsModelGroupId: t.procedure
    .input(
      v.object({
        model_group_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonModelGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlModelGroupsModelGroupId: t.procedure
    .input(
      v.object({
        model_group_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(v.pipe(v.string(), v.description('The model group name.'))),
        description: v.optional(v.pipe(v.string(), v.description('The model group description.'))),
        add_all_backend_roles: v.optional(
          v.pipe(v.boolean(), v.description('Whether to include all backend roles.')),
        ),
        model_access_name: v.optional(v.pipe(v.string(), v.description('The model access name'))),
        backend_roles: v.optional(v.pipe(v.array(v.string()), v.description('The backend roles.'))),
        add_backend_roles: v.optional(
          v.pipe(v.array(v.string()), v.description('The backend roles to add.')),
        ),
      }),
    )
    .output(MlCommonUpdateModelGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlModelGroupsModelGroupId: t.procedure
    .input(
      v.object({
        model_group_id: v.string(),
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
  postPluginsMlModelsRegister: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.pipe(v.string(), v.description('The model name.')),
        version: v.optional(CommonVersionStringSchema),
        model_format: v.optional(MlCommonModelFormatSchema),
        description: v.optional(v.pipe(v.string(), v.description('The model description.'))),
        model_group_id: v.optional(CommonIdSchema),
        model_content_hash_value: v.optional(
          v.pipe(v.string(), v.description('The model content hash value.')),
        ),
        model_config: v.optional(MlCommonModelConfigSchema),
        url: v.optional(v.pipe(v.string(), v.description('The model URL.'))),
        function_name: v.optional(v.pipe(v.string(), v.description('The function name.'))),
        connector_id: v.optional(v.pipe(v.string(), v.description('The connector ID.'))),
      }),
    )
    .output(v.object({ status: v.string(), task_id: v.string(), model_id: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsRegisterMeta: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.pipe(v.string(), v.description('The model name.')),
        version: CommonVersionStringSchema,
        function_name: v.optional(MlCommonFunctionNameSchema),
        model_format: MlCommonModelFormatSchema,
        model_group_id: v.optional(CommonIdSchema),
        model_content_hash_value: v.pipe(
          v.string(),
          v.description('The model content hash value.'),
        ),
        model_config: MlCommonModelConfigSchema,
        total_chunks: v.pipe(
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
          v.description('Number of chunks the model is split into.'),
        ),
        url: v.optional(v.pipe(v.string(), v.description('The model URL.'))),
        description: v.optional(v.pipe(v.string(), v.description('The model description.'))),
      }),
    )
    .output(v.object({ status: v.string(), model_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlModelsSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of models to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of models to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsUndeploy: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
      }),
    )
    .output(MlCommonUndeployModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsUnload: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
      }),
    )
    .output(MlCommonUnloadModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsUpload: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.pipe(v.string(), v.description('The model name.')),
        version: CommonVersionStringSchema,
        model_format: v.optional(MlCommonModelFormatSchema),
        description: v.optional(v.pipe(v.string(), v.description('The model description.'))),
        model_group_id: v.optional(CommonIdSchema),
      }),
    )
    .output(v.object({ status: v.string(), task_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        connector: v.optional(
          v.pipe(v.object({}), v.description('The connector to use for the model.')),
        ),
        connector_id: v.optional(v.pipe(v.string(), v.description('The connector ID.'))),
        is_enabled: v.optional(v.pipe(v.boolean(), v.description('Whether the model is enabled.'))),
        description: v.optional(v.pipe(v.string(), v.description('The model description.'))),
        model_config: v.optional(MlCommonModelConfigSchema),
        name: v.optional(v.pipe(v.string(), v.description('The model name.'))),
        rate_limiter: v.optional(MlCommonRateLimiterSchema),
        guardrails: v.optional(MlCommonGuardrailsSchema),
        interface: v.optional(v.pipe(v.object({}), v.description('The model interface.'))),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.string(),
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
  postPluginsMlModelsModelIdDeploy: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({ status: v.string(), task_id: v.string(), task_type: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdLoad: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.object({ status: v.string(), task_id: v.string(), task_type: MlCommonMlTaskTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdPredict: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query_text: v.optional(v.pipe(v.string(), v.description('The query text.'))),
        text_docs: v.pipe(v.array(v.string()), v.description('The text documents.')),
      }),
    )
    .output(MlCommonPredictModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdPredictStream: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        parameters: MlCommonParametersSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdUndeploy: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
      }),
    )
    .output(MlCommonUndeployModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdUnload: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
      }),
    )
    .output(MlCommonUnloadModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdChunkChunkNumber: t.procedure
    .input(
      v.object({
        chunk_number: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        chunk: v.pipe(v.string(), v.description('The model chunk.')),
      }),
    )
    .output(
      v.object({
        status: v.pipe(v.string(), v.description('The status of the chunk upload operation.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdUploadChunkChunkNumber: t.procedure
    .input(
      v.object({
        chunk_number: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        chunk: v.pipe(v.string(), v.description('The model chunk.')),
      }),
    )
    .output(
      v.object({
        status: v.pipe(v.string(), v.description('The status of the chunk upload operation.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsMeta: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.pipe(v.string(), v.description('The model name.')),
        version: CommonVersionStringSchema,
        function_name: v.optional(MlCommonFunctionNameSchema),
        model_format: MlCommonModelFormatSchema,
        model_group_id: v.optional(CommonIdSchema),
        model_content_hash_value: v.pipe(
          v.string(),
          v.description('The model content hash value.'),
        ),
        model_config: MlCommonModelConfigSchema,
        total_chunks: v.pipe(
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
          v.description('Number of chunks the model is split into.'),
        ),
        url: v.optional(v.pipe(v.string(), v.description('The model URL.'))),
        description: v.optional(v.pipe(v.string(), v.description('The model description.'))),
      }),
    )
    .output(v.object({ status: v.string(), model_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfile: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
        task_ids: v.optional(v.array(CommonIdSchema)),
        return_all_tasks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all tasks.')),
        ),
        return_all_models: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all models.')),
        ),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfileModels: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
        task_ids: v.optional(v.array(CommonIdSchema)),
        return_all_tasks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all tasks.')),
        ),
        return_all_models: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all models.')),
        ),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfileModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
        task_ids: v.optional(v.array(CommonIdSchema)),
        return_all_tasks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all tasks.')),
        ),
        return_all_models: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all models.')),
        ),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfileTasks: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
        task_ids: v.optional(v.array(CommonIdSchema)),
        return_all_tasks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all tasks.')),
        ),
        return_all_models: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all models.')),
        ),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfileTasksTaskId: t.procedure
    .input(
      v.object({
        task_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        node_ids: v.optional(v.array(CommonIdSchema)),
        model_ids: v.optional(v.array(CommonIdSchema)),
        task_ids: v.optional(v.array(CommonIdSchema)),
        return_all_tasks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all tasks.')),
        ),
        return_all_models: v.optional(
          v.pipe(v.boolean(), v.description('Whether to return all models.')),
        ),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlStats: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonGetStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlStatsStat: t.procedure
    .input(
      v.object({
        stat: v.union([MlCommonMlStatNameSchema, v.array(MlCommonMlStatNameSchema)]),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonGetStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlTasksSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of tasks to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlTasksSearch: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        query: v.optional(CommonQueryDslQueryContainerSchema),
        size: v.optional(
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
            v.description('The number of tasks to return.'),
          ),
        ),
        sort: v.optional(v.pipe(CommonSortSchema, v.description('The sort order.'))),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlTasksTaskId: t.procedure
    .input(
      v.object({
        task_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlTasksTaskId: t.procedure
    .input(
      v.object({
        task_id: v.string(),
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
  getPluginsMlTools: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.array(MlCommonToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlToolsExecuteToolName: t.procedure
    .input(
      v.object({
        tool_name: MlCommonToolNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        parameters: v.optional(MlCommonParametersSchema),
      }),
    )
    .output(MlCommonExecuteToolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlToolsToolName: t.procedure
    .input(
      v.object({
        tool_name: MlCommonToolNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(MlCommonToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNeuralNodeIdStats: t.procedure
    .input(
      v.object({
        node_id: v.string(),
        flat_stat_paths: v.optional(v.boolean(), false),
        include_all_nodes: v.optional(v.boolean(), true),
        include_individual_nodes: v.optional(v.boolean(), true),
        include_info: v.optional(v.boolean(), true),
        include_metadata: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNeuralNodeIdStatsStat: t.procedure
    .input(
      v.object({
        node_id: v.string(),
        stat: v.union([
          NeuralCommonNeuralStatNameSchema,
          v.array(NeuralCommonNeuralStatNameSchema),
        ]),
        flat_stat_paths: v.optional(v.boolean(), false),
        include_all_nodes: v.optional(v.boolean(), true),
        include_individual_nodes: v.optional(v.boolean(), true),
        include_info: v.optional(v.boolean(), true),
        include_metadata: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNeuralStats: t.procedure
    .input(
      v.object({
        flat_stat_paths: v.optional(v.boolean(), false),
        include_all_nodes: v.optional(v.boolean(), true),
        include_individual_nodes: v.optional(v.boolean(), true),
        include_info: v.optional(v.boolean(), true),
        include_metadata: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNeuralStatsStat: t.procedure
    .input(
      v.object({
        stat: v.union([
          NeuralCommonNeuralStatNameSchema,
          v.array(NeuralCommonNeuralStatNameSchema),
        ]),
        flat_stat_paths: v.optional(v.boolean(), false),
        include_all_nodes: v.optional(v.boolean(), true),
        include_individual_nodes: v.optional(v.boolean(), true),
        include_info: v.optional(v.boolean(), true),
        include_metadata: v.optional(v.boolean(), false),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsChannels: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          start_index: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          total_hits: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          total_hit_relation: NotificationsCommonTotalHitRelationSchema,
          channel_list: v.array(NotificationsCommonNotificationChannelSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsConfigs: t.procedure
    .input(
      v.object({
        'chime.url': v.optional(v.string()),
        'chime.url.keyword': v.optional(v.string()),
        config_id: v.optional(v.string()),
        config_id_list: v.optional(v.array(v.string())),
        config_type: v.optional(NotificationsCommonNotificationConfigTypeSchema),
        created_time_ms: v.optional(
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
        ),
        description: v.optional(v.string()),
        'description.keyword': v.optional(v.string()),
        'email.email_account_id': v.optional(v.string()),
        'email.email_group_id_list': v.optional(v.string()),
        'email.recipient_list.recipient': v.optional(v.string()),
        'email.recipient_list.recipient.keyword': v.optional(v.string()),
        'email_group.recipient_list.recipient': v.optional(v.string()),
        'email_group.recipient_list.recipient.keyword': v.optional(v.string()),
        is_enabled: v.optional(v.boolean()),
        last_updated_time_ms: v.optional(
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
        ),
        'microsoft_teams.url': v.optional(v.string()),
        'microsoft_teams.url.keyword': v.optional(v.string()),
        name: v.optional(v.string()),
        'name.keyword': v.optional(v.string()),
        query: v.optional(v.string()),
        'ses_account.from_address': v.optional(v.string()),
        'ses_account.from_address.keyword': v.optional(v.string()),
        'ses_account.region': v.optional(v.string()),
        'ses_account.role_arn': v.optional(v.string()),
        'ses_account.role_arn.keyword': v.optional(v.string()),
        'slack.url': v.optional(v.string()),
        'slack.url.keyword': v.optional(v.string()),
        'smtp_account.from_address': v.optional(v.string()),
        'smtp_account.from_address.keyword': v.optional(v.string()),
        'smtp_account.host': v.optional(v.string()),
        'smtp_account.host.keyword': v.optional(v.string()),
        'smtp_account.method': v.optional(v.string()),
        'sns.role_arn': v.optional(v.string()),
        'sns.role_arn.keyword': v.optional(v.string()),
        'sns.topic_arn': v.optional(v.string()),
        'sns.topic_arn.keyword': v.optional(v.string()),
        text_query: v.optional(v.string()),
        'webhook.url': v.optional(v.string()),
        'webhook.url.keyword': v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        sort_field: v.optional(v.string()),
        sort_order: v.optional(v.string()),
        from_index: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        max_items: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(NotificationsCommonGetConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsNotificationsConfigs: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        config_id: v.optional(v.string()),
        config: NotificationsCommonNotificationsConfigItemSchema,
      }),
    )
    .output(v.partial(v.object({ config_id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsNotificationsConfigs: t.procedure
    .input(
      v.object({
        config_id: v.string(),
        config_id_list: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(NotificationsCommonDeleteConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsConfigsConfigId: t.procedure
    .input(
      v.object({
        config_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(NotificationsCommonGetConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsNotificationsConfigsConfigId: t.procedure
    .input(
      v.object({
        config_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        config: NotificationsCommonNotificationsConfigItemSchema,
      }),
    )
    .output(v.partial(v.object({ config_id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsNotificationsConfigsConfigId: t.procedure
    .input(
      v.object({
        config_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(NotificationsCommonDeleteConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsFeatureTestConfigId: t.procedure
    .input(
      v.object({
        config_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          event_source: NotificationsCommonEventSourceSchema,
          status_list: v.array(NotificationsCommonEventStatusSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsNotificationsFeatureTestConfigId: t.procedure
    .input(
      v.object({
        config_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          event_source: NotificationsCommonEventSourceSchema,
          status_list: v.array(NotificationsCommonEventStatusSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsFeatures: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          allowed_config_type_list: v.array(NotificationsCommonNotificationConfigTypeSchema),
          plugin_features: NotificationsCommonNotificationsPluginFeaturesMapSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsObservabilityLocalStats: t.procedure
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
  getPluginsObservabilityObject: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(ObservabilityCommonObservabilityObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsObservabilityObject: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        objectId: v.pipe(
          v.string(),
          v.description('The unique identifier of the observability object.'),
        ),
        lastUpdatedTimeMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the object was last updated in milliseconds.'),
          ),
        ),
        createdTimeMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the object was created in milliseconds.'),
          ),
        ),
        tenant: v.optional(
          v.pipe(v.string(), v.description('The tenant associated with the observability object.')),
        ),
        operationalPanel: v.optional(ObservabilityCommonOperationalPanelSchema),
        savedVisualization: v.optional(ObservabilityCommonSavedVisualizationSchema),
        savedQuery: v.optional(ObservabilityCommonSavedQuerySchema),
      }),
    )
    .output(v.partial(v.object({ objectId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsObservabilityObject: t.procedure
    .input(
      v.object({
        objectId: v.optional(v.string()),
        objectIdList: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          deleteResponseList: v.pipe(
            v.record(v.string(), v.string()),
            v.description('The list of deletion responses for each object.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsObservabilityObjectObjectId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(ObservabilityCommonObservabilityObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsObservabilityObjectObjectId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        objectId: v.pipe(
          v.string(),
          v.description('The unique identifier of the observability object.'),
        ),
        lastUpdatedTimeMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the object was last updated in milliseconds.'),
          ),
        ),
        createdTimeMs: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('When the object was created in milliseconds.'),
          ),
        ),
        tenant: v.optional(
          v.pipe(v.string(), v.description('The tenant associated with the observability object.')),
        ),
        operationalPanel: v.optional(ObservabilityCommonOperationalPanelSchema),
        savedVisualization: v.optional(ObservabilityCommonSavedVisualizationSchema),
        savedQuery: v.optional(ObservabilityCommonSavedQuerySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          objectId: v.pipe(
            v.string(),
            v.description('The unique identifier of the updated observability object.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsObservabilityObjectObjectId: t.procedure
    .input(
      v.object({
        object_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          deleteResponseList: v.pipe(
            v.record(v.string(), v.string()),
            v.description('The list of deletion response for each object.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPpl: t.procedure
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
  postPluginsPplExplain: t.procedure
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
  getPluginsPplStats: t.procedure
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
  postPluginsPplStats: t.procedure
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
  getPluginsQueryDatasources: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(QueryCommonDataSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsQueryDatasources: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.pipe(v.string(), v.description('The name of the data source.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the data source.')),
        ),
        connector: v.pipe(v.string(), v.description('The connector type for the data source.')),
        allowedRoles: v.optional(
          v.array(
            v.pipe(v.string(), v.description('The roles allowed to access this data source.')),
          ),
        ),
        properties: v.pipe(
          v.any(),
          v.description('The configuration properties for the data source.'),
        ),
        resultIndex: v.pipe(v.string(), v.description('The index where query results are stored.')),
        status: v.pipe(v.string(), v.description('The current status of the data source.')),
        configuration: v.optional(QueryCommonDataSourceConfigurationSchema),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsQueryDatasources: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.pipe(v.string(), v.description('The name of the data source.')),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the data source.')),
        ),
        connector: v.pipe(v.string(), v.description('The connector type for the data source.')),
        allowedRoles: v.optional(
          v.array(
            v.pipe(v.string(), v.description('The roles allowed to access this data source.')),
          ),
        ),
        properties: v.pipe(
          v.any(),
          v.description('The configuration properties for the data source.'),
        ),
        resultIndex: v.pipe(v.string(), v.description('The index where query results are stored.')),
        status: v.pipe(v.string(), v.description('The current status of the data source.')),
        configuration: v.optional(QueryCommonDataSourceConfigurationSchema),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsQueryDatasourcesDatasourceName: t.procedure
    .input(
      v.object({
        datasource_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(QueryCommonDataSourceRetrieveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsQueryDatasourcesDatasourceName: t.procedure
    .input(
      v.object({
        datasource_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsQuerySettings: t.procedure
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
  postPluginsRefreshSearchAnalyzersIndex: t.procedure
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
  postPluginsReplicationAutofollow: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        leader_alias: v.optional(CommonIndexAliasSchema),
        name: v.optional(v.pipe(v.string(), v.description('The name of the replication rule.'))),
        pattern: v.optional(
          v.pipe(v.string(), v.description('The pattern used to match indices for replication.')),
        ),
        use_roles: v.optional(ReplicationCommonUseRolesSchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsReplicationAutofollow: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        leader_alias: v.optional(CommonIndexAliasSchema),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the replication rule to delete.')),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsReplicationIndexPause: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.object({}),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsReplicationIndexResume: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.object({}),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsReplicationIndexStart: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        leader_alias: v.optional(CommonIndexAliasSchema),
        leader_index: v.optional(CommonIndexNameSchema),
        use_roles: v.optional(ReplicationCommonUseRolesSchema),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsReplicationIndexStatus: t.procedure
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
    .output(ReplicationCommonStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsReplicationIndexStop: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.object({}),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsReplicationIndexUpdate: t.procedure
    .input(
      v.object({
        index: CommonIndexNameSchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        settings: v.optional(
          v.intersect([
            v.partial(
              v.object({
                'index.number_of_shards': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of shards for the index.'),
                ),
                'index.number_of_replicas': v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of replicas for the index.'),
                ),
              }),
            ),
            ReplicationCommonSettingsBodySchema,
          ]),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsReplicationAutofollowStats: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(ReplicationCommonAutoFollowStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsReplicationFollowerStats: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(ReplicationCommonFollowerStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsReplicationLeaderStats: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(ReplicationCommonLeaderStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsRollupJobsId: t.procedure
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
  putPluginsRollupJobsId: t.procedure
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
  deletePluginsRollupJobsId: t.procedure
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
  getPluginsRollupJobsIdExplain: t.procedure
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
  postPluginsRollupJobsIdStart: t.procedure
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
  postPluginsRollupJobsIdStop: t.procedure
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
  getPluginsSearchRelevanceNodeIdStats: t.procedure
    .input(
      v.object({
        node_id: v.string(),
        flat_stat_paths: v.optional(v.string()),
        include_all_nodes: v.optional(v.string()),
        include_individual_nodes: v.optional(v.string()),
        include_info: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        NodesCommonNodesResponseBaseSchema,
        v.object({
          cluster_name: v.optional(CommonNameSchema),
          info: v.optional(v.object({})),
          all_nodes: v.optional(v.object({})),
          nodes: v.object({}),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceNodeIdStatsStat: t.procedure
    .input(
      v.object({
        node_id: v.string(),
        stat: v.string(),
        flat_stat_paths: v.optional(v.string()),
        include_all_nodes: v.optional(v.string()),
        include_individual_nodes: v.optional(v.string()),
        include_info: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        NodesCommonNodesResponseBaseSchema,
        v.object({
          cluster_name: v.optional(CommonNameSchema),
          info: v.optional(v.object({})),
          all_nodes: v.optional(v.object({})),
          nodes: v.object({}),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceExperiments: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSearchRelevanceExperiments: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.union([
          SearchRelevanceCommonPutHybridOptimizerExperimentRequestSchema,
          SearchRelevanceCommonPutPointwiseExperimentRequestSchema,
          SearchRelevanceCommonPutPairwiseExperimentRequestSchema,
        ]),
      }),
    )
    .output(SearchRelevanceCommonPutExperimentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceExperimentsExperimentId: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceExperimentsExperimentId: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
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
  getPluginsSearchRelevanceExperimentsSchedule: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSearchRelevanceExperimentsSchedule: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        experimentId: v.optional(v.string()),
        cronExpression: v.optional(v.string()),
      }),
    )
    .output(SearchRelevanceCommonPostScheduledExperimentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceExperimentsScheduleExperimentId: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceExperimentsScheduleExperimentId: t.procedure
    .input(
      v.object({
        experiment_id: v.string(),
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
  getPluginsSearchRelevanceJudgments: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSearchRelevanceJudgments: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        body: v.union([
          SearchRelevanceCommonPutLLMJudgmentsRequestSchema,
          SearchRelevanceCommonPutUBIJudgmentsRequestSchema,
          SearchRelevanceCommonPutImportJudgmentsRequestSchema,
        ]),
      }),
    )
    .output(SearchRelevanceCommonPutJudgmentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceJudgmentsJudgmentId: t.procedure
    .input(
      v.object({
        judgment_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceJudgmentsJudgmentId: t.procedure
    .input(
      v.object({
        judgment_id: v.string(),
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
  getPluginsSearchRelevanceQuerySets: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSearchRelevanceQuerySets: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        sampling: v.optional(v.string()),
        querySetQueries: v.optional(v.array(v.object({}))),
      }),
    )
    .output(SearchRelevanceCommonPutQuerySetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSearchRelevanceQuerySets: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        sampling: v.optional(v.string()),
        querySetSize: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(SearchRelevanceCommonPostQuerySetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceQuerySetsQuerySetId: t.procedure
    .input(
      v.object({
        query_set_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceQuerySetsQuerySetId: t.procedure
    .input(
      v.object({
        query_set_id: v.string(),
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
  getPluginsSearchRelevanceSearchConfigurations: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSearchRelevanceSearchConfigurations: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        name: v.optional(v.string()),
        index: v.optional(v.string()),
        query: v.optional(v.string()),
        searchPipeline: v.optional(v.string()),
      }),
    )
    .output(SearchRelevanceCommonPutSearchConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceSearchConfigurationsSearchConfigurationId: t.procedure
    .input(
      v.object({
        search_configuration_id: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceSearchConfigurationsSearchConfigurationId: t.procedure
    .input(
      v.object({
        search_configuration_id: v.string(),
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
  getPluginsSearchRelevanceStats: t.procedure
    .input(
      v.object({
        flat_stat_paths: v.optional(v.string()),
        include_all_nodes: v.optional(v.string()),
        include_individual_nodes: v.optional(v.string()),
        include_info: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        NodesCommonNodesResponseBaseSchema,
        v.object({
          cluster_name: v.optional(CommonNameSchema),
          info: v.optional(v.object({})),
          all_nodes: v.optional(v.object({})),
          nodes: v.object({}),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceStatsStat: t.procedure
    .input(
      v.object({
        stat: v.string(),
        flat_stat_paths: v.optional(v.string()),
        include_all_nodes: v.optional(v.string()),
        include_individual_nodes: v.optional(v.string()),
        include_info: v.optional(v.string()),
        include_metadata: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.intersect([
        NodesCommonNodesResponseBaseSchema,
        v.object({
          cluster_name: v.optional(CommonNameSchema),
          info: v.optional(v.object({})),
          all_nodes: v.optional(v.object({})),
          nodes: v.object({}),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityAnalyticsAlerts: t.procedure
    .input(
      v.object({
        alertState: v.optional(SecurityAnalyticsAlertsAlertStateSchema),
        detectorType: v.optional(v.string()),
        detector_id: v.optional(v.string()),
        endTime: v.optional(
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
        ),
        missing: v.optional(v.string()),
        searchString: v.optional(v.string()),
        severityLevel: v.optional(SecurityAnalyticsAlertsAlertSeverityLevelSchema),
        size: v.optional(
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
          20n,
        ),
        sortOrder: v.optional(CommonSortOrderSchema, 'asc'),
        sortString: v.optional(v.string(), 'start_time'),
        startIndex: v.optional(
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
          0n,
        ),
        startTime: v.optional(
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
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityAnalyticsAlertsGetAlertsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityAnalyticsFindingsSearch: t.procedure
    .input(
      v.object({
        detectionType: v.optional(SecurityAnalyticsFindingsDetectionTypeSchema, 'rule'),
        detectorType: v.optional(v.string()),
        detector_id: v.optional(v.string()),
        endTime: v.optional(v.string()),
        findingIds: v.optional(v.string()),
        missing: v.optional(v.string()),
        searchString: v.optional(v.string()),
        severity: v.optional(SecurityAnalyticsFindingsRuleSeveritySchema),
        size: v.optional(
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
          20n,
        ),
        sortOrder: v.optional(CommonSortOrderSchema, 'asc'),
        sortString: v.optional(v.string(), 'timestamp'),
        startIndex: v.optional(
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
          0n,
        ),
        startTime: v.optional(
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
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityAnalyticsFindingsGetFindingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityAnalyticsFindingsCorrelate: t.procedure
    .input(
      v.object({
        detector_type: v.string(),
        finding: v.string(),
        nearby_findings: v.optional(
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
          10n,
        ),
        time_window: v.optional(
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
          300000n,
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityAnalyticsFindingsSearchFindingCorrelationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityApiUpgradeCheck: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonUpgradeCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSecurityApiUpgradePerform: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        config: v.optional(
          v.pipe(v.array(v.string()), v.description('A list of configurations to upgrade.')),
        ),
      }),
    )
    .output(SecurityCommonUpgradePerformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityApiAccount: t.procedure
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
  putPluginsSecurityApiAccount: t.procedure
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
  getPluginsSecurityApiActiongroups: t.procedure
    .input(
      v.object({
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
  patchPluginsSecurityApiActiongroups: t.procedure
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
  getPluginsSecurityApiActiongroupsActionGroup: t.procedure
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
  putPluginsSecurityApiActiongroupsActionGroup: t.procedure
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
  deletePluginsSecurityApiActiongroupsActionGroup: t.procedure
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
  patchPluginsSecurityApiActiongroupsActionGroup: t.procedure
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
  getPluginsSecurityApiAllowlist: t.procedure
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
  putPluginsSecurityApiAllowlist: t.procedure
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
  patchPluginsSecurityApiAllowlist: t.procedure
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
  getPluginsSecurityApiAudit: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonAuditConfigWithReadOnlySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPluginsSecurityApiAudit: t.procedure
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
  putPluginsSecurityApiAuditConfig: t.procedure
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
  postPluginsSecurityApiAuthtoken: t.procedure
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
  getPluginsSecurityApiCache: t.procedure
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
  putPluginsSecurityApiCache: t.procedure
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
  postPluginsSecurityApiCache: t.procedure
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
  deletePluginsSecurityApiCache: t.procedure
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
  getPluginsSecurityApiCertificates: t.procedure
    .input(
      v.object({
        cert_type: v.optional(v.string()),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonGetCertificatesNewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityApiCertificatesNodeId: t.procedure
    .input(
      v.object({
        node_id: v.string(),
        cert_type: v.optional(v.string()),
        timeout: v.optional(CommonDurationSchema),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonGetCertificatesNewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSecurityApiGenerateonbehalfoftoken: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        description: v.pipe(
          v.string(),
          v.description('The description supplied by the user to describe the token.'),
        ),
        service: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the service when generating a token for that service.'),
          ),
        ),
        duration: v.optional(v.pipe(v.string(), v.description('A duration in seconds.'))),
      }),
    )
    .output(SecurityCommonGenerateOBOTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityApiInternalusers: t.procedure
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
  patchPluginsSecurityApiInternalusers: t.procedure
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
  getPluginsSecurityApiInternalusersUsername: t.procedure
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
  putPluginsSecurityApiInternalusersUsername: t.procedure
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
  deletePluginsSecurityApiInternalusersUsername: t.procedure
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
  patchPluginsSecurityApiInternalusersUsername: t.procedure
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
  postPluginsSecurityApiInternalusersUsernameAuthtoken: t.procedure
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
  postPluginsSecurityApiMigrate: t.procedure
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
  getPluginsSecurityApiNodesdn: t.procedure
    .input(
      v.object({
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
  patchPluginsSecurityApiNodesdn: t.procedure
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
  getPluginsSecurityApiNodesdnClusterName: t.procedure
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
  putPluginsSecurityApiNodesdnClusterName: t.procedure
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
  deletePluginsSecurityApiNodesdnClusterName: t.procedure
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
  patchPluginsSecurityApiNodesdnClusterName: t.procedure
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
  getPluginsSecurityApiPermissionsinfo: t.procedure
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
  getPluginsSecurityApiRoles: t.procedure
    .input(
      v.object({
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
  patchPluginsSecurityApiRoles: t.procedure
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
  getPluginsSecurityApiRolesRole: t.procedure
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
  putPluginsSecurityApiRolesRole: t.procedure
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
  deletePluginsSecurityApiRolesRole: t.procedure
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
  patchPluginsSecurityApiRolesRole: t.procedure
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
  getPluginsSecurityApiRolesmapping: t.procedure
    .input(
      v.object({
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
  patchPluginsSecurityApiRolesmapping: t.procedure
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
  getPluginsSecurityApiRolesmappingRole: t.procedure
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
  putPluginsSecurityApiRolesmappingRole: t.procedure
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
  deletePluginsSecurityApiRolesmappingRole: t.procedure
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
  patchPluginsSecurityApiRolesmappingRole: t.procedure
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
  getPluginsSecurityApiSecurityconfig: t.procedure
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
  patchPluginsSecurityApiSecurityconfig: t.procedure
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
  putPluginsSecurityApiSecurityconfigConfig: t.procedure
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
  getPluginsSecurityApiSslCerts: t.procedure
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
  putPluginsSecurityApiSslHttpReloadcerts: t.procedure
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
  putPluginsSecurityApiSslTransportReloadcerts: t.procedure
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
  getPluginsSecurityApiTenancyConfig: t.procedure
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
  putPluginsSecurityApiTenancyConfig: t.procedure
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
  getPluginsSecurityApiTenants: t.procedure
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
  patchPluginsSecurityApiTenants: t.procedure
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
  getPluginsSecurityApiTenantsTenant: t.procedure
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
  putPluginsSecurityApiTenantsTenant: t.procedure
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
  deletePluginsSecurityApiTenantsTenant: t.procedure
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
  patchPluginsSecurityApiTenantsTenant: t.procedure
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
  getPluginsSecurityApiUser: t.procedure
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
  getPluginsSecurityApiUserUsername: t.procedure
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
  putPluginsSecurityApiUserUsername: t.procedure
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
  deletePluginsSecurityApiUserUsername: t.procedure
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
  postPluginsSecurityApiUserUsernameAuthtoken: t.procedure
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
  getPluginsSecurityApiValidate: t.procedure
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
  getPluginsSecurityAuthinfo: t.procedure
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
  postPluginsSecurityAuthinfo: t.procedure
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
  getPluginsSecurityDashboardsinfo: t.procedure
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
  postPluginsSecurityDashboardsinfo: t.procedure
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
  getPluginsSecurityHealth: t.procedure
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
  postPluginsSecurityHealth: t.procedure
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
  getPluginsSecurityTenantinfo: t.procedure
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
  postPluginsSecurityTenantinfo: t.procedure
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
  getPluginsSecurityWhoami: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonWhoAmISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSecurityWhoami: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonWhoAmISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityWhoamiprotected: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SecurityCommonWhoAmISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSmPolicies: t.procedure
    .input(
      v.object({
        from: v.optional(v.pipe(v.number(), v.integer()), 0),
        queryString: v.optional(v.string()),
        size: v.optional(v.pipe(v.number(), v.integer())),
        sortField: v.optional(v.string()),
        sortOrder: v.optional(CommonSortOrderSchema, 'asc'),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SmCommonGetPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSmPoliciesPolicyName: t.procedure
    .input(
      v.object({
        policy_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SmCommonPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSmPoliciesPolicyName: t.procedure
    .input(
      v.object({
        policy_name: v.string(),
        if_primary_term: v.pipe(v.number(), v.integer()),
        if_seq_no: v.pipe(v.number(), v.integer()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        description: v.optional(
          v.pipe(v.string(), v.description('A user-provided description of the snapshot policy.')),
        ),
        creation: v.pipe(
          SmCommonCreationConfigSchema,
          v.description('The configuration for the snapshot creation schedule.'),
        ),
        deletion: v.optional(
          v.pipe(
            SmCommonDeletionConfigSchema,
            v.description('The configuration for snapshot deletion rules and schedule.'),
          ),
        ),
        snapshot_config: v.pipe(
          SmCommonSnapshotConfigSchema,
          v.description('The core configuration for how snapshots should be created and managed.'),
        ),
        notification: v.optional(
          v.pipe(
            SmCommonNotificationConfigSchema,
            v.description('The configuration for notification settings and conditions.'),
          ),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the policy should be enabled at creation.'),
        ),
      }),
    )
    .output(SmCommonPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSmPoliciesPolicyName: t.procedure
    .input(
      v.object({
        policy_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        description: v.optional(
          v.pipe(v.string(), v.description('A user-provided description of the snapshot policy.')),
        ),
        creation: v.pipe(
          SmCommonCreationConfigSchema,
          v.description('The configuration for the snapshot creation schedule.'),
        ),
        deletion: v.optional(
          v.pipe(
            SmCommonDeletionConfigSchema,
            v.description('The configuration for snapshot deletion rules and schedule.'),
          ),
        ),
        snapshot_config: v.pipe(
          SmCommonSnapshotConfigSchema,
          v.description('The core configuration for how snapshots should be created and managed.'),
        ),
        notification: v.optional(
          v.pipe(
            SmCommonNotificationConfigSchema,
            v.description('The configuration for notification settings and conditions.'),
          ),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the policy should be enabled at creation.'),
        ),
      }),
    )
    .output(SmCommonPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSmPoliciesPolicyName: t.procedure
    .input(
      v.object({
        policy_name: v.string(),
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
  getPluginsSmPoliciesPolicyNameExplain: t.procedure
    .input(
      v.object({
        policy_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(SmCommonPolicyExplanationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSmPoliciesPolicyNameStart: t.procedure
    .input(
      v.object({
        policy_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          acknowledged: v.pipe(
            v.boolean(),
            v.description('Whether the API acknowledged the start operation.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSmPoliciesPolicyNameStop: t.procedure
    .input(
      v.object({
        policy_name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          acknowledged: v.pipe(
            v.boolean(),
            v.description('Whether the API acknowledged the stop operation.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSql: t.procedure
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
  postPluginsSqlExplain: t.procedure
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
  postPluginsSqlClose: t.procedure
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
  getPluginsSqlStats: t.procedure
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
  postPluginsSqlStats: t.procedure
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
  getPluginsTransform: t.procedure
    .input(
      v.object({
        from: v.optional(v.number()),
        search: v.optional(v.string()),
        size: v.optional(v.number()),
        sortDirection: v.optional(v.string()),
        sortField: v.optional(v.string()),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(TransformsCommonTransformsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsTransformPreview: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        transform: TransformsCommonTransformSchema,
      }),
    )
    .output(TransformsCommonPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsTransformId: t.procedure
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
    .output(TransformsCommonTransformResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsTransformId: t.procedure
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
        transform: TransformsCommonTransformSchema,
      }),
    )
    .output(TransformsCommonTransformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsTransformId: t.procedure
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
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsTransformIdExplain: t.procedure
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
    .output(TransformsCommonExplainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsTransformIdStart: t.procedure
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
  postPluginsTransformIdStop: t.procedure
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
  getPluginsGeospatialUploadStats: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(GeospatialCommonGeoSpatialUploadStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsGeospatialGeojsonUpload: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        index: CommonIndexNameSchema,
        field: v.pipe(
          v.optional(v.string(), 'location'),
          v.description('Field name for the geospatial data.'),
        ),
        type: v.pipe(
          GeospatialCommonGeospatialFieldTypeSchema,
          v.description('Field type for the geospatial data.'),
        ),
        data: v.pipe(
          v.pipe(v.array(GeospatialCommonGeoJSONDataSchema), v.maxLength(10000)),
          v.description('Array of GeoJSON features.'),
        ),
      }),
    )
    .output(GeospatialCommonGeoSpatialGeojsonUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsGeospatialGeojsonUpload: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        index: CommonIndexNameSchema,
        field: v.pipe(
          v.optional(v.string(), 'location'),
          v.description('Field name for the geospatial data.'),
        ),
        type: v.pipe(
          GeospatialCommonGeospatialFieldTypeSchema,
          v.description('Field type for the geospatial data.'),
        ),
        data: v.pipe(
          v.pipe(v.array(GeospatialCommonGeoJSONDataSchema), v.maxLength(10000)),
          v.description('Array of GeoJSON features.'),
        ),
      }),
    )
    .output(GeospatialCommonGeoSpatialGeojsonUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsGeospatialIp2geoDatasource: t.procedure
    .input(
      v.object({
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(GeospatialCommonGetDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsGeospatialIp2geoDatasourceName: t.procedure
    .input(
      v.object({
        name: CommonStringOrStringArraySchema,
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
      }),
    )
    .output(GeospatialCommonGetDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsGeospatialIp2geoDatasourceName: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        endpoint: v.pipe(
          v.optional(
            v.string(),
            'https://geoip.maps.opensearch.org/v1/geolite2-city/manifest.json',
          ),
          v.description('URL endpoint for the data source.'),
        ),
        update_interval_in_days: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 3),
          v.description('Update interval in days.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsGeospatialIp2geoDatasourceName: t.procedure
    .input(
      v.object({
        name: v.string(),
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
  putPluginsGeospatialIp2geoDatasourceNameSettings: t.procedure
    .input(
      v.object({
        name: v.string(),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        endpoint: v.pipe(
          v.optional(
            v.string(),
            'https://geoip.maps.opensearch.org/v1/geolite2-city/manifest.json',
          ),
          v.description('URL endpoint for the data source.'),
        ),
        update_interval_in_days: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 3),
          v.description('Update interval in days.'),
        ),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsUbiInitialize: t.procedure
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
})
