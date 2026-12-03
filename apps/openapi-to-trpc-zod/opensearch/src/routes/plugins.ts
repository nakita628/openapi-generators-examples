import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getPluginsAsynchronousSearchId: t.procedure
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
  deletePluginsAsynchronousSearchId: t.procedure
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
  getPluginsAsynchronousSearchStats: t.procedure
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
  postPluginsFlowFrameworkWorkflow: t.procedure
    .input(
      z.object({
        provision: FlowFrameworkCommonProvisionSchema.exactOptional(),
        reprovision: FlowFrameworkCommonReprovisionSchema.exactOptional(),
        update_fields: FlowFrameworkCommonUpdateFieldsSchema.exactOptional(),
        use_case: FlowFrameworkCommonUseCaseSchema.exactOptional(),
        validation: FlowFrameworkCommonValidationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The name of the workflow.' }),
        description: z
          .string()
          .meta({ description: 'A description of the workflow.' })
          .exactOptional(),
        version: FlowFrameworkCommonVersionSchema.exactOptional(),
        workflows: z
          .object({})
          .meta({
            description:
              'A map of workflows. Presently, only the provision key is supported. The value for the workflow key is a key-value map that includes fields for `user_params` and lists of nodes and edges.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ workflow_id: z.string().meta({ description: 'The ID of the workflow.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.meta({
          description: 'The query used to search for workflows.',
        }).exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsFlowFrameworkWorkflowSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.meta({
          description: 'The query used to search for workflows.',
        }).exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowSteps: t.procedure
    .input(
      z.object({
        workflow_step: FlowFrameworkCommonWorkflowStepNameSchema.meta({
          description: 'The name of the step to retrieve.',
        }).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowStepsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowWorkflowId: t.procedure
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonFlowFrameworkGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsFlowFrameworkWorkflowWorkflowId: t.procedure
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        provision: FlowFrameworkCommonProvisionSchema.exactOptional(),
        reprovision: FlowFrameworkCommonReprovisionSchema.exactOptional(),
        update_fields: FlowFrameworkCommonUpdateFieldsSchema.exactOptional(),
        use_case: FlowFrameworkCommonUseCaseSchema.exactOptional(),
        validation: FlowFrameworkCommonValidationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The name of the workflow.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the workflow.' })
          .exactOptional(),
        workflows: z.object({}).exactOptional(),
        version: FlowFrameworkCommonVersionSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        workflow_id: z
          .string()
          .meta({
            description: 'The ID of the workflow to be updated. Required for the PUT method.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsFlowFrameworkWorkflowWorkflowId: t.procedure
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        clear_status: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to delete the workflow state without deprovisioning resources. OpenSearch deletes the workflow state only if the provisioning status is not `IN_PROGRESS`. .',
          })
          .exactOptional(),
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
  postPluginsFlowFrameworkWorkflowWorkflowIdDeprovision: t.procedure
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        allow_delete: FlowFrameworkCommonAllowDeleteSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowIDResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsFlowFrameworkWorkflowWorkflowIdProvision: t.procedure
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: FlowFrameworkCommonUserProvidedSubstitutionExpressionsSchema,
      }),
    )
    .output(FlowFrameworkCommonWorkflowIDResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowWorkflowIdStatus: t.procedure
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        all: FlowFrameworkCommonAllSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.union([
        FlowFrameworkCommonWorkFlowStatusFullResponseSchema,
        FlowFrameworkCommonWorkFlowStatusDefaultResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsFlowFrameworkWorkflowStateSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.meta({
          description: 'The query used to search for workflows.',
        }).exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchStateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsFlowFrameworkWorkflowStateSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.meta({
          description: 'The query used to search for workflows.',
        }).exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsIsmAdd: t.procedure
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
  postPluginsIsmAddIndex: t.procedure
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
  postPluginsIsmChangePolicy: t.procedure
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
  postPluginsIsmChangePolicyIndex: t.procedure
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
  getPluginsIsmExplain: t.procedure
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
  postPluginsIsmExplain: t.procedure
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
  getPluginsIsmExplainIndex: t.procedure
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
  postPluginsIsmExplainIndex: t.procedure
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
  getPluginsIsmPolicies: t.procedure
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
  putPluginsIsmPolicies: t.procedure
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
  getPluginsIsmPoliciesPolicyId: t.procedure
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
  putPluginsIsmPoliciesPolicyId: t.procedure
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
  deletePluginsIsmPoliciesPolicyId: t.procedure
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
  headPluginsIsmPoliciesPolicyId: t.procedure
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
  postPluginsIsmRemove: t.procedure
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
  postPluginsIsmRemoveIndex: t.procedure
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
  postPluginsIsmRetry: t.procedure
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
  postPluginsIsmRetryIndex: t.procedure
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
  getPluginsKnnNodeIdStats: t.procedure
    .input(
      z.object({
        node_id: z
          .array(z.string())
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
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
  getPluginsKnnNodeIdStatsStat: t.procedure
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
  getPluginsKnnModelsSearch: t.procedure
    .input(
      z.object({
        _source: z
          .array(z.string())
          .meta({
            description:
              'Set to `true` or `false` to return the `_source` field or not, or a list of fields to return.',
          })
          .exactOptional(),
        _source_excludes: z
          .array(z.string())
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .array(z.string())
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z
          .boolean()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        allow_partial_search_results: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Indicate if an error should be returned if there is a partial search failure or timeout.',
          })
          .exactOptional(),
        analyze_wildcard: z
          .boolean()
          .default(false)
          .meta({ description: 'Specify whether wildcard and prefix queries should be analyzed.' })
          .exactOptional(),
        analyzer: z
          .string()
          .meta({ description: 'The analyzer to use for the query string.' })
          .exactOptional(),
        batched_reduce_size: z
          .int32()
          .default(512)
          .meta({
            description:
              'The number of shard results that should be reduced at once on the coordinating node. This value should be used as a protection mechanism to reduce the memory overhead per search request if the potential number of shards in the request can be large.',
          })
          .exactOptional(),
        ccs_minimize_roundtrips: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Indicates whether network round-trips should be minimized as part of cross-cluster search requests execution.',
          })
          .exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z
          .string()
          .meta({
            description:
              'The field to use as default where no field prefix is given in the query string.',
          })
          .exactOptional(),
        docvalue_fields: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of fields to return as the docvalue representation of a field for each hit.',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'Specify whether to return detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        from: z.int32().default(0).meta({ description: 'Starting offset.' }).exactOptional(),
        ignore_throttled: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete, expanded or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        lenient: z
          .boolean()
          .meta({
            description:
              'Specify whether format-based query failures (such as providing text to a numeric field) should be ignored.',
          })
          .exactOptional(),
        max_concurrent_shard_requests: z
          .int32()
          .default(5)
          .meta({
            description:
              'The number of concurrent shard requests per node this search executes concurrently. This value should be used to limit the impact of the search on the cluster in order to limit the number of concurrent shard requests.',
          })
          .exactOptional(),
        pre_filter_shard_size: z
          .int32()
          .meta({
            description:
              'Threshold that enforces a pre-filter round-trip to prefilter search shards based on query rewriting if the number of shards the search request expands to exceeds the threshold. This filter round-trip can limit the number of shards significantly if for instance a shard can not match any documents based on its rewrite method, that is if date filters are mandatory to match but the shard bounds and the query are disjoint.',
          })
          .exactOptional(),
        preference: z
          .string()
          .default('random')
          .meta({ description: 'Specify the node or shard the operation should be performed on.' })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: 'Query in the Lucene query string syntax.' })
          .exactOptional(),
        request_cache: z
          .boolean()
          .meta({
            description:
              'Specify if request cache should be used for this request or not, defaults to index level setting.',
          })
          .exactOptional(),
        rest_total_hits_as_int: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates whether `hits.total` should be rendered as an integer or an object in the rest search response.',
          })
          .exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        seq_no_primary_term: z
          .boolean()
          .meta({
            description:
              'Specify whether to return sequence number and primary term of the last modification of each hit.',
          })
          .exactOptional(),
        size: z
          .int32()
          .default(10)
          .meta({ description: 'Number of hits to return.' })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of <field>:<direction> pairs.' })
          .exactOptional(),
        stats: z
          .array(z.string())
          .meta({
            description: "Specific 'tag' of the request for logging and statistical purposes.",
          })
          .exactOptional(),
        stored_fields: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of stored fields to return.' })
          .exactOptional(),
        suggest_field: z
          .string()
          .meta({ description: 'Specify which field to use for suggestions.' })
          .exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .int32()
          .meta({ description: 'How many suggestions to return in response.' })
          .exactOptional(),
        suggest_text: z
          .string()
          .meta({ description: 'The source text for which the suggestions should be returned.' })
          .exactOptional(),
        terminate_after: z
          .int32()
          .meta({
            description:
              'The maximum number of documents to collect for each shard, upon reaching which the query execution will terminate early.',
          })
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z
          .boolean()
          .meta({
            description:
              'Whether to calculate and return scores even if they are not used for sorting.',
          })
          .exactOptional(),
        track_total_hits: z
          .boolean()
          .meta({
            description:
              'Indicate if the number of documents that match the query should be tracked.',
          })
          .exactOptional(),
        typed_keys: z
          .boolean()
          .meta({
            description:
              'Specify whether aggregation and suggester names should be prefixed by their respective types in the response.',
          })
          .exactOptional(),
        version: z
          .boolean()
          .meta({ description: 'Whether to return document version as part of a hit.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsKnnModelsSearch: t.procedure
    .input(
      z.object({
        _source: z
          .array(z.string())
          .meta({
            description:
              'Set to `true` or `false` to return the `_source` field or not, or a list of fields to return.',
          })
          .exactOptional(),
        _source_excludes: z
          .array(z.string())
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .array(z.string())
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z
          .boolean()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        allow_partial_search_results: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Indicate if an error should be returned if there is a partial search failure or timeout.',
          })
          .exactOptional(),
        analyze_wildcard: z
          .boolean()
          .default(false)
          .meta({ description: 'Specify whether wildcard and prefix queries should be analyzed.' })
          .exactOptional(),
        analyzer: z
          .string()
          .meta({ description: 'The analyzer to use for the query string.' })
          .exactOptional(),
        batched_reduce_size: z
          .int32()
          .default(512)
          .meta({
            description:
              'The number of shard results that should be reduced at once on the coordinating node. This value should be used as a protection mechanism to reduce the memory overhead per search request if the potential number of shards in the request can be large.',
          })
          .exactOptional(),
        ccs_minimize_roundtrips: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Indicates whether network round-trips should be minimized as part of cross-cluster search requests execution.',
          })
          .exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z
          .string()
          .meta({
            description:
              'The field to use as default where no field prefix is given in the query string.',
          })
          .exactOptional(),
        docvalue_fields: z
          .array(z.string())
          .meta({
            description:
              'A comma-separated list of fields to return as the docvalue representation of a field for each hit.',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'Specify whether to return detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        from: z.int32().default(0).meta({ description: 'Starting offset.' }).exactOptional(),
        ignore_throttled: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete, expanded or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        lenient: z
          .boolean()
          .meta({
            description:
              'Specify whether format-based query failures (such as providing text to a numeric field) should be ignored.',
          })
          .exactOptional(),
        max_concurrent_shard_requests: z
          .int32()
          .default(5)
          .meta({
            description:
              'The number of concurrent shard requests per node this search executes concurrently. This value should be used to limit the impact of the search on the cluster in order to limit the number of concurrent shard requests.',
          })
          .exactOptional(),
        pre_filter_shard_size: z
          .int32()
          .meta({
            description:
              'Threshold that enforces a pre-filter round-trip to prefilter search shards based on query rewriting if the number of shards the search request expands to exceeds the threshold. This filter round-trip can limit the number of shards significantly if for instance a shard can not match any documents based on its rewrite method, that is if date filters are mandatory to match but the shard bounds and the query are disjoint.',
          })
          .exactOptional(),
        preference: z
          .string()
          .default('random')
          .meta({ description: 'Specify the node or shard the operation should be performed on.' })
          .exactOptional(),
        q: z
          .string()
          .meta({ description: 'Query in the Lucene query string syntax.' })
          .exactOptional(),
        request_cache: z
          .boolean()
          .meta({
            description:
              'Specify if request cache should be used for this request or not, defaults to index level setting.',
          })
          .exactOptional(),
        rest_total_hits_as_int: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates whether `hits.total` should be rendered as an integer or an object in the rest search response.',
          })
          .exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        seq_no_primary_term: z
          .boolean()
          .meta({
            description:
              'Specify whether to return sequence number and primary term of the last modification of each hit.',
          })
          .exactOptional(),
        size: z
          .int32()
          .default(10)
          .meta({ description: 'Number of hits to return.' })
          .exactOptional(),
        sort: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of <field>:<direction> pairs.' })
          .exactOptional(),
        stats: z
          .array(z.string())
          .meta({
            description: "Specific 'tag' of the request for logging and statistical purposes.",
          })
          .exactOptional(),
        stored_fields: z
          .array(z.string())
          .meta({ description: 'A comma-separated list of stored fields to return.' })
          .exactOptional(),
        suggest_field: z
          .string()
          .meta({ description: 'Specify which field to use for suggestions.' })
          .exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .int32()
          .meta({ description: 'How many suggestions to return in response.' })
          .exactOptional(),
        suggest_text: z
          .string()
          .meta({ description: 'The source text for which the suggestions should be returned.' })
          .exactOptional(),
        terminate_after: z
          .int32()
          .meta({
            description:
              'The maximum number of documents to collect for each shard, upon reaching which the query execution will terminate early.',
          })
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z
          .boolean()
          .meta({
            description:
              'Whether to calculate and return scores even if they are not used for sorting.',
          })
          .exactOptional(),
        track_total_hits: z
          .boolean()
          .meta({
            description:
              'Indicate if the number of documents that match the query should be tracked.',
          })
          .exactOptional(),
        typed_keys: z
          .boolean()
          .meta({
            description:
              'Specify whether aggregation and suggester names should be prefixed by their respective types in the response.',
          })
          .exactOptional(),
        version: z
          .boolean()
          .meta({ description: 'Whether to return document version as part of a hit.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsKnnModelsTrain: t.procedure
    .input(
      z.object({
        preference: z
          .string()
          .meta({ description: 'Preferred node to execute training.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        training_index: z.string(),
        training_field: z.string(),
        dimension: z.int32(),
        max_training_vector_count: z.int32().exactOptional(),
        search_size: z.int32().exactOptional(),
        description: z.string().exactOptional(),
        mode: z.string().exactOptional(),
        compression_level: z.string().exactOptional(),
        method: KnnCommonKnnMethodSchema.exactOptional(),
        spaceType: z.string().exactOptional(),
      }),
    )
    .output(z.object({ model_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsKnnModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z.string().meta({ description: 'The id of the model.' }),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsKnnModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z.string().meta({ description: 'The id of the model.' }),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonDeletedModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsKnnModelsModelIdTrain: t.procedure
    .input(
      z.object({
        model_id: z.string().meta({ description: 'The id of the model.' }),
        preference: z
          .string()
          .meta({ description: 'Preferred node to execute training.' })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        training_index: z.string(),
        training_field: z.string(),
        dimension: z.int32(),
        max_training_vector_count: z.int32().exactOptional(),
        search_size: z.int32().exactOptional(),
        description: z.string().exactOptional(),
        mode: z.string().exactOptional(),
        compression_level: z.string().exactOptional(),
        method: KnnCommonKnnMethodSchema.exactOptional(),
        spaceType: z.string().exactOptional(),
      }),
    )
    .output(z.object({ model_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsKnnStats: t.procedure
    .input(
      z.object({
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
  getPluginsKnnStatsStat: t.procedure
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
  getPluginsKnnWarmupIndex: t.procedure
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
  getPluginsLtrNodeIdStats: t.procedure
    .input(
      z.object({
        node_id: z
          .array(z.string())
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsLtrNodeIdStatsStat: t.procedure
    .input(
      z.object({
        node_id: z
          .array(z.string())
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        stat: z.xor([
          LtrCommonLtrStatNameSchema,
          z
            .array(LtrCommonLtrStatNameSchema)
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
    .output(LtrCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsLtrStats: t.procedure
    .input(
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsLtrStatsStat: t.procedure
    .input(
      z.object({
        stat: z.xor([
          LtrCommonLtrStatNameSchema,
          z
            .array(LtrCommonLtrStatNameSchema)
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
    .output(LtrCommonStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlExecuteAlgorithmName: t.procedure
    .input(
      z.object({
        algorithm_name: MlCommonFunctionNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        operation: MlCommonLocalSampleCalculatorOperationSchema.meta({
          description: 'The calculator operation.',
        }).exactOptional(),
        input_data: z.array(z.number()).meta({ description: 'The input data.' }).exactOptional(),
        index_name: z.string().meta({ description: 'The index name.' }).exactOptional(),
        attribute_field_names: z
          .array(z.string())
          .meta({ description: 'The attribute field names' })
          .exactOptional(),
        aggregations: z.array(MlCommonAggregationSchema).exactOptional(),
        time_field_name: z.string().meta({ description: 'The time field name.' }).exactOptional(),
        start_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The start time.' })
          .exactOptional(),
        end_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The end time.' })
          .exactOptional(),
        min_time_interval: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The minimum time interval.' })
          .exactOptional(),
        num_outputs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of outputs.' })
          .exactOptional(),
        metrics: z
          .array(z.array(z.number()))
          .meta({ description: 'The metrics input.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonExecuteAlgorithmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlPredictAlgorithmNameModelId: t.procedure
    .input(
      z.object({
        algorithm_name: z.string(),
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        input_query: MlCommonInputQuerySchema.exactOptional(),
        input_index: z.array(z.string()).meta({ description: 'The input index.' }).exactOptional(),
        text_docs: z.array(z.string()).meta({ description: 'The text documents.' }).exactOptional(),
        return_number: z
          .boolean()
          .meta({ description: 'Whether to return bytes in model output.' })
          .exactOptional(),
        target_response: z
          .array(z.string())
          .meta({ description: 'The target response.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonPredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlTrainPredictAlgorithmName: t.procedure
    .input(
      z.object({
        algorithm_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonTrainParametersSchema.exactOptional(),
        input_query: MlCommonInputQuerySchema.exactOptional(),
        input_index: z.array(z.string()).meta({ description: 'The input index.' }).exactOptional(),
        input_data: MlCommonPredictionResultSchema.exactOptional(),
      }),
    )
    .output(MlCommonTrainPredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlTrainAlgorithmName: t.procedure
    .input(
      z.object({
        algorithm_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonTrainParametersSchema.exactOptional(),
        input_query: MlCommonInputQuerySchema.exactOptional(),
        input_index: z.array(z.string()).meta({ description: 'The input index.' }).exactOptional(),
      }),
    )
    .output(MlCommonTrainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlNodeIdStats: t.procedure
    .input(
      z.object({
        node_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlNodeIdStatsStat: t.procedure
    .input(
      z.object({
        node_id: z.string(),
        stat: z.xor([MlCommonMlStatNameSchema, z.array(MlCommonMlStatNameSchema)]),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlAgentsRegister: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string(),
        type: z.string(),
        description: z.string().exactOptional(),
        tools: z.array(MlCommonToolItemsSchema).exactOptional(),
        parameters: MlCommonParametersSchema.exactOptional(),
        app_type: z.string().exactOptional(),
        memory: MlCommonMemorySchema.exactOptional(),
        llm: MlCommonLLMSchema.exactOptional(),
      }),
    )
    .output(z.object({ agent_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlAgentsSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of agents to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlAgentsSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of agents to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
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
  postPluginsMlAgentsAgentIdExecute: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonParametersSchema,
        'parameters.verbose': z
          .boolean()
          .meta({ description: 'Whether to provide verbose output.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonPredictResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlAgentsAgentIdExecuteStream: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonParametersSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlConnectorsCreate: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string(),
        description: z.string(),
        version: z.int(),
        protocol: MlCommonConnectorProtocolSchema,
        credential: MlCommonCredentialSchema,
        parameters: MlCommonParametersSchema,
        client_config: MlCommonClientConfigSchema.exactOptional(),
        actions: z.array(MlCommonActionSchema),
      }),
    )
    .output(z.object({ connector_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlConnectorsSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of connectors to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlConnectorsSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of connectors to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlConnectorsConnectorId: t.procedure
    .input(
      z.object({
        connector_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetConnectorResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlConnectorsConnectorId: t.procedure
    .input(
      z.object({
        connector_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: CommonNameSchema.exactOptional(),
        description: z.string().meta({ description: 'The connector description.' }).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        protocol: MlCommonConnectorProtocolSchema.exactOptional(),
        parameters: MlCommonParametersSchema.exactOptional(),
        credential: MlCommonCredentialSchema.exactOptional(),
        actions: z.array(MlCommonActionSchema).exactOptional(),
        backend_roles: z
          .array(z.string())
          .meta({ description: 'The backend roles.' })
          .exactOptional(),
        access_mode: MlCommonModelGroupAccessModeSchema.exactOptional(),
        'parameters.skip_validating_missing_parameters': z
          .boolean()
          .meta({ description: 'Whether to skip validating missing parameters.' })
          .exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlConnectorsConnectorId: t.procedure
    .input(
      z.object({
        connector_id: z.string(),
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
  getPluginsMlControllersModelId: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        user_rate_limiter: z.record(z.string(), MlCommonRateLimiterSchema).exactOptional(),
        model_id: CommonNameSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlControllersModelId: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        user_rate_limiter: z.record(z.string(), MlCommonRateLimiterSchema).exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlControllersModelId: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        user_rate_limiter: z.record(z.string(), MlCommonRateLimiterSchema).exactOptional(),
      }),
    )
    .output(
      z.object({
        model_id: CommonNameSchema.exactOptional(),
        status: MlCommonStatusSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlControllersModelId: t.procedure
    .input(
      z.object({
        model_id: z.string(),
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
  getPluginsMlMemory: t.procedure
    .input(
      z.object({
        max_results: z
          .int32()
          .meta({
            description:
              'The maximum number of results to return. If there are fewer memories than the number set in `max_results`, the response returns only the number of memories that exist. Default is `10`.',
          })
          .exactOptional(),
        next_token: z
          .int32()
          .meta({
            description:
              'The index of the first memory in the sorted list of memories to return. Memories are ordered by `create_time`. For example, if memories `A`, `B`, and `C` exist, `next_token=1` returns memories `B` and `C`. Default is `0` (return all memories).',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        memories: z.array(MlCommonMemorySchema),
        next_token: z
          .int32()
          .meta({
            description: 'The index of the next memory after the last memory in the returned list.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemory: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: CommonNameSchema.exactOptional(),
      }),
    )
    .output(z.object({ memory_id: CommonNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryContainersCreate: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: CommonNameSchema,
        description: z.string().exactOptional(),
        configuration: MlCommonMemoryContainerConfigurationSchema,
      }),
    )
    .output(
      z.object({
        status: z.string().exactOptional(),
        memory_container_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryContainersSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of memory containers to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryContainersSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of memory containers to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryContainersMemoryContainerId: t.procedure
    .input(
      z.object({
        memory_container_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetMemoryContainerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlMemoryContainersMemoryContainerId: t.procedure
    .input(
      z.object({
        memory_container_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: CommonNameSchema.exactOptional(),
        description: z.string().exactOptional(),
        configuration: MlCommonMemoryContainerConfigurationSchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlMemoryContainersMemoryContainerId: t.procedure
    .input(
      z.object({
        memory_container_id: z.string(),
        delete_all_memories: z.boolean().default(false).exactOptional(),
        delete_memories: z.array(MlCommonMemoryTypeSchema).exactOptional(),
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
  postPluginsMlMemoryContainersMemoryContainerIdMemories: t.procedure
    .input(
      z.object({
        memory_container_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        messages: z.array(MlCommonMessageSchema).exactOptional(),
        structured_data: z.any().exactOptional(),
        binary_data: z
          .string()
          .meta({ description: 'Binary data content encoded as Base64 string.' })
          .exactOptional(),
        payload_type: z.string().meta({ description: 'The type of payload.' }).exactOptional(),
        namespace: MlCommonNamespaceSchema.exactOptional(),
        metadata: MlCommonMetadataSchema.exactOptional(),
        tags: z.any().exactOptional(),
        infer: z
          .boolean()
          .meta({ description: 'Whether to use LLM to extract key information.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        session_id: z
          .string()
          .meta({ description: 'Session ID associated with the memory.' })
          .exactOptional(),
        working_memory_id: z
          .string()
          .meta({ description: 'The ID for the creating working memory entry.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeDeleteByQuery: t.procedure
    .input(
      z.object({
        memory_container_id: z.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(MlCommonDeleteAgenticMemoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeSearch: t.procedure
    .input(
      z.object({
        memory_container_id: z.string(),
        type: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of memory containers to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: t.procedure
    .input(
      z.object({
        id: z.string(),
        memory_container_id: z.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetAgenticMemoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: t.procedure
    .input(
      z.object({
        id: z.string(),
        memory_container_id: z.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        additional_info: MlCommonAdditionalInfoSchema.exactOptional(),
        agents: z.any().exactOptional(),
        binary_data: z.any().exactOptional(),
        memory: z.string().meta({ description: 'The updated memory content.' }).exactOptional(),
        messages: z.array(MlCommonMessageSchema).exactOptional(),
        metadata: MlCommonMetadataSchema.exactOptional(),
        structured_data: z.any().exactOptional(),
        summary: z.string().meta({ description: 'The summary of the session.' }).exactOptional(),
        tags: z.any().exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: t.procedure
    .input(
      z.object({
        id: z.string(),
        memory_container_id: z.string(),
        type: MlCommonMemoryTypeSchema,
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
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesSessions: t.procedure
    .input(
      z.object({
        memory_container_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        session_id: z.string().meta({ description: 'Custom session ID.' }).exactOptional(),
        summary: z
          .string()
          .meta({ description: 'Session summary or description.' })
          .exactOptional(),
        metadata: MlCommonMetadataSchema.exactOptional(),
        namespace: MlCommonNamespaceSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        session_id: z
          .string()
          .meta({ description: 'The ID of the created session.' })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'Satus of the creation operation.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemorySearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of memories to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemorySearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of memories to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMemoryId: t.procedure
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonMemorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlMemoryMemoryId: t.procedure
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: CommonNameSchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlMemoryMemoryId: t.procedure
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ description: 'Whether the memory was deleted successfully.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMemoryIdSearch: t.procedure
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of messages to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryMemoryIdSearch: t.procedure
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of messages to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMemoryIdMessages: t.procedure
    .input(
      z.object({
        memory_id: z.string(),
        max_results: z.int32().exactOptional(),
        next_token: z.int32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z.array(MlCommonMessageSchema),
        next_token: z
          .int32()
          .meta({
            description:
              'The index of the next message after the last message in the returned list.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlMemoryMemoryIdMessages: t.procedure
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        input: z.string().meta({ description: 'The question in the message.' }).exactOptional(),
        prompt_template: z.string().meta({ description: 'The prompt template.' }).exactOptional(),
        response: z.string().meta({ description: 'The answer to the question.' }).exactOptional(),
        origin: z
          .string()
          .meta({ description: 'The system name that generated the response.' })
          .exactOptional(),
        additional_info: MlCommonAdditionalInfoSchema.exactOptional(),
      }),
    )
    .output(z.object({ message_id: CommonNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMessageMessageId: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlMemoryMessageMessageId: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        input: z.string().meta({ description: 'The question in the message.' }).exactOptional(),
        prompt_template: z.string().meta({ description: 'The prompt template.' }).exactOptional(),
        response: z.string().meta({ description: 'The answer to the question.' }).exactOptional(),
        origin: z
          .string()
          .meta({ description: 'The system name that generated the response.' })
          .exactOptional(),
        additional_info: MlCommonAdditionalInfoSchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlMemoryMessageMessageIdTraces: t.procedure
    .input(
      z.object({
        message_id: z.string(),
        max_results: z.int32().exactOptional(),
        next_token: z.int32().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ traces: z.array(MlCommonMessageSchema), next_token: z.int32().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelGroupsRegister: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The model group name.' }),
        description: z
          .string()
          .meta({ description: 'The model group description.' })
          .exactOptional(),
        access_mode: MlCommonModelGroupAccessModeSchema.meta({
          description: 'The model group access mode.',
        }).exactOptional(),
        backend_roles: z
          .array(z.string())
          .meta({ description: 'The backend roles.' })
          .exactOptional(),
        add_all_backend_roles: z
          .boolean()
          .meta({ description: 'The add all backend roles.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonModelGroupRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlModelGroupsSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of model groups to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelGroupsSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of model groups to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlModelGroupsModelGroupId: t.procedure
    .input(
      z.object({
        model_group_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonModelGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlModelGroupsModelGroupId: t.procedure
    .input(
      z.object({
        model_group_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The model group name.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The model group description.' })
          .exactOptional(),
        add_all_backend_roles: z
          .boolean()
          .meta({ description: 'Whether to include all backend roles.' })
          .exactOptional(),
        model_access_name: z
          .string()
          .meta({ description: 'The model access name' })
          .exactOptional(),
        backend_roles: z
          .array(z.string())
          .meta({ description: 'The backend roles.' })
          .exactOptional(),
        add_backend_roles: z
          .array(z.string())
          .meta({ description: 'The backend roles to add.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonUpdateModelGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlModelGroupsModelGroupId: t.procedure
    .input(
      z.object({
        model_group_id: z.string(),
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
  postPluginsMlModelsRegister: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The model name.' }),
        version: CommonVersionStringSchema.exactOptional(),
        model_format: MlCommonModelFormatSchema.exactOptional(),
        description: z.string().meta({ description: 'The model description.' }).exactOptional(),
        model_group_id: CommonIdSchema.exactOptional(),
        model_content_hash_value: z
          .string()
          .meta({ description: 'The model content hash value.' })
          .exactOptional(),
        model_config: MlCommonModelConfigSchema.exactOptional(),
        url: z.string().meta({ description: 'The model URL.' }).exactOptional(),
        function_name: z.string().meta({ description: 'The function name.' }).exactOptional(),
        connector_id: z.string().meta({ description: 'The connector ID.' }).exactOptional(),
      }),
    )
    .output(
      z.object({ status: z.string(), task_id: z.string(), model_id: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsRegisterMeta: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The model name.' }),
        version: CommonVersionStringSchema,
        function_name: MlCommonFunctionNameSchema.exactOptional(),
        model_format: MlCommonModelFormatSchema,
        model_group_id: CommonIdSchema.exactOptional(),
        model_content_hash_value: z.string().meta({ description: 'The model content hash value.' }),
        model_config: MlCommonModelConfigSchema,
        total_chunks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of chunks the model is split into.' }),
        url: z.string().meta({ description: 'The model URL.' }).exactOptional(),
        description: z.string().meta({ description: 'The model description.' }).exactOptional(),
      }),
    )
    .output(z.object({ status: z.string(), model_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlModelsSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of models to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of models to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsUndeploy: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
      }),
    )
    .output(MlCommonUndeployModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsUnload: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
      }),
    )
    .output(MlCommonUnloadModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsUpload: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The model name.' }),
        version: CommonVersionStringSchema,
        model_format: MlCommonModelFormatSchema.exactOptional(),
        description: z.string().meta({ description: 'The model description.' }).exactOptional(),
        model_group_id: CommonIdSchema.exactOptional(),
      }),
    )
    .output(z.object({ status: z.string(), task_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsMlModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        connector: z
          .object({})
          .meta({ description: 'The connector to use for the model.' })
          .exactOptional(),
        connector_id: z.string().meta({ description: 'The connector ID.' }).exactOptional(),
        is_enabled: z
          .boolean()
          .meta({ description: 'Whether the model is enabled.' })
          .exactOptional(),
        description: z.string().meta({ description: 'The model description.' }).exactOptional(),
        model_config: MlCommonModelConfigSchema.exactOptional(),
        name: z.string().meta({ description: 'The model name.' }).exactOptional(),
        rate_limiter: MlCommonRateLimiterSchema.exactOptional(),
        guardrails: MlCommonGuardrailsSchema.exactOptional(),
        interface: z.object({}).meta({ description: 'The model interface.' }).exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z.string(),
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
  postPluginsMlModelsModelIdDeploy: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ status: z.string(), task_id: z.string(), task_type: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdLoad: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ status: z.string(), task_id: z.string(), task_type: MlCommonMlTaskTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdPredict: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query_text: z.string().meta({ description: 'The query text.' }).exactOptional(),
        text_docs: z.array(z.string()).meta({ description: 'The text documents.' }),
      }),
    )
    .output(MlCommonPredictModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdPredictStream: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonParametersSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdUndeploy: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
      }),
    )
    .output(MlCommonUndeployModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdUnload: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
      }),
    )
    .output(MlCommonUnloadModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdChunkChunkNumber: t.procedure
    .input(
      z.object({
        chunk_number: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        chunk: z.string().meta({ description: 'The model chunk.' }),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the chunk upload operation.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsModelIdUploadChunkChunkNumber: t.procedure
    .input(
      z.object({
        chunk_number: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        chunk: z.string().meta({ description: 'The model chunk.' }),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the chunk upload operation.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlModelsMeta: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The model name.' }),
        version: CommonVersionStringSchema,
        function_name: MlCommonFunctionNameSchema.exactOptional(),
        model_format: MlCommonModelFormatSchema,
        model_group_id: CommonIdSchema.exactOptional(),
        model_content_hash_value: z.string().meta({ description: 'The model content hash value.' }),
        model_config: MlCommonModelConfigSchema,
        total_chunks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of chunks the model is split into.' }),
        url: z.string().meta({ description: 'The model URL.' }).exactOptional(),
        description: z.string().meta({ description: 'The model description.' }).exactOptional(),
      }),
    )
    .output(z.object({ status: z.string(), model_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfile: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
        task_ids: z.array(CommonIdSchema).exactOptional(),
        return_all_tasks: z
          .boolean()
          .meta({ description: 'Whether to return all tasks.' })
          .exactOptional(),
        return_all_models: z
          .boolean()
          .meta({ description: 'Whether to return all models.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfileModels: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
        task_ids: z.array(CommonIdSchema).exactOptional(),
        return_all_tasks: z
          .boolean()
          .meta({ description: 'Whether to return all tasks.' })
          .exactOptional(),
        return_all_models: z
          .boolean()
          .meta({ description: 'Whether to return all models.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfileModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
        task_ids: z.array(CommonIdSchema).exactOptional(),
        return_all_tasks: z
          .boolean()
          .meta({ description: 'Whether to return all tasks.' })
          .exactOptional(),
        return_all_models: z
          .boolean()
          .meta({ description: 'Whether to return all models.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfileTasks: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
        task_ids: z.array(CommonIdSchema).exactOptional(),
        return_all_tasks: z
          .boolean()
          .meta({ description: 'Whether to return all tasks.' })
          .exactOptional(),
        return_all_models: z
          .boolean()
          .meta({ description: 'Whether to return all models.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlProfileTasksTaskId: t.procedure
    .input(
      z.object({
        task_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
        task_ids: z.array(CommonIdSchema).exactOptional(),
        return_all_tasks: z
          .boolean()
          .meta({ description: 'Whether to return all tasks.' })
          .exactOptional(),
        return_all_models: z
          .boolean()
          .meta({ description: 'Whether to return all models.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonGetProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlStats: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlStatsStat: t.procedure
    .input(
      z.object({
        stat: z.xor([MlCommonMlStatNameSchema, z.array(MlCommonMlStatNameSchema)]),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlTasksSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of tasks to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlTasksSearch: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of tasks to return.' })
          .exactOptional(),
        sort: CommonSortSchema.meta({ description: 'The sort order.' }).exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlTasksTaskId: t.procedure
    .input(
      z.object({
        task_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsMlTasksTaskId: t.procedure
    .input(
      z.object({
        task_id: z.string(),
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
  getPluginsMlTools: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(MlCommonToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsMlToolsExecuteToolName: t.procedure
    .input(
      z.object({
        tool_name: MlCommonToolNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonParametersSchema.exactOptional(),
      }),
    )
    .output(MlCommonExecuteToolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsMlToolsToolName: t.procedure
    .input(
      z.object({
        tool_name: MlCommonToolNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNeuralNodeIdStats: t.procedure
    .input(
      z.object({
        node_id: z.string(),
        flat_stat_paths: z.boolean().default(false).exactOptional(),
        include_all_nodes: z.boolean().default(true).exactOptional(),
        include_individual_nodes: z.boolean().default(true).exactOptional(),
        include_info: z.boolean().default(true).exactOptional(),
        include_metadata: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNeuralNodeIdStatsStat: t.procedure
    .input(
      z.object({
        node_id: z.string(),
        stat: z.xor([NeuralCommonNeuralStatNameSchema, z.array(NeuralCommonNeuralStatNameSchema)]),
        flat_stat_paths: z.boolean().default(false).exactOptional(),
        include_all_nodes: z.boolean().default(true).exactOptional(),
        include_individual_nodes: z.boolean().default(true).exactOptional(),
        include_info: z.boolean().default(true).exactOptional(),
        include_metadata: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNeuralStats: t.procedure
    .input(
      z.object({
        flat_stat_paths: z.boolean().default(false).exactOptional(),
        include_all_nodes: z.boolean().default(true).exactOptional(),
        include_individual_nodes: z.boolean().default(true).exactOptional(),
        include_info: z.boolean().default(true).exactOptional(),
        include_metadata: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNeuralStatsStat: t.procedure
    .input(
      z.object({
        stat: z.xor([NeuralCommonNeuralStatNameSchema, z.array(NeuralCommonNeuralStatNameSchema)]),
        flat_stat_paths: z.boolean().default(false).exactOptional(),
        include_all_nodes: z.boolean().default(true).exactOptional(),
        include_individual_nodes: z.boolean().default(true).exactOptional(),
        include_info: z.boolean().default(true).exactOptional(),
        include_metadata: z.boolean().default(false).exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsChannels: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        start_index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        total_hits: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        total_hit_relation: NotificationsCommonTotalHitRelationSchema.exactOptional(),
        channel_list: z.array(NotificationsCommonNotificationChannelSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsConfigs: t.procedure
    .input(
      z.object({
        'chime.url': z.string().exactOptional(),
        'chime.url.keyword': z.string().exactOptional(),
        config_id: z.string().exactOptional(),
        config_id_list: z.array(z.string()).exactOptional(),
        config_type: NotificationsCommonNotificationConfigTypeSchema.exactOptional(),
        created_time_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        description: z.string().exactOptional(),
        'description.keyword': z.string().exactOptional(),
        'email.email_account_id': z.string().exactOptional(),
        'email.email_group_id_list': z.string().exactOptional(),
        'email.recipient_list.recipient': z.string().exactOptional(),
        'email.recipient_list.recipient.keyword': z.string().exactOptional(),
        'email_group.recipient_list.recipient': z.string().exactOptional(),
        'email_group.recipient_list.recipient.keyword': z.string().exactOptional(),
        is_enabled: z.boolean().exactOptional(),
        last_updated_time_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        'microsoft_teams.url': z.string().exactOptional(),
        'microsoft_teams.url.keyword': z.string().exactOptional(),
        name: z.string().exactOptional(),
        'name.keyword': z.string().exactOptional(),
        query: z.string().exactOptional(),
        'ses_account.from_address': z.string().exactOptional(),
        'ses_account.from_address.keyword': z.string().exactOptional(),
        'ses_account.region': z.string().exactOptional(),
        'ses_account.role_arn': z.string().exactOptional(),
        'ses_account.role_arn.keyword': z.string().exactOptional(),
        'slack.url': z.string().exactOptional(),
        'slack.url.keyword': z.string().exactOptional(),
        'smtp_account.from_address': z.string().exactOptional(),
        'smtp_account.from_address.keyword': z.string().exactOptional(),
        'smtp_account.host': z.string().exactOptional(),
        'smtp_account.host.keyword': z.string().exactOptional(),
        'smtp_account.method': z.string().exactOptional(),
        'sns.role_arn': z.string().exactOptional(),
        'sns.role_arn.keyword': z.string().exactOptional(),
        'sns.topic_arn': z.string().exactOptional(),
        'sns.topic_arn.keyword': z.string().exactOptional(),
        text_query: z.string().exactOptional(),
        'webhook.url': z.string().exactOptional(),
        'webhook.url.keyword': z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        sort_field: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        from_index: z.int32().exactOptional(),
        max_items: z.int32().exactOptional(),
      }),
    )
    .output(NotificationsCommonGetConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsNotificationsConfigs: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        config_id: z.string().exactOptional(),
        config: NotificationsCommonNotificationsConfigItemSchema,
      }),
    )
    .output(z.object({ config_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsNotificationsConfigs: t.procedure
    .input(
      z.object({
        config_id: z.string(),
        config_id_list: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NotificationsCommonDeleteConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsConfigsConfigId: t.procedure
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NotificationsCommonGetConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsNotificationsConfigsConfigId: t.procedure
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        config: NotificationsCommonNotificationsConfigItemSchema,
      }),
    )
    .output(z.object({ config_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsNotificationsConfigsConfigId: t.procedure
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NotificationsCommonDeleteConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsFeatureTestConfigId: t.procedure
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        event_source: NotificationsCommonEventSourceSchema.exactOptional(),
        status_list: z.array(NotificationsCommonEventStatusSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsNotificationsFeatureTestConfigId: t.procedure
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        event_source: NotificationsCommonEventSourceSchema.exactOptional(),
        status_list: z.array(NotificationsCommonEventStatusSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsNotificationsFeatures: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        allowed_config_type_list: z
          .array(NotificationsCommonNotificationConfigTypeSchema)
          .exactOptional(),
        plugin_features: NotificationsCommonNotificationsPluginFeaturesMapSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsObservabilityLocalStats: t.procedure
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
  getPluginsObservabilityObject: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ObservabilityCommonObservabilityObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsObservabilityObject: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        objectId: z
          .string()
          .meta({ description: 'The unique identifier of the observability object.' }),
        lastUpdatedTimeMs: z
          .int()
          .meta({ description: 'When the object was last updated in milliseconds.' })
          .exactOptional(),
        createdTimeMs: z
          .int()
          .meta({ description: 'When the object was created in milliseconds.' })
          .exactOptional(),
        tenant: z
          .string()
          .meta({ description: 'The tenant associated with the observability object.' })
          .exactOptional(),
        operationalPanel: ObservabilityCommonOperationalPanelSchema.exactOptional(),
        savedVisualization: ObservabilityCommonSavedVisualizationSchema.exactOptional(),
        savedQuery: ObservabilityCommonSavedQuerySchema.exactOptional(),
      }),
    )
    .output(z.object({ objectId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsObservabilityObject: t.procedure
    .input(
      z.object({
        objectId: z.string().exactOptional(),
        objectIdList: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        deleteResponseList: z
          .record(z.string(), z.string())
          .meta({ description: 'The list of deletion responses for each object.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsObservabilityObjectObjectId: t.procedure
    .input(
      z.object({
        object_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ObservabilityCommonObservabilityObjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsObservabilityObjectObjectId: t.procedure
    .input(
      z.object({
        object_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        objectId: z
          .string()
          .meta({ description: 'The unique identifier of the observability object.' }),
        lastUpdatedTimeMs: z
          .int()
          .meta({ description: 'When the object was last updated in milliseconds.' })
          .exactOptional(),
        createdTimeMs: z
          .int()
          .meta({ description: 'When the object was created in milliseconds.' })
          .exactOptional(),
        tenant: z
          .string()
          .meta({ description: 'The tenant associated with the observability object.' })
          .exactOptional(),
        operationalPanel: ObservabilityCommonOperationalPanelSchema.exactOptional(),
        savedVisualization: ObservabilityCommonSavedVisualizationSchema.exactOptional(),
        savedQuery: ObservabilityCommonSavedQuerySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        objectId: z
          .string()
          .meta({ description: 'The unique identifier of the updated observability object.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsObservabilityObjectObjectId: t.procedure
    .input(
      z.object({
        object_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        deleteResponseList: z
          .record(z.string(), z.string())
          .meta({ description: 'The list of deletion response for each object.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsPpl: t.procedure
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
  postPluginsPplExplain: t.procedure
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
  getPluginsPplStats: t.procedure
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
  postPluginsPplStats: t.procedure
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
  getPluginsQueryDatasources: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(QueryCommonDataSourceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsQueryDatasources: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The name of the data source.' }),
        description: z
          .string()
          .meta({ description: 'The description of the data source.' })
          .exactOptional(),
        connector: z.string().meta({ description: 'The connector type for the data source.' }),
        allowedRoles: z
          .array(z.string().meta({ description: 'The roles allowed to access this data source.' }))
          .exactOptional(),
        properties: z
          .any()
          .meta({ description: 'The configuration properties for the data source.' }),
        resultIndex: z.string().meta({ description: 'The index where query results are stored.' }),
        status: z.string().meta({ description: 'The current status of the data source.' }),
        configuration: QueryCommonDataSourceConfigurationSchema.exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsQueryDatasources: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The name of the data source.' }),
        description: z
          .string()
          .meta({ description: 'The description of the data source.' })
          .exactOptional(),
        connector: z.string().meta({ description: 'The connector type for the data source.' }),
        allowedRoles: z
          .array(z.string().meta({ description: 'The roles allowed to access this data source.' }))
          .exactOptional(),
        properties: z
          .any()
          .meta({ description: 'The configuration properties for the data source.' }),
        resultIndex: z.string().meta({ description: 'The index where query results are stored.' }),
        status: z.string().meta({ description: 'The current status of the data source.' }),
        configuration: QueryCommonDataSourceConfigurationSchema.exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsQueryDatasourcesDatasourceName: t.procedure
    .input(
      z.object({
        datasource_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(QueryCommonDataSourceRetrieveSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsQueryDatasourcesDatasourceName: t.procedure
    .input(
      z.object({
        datasource_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsQuerySettings: t.procedure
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
  postPluginsRefreshSearchAnalyzersIndex: t.procedure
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
  postPluginsReplicationAutofollow: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        leader_alias: CommonIndexAliasSchema.exactOptional(),
        name: z.string().meta({ description: 'The name of the replication rule.' }).exactOptional(),
        pattern: z
          .string()
          .meta({ description: 'The pattern used to match indices for replication.' })
          .exactOptional(),
        use_roles: ReplicationCommonUseRolesSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsReplicationAutofollow: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        leader_alias: CommonIndexAliasSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the replication rule to delete.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsReplicationIndexPause: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsReplicationIndexResume: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsReplicationIndexStart: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        leader_alias: CommonIndexAliasSchema.exactOptional(),
        leader_index: CommonIndexNameSchema.exactOptional(),
        use_roles: ReplicationCommonUseRolesSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsReplicationIndexStatus: t.procedure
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
    .output(ReplicationCommonStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsReplicationIndexStop: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.object({}),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsReplicationIndexUpdate: t.procedure
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        settings: z
          .intersection(
            z.object({
              'index.number_of_shards': z
                .int()
                .meta({ description: 'The number of shards for the index.' })
                .exactOptional(),
              'index.number_of_replicas': z
                .int()
                .meta({ description: 'The number of replicas for the index.' })
                .exactOptional(),
            }),
            ReplicationCommonSettingsBodySchema,
          )
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsReplicationAutofollowStats: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ReplicationCommonAutoFollowStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsReplicationFollowerStats: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ReplicationCommonFollowerStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsReplicationLeaderStats: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ReplicationCommonLeaderStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsRollupJobsId: t.procedure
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
  putPluginsRollupJobsId: t.procedure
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
  deletePluginsRollupJobsId: t.procedure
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
  getPluginsRollupJobsIdExplain: t.procedure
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
  postPluginsRollupJobsIdStart: t.procedure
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
  postPluginsRollupJobsIdStop: t.procedure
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
  getPluginsSearchRelevanceNodeIdStats: t.procedure
    .input(
      z.object({
        node_id: z.string(),
        flat_stat_paths: z.string().exactOptional(),
        include_all_nodes: z.string().exactOptional(),
        include_individual_nodes: z.string().exactOptional(),
        include_info: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          info: z.object({}).exactOptional(),
          all_nodes: z.object({}).exactOptional(),
          nodes: z.object({}),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceNodeIdStatsStat: t.procedure
    .input(
      z.object({
        node_id: z.string(),
        stat: z.string(),
        flat_stat_paths: z.string().exactOptional(),
        include_all_nodes: z.string().exactOptional(),
        include_individual_nodes: z.string().exactOptional(),
        include_info: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          info: z.object({}).exactOptional(),
          all_nodes: z.object({}).exactOptional(),
          nodes: z.object({}),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceExperiments: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSearchRelevanceExperiments: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.union([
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
      z.object({
        experiment_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceExperimentsExperimentId: t.procedure
    .input(
      z.object({
        experiment_id: z.string(),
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
  getPluginsSearchRelevanceExperimentsSchedule: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSearchRelevanceExperimentsSchedule: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        experimentId: z.string().exactOptional(),
        cronExpression: z.string().exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPostScheduledExperimentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceExperimentsScheduleExperimentId: t.procedure
    .input(
      z.object({
        experiment_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceExperimentsScheduleExperimentId: t.procedure
    .input(
      z.object({
        experiment_id: z.string(),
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
  getPluginsSearchRelevanceJudgments: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSearchRelevanceJudgments: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        body: z.xor([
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
      z.object({
        judgment_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceJudgmentsJudgmentId: t.procedure
    .input(
      z.object({
        judgment_id: z.string(),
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
  getPluginsSearchRelevanceQuerySets: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSearchRelevanceQuerySets: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        sampling: z.string().exactOptional(),
        querySetQueries: z.array(z.object({})).exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPutQuerySetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSearchRelevanceQuerySets: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        sampling: z.string().exactOptional(),
        querySetSize: z.int().exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPostQuerySetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceQuerySetsQuerySetId: t.procedure
    .input(
      z.object({
        query_set_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceQuerySetsQuerySetId: t.procedure
    .input(
      z.object({
        query_set_id: z.string(),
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
  getPluginsSearchRelevanceSearchConfigurations: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSearchRelevanceSearchConfigurations: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().exactOptional(),
        index: z.string().exactOptional(),
        query: z.string().exactOptional(),
        searchPipeline: z.string().exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPutSearchConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceSearchConfigurationsSearchConfigurationId: t.procedure
    .input(
      z.object({
        search_configuration_id: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSearchRelevanceSearchConfigurationsSearchConfigurationId: t.procedure
    .input(
      z.object({
        search_configuration_id: z.string(),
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
  getPluginsSearchRelevanceStats: t.procedure
    .input(
      z.object({
        flat_stat_paths: z.string().exactOptional(),
        include_all_nodes: z.string().exactOptional(),
        include_individual_nodes: z.string().exactOptional(),
        include_info: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          info: z.object({}).exactOptional(),
          all_nodes: z.object({}).exactOptional(),
          nodes: z.object({}),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSearchRelevanceStatsStat: t.procedure
    .input(
      z.object({
        stat: z.string(),
        flat_stat_paths: z.string().exactOptional(),
        include_all_nodes: z.string().exactOptional(),
        include_individual_nodes: z.string().exactOptional(),
        include_info: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          info: z.object({}).exactOptional(),
          all_nodes: z.object({}).exactOptional(),
          nodes: z.object({}),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityAnalyticsAlerts: t.procedure
    .input(
      z.object({
        alertState: SecurityAnalyticsAlertsAlertStateSchema.exactOptional(),
        detectorType: z.string().exactOptional(),
        detector_id: z.string().exactOptional(),
        endTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        missing: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        severityLevel: SecurityAnalyticsAlertsAlertSeverityLevelSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(20n)
          .exactOptional(),
        sortOrder: CommonSortOrderSchema.default('asc').exactOptional(),
        sortString: z.string().default('start_time').exactOptional(),
        startIndex: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityAnalyticsAlertsGetAlertsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityAnalyticsFindingsSearch: t.procedure
    .input(
      z.object({
        detectionType: SecurityAnalyticsFindingsDetectionTypeSchema.default('rule').exactOptional(),
        detectorType: z.string().exactOptional(),
        detector_id: z.string().exactOptional(),
        endTime: z.string().exactOptional(),
        findingIds: z.string().exactOptional(),
        missing: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        severity: SecurityAnalyticsFindingsRuleSeveritySchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(20n)
          .exactOptional(),
        sortOrder: CommonSortOrderSchema.default('asc').exactOptional(),
        sortString: z.string().default('timestamp').exactOptional(),
        startIndex: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        startTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityAnalyticsFindingsGetFindingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityAnalyticsFindingsCorrelate: t.procedure
    .input(
      z.object({
        detector_type: z.string(),
        finding: z.string(),
        nearby_findings: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
        time_window: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(300000n)
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityAnalyticsFindingsSearchFindingCorrelationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityApiUpgradeCheck: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUpgradeCheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSecurityApiUpgradePerform: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        config: z
          .array(z.string())
          .meta({ description: 'A list of configurations to upgrade.' })
          .exactOptional(),
      }),
    )
    .output(SecurityCommonUpgradePerformSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityApiAccount: t.procedure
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
  putPluginsSecurityApiAccount: t.procedure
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
  getPluginsSecurityApiActiongroups: t.procedure
    .input(
      z.object({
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
  patchPluginsSecurityApiActiongroups: t.procedure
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
  getPluginsSecurityApiActiongroupsActionGroup: t.procedure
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
  putPluginsSecurityApiActiongroupsActionGroup: t.procedure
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
  deletePluginsSecurityApiActiongroupsActionGroup: t.procedure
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
  patchPluginsSecurityApiActiongroupsActionGroup: t.procedure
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
  getPluginsSecurityApiAllowlist: t.procedure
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
  putPluginsSecurityApiAllowlist: t.procedure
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
  patchPluginsSecurityApiAllowlist: t.procedure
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
  getPluginsSecurityApiAudit: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAuditConfigWithReadOnlySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPluginsSecurityApiAudit: t.procedure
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
  putPluginsSecurityApiAuditConfig: t.procedure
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
  postPluginsSecurityApiAuthtoken: t.procedure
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
  getPluginsSecurityApiCache: t.procedure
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
  putPluginsSecurityApiCache: t.procedure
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
  postPluginsSecurityApiCache: t.procedure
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
  deletePluginsSecurityApiCache: t.procedure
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
  getPluginsSecurityApiCertificates: t.procedure
    .input(
      z.object({
        cert_type: z.string().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonGetCertificatesNewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityApiCertificatesNodeId: t.procedure
    .input(
      z.object({
        node_id: z.string(),
        cert_type: z.string().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonGetCertificatesNewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSecurityApiGenerateonbehalfoftoken: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description supplied by the user to describe the token.' }),
        service: z
          .string()
          .meta({
            description: 'The name of the service when generating a token for that service.',
          })
          .exactOptional(),
        duration: z.string().meta({ description: 'A duration in seconds.' }).exactOptional(),
      }),
    )
    .output(SecurityCommonGenerateOBOTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityApiInternalusers: t.procedure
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
  patchPluginsSecurityApiInternalusers: t.procedure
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
  getPluginsSecurityApiInternalusersUsername: t.procedure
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
  putPluginsSecurityApiInternalusersUsername: t.procedure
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
  deletePluginsSecurityApiInternalusersUsername: t.procedure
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
  patchPluginsSecurityApiInternalusersUsername: t.procedure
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
  postPluginsSecurityApiInternalusersUsernameAuthtoken: t.procedure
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
  postPluginsSecurityApiMigrate: t.procedure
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
  getPluginsSecurityApiNodesdn: t.procedure
    .input(
      z.object({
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
  patchPluginsSecurityApiNodesdn: t.procedure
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
  getPluginsSecurityApiNodesdnClusterName: t.procedure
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
  putPluginsSecurityApiNodesdnClusterName: t.procedure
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
  deletePluginsSecurityApiNodesdnClusterName: t.procedure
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
  patchPluginsSecurityApiNodesdnClusterName: t.procedure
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
  getPluginsSecurityApiPermissionsinfo: t.procedure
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
  getPluginsSecurityApiRoles: t.procedure
    .input(
      z.object({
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
  patchPluginsSecurityApiRoles: t.procedure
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
  getPluginsSecurityApiRolesRole: t.procedure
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
  putPluginsSecurityApiRolesRole: t.procedure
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
  deletePluginsSecurityApiRolesRole: t.procedure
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
  patchPluginsSecurityApiRolesRole: t.procedure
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
  getPluginsSecurityApiRolesmapping: t.procedure
    .input(
      z.object({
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
  patchPluginsSecurityApiRolesmapping: t.procedure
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
  getPluginsSecurityApiRolesmappingRole: t.procedure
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
  putPluginsSecurityApiRolesmappingRole: t.procedure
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
  deletePluginsSecurityApiRolesmappingRole: t.procedure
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
  patchPluginsSecurityApiRolesmappingRole: t.procedure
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
  getPluginsSecurityApiSecurityconfig: t.procedure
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
  patchPluginsSecurityApiSecurityconfig: t.procedure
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
  putPluginsSecurityApiSecurityconfigConfig: t.procedure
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
  getPluginsSecurityApiSslCerts: t.procedure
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
  putPluginsSecurityApiSslHttpReloadcerts: t.procedure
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
  putPluginsSecurityApiSslTransportReloadcerts: t.procedure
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
  getPluginsSecurityApiTenancyConfig: t.procedure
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
  putPluginsSecurityApiTenancyConfig: t.procedure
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
  getPluginsSecurityApiTenants: t.procedure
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
  patchPluginsSecurityApiTenants: t.procedure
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
  getPluginsSecurityApiTenantsTenant: t.procedure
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
  putPluginsSecurityApiTenantsTenant: t.procedure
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
  deletePluginsSecurityApiTenantsTenant: t.procedure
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
  patchPluginsSecurityApiTenantsTenant: t.procedure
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
  getPluginsSecurityApiUser: t.procedure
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
  getPluginsSecurityApiUserUsername: t.procedure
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
  putPluginsSecurityApiUserUsername: t.procedure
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
  deletePluginsSecurityApiUserUsername: t.procedure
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
  postPluginsSecurityApiUserUsernameAuthtoken: t.procedure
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
  getPluginsSecurityApiValidate: t.procedure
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
  getPluginsSecurityAuthinfo: t.procedure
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
  postPluginsSecurityAuthinfo: t.procedure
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
  getPluginsSecurityDashboardsinfo: t.procedure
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
  postPluginsSecurityDashboardsinfo: t.procedure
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
  getPluginsSecurityHealth: t.procedure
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
  postPluginsSecurityHealth: t.procedure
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
  getPluginsSecurityTenantinfo: t.procedure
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
  postPluginsSecurityTenantinfo: t.procedure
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
  getPluginsSecurityWhoami: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonWhoAmISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSecurityWhoami: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonWhoAmISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSecurityWhoamiprotected: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonWhoAmISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSmPolicies: t.procedure
    .input(
      z.object({
        from: z.int().default(0).exactOptional(),
        queryString: z.string().exactOptional(),
        size: z.int().exactOptional(),
        sortField: z.string().exactOptional(),
        sortOrder: CommonSortOrderSchema.default('asc').exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SmCommonGetPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsSmPoliciesPolicyName: t.procedure
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SmCommonPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsSmPoliciesPolicyName: t.procedure
    .input(
      z.object({
        policy_name: z.string(),
        if_primary_term: z.int(),
        if_seq_no: z.int(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'A user-provided description of the snapshot policy.' })
          .exactOptional(),
        creation: SmCommonCreationConfigSchema.meta({
          description: 'The configuration for the snapshot creation schedule.',
        }),
        deletion: SmCommonDeletionConfigSchema.meta({
          description: 'The configuration for snapshot deletion rules and schedule.',
        }).exactOptional(),
        snapshot_config: SmCommonSnapshotConfigSchema.meta({
          description: 'The core configuration for how snapshots should be created and managed.',
        }),
        notification: SmCommonNotificationConfigSchema.meta({
          description: 'The configuration for notification settings and conditions.',
        }).exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the policy should be enabled at creation.' })
          .exactOptional(),
      }),
    )
    .output(SmCommonPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSmPoliciesPolicyName: t.procedure
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'A user-provided description of the snapshot policy.' })
          .exactOptional(),
        creation: SmCommonCreationConfigSchema.meta({
          description: 'The configuration for the snapshot creation schedule.',
        }),
        deletion: SmCommonDeletionConfigSchema.meta({
          description: 'The configuration for snapshot deletion rules and schedule.',
        }).exactOptional(),
        snapshot_config: SmCommonSnapshotConfigSchema.meta({
          description: 'The core configuration for how snapshots should be created and managed.',
        }),
        notification: SmCommonNotificationConfigSchema.meta({
          description: 'The configuration for notification settings and conditions.',
        }).exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the policy should be enabled at creation.' })
          .exactOptional(),
      }),
    )
    .output(SmCommonPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsSmPoliciesPolicyName: t.procedure
    .input(
      z.object({
        policy_name: z.string(),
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
  getPluginsSmPoliciesPolicyNameExplain: t.procedure
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SmCommonPolicyExplanationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSmPoliciesPolicyNameStart: t.procedure
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z
          .boolean()
          .meta({ description: 'Whether the API acknowledged the start operation.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSmPoliciesPolicyNameStop: t.procedure
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z
          .boolean()
          .meta({ description: 'Whether the API acknowledged the stop operation.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsSql: t.procedure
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
  postPluginsSqlExplain: t.procedure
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
  postPluginsSqlClose: t.procedure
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
  getPluginsSqlStats: t.procedure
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
  postPluginsSqlStats: t.procedure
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
  getPluginsTransform: t.procedure
    .input(
      z.object({
        from: z.number().exactOptional(),
        search: z.string().exactOptional(),
        size: z.number().exactOptional(),
        sortDirection: z.string().exactOptional(),
        sortField: z.string().exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TransformsCommonTransformsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsTransformPreview: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        transform: TransformsCommonTransformSchema,
      }),
    )
    .output(TransformsCommonPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsTransformId: t.procedure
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
    .output(TransformsCommonTransformResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsTransformId: t.procedure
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
        transform: TransformsCommonTransformSchema,
      }),
    )
    .output(TransformsCommonTransformResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsTransformId: t.procedure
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
    .output(CoreBulkBulkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsTransformIdExplain: t.procedure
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
    .output(TransformsCommonExplainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsTransformIdStart: t.procedure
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
  postPluginsTransformIdStop: t.procedure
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
  getPluginsGeospatialUploadStats: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(GeospatialCommonGeoSpatialUploadStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsGeospatialGeojsonUpload: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index: CommonIndexNameSchema,
        field: z
          .string()
          .default('location')
          .meta({ description: 'Field name for the geospatial data.' })
          .exactOptional(),
        type: GeospatialCommonGeospatialFieldTypeSchema.meta({
          description: 'Field type for the geospatial data.',
        }),
        data: z
          .array(GeospatialCommonGeoJSONDataSchema)
          .max(10000)
          .meta({ description: 'Array of GeoJSON features.' }),
      }),
    )
    .output(GeospatialCommonGeoSpatialGeojsonUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsGeospatialGeojsonUpload: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index: CommonIndexNameSchema,
        field: z
          .string()
          .default('location')
          .meta({ description: 'Field name for the geospatial data.' })
          .exactOptional(),
        type: GeospatialCommonGeospatialFieldTypeSchema.meta({
          description: 'Field type for the geospatial data.',
        }),
        data: z
          .array(GeospatialCommonGeoJSONDataSchema)
          .max(10000)
          .meta({ description: 'Array of GeoJSON features.' }),
      }),
    )
    .output(GeospatialCommonGeoSpatialGeojsonUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsGeospatialIp2geoDatasource: t.procedure
    .input(
      z.object({
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(GeospatialCommonGetDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsGeospatialIp2geoDatasourceName: t.procedure
    .input(
      z.object({
        name: CommonStringOrStringArraySchema,
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(GeospatialCommonGetDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsGeospatialIp2geoDatasourceName: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        endpoint: z
          .string()
          .default('https://geoip.maps.opensearch.org/v1/geolite2-city/manifest.json')
          .meta({ description: 'URL endpoint for the data source.' })
          .exactOptional(),
        update_interval_in_days: z
          .int()
          .default(3)
          .meta({ description: 'Update interval in days.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePluginsGeospatialIp2geoDatasourceName: t.procedure
    .input(
      z.object({
        name: z.string(),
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
  putPluginsGeospatialIp2geoDatasourceNameSettings: t.procedure
    .input(
      z.object({
        name: z.string(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        endpoint: z
          .string()
          .default('https://geoip.maps.opensearch.org/v1/geolite2-city/manifest.json')
          .meta({ description: 'URL endpoint for the data source.' })
          .exactOptional(),
        update_interval_in_days: z
          .int()
          .default(3)
          .meta({ description: 'Update interval in days.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsUbiInitialize: t.procedure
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
})
