import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AsynchronousSearchCommonResponseBodySchema,
  AsynchronousSearchCommonStatsResponseSchema,
  CatAliasesAliasesRecordSchema,
  CatAllocationAllocationRecordSchema,
  CatClusterManagerClusterManagerRecordSchema,
  CatCountCountRecordSchema,
  CatFielddataFielddataRecordSchema,
  CatHealthHealthRecordSchema,
  CatIndicesIndicesRecordSchema,
  CatMasterMasterRecordSchema,
  CatNodeattrsNodeAttributesRecordSchema,
  CatNodesNodesRecordSchema,
  CatPendingTasksPendingTasksRecordSchema,
  CatPluginsPluginsRecordSchema,
  CatRecoveryRecoveryRecordSchema,
  CatRepositoriesRepositoriesRecordSchema,
  CatSegmentReplicationSegmentReplicationRecordSchema,
  CatSegmentsSegmentsRecordSchema,
  CatShardsShardsRecordSchema,
  CatSnapshotsSnapshotsRecordSchema,
  CatTasksTasksRecordSchema,
  CatTemplatesTemplatesRecordSchema,
  CatThreadPoolThreadPoolRecordSchema,
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterCommonComponentTemplateSchema,
  ClusterCommonWaitForNodesSchema,
  ClusterDecommissionAwarenessDecommissionStatusSchema,
  ClusterHealthHealthResponseBodySchema,
  ClusterHealthLevelSchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRemoteInfoClusterRemoteInfoSchema,
  ClusterRerouteCommandSchema,
  ClusterRerouteMetricSchema,
  ClusterRerouteRerouteExplanationSchema,
  ClusterStateMetricSchema,
  ClusterStatsClusterIndicesSchema,
  ClusterStatsClusterNodesSchema,
  ClusterStatsIndexMetricSchema,
  ClusterStatsMetricSchema,
  ClusterWeightedRoutingWeightsBaseSchema,
  CommonAcknowledgedResponseBaseSchema,
  CommonAggregationsAggregationContainerSchema,
  CommonAnalysisCharFilterSchema,
  CommonAnalysisTokenFilterSchema,
  CommonAnalysisTokenizerSchema,
  CommonBatchSizeSchema,
  CommonBulkByScrollResponseBaseSchema,
  CommonByteCountSchema,
  CommonByteUnitSchema,
  CommonConflictsSchema,
  CommonDataStreamNameSchema,
  CommonDataStreamNamesSchema,
  CommonDateTimeSchema,
  CommonDerivedFieldSchema,
  CommonDurationSchema,
  CommonErrorCauseSchema,
  CommonExpandWildcardsSchema,
  CommonFieldSchema,
  CommonFieldsSchema,
  CommonHealthStatusSchema,
  CommonHumanReadableByteCountSchema,
  CommonIdSchema,
  CommonIdsSchema,
  CommonIndexAliasSchema,
  CommonIndexNameSchema,
  CommonIndicesResponseBaseSchema,
  CommonIndicesSchema,
  CommonInlineGetSchema,
  CommonInlineScriptSchema,
  CommonLevelSchema,
  CommonMappingDynamicMappingSchema,
  CommonMappingDynamicTemplateSchema,
  CommonMappingFieldNamesFieldSchema,
  CommonMappingPropertySchema,
  CommonMappingRoutingFieldSchema,
  CommonMappingSourceFieldSchema,
  CommonMappingTypeMappingSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonNamesSchema,
  CommonNodeAttributesSchema,
  CommonNodeIdsSchema,
  CommonNodeShardSchema,
  CommonOpTypeSchema,
  CommonOpenSearchVersionInfoSchema,
  CommonPasswordSchema,
  CommonPipelineNameSchema,
  CommonQueryDslFieldAndFormatSchema,
  CommonQueryDslOperatorSchema,
  CommonQueryDslQueryContainerSchema,
  CommonRefreshSchema,
  CommonRoutingSchema,
  CommonScriptFieldSchema,
  CommonScriptSchema,
  CommonScrollIdSchema,
  CommonScrollIdsSchema,
  CommonSearchTypeSchema,
  CommonSequenceNumberSchema,
  CommonShardStatisticsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonSlicedScrollSchema,
  CommonSlicesSchema,
  CommonSortOrderSchema,
  CommonSortResultsSchema,
  CommonSortSchema,
  CommonStoredScriptSchema,
  CommonStringOrStringArraySchema,
  CommonStringifiedBooleanSchema,
  CommonStringifiedEpochTimeUnitMillisSchema,
  CommonStringifiedIntegerSchema,
  CommonSuggestModeSchema,
  CommonTDocumentSchema,
  CommonTResultSchema,
  CommonTaskIdSchema,
  CommonTimeUnitSchema,
  CommonTypeSchema,
  CommonUnitMillisSchema,
  CommonUuidSchema,
  CommonVersionNumberSchema,
  CommonVersionStringSchema,
  CommonVersionTypeSchema,
  CommonWaitForActiveShardsSchema,
  CommonWaitForEventsSchema,
  CommonWriteResponseBaseSchema,
  CoreBulkBulkResponseSchema,
  CoreExplainExplanationSchema,
  CoreFieldCapsFieldCapabilitySchema,
  CoreGetGetResultBaseSchema,
  CoreGetScriptContextContextSchema,
  CoreGetScriptLanguagesLanguageContextSchema,
  CoreMgetOperationSchema,
  CoreMgetResponseItemSchema,
  CoreMsearchMultiSearchResultSchema,
  CoreMtermvectorsOperationSchema,
  CoreMtermvectorsTermVectorsResultSchema,
  CorePitDeletedPitSchema,
  CorePitPitDetailSchema,
  CoreRankEvalRankEvalMetricDetailSchema,
  CoreRankEvalRankEvalMetricSchema,
  CoreRankEvalRankEvalRequestItemSchema,
  CoreReindexDestinationSchema,
  CoreReindexRethrottleReindexNodeSchema,
  CoreScriptsPainlessExecutePainlessContextSetupSchema,
  CoreSearchFieldCollapseSchema,
  CoreSearchHighlightSchema,
  CoreSearchPointInTimeReferenceSchema,
  CoreSearchRescoreSchema,
  CoreSearchSearchResponseSchema,
  CoreSearchSearchResultJsonValueSchema,
  CoreSearchSearchResultSchema,
  CoreSearchShardsShardStoreIndexSchema,
  CoreSearchSourceConfigParamSchema,
  CoreSearchSourceConfigSchema,
  CoreSearchSuggesterSchema,
  CoreSearchTrackHitsSchema,
  CoreTermvectorsFilterSchema,
  CoreTermvectorsTermVectorSchema,
  CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
  CoreUpdateUpdateWriteResponseBaseSchema,
  DanglingIndicesListDanglingIndicesDanglingIndexSchema,
  FlowFrameworkCommonAllSchema,
  FlowFrameworkCommonAllowDeleteSchema,
  FlowFrameworkCommonFlowFrameworkGetResponseSchema,
  FlowFrameworkCommonProvisionSchema,
  FlowFrameworkCommonReprovisionSchema,
  FlowFrameworkCommonUpdateFieldsSchema,
  FlowFrameworkCommonUseCaseSchema,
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
  IndicesAddBlockIndicesBlockOptionsSchema,
  IndicesAddBlockIndicesBlockStatusSchema,
  IndicesAnalyzeAnalyzeDetailSchema,
  IndicesAnalyzeAnalyzeTokenSchema,
  IndicesAnalyzeTextToAnalyzeSchema,
  IndicesCloseCloseIndexResultSchema,
  IndicesCommonAliasSchema,
  IndicesCommonDataStreamSchema,
  IndicesCommonDataStreamStatsSchema,
  IndicesCommonIndexCheckOnStartupSchema,
  IndicesCommonIndexGetUpgradeStatusSchema,
  IndicesCommonIndexRoutingSchema,
  IndicesCommonIndexSegmentSortSchema,
  IndicesCommonIndexSettingBlocksSchema,
  IndicesCommonIndexSettingsAnalysisSchema,
  IndicesCommonIndexSettingsAnalyzeSchema,
  IndicesCommonIndexSettingsHighlightSchema,
  IndicesCommonIndexSettingsIndexingSchema,
  IndicesCommonIndexSettingsLifecycleSchema,
  IndicesCommonIndexSettingsMappingSchema,
  IndicesCommonIndexSettingsMergeSchema,
  IndicesCommonIndexSettingsQueriesSchema,
  IndicesCommonIndexSettingsQueryStringSchema,
  IndicesCommonIndexSettingsSchema,
  IndicesCommonIndexSettingsSearchSchema,
  IndicesCommonIndexSettingsSimilaritySchema,
  IndicesCommonIndexSettingsStarTreeSchema,
  IndicesCommonIndexSettingsStoreSchema,
  IndicesCommonIndexStateSchema,
  IndicesCommonIndexTemplateDataStreamConfigurationSchema,
  IndicesCommonIndexTemplateSummarySchema,
  IndicesCommonIndexVersioningSchema,
  IndicesCommonIndexingPressureSchema,
  IndicesCommonIngestionSourceSchema,
  IndicesCommonReplicationTypeSchema,
  IndicesCommonSoftDeletesSchema,
  IndicesCommonTemplateMappingSchema,
  IndicesCommonTranslogDurabilitySchema,
  IndicesCommonTranslogSchema,
  IndicesCommonUpgradeVersionStatusSchema,
  IndicesGetAliasIndexAliasesSchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetIndexTemplateIndexTemplateItemSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesRecoveryRecoveryStatusSchema,
  IndicesResolveIndexResolveIndexAliasItemSchema,
  IndicesResolveIndexResolveIndexDataStreamsItemSchema,
  IndicesResolveIndexResolveIndexItemSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesSegmentsIndexSegmentSchema,
  IndicesShardStoresIndicesShardStoresSchema,
  IndicesShardStoresShardStoreStatusSchema,
  IndicesSimulateTemplateOverlappingSchema,
  IndicesSimulateTemplateTemplateSchema,
  IndicesStatsAllIndicesStatsSchema,
  IndicesStatsIndicesStatsSchema,
  IndicesStatsMetricSchema,
  IndicesUpdateAliasesActionSchema,
  IndicesValidateQueryIndicesValidationExplanationSchema,
  IngestCommonPipelineSchema,
  IngestCommonProcessorContainerSchema,
  IngestSimulateDocumentSchema,
  IngestSimulatePipelineSimulationSchema,
  IngestionCommonGetIngestionStateResponseSchema,
  IngestionCommonPauseIngestionResponseSchema,
  IngestionCommonResetSettingsSchema,
  IngestionCommonResumeIngestionResponseSchema,
  InsightsCommonMetricTypeSchema,
  InsightsCommonTopQueriesResponseSchema,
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
  LtrCommonAcknowledgedResponseSchema,
  LtrCommonCacheStatsResponseSchema,
  LtrCommonListStoresResponseSchema,
  LtrCommonLtrStatNameSchema,
  LtrCommonStatsSchema,
  LtrCommonStoreExistsResponseSchema,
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
  NodesCommonSampleTypeSchema,
  NodesInfoMetricSchema,
  NodesInfoNodeInfoSchema,
  NodesReloadSecureSettingsNodeReloadResultSchema,
  NodesStatsIndexMetricSchema,
  NodesStatsMetricSchema,
  NodesStatsStatsSchema,
  NodesUsageMetricSchema,
  NodesUsageNodeUsageSchema,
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
  RemoteStoreCommonRemoteStoreRestoreInfoSchema,
  ReplicationCommonAutoFollowStatusSchema,
  ReplicationCommonFollowerStatusSchema,
  ReplicationCommonLeaderStatusSchema,
  ReplicationCommonSettingsBodySchema,
  ReplicationCommonStatusSchema,
  ReplicationCommonUseRolesSchema,
  RollupsCommonExplainEntitiesSchema,
  RollupsCommonRollupEntitySchema,
  RollupsCommonRollupSchema,
  SearchPipelineCommonPhaseResultsProcessorSchema,
  SearchPipelineCommonRequestProcessorSchema,
  SearchPipelineCommonResponseProcessorSchema,
  SearchPipelineCommonSearchPipelineMapSchema,
  SearchRelevanceCommonPostQuerySetsResponseSchema,
  SearchRelevanceCommonPostScheduledExperimentsResponseSchema,
  SearchRelevanceCommonPutExperimentResponseSchema,
  SearchRelevanceCommonPutJudgmentsResponseSchema,
  SearchRelevanceCommonPutQuerySetsResponseSchema,
  SearchRelevanceCommonPutSearchConfigurationResponseSchema,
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
  SecurityCommonPermissionsInfoSchema,
  SecurityCommonRoleMappingsSchema,
  SecurityCommonRolesMapSchema,
  SecurityCommonSSLInfoSchema,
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
  SnapshotCleanupRepositoryCleanupRepositoryResultsSchema,
  SnapshotCommonRepositorySchema,
  SnapshotCommonRepositorySettingsSchema,
  SnapshotCommonSnapshotInfoSchema,
  SnapshotCommonSnapshotStatusSchema,
  SnapshotRestoreSnapshotRestoreSchema,
  SnapshotVerifyRepositoryCompactNodeInfoSchema,
  SqlCommonExplainResponseSchema,
  SqlCommonQueryResponseSchema,
  SqlCommonSqlCloseResponseSchema,
  SqlCommonSqlSettingsResponseSchema,
  TasksCommonGroupBySchema,
  TasksCommonTaskInfoSchema,
  TasksCommonTaskListResponseBaseSchema,
  TasksCommonTaskResponseSchema,
  TransformsCommonExplainResponseSchema,
  TransformsCommonPreviewSchema,
  TransformsCommonTransformResponseSchema,
  TransformsCommonTransformSchema,
  TransformsCommonTransformsResponseSchema,
  WlmCommonQueryGroupResponseSchema,
  WlmCommonResiliencyModeSchema,
  WlmCommonResourceLimitsSchemaSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Returns basic information about the cluster.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        cluster_name: CommonNameSchema,
        cluster_uuid: CommonUuidSchema,
        name: CommonNameSchema,
        tagline: z.string(),
        version: CommonOpenSearchVersionInfoSchema,
      }),
    ),
  getAlias: oc
    .route({ method: 'GET', path: '/_alias', description: 'Returns an alias.' })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema)),
  putAlias: oc
    .route({ method: 'PUT', path: '/_alias', description: 'Creates or updates an alias.' })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index: z.string().exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getAliasName: oc
    .route({ method: 'GET', path: '/_alias/{name}', description: 'Returns an alias.' })
    .input(
      z.object({
        name: CommonNamesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema)),
  postAliasName: oc
    .route({ method: 'POST', path: '/_alias/{name}', description: 'Creates or updates an alias.' })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index: z.string().exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putAliasName: oc
    .route({ method: 'PUT', path: '/_alias/{name}', description: 'Creates or updates an alias.' })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index: z.string().exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postAliases: oc
    .route({ method: 'POST', path: '/_aliases', description: 'Updates index aliases.' })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        actions: z
          .array(IndicesUpdateAliasesActionSchema)
          .meta({ description: 'Actions to perform.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postAliasesName: oc
    .route({
      method: 'POST',
      path: '/_aliases/{name}',
      description: 'Creates or updates an alias.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index: z.string().exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putAliasesName: oc
    .route({ method: 'PUT', path: '/_aliases/{name}', description: 'Creates or updates an alias.' })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index: z.string().exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getAnalyze: oc
    .route({
      method: 'GET',
      path: '/_analyze',
      description:
        'Performs the analysis process on a text and return the tokens breakdown of the text.',
    })
    .input(
      z.object({
        index: z
          .string()
          .meta({ description: 'The name of the index to scope the operation.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        analyzer: z
          .string()
          .meta({
            description:
              "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(CommonAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: CommonFieldSchema.exactOptional(),
        filter: z
          .array(CommonAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
        tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
        tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
      }),
    ),
  postAnalyze: oc
    .route({
      method: 'POST',
      path: '/_analyze',
      description:
        'Performs the analysis process on a text and return the tokens breakdown of the text.',
    })
    .input(
      z.object({
        index: z
          .string()
          .meta({ description: 'The name of the index to scope the operation.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        analyzer: z
          .string()
          .meta({
            description:
              "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(CommonAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: CommonFieldSchema.exactOptional(),
        filter: z
          .array(CommonAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
        tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
        tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
      }),
    ),
  postBulk: oc
    .route({
      method: 'POST',
      path: '/_bulk',
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
    })
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  putBulk: oc
    .route({
      method: 'PUT',
      path: '/_bulk',
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
    })
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  postBulkStream: oc
    .route({
      method: 'POST',
      path: '/_bulk/stream',
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
    })
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: CommonBatchSizeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  putBulkStream: oc
    .route({
      method: 'PUT',
      path: '/_bulk/stream',
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
    })
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: CommonBatchSizeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  postCacheClear: oc
    .route({
      method: 'POST',
      path: '/_cache/clear',
      description: 'Clears all or specific caches for one or more indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata: z.stringbool().exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        file: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          })
          .exactOptional(),
        query: z.stringbool().exactOptional(),
        request: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  getCat: oc
    .route({ method: 'GET', path: '/_cat', description: 'Returns help for the Cat APIs.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getCatAliases: oc
    .route({
      method: 'GET',
      path: '/_cat/aliases',
      description:
        'Shows information about aliases currently configured to indexes, including filter and routing information.',
    })
    .input(
      z.object({
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to return information from the local node only instead of from the cluster manager node.',
          })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatAliasesAliasesRecordSchema)),
  getCatAliasesName: oc
    .route({
      method: 'GET',
      path: '/_cat/aliases/{name}',
      description:
        'Shows information about aliases currently configured to indexes, including filter and routing information.',
    })
    .input(
      z.object({
        name: CommonNamesSchema,
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to return information from the local node only instead of from the cluster manager node.',
          })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatAliasesAliasesRecordSchema)),
  getCatAllocation: oc
    .route({
      method: 'GET',
      path: '/_cat/allocation',
      description:
        'Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatAllocationAllocationRecordSchema)),
  getCatAllocationNodeId: oc
    .route({
      method: 'GET',
      path: '/_cat/allocation/{node_id}',
      description:
        'Provides a snapshot of how many shards are allocated to each data node and how much disk space they are using.',
    })
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatAllocationAllocationRecordSchema)),
  getCatClusterManager: oc
    .route({
      method: 'GET',
      path: '/_cat/cluster_manager',
      description: 'Returns information about the cluster-manager node.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the HTTP `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatClusterManagerClusterManagerRecordSchema)),
  getCatCount: oc
    .route({
      method: 'GET',
      path: '/_cat/count',
      description:
        'Provides quick access to the document count of the entire cluster or of an individual index.',
    })
    .input(
      z.object({
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatCountCountRecordSchema)),
  getCatCountIndex: oc
    .route({
      method: 'GET',
      path: '/_cat/count/{index}',
      description:
        'Provides quick access to the document count of the entire cluster or of an individual index.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatCountCountRecordSchema)),
  getCatFielddata: oc
    .route({
      method: 'GET',
      path: '/_cat/fielddata',
      description:
        'Shows how much heap memory is currently being used by field data on every data node in the cluster.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatFielddataFielddataRecordSchema)),
  getCatFielddataFields: oc
    .route({
      method: 'GET',
      path: '/_cat/fielddata/{fields}',
      description:
        'Shows how much heap memory is currently being used by field data on every data node in the cluster.',
    })
    .input(
      z.object({
        fields: CommonFieldsSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatFielddataFielddataRecordSchema)),
  getCatHealth: oc
    .route({
      method: 'GET',
      path: '/_cat/health',
      description: 'Returns a concise representation of the cluster health.',
    })
    .input(
      z.object({
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        ts: z.stringbool().default(true).exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatHealthHealthRecordSchema)),
  getCatIndices: oc
    .route({
      method: 'GET',
      path: '/_cat/indices',
      description:
        'Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: CommonHealthStatusSchema.exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatIndicesIndicesRecordSchema)),
  getCatIndicesIndex: oc
    .route({
      method: 'GET',
      path: '/_cat/indices/{index}',
      description:
        'Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: CommonHealthStatusSchema.exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatIndicesIndicesRecordSchema)),
  getCatMaster: oc
    .route({
      method: 'GET',
      path: '/_cat/master',
      description: 'Returns information about the cluster-manager node.',
      deprecated: true,
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatMasterMasterRecordSchema)),
  getCatNodeattrs: oc
    .route({
      method: 'GET',
      path: '/_cat/nodeattrs',
      description: 'Returns information about custom node attributes.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatNodeattrsNodeAttributesRecordSchema)),
  getCatNodes: oc
    .route({
      method: 'GET',
      path: '/_cat/nodes',
      description: 'Returns basic statistics about the performance of cluster nodes.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        full_id: CommonStringifiedBooleanSchema.default(false).exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatNodesNodesRecordSchema)),
  getCatPendingTasks: oc
    .route({
      method: 'GET',
      path: '/_cat/pending_tasks',
      description: "Returns a concise representation of the cluster's pending tasks.",
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatPendingTasksPendingTasksRecordSchema)),
  getCatPitSegments: oc
    .route({
      method: 'GET',
      path: '/_cat/pit_segments',
      description: 'Lists one or several CAT point-in-time segments.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        pit_id: z.array(z.string()),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema)),
  getCatPitSegmentsAll: oc
    .route({
      method: 'GET',
      path: '/_cat/pit_segments/_all',
      description: 'Lists all active CAT point-in-time segments.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema)),
  getCatPlugins: oc
    .route({
      method: 'GET',
      path: '/_cat/plugins',
      description:
        'Returns information about the names, components, and versions of the installed plugins.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatPluginsPluginsRecordSchema)),
  getCatRecovery: oc
    .route({
      method: 'GET',
      path: '/_cat/recovery',
      description: 'Returns all completed and ongoing index and shard recoveries.',
    })
    .input(
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
        bytes: CommonByteUnitSchema.exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatRecoveryRecoveryRecordSchema)),
  getCatRecoveryIndex: oc
    .route({
      method: 'GET',
      path: '/_cat/recovery/{index}',
      description: 'Returns all completed and ongoing index and shard recoveries.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        active_only: z.stringbool().default(false).exactOptional(),
        bytes: CommonByteUnitSchema.exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatRecoveryRecoveryRecordSchema)),
  getCatRepositories: oc
    .route({
      method: 'GET',
      path: '/_cat/repositories',
      description: 'Returns information about all snapshot repositories for a cluster.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatRepositoriesRepositoriesRecordSchema)),
  getCatSegmentReplication: oc
    .route({
      method: 'GET',
      path: '/_cat/segment_replication',
      description:
        'Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. \nThese metrics provide information about how far behind the primary shard the replicas are lagging.',
    })
    .input(
      z.object({
        active_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes ongoing segment replication events.',
          })
          .exactOptional(),
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
          })
          .exactOptional(),
        bytes: CommonByteUnitSchema.exactOptional(),
        completed_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes the last-completed segment replication events.',
          })
          .exactOptional(),
        detailed: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response includes additional metrics for each stage of a segment replication event.',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_throttled: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether the specified concrete indexes should be ignored when missing or closed.',
          })
          .exactOptional(),
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        shards: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of shards to display.' })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentReplicationSegmentReplicationRecordSchema)),
  getCatSegmentReplicationIndex: oc
    .route({
      method: 'GET',
      path: '/_cat/segment_replication/{index}',
      description:
        'Returns information about active and last-completed segment replication events on each replica shard, including related shard-level metrics. \nThese metrics provide information about how far behind the primary shard the replicas are lagging.',
    })
    .input(
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of data streams, indexes, and aliases used to limit the request.\nSupports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.',
          }),
        active_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes ongoing segment replication events.',
          })
          .exactOptional(),
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore the index if a wildcard index expression resolves to no concrete indexes. This includes the `_all` string or when no indexes have been specified.',
          })
          .exactOptional(),
        bytes: CommonByteUnitSchema.exactOptional(),
        completed_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response only includes the last-completed segment replication events.',
          })
          .exactOptional(),
        detailed: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When `true`, the response includes additional metrics for each stage of a segment replication event.',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_throttled: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete, expanded, or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether the specified concrete indexes should be ignored when missing or closed.',
          })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        shards: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of shards to display.' })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentReplicationSegmentReplicationRecordSchema)),
  getCatSegments: oc
    .route({
      method: 'GET',
      path: '/_cat/segments',
      description: 'Provides low-level information about the segments in the shards of an index.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema)),
  getCatSegmentsIndex: oc
    .route({
      method: 'GET',
      path: '/_cat/segments/{index}',
      description: 'Provides low-level information about the segments in the shards of an index.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSegmentsSegmentsRecordSchema)),
  getCatShards: oc
    .route({
      method: 'GET',
      path: '/_cat/shards',
      description:
        'Lists the states of all primary and replica shards and how they are distributed.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatShardsShardsRecordSchema)),
  getCatShardsIndex: oc
    .route({
      method: 'GET',
      path: '/_cat/shards/{index}',
      description:
        'Lists the states of all primary and replica shards and how they are distributed.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatShardsShardsRecordSchema)),
  getCatSnapshots: oc
    .route({
      method: 'GET',
      path: '/_cat/snapshots',
      description: 'Lists all of the snapshots stored in a specific repository.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        repository: CommonNamesSchema,
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSnapshotsSnapshotsRecordSchema)),
  getCatSnapshotsRepository: oc
    .route({
      method: 'GET',
      path: '/_cat/snapshots/{repository}',
      description: 'Lists all of the snapshots stored in a specific repository.',
    })
    .input(
      z.object({
        repository: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatSnapshotsSnapshotsRecordSchema)),
  getCatTasks: oc
    .route({
      method: 'GET',
      path: '/_cat/tasks',
      description: 'Lists the progress of all tasks currently running on the cluster.',
    })
    .input(
      z.object({
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names used to limit the returned information. \nUse `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.",
          })
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatTasksTasksRecordSchema)),
  getCatTemplates: oc
    .route({
      method: 'GET',
      path: '/_cat/templates',
      description:
        'Lists the names, patterns, order numbers, and version numbers of index templates.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatTemplatesTemplatesRecordSchema)),
  getCatTemplatesName: oc
    .route({
      method: 'GET',
      path: '/_cat/templates/{name}',
      description:
        'Lists the names, patterns, order numbers, and version numbers of index templates.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatTemplatesTemplatesRecordSchema)),
  getCatThreadPool: oc
    .route({
      method: 'GET',
      path: '/_cat/thread_pool',
      description:
        'Returns cluster-wide thread pool statistics per node.\nBy default the active, queued, and rejected statistics are returned for all thread pools.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The multiplier in which to display values.' })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatThreadPoolThreadPoolRecordSchema)),
  getCatThreadPoolThreadPoolPatterns: oc
    .route({
      method: 'GET',
      path: '/_cat/thread_pool/{thread_pool_patterns}',
      description:
        'Returns cluster-wide thread pool statistics per node.\nBy default the active, queued, and rejected statistics are returned for all thread pools.',
    })
    .input(
      z.object({
        thread_pool_patterns: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({
            description: 'A short version of the `Accept` header, such as `json` or `yaml`.',
          })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Returns help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Returns local information but does not retrieve the state from the cluster manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The multiplier in which to display values.' })
          .exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Enables verbose mode, which displays column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(CatThreadPoolThreadPoolRecordSchema)),
  getClusterAllocationExplain: oc
    .route({
      method: 'GET',
      path: '/_cluster/allocation/explain',
      description:
        "Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.",
    })
    .input(
      z.object({
        include_disk_info: z.stringbool().default(false).exactOptional(),
        include_yes_decisions: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        current_node: z
          .string()
          .meta({
            description:
              'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
          })
          .exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        primary: z
          .boolean()
          .meta({
            description:
              'When `true`, returns a routing explanation for the primary shard based on the node ID.',
          })
          .exactOptional(),
        shard: z
          .int32()
          .meta({
            description: 'Specifies the ID of the shard that you would like an explanation for.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        allocate_explanation: z.string().exactOptional(),
        allocation_delay: CommonDurationSchema.exactOptional(),
        allocation_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
        can_allocate: ClusterAllocationExplainDecisionSchema.exactOptional(),
        can_move_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
        can_rebalance_cluster: ClusterAllocationExplainDecisionSchema.exactOptional(),
        can_rebalance_cluster_decisions: z
          .array(ClusterAllocationExplainAllocationDecisionSchema)
          .exactOptional(),
        can_rebalance_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
        can_remain_decisions: z
          .array(ClusterAllocationExplainAllocationDecisionSchema)
          .exactOptional(),
        can_remain_on_current_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
        cluster_info: ClusterAllocationExplainClusterInfoSchema.exactOptional(),
        configured_delay: CommonDurationSchema.exactOptional(),
        configured_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
        current_node: ClusterAllocationExplainCurrentNodeSchema.exactOptional(),
        current_state: z.string(),
        index: CommonIndexNameSchema,
        move_explanation: z.string().exactOptional(),
        node_allocation_decisions: z
          .array(ClusterAllocationExplainNodeAllocationExplanationSchema)
          .exactOptional(),
        primary: z.boolean(),
        rebalance_explanation: z.string().exactOptional(),
        remaining_delay: CommonDurationSchema.exactOptional(),
        remaining_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
        shard: z.int32(),
        unassigned_info: ClusterAllocationExplainUnassignedInformationSchema.exactOptional(),
        note: z.string().exactOptional(),
      }),
    ),
  postClusterAllocationExplain: oc
    .route({
      method: 'POST',
      path: '/_cluster/allocation/explain',
      description:
        "Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.",
    })
    .input(
      z.object({
        include_disk_info: z.stringbool().default(false).exactOptional(),
        include_yes_decisions: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        current_node: z
          .string()
          .meta({
            description:
              'Specifies the node ID or the name of the node to only explain a shard that is currently located on the specified node.',
          })
          .exactOptional(),
        index: CommonIndexNameSchema.exactOptional(),
        primary: z
          .boolean()
          .meta({
            description:
              'When `true`, returns a routing explanation for the primary shard based on the node ID.',
          })
          .exactOptional(),
        shard: z
          .int32()
          .meta({
            description: 'Specifies the ID of the shard that you would like an explanation for.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        allocate_explanation: z.string().exactOptional(),
        allocation_delay: CommonDurationSchema.exactOptional(),
        allocation_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
        can_allocate: ClusterAllocationExplainDecisionSchema.exactOptional(),
        can_move_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
        can_rebalance_cluster: ClusterAllocationExplainDecisionSchema.exactOptional(),
        can_rebalance_cluster_decisions: z
          .array(ClusterAllocationExplainAllocationDecisionSchema)
          .exactOptional(),
        can_rebalance_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
        can_remain_decisions: z
          .array(ClusterAllocationExplainAllocationDecisionSchema)
          .exactOptional(),
        can_remain_on_current_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
        cluster_info: ClusterAllocationExplainClusterInfoSchema.exactOptional(),
        configured_delay: CommonDurationSchema.exactOptional(),
        configured_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
        current_node: ClusterAllocationExplainCurrentNodeSchema.exactOptional(),
        current_state: z.string(),
        index: CommonIndexNameSchema,
        move_explanation: z.string().exactOptional(),
        node_allocation_decisions: z
          .array(ClusterAllocationExplainNodeAllocationExplanationSchema)
          .exactOptional(),
        primary: z.boolean(),
        rebalance_explanation: z.string().exactOptional(),
        remaining_delay: CommonDurationSchema.exactOptional(),
        remaining_delay_in_millis: CommonUnitMillisSchema.exactOptional(),
        shard: z.int32(),
        unassigned_info: ClusterAllocationExplainUnassignedInformationSchema.exactOptional(),
        note: z.string().exactOptional(),
      }),
    ),
  deleteClusterDecommissionAwareness: oc
    .route({
      method: 'DELETE',
      path: '/_cluster/decommission/awareness',
      description: 'Recommissions a decommissioned zone.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getClusterDecommissionAwarenessAwarenessAttributeNameStatus: oc
    .route({
      method: 'GET',
      path: '/_cluster/decommission/awareness/{awareness_attribute_name}/_status',
      description: 'Retrieves the decommission status for all zones.',
    })
    .input(
      z.object({
        awareness_attribute_name: z
          .string()
          .meta({ description: 'The name of the awareness attribute.' }),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), ClusterDecommissionAwarenessDecommissionStatusSchema)),
  putClusterDecommissionAwarenessAwarenessAttributeNameAwarenessAttributeValue: oc
    .route({
      method: 'PUT',
      path: '/_cluster/decommission/awareness/{awareness_attribute_name}/{awareness_attribute_value}',
      description:
        'Decommissions a cluster zone based on awareness. This can greatly benefit multi-zone deployments, where awareness attributes can aid in applying new upgrades to a cluster in a controlled fashion.',
    })
    .input(
      z.object({
        awareness_attribute_name: z
          .string()
          .meta({ description: 'The name of the awareness attribute.' }),
        awareness_attribute_value: z
          .string()
          .meta({
            description:
              'The value of the awareness attribute. For example, if you have shards allocated in two different zones, you can give each zone a value of `zone-a` or `zoneb`. The cluster decommission operation decommissions the zone listed in the method.',
          }),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getClusterHealth: oc
    .route({
      method: 'GET',
      path: '/_cluster/health',
      description: 'Returns basic information about the health of the cluster.',
    })
    .input(
      z.object({
        awareness_attribute: z
          .string()
          .meta({
            description:
              'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
          })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
        level: ClusterHealthLevelSchema.default('cluster').exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.default(0).exactOptional(),
        wait_for_events: CommonWaitForEventsSchema.exactOptional(),
        wait_for_no_initializing_shards: z.stringbool().default(false).exactOptional(),
        wait_for_no_relocating_shards: z.stringbool().default(false).exactOptional(),
        wait_for_nodes: ClusterCommonWaitForNodesSchema.exactOptional(),
        wait_for_status: CommonHealthStatusSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema),
  getClusterHealthIndex: oc
    .route({
      method: 'GET',
      path: '/_cluster/health/{index}',
      description: 'Returns basic information about the health of the cluster.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        awareness_attribute: z
          .string()
          .meta({
            description:
              'The name of the awareness attribute for which to return the cluster health status (for example, `zone`). Applicable only if `level` is set to `awareness_attributes`.',
          })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
        level: ClusterHealthLevelSchema.default('cluster').exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.default(0).exactOptional(),
        wait_for_events: CommonWaitForEventsSchema.exactOptional(),
        wait_for_no_initializing_shards: z.stringbool().default(false).exactOptional(),
        wait_for_no_relocating_shards: z.stringbool().default(false).exactOptional(),
        wait_for_nodes: ClusterCommonWaitForNodesSchema.exactOptional(),
        wait_for_status: CommonHealthStatusSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ClusterHealthHealthResponseBodySchema),
  getClusterNodesNodeIdHotThreads: oc
    .route({
      method: 'GET',
      path: '/_cluster/nodes/{node_id}/hot_threads',
      description: 'Returns information about hot threads on each node in the cluster.',
      deprecated: true,
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getClusterNodesHotThreads: oc
    .route({
      method: 'GET',
      path: '/_cluster/nodes/hot_threads',
      description: 'Returns information about hot threads on each node in the cluster.',
      deprecated: true,
    })
    .input(
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getClusterPendingTasks: oc
    .route({
      method: 'GET',
      path: '/_cluster/pending_tasks',
      description:
        'Returns a list of pending cluster-level tasks, such as index creation, mapping updates,\nor new allocations.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ tasks: z.array(ClusterPendingTasksPendingTaskSchema) })),
  postClusterReroute: oc
    .route({
      method: 'POST',
      path: '/_cluster/reroute',
      description: 'Allows to manually change the allocation of individual shards in the cluster.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.stringbool().exactOptional(),
        explain: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        metric: z
          .union([
            ClusterRerouteMetricSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ClusterRerouteMetricSchema),
            ),
          ])
          .exactOptional(),
        retry_failed: z.stringbool().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        commands: z
          .array(ClusterRerouteCommandSchema)
          .meta({
            description:
              'Defines the reroute commands to perform, either `move`, `cancel`, or `allocate`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          explanations: z.array(ClusterRerouteRerouteExplanationSchema).exactOptional(),
          state: z
            .any()
            .meta({
              description:
                'Shows the internal representation of the structure, which can\ndiffer from the external representation.                  ',
            })
            .exactOptional(),
        }),
      ),
    ),
  getClusterRoutingAwarenessAttributeWeights: oc
    .route({
      method: 'GET',
      path: '/_cluster/routing/awareness/{attribute}/weights',
      description: 'Fetches weighted shard routing weights.',
    })
    .input(
      z.object({
        attribute: z.string().meta({ description: 'The name of the awareness attribute.' }),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ClusterWeightedRoutingWeightsBaseSchema,
        z.object({ discovered_cluster_manager: z.boolean().exactOptional() }),
      ),
    ),
  putClusterRoutingAwarenessAttributeWeights: oc
    .route({
      method: 'PUT',
      path: '/_cluster/routing/awareness/{attribute}/weights',
      description: 'Updates weighted shard routing weights.',
    })
    .input(
      z.object({
        attribute: z
          .string()
          .meta({ description: 'The name of awareness attribute, usually `zone`.' }),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteClusterRoutingAwarenessWeights: oc
    .route({
      method: 'DELETE',
      path: '/_cluster/routing/awareness/weights',
      description: 'Delete weighted shard routing weights.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        _version: CommonVersionNumberSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getClusterSettings: oc
    .route({ method: 'GET', path: '/_cluster/settings', description: 'Returns cluster settings.' })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ persistent: z.any(), transient: z.any(), defaults: z.any().exactOptional() }),
    ),
  putClusterSettings: oc
    .route({
      method: 'PUT',
      path: '/_cluster/settings',
      description: 'Updates the cluster settings.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        persistent: z.record(z.string(), z.any()).exactOptional(),
        transient: z.record(z.string(), z.any()).exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        persistent: z.record(z.string(), z.any()),
        transient: z.record(z.string(), z.any()),
      }),
    ),
  getClusterState: oc
    .route({
      method: 'GET',
      path: '/_cluster/state',
      description: 'Returns comprehensive information about the state of the cluster.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  getClusterStateMetric: oc
    .route({
      method: 'GET',
      path: '/_cluster/state/{metric}',
      description: 'Returns comprehensive information about the state of the cluster.',
    })
    .input(
      z.object({
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ClusterStateMetricSchema),
          ),
        ),
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  getClusterStateMetricIndex: oc
    .route({
      method: 'GET',
      path: '/_cluster/state/{metric}/{index}',
      description: 'Returns comprehensive information about the state of the cluster.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ClusterStateMetricSchema),
          ),
        ),
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_metadata_version: CommonVersionNumberSchema.exactOptional(),
        wait_for_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  getClusterStats: oc
    .route({
      method: 'GET',
      path: '/_cluster/stats',
      description: 'Returns a high-level overview of cluster statistics.',
    })
    .input(
      z.object({
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.meta({ description: 'The name of the cluster.' }),
          cluster_uuid: CommonUuidSchema.meta({
            description: 'The unique identifier of the cluster.',
          }),
          indices: ClusterStatsClusterIndicesSchema.meta({
            description: 'Displays statistics about indexes in the cluster.',
          }).exactOptional(),
          nodes: ClusterStatsClusterNodesSchema.meta({
            description: "Displays statistics about nodes selected by the request's node filters.",
          }).exactOptional(),
          status: CommonHealthStatusSchema.meta({
            description:
              'The health status of the cluster, based on the state of its primary and replica shards.',
          }),
          timestamp: CommonUnitMillisSchema.meta({
            description:
              'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
          }),
        }),
      ),
    ),
  getClusterStatsMetricIndexMetricNodesNodeId: oc
    .route({
      method: 'GET',
      path: '/_cluster/stats/{metric}/{index_metric}/nodes/{node_id}',
      description: 'Returns a high-level overview of cluster statistics.',
    })
    .input(
      z.object({
        index_metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ClusterStatsIndexMetricSchema),
          ),
        ),
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ClusterStatsMetricSchema),
          ),
        ),
        node_id: CommonNodeIdsSchema,
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.meta({ description: 'The name of the cluster.' }),
          cluster_uuid: CommonUuidSchema.meta({
            description: 'The unique identifier of the cluster.',
          }),
          indices: ClusterStatsClusterIndicesSchema.meta({
            description: 'Displays statistics about indexes in the cluster.',
          }).exactOptional(),
          nodes: ClusterStatsClusterNodesSchema.meta({
            description: "Displays statistics about nodes selected by the request's node filters.",
          }).exactOptional(),
          status: CommonHealthStatusSchema.meta({
            description:
              'The health status of the cluster, based on the state of its primary and replica shards.',
          }),
          timestamp: CommonUnitMillisSchema.meta({
            description:
              'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
          }),
        }),
      ),
    ),
  getClusterStatsMetricNodesNodeId: oc
    .route({
      method: 'GET',
      path: '/_cluster/stats/{metric}/nodes/{node_id}',
      description: 'Returns a high-level overview of cluster statistics.',
    })
    .input(
      z.object({
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ClusterStatsMetricSchema),
          ),
        ),
        node_id: CommonNodeIdsSchema,
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.meta({ description: 'The name of the cluster.' }),
          cluster_uuid: CommonUuidSchema.meta({
            description: 'The unique identifier of the cluster.',
          }),
          indices: ClusterStatsClusterIndicesSchema.meta({
            description: 'Displays statistics about indexes in the cluster.',
          }).exactOptional(),
          nodes: ClusterStatsClusterNodesSchema.meta({
            description: "Displays statistics about nodes selected by the request's node filters.",
          }).exactOptional(),
          status: CommonHealthStatusSchema.meta({
            description:
              'The health status of the cluster, based on the state of its primary and replica shards.',
          }),
          timestamp: CommonUnitMillisSchema.meta({
            description:
              'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
          }),
        }),
      ),
    ),
  getClusterStatsNodesNodeId: oc
    .route({
      method: 'GET',
      path: '/_cluster/stats/nodes/{node_id}',
      description: 'Returns a high-level overview of cluster statistics.',
    })
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.meta({ description: 'The name of the cluster.' }),
          cluster_uuid: CommonUuidSchema.meta({
            description: 'The unique identifier of the cluster.',
          }),
          indices: ClusterStatsClusterIndicesSchema.meta({
            description: 'Displays statistics about indexes in the cluster.',
          }).exactOptional(),
          nodes: ClusterStatsClusterNodesSchema.meta({
            description: "Displays statistics about nodes selected by the request's node filters.",
          }).exactOptional(),
          status: CommonHealthStatusSchema.meta({
            description:
              'The health status of the cluster, based on the state of its primary and replica shards.',
          }),
          timestamp: CommonUnitMillisSchema.meta({
            description:
              'The Unix timestamp, in milliseconds, indicating when any cluster statistics were last refreshed.',
          }),
        }),
      ),
    ),
  postClusterVotingConfigExclusions: oc
    .route({
      method: 'POST',
      path: '/_cluster/voting_config_exclusions',
      description:
        'Updates the cluster voting configuration by excluding certain node IDs or names.',
    })
    .input(
      z.object({
        node_ids: CommonIdsSchema.exactOptional(),
        node_names: CommonNamesSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  deleteClusterVotingConfigExclusions: oc
    .route({
      method: 'DELETE',
      path: '/_cluster/voting_config_exclusions',
      description: 'Clears any cluster voting configuration exclusions.',
    })
    .input(
      z.object({
        wait_for_removal: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getComponentTemplate: oc
    .route({
      method: 'GET',
      path: '/_component_template',
      description: 'Returns one or more component templates.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.default('30s').exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ component_templates: z.array(ClusterCommonComponentTemplateSchema) })),
  getComponentTemplateName: oc
    .route({
      method: 'GET',
      path: '/_component_template/{name}',
      description: 'Returns one or more component templates.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.default('30s').exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ component_templates: z.array(ClusterCommonComponentTemplateSchema) })),
  postComponentTemplateName: oc
    .route({
      method: 'POST',
      path: '/_component_template/{name}',
      description: 'Creates or updates a component template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        allow_auto_create: z
          .boolean()
          .meta({
            description:
              'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
          })
          .exactOptional(),
        template: IndicesCommonIndexStateSchema,
        version: CommonVersionNumberSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putComponentTemplateName: oc
    .route({
      method: 'PUT',
      path: '/_component_template/{name}',
      description: 'Creates or updates a component template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        allow_auto_create: z
          .boolean()
          .meta({
            description:
              'This setting overrides the `action.auto_create_index` cluster setting.\nWhen set to `true` in a component template, indexes are automatically created using that\ntemplate. When set to `false`, data streams matching the component template must always be explicitly created.',
          })
          .exactOptional(),
        template: IndicesCommonIndexStateSchema,
        version: CommonVersionNumberSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteComponentTemplateName: oc
    .route({
      method: 'DELETE',
      path: '/_component_template/{name}',
      description: 'Deletes a component template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getCount: oc
    .route({
      method: 'GET',
      path: '/_count',
      description: 'Returns number of documents matching a query.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        terminated_early: z.boolean().exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _shards: CommonShardStatisticsSchema,
      }),
    ),
  postCount: oc
    .route({
      method: 'POST',
      path: '/_count',
      description: 'Returns number of documents matching a query.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        terminated_early: z.boolean().exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _shards: CommonShardStatisticsSchema,
      }),
    ),
  getDangling: oc
    .route({ method: 'GET', path: '/_dangling', description: 'Returns all dangling indexes.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        NodesCommonNodesResponseBaseSchema,
        z.object({
          cluster_name: CommonNameSchema.exactOptional(),
          dangling_indices: z.array(DanglingIndicesListDanglingIndicesDanglingIndexSchema),
        }),
      ),
    ),
  postDanglingIndexUuid: oc
    .route({
      method: 'POST',
      path: '/_dangling/{index_uuid}',
      description: 'Imports the specified dangling index.',
      successStatus: 202,
    })
    .input(
      z.object({
        index_uuid: CommonUuidSchema,
        accept_data_loss: z.stringbool(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteDanglingIndexUuid: oc
    .route({
      method: 'DELETE',
      path: '/_dangling/{index_uuid}',
      description: 'Deletes the specified dangling index.',
      successStatus: 202,
    })
    .input(
      z.object({
        index_uuid: CommonUuidSchema,
        accept_data_loss: z.stringbool(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getDataStream: oc
    .route({ method: 'GET', path: '/_data_stream', description: 'Returns data streams.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ data_streams: z.array(IndicesCommonDataStreamSchema) })),
  getDataStreamStats: oc
    .route({
      method: 'GET',
      path: '/_data_stream/_stats',
      description: 'Provides statistics on operations happening in a data stream.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        backing_indices: z
          .int32()
          .meta({ description: 'Total number of backing indexes for the selected data streams.' }),
        data_stream_count: z
          .int32()
          .meta({ description: 'Total number of selected data streams.' }),
        data_streams: z
          .array(IndicesCommonDataStreamStatsSchema)
          .meta({ description: 'Contains statistics for the selected data streams.' }),
        total_store_size: CommonHumanReadableByteCountSchema.exactOptional(),
        total_store_size_bytes: CommonByteCountSchema.meta({
          description: 'Total size, in bytes, of all shards for the selected data streams.',
        }),
      }),
    ),
  getDataStreamName: oc
    .route({ method: 'GET', path: '/_data_stream/{name}', description: 'Returns data streams.' })
    .input(
      z.object({
        name: CommonDataStreamNamesSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ data_streams: z.array(IndicesCommonDataStreamSchema) })),
  putDataStreamName: oc
    .route({
      method: 'PUT',
      path: '/_data_stream/{name}',
      description: 'Creates or updates a data stream.',
    })
    .input(
      z.object({
        name: CommonDataStreamNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteDataStreamName: oc
    .route({
      method: 'DELETE',
      path: '/_data_stream/{name}',
      description: 'Deletes a data stream.',
    })
    .input(
      z.object({
        name: CommonDataStreamNamesSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getDataStreamNameStats: oc
    .route({
      method: 'GET',
      path: '/_data_stream/{name}/_stats',
      description: 'Provides statistics on operations happening in a data stream.',
    })
    .input(
      z.object({
        name: CommonIndicesSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        backing_indices: z
          .int32()
          .meta({ description: 'Total number of backing indexes for the selected data streams.' }),
        data_stream_count: z
          .int32()
          .meta({ description: 'Total number of selected data streams.' }),
        data_streams: z
          .array(IndicesCommonDataStreamStatsSchema)
          .meta({ description: 'Contains statistics for the selected data streams.' }),
        total_store_size: CommonHumanReadableByteCountSchema.exactOptional(),
        total_store_size_bytes: CommonByteCountSchema.meta({
          description: 'Total size, in bytes, of all shards for the selected data streams.',
        }),
      }),
    ),
  postDeleteByQueryTaskIdRethrottle: oc
    .route({
      method: 'POST',
      path: '/_delete_by_query/{task_id}/_rethrottle',
      description:
        'Changes the number of requests per second for a particular Delete By Query operation.',
    })
    .input(
      z.object({
        task_id: CommonTaskIdSchema,
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema),
  getFieldCaps: oc
    .route({
      method: 'GET',
      path: '/_field_caps',
      description:
        'Returns the information about the capabilities of fields among multiple indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_unmapped: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: CommonIndicesSchema,
        fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    ),
  postFieldCaps: oc
    .route({
      method: 'POST',
      path: '/_field_caps',
      description:
        'Returns the information about the capabilities of fields among multiple indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_unmapped: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: CommonIndicesSchema,
        fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    ),
  getFlush: oc
    .route({
      method: 'GET',
      path: '/_flush',
      description: 'Performs the flush operation on one or more indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        force: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  postFlush: oc
    .route({
      method: 'POST',
      path: '/_flush',
      description: 'Performs the flush operation on one or more indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        force: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  postForcemerge: oc
    .route({
      method: 'POST',
      path: '/_forcemerge',
      description: 'Performs the force merge operation on one or more indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flush: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        max_num_segments: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        only_expunge_deletes: z.stringbool().exactOptional(),
        primary_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Specify whether the operation should only perform on primary shards. Defaults to false.',
          })
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonShardsOperationResponseBaseSchema,
        z.object({
          task: z
            .string()
            .meta({
              description:
                'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
            })
            .exactOptional(),
        }),
      ),
    ),
  getIndexTemplate: oc
    .route({ method: 'GET', path: '/_index_template', description: 'Returns an index template.' })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ index_templates: z.array(IndicesGetIndexTemplateIndexTemplateItemSchema) })),
  postIndexTemplateSimulate: oc
    .route({
      method: 'POST',
      path: '/_index_template/_simulate',
      description: 'Simulate resolving the given template name or body.',
    })
    .input(
      z.object({
        cause: z
          .string()
          .default('false')
          .meta({
            description:
              'User defined reason for dry-run creating the new template for simulation purposes.',
          })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_patterns: CommonNamesSchema,
        composed_of: z
          .array(CommonNameSchema)
          .meta({
            description:
              'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          })
          .exactOptional(),
        template: IndicesCommonIndexTemplateSummarySchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          })
          .exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
        allow_auto_create: z
          .boolean()
          .meta({ description: 'Whether the template allows automatic index creation.' })
          .exactOptional(),
        data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        overlapping: z.array(IndicesSimulateTemplateOverlappingSchema).exactOptional(),
        template: IndicesSimulateTemplateTemplateSchema,
      }),
    ),
  postIndexTemplateSimulateIndexName: oc
    .route({
      method: 'POST',
      path: '/_index_template/_simulate_index/{name}',
      description:
        'Simulate matching the given index name against the index templates in the system.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        allow_auto_create: z
          .boolean()
          .meta({
            description:
              'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indexes can be automatically created using that template even if auto-creation of indexes is disabled using `actions.auto_create_index`.\nIf set to `false`, then indexes or data streams matching the template must always be explicitly created, and may never be automatically created.',
          })
          .exactOptional(),
        index_patterns: CommonIndicesSchema.exactOptional(),
        composed_of: z
          .array(CommonNameSchema)
          .meta({
            description:
              'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          })
          .exactOptional(),
        template: IndicesPutIndexTemplateIndexTemplateMappingSchema.exactOptional(),
        data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema.exactOptional(),
        priority: z
          .int()
          .meta({
            description:
              'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          })
          .exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        overlapping: z.array(IndicesSimulateTemplateOverlappingSchema).exactOptional(),
        template: IndicesSimulateTemplateTemplateSchema.exactOptional(),
      }),
    ),
  postIndexTemplateSimulateName: oc
    .route({
      method: 'POST',
      path: '/_index_template/_simulate/{name}',
      description: 'Simulate resolving the given template name or body.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cause: z
          .string()
          .default('false')
          .meta({
            description:
              'User defined reason for dry-run creating the new template for simulation purposes.',
          })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_patterns: CommonNamesSchema,
        composed_of: z
          .array(CommonNameSchema)
          .meta({
            description:
              'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          })
          .exactOptional(),
        template: IndicesCommonIndexTemplateSummarySchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          })
          .exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
        allow_auto_create: z
          .boolean()
          .meta({ description: 'Whether the template allows automatic index creation.' })
          .exactOptional(),
        data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        overlapping: z.array(IndicesSimulateTemplateOverlappingSchema).exactOptional(),
        template: IndicesSimulateTemplateTemplateSchema,
      }),
    ),
  getIndexTemplateName: oc
    .route({
      method: 'GET',
      path: '/_index_template/{name}',
      description: 'Returns an index template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ index_templates: z.array(IndicesGetIndexTemplateIndexTemplateItemSchema) })),
  postIndexTemplateName: oc
    .route({
      method: 'POST',
      path: '/_index_template/{name}',
      description: 'Creates or updates an index template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cause: z
          .string()
          .default('false')
          .meta({ description: 'User defined reason for creating/updating the index template.' })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_patterns: CommonIndicesSchema.exactOptional(),
        composed_of: z
          .array(CommonNameSchema)
          .meta({
            description:
              'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          })
          .exactOptional(),
        template: IndicesPutIndexTemplateIndexTemplateMappingSchema.exactOptional(),
        data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema.exactOptional(),
        priority: z
          .int()
          .meta({
            description:
              'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          })
          .exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putIndexTemplateName: oc
    .route({
      method: 'PUT',
      path: '/_index_template/{name}',
      description: 'Creates or updates an index template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cause: z
          .string()
          .default('false')
          .meta({ description: 'User defined reason for creating/updating the index template.' })
          .exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_patterns: CommonIndicesSchema.exactOptional(),
        composed_of: z
          .array(CommonNameSchema)
          .meta({
            description:
              'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
          })
          .exactOptional(),
        template: IndicesPutIndexTemplateIndexTemplateMappingSchema.exactOptional(),
        data_stream: IndicesCommonIndexTemplateDataStreamConfigurationSchema.exactOptional(),
        priority: z
          .int()
          .meta({
            description:
              'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
          })
          .exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteIndexTemplateName: oc
    .route({
      method: 'DELETE',
      path: '/_index_template/{name}',
      description: 'Deletes an index template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getIngestPipeline: oc
    .route({ method: 'GET', path: '/_ingest/pipeline', description: 'Returns an ingest pipeline.' })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IngestCommonPipelineSchema)),
  getIngestPipelineSimulate: oc
    .route({
      method: 'GET',
      path: '/_ingest/pipeline/_simulate',
      description: 'Simulates an ingest pipeline with example documents.',
    })
    .input(
      z.object({
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(IngestSimulateDocumentSchema)
          .meta({ description: 'A list of sample documents to test in the pipeline.' })
          .exactOptional(),
        pipeline: IngestCommonPipelineSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(IngestSimulatePipelineSimulationSchema) })),
  postIngestPipelineSimulate: oc
    .route({
      method: 'POST',
      path: '/_ingest/pipeline/_simulate',
      description: 'Simulates an ingest pipeline with example documents.',
    })
    .input(
      z.object({
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(IngestSimulateDocumentSchema)
          .meta({ description: 'A list of sample documents to test in the pipeline.' })
          .exactOptional(),
        pipeline: IngestCommonPipelineSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(IngestSimulatePipelineSimulationSchema) })),
  getIngestPipelineId: oc
    .route({
      method: 'GET',
      path: '/_ingest/pipeline/{id}',
      description: 'Returns an ingest pipeline.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IngestCommonPipelineSchema)),
  putIngestPipelineId: oc
    .route({
      method: 'PUT',
      path: '/_ingest/pipeline/{id}',
      description: 'Creates or updates an ingest pipeline.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description for the ingest pipeline.' })
          .exactOptional(),
        on_failure: z
          .array(IngestCommonProcessorContainerSchema)
          .meta({
            description:
              "The new processor to run immediately after another processor fails. The processors specified in the `on_failure` parameter run sequentially in the order specified. \nIf no pipeline are specified in `on_failure` array is specified, OpenSearch will not attempt to run the pipeline's remaining processors.",
          })
          .exactOptional(),
        processors: z
          .array(IngestCommonProcessorContainerSchema)
          .meta({
            description:
              'The processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
          })
          .exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteIngestPipelineId: oc
    .route({
      method: 'DELETE',
      path: '/_ingest/pipeline/{id}',
      description: 'Deletes an ingest pipeline.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getIngestPipelineIdSimulate: oc
    .route({
      method: 'GET',
      path: '/_ingest/pipeline/{id}/_simulate',
      description: 'Simulates an ingest pipeline with example documents.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(IngestSimulateDocumentSchema)
          .meta({ description: 'A list of sample documents to test in the pipeline.' })
          .exactOptional(),
        pipeline: IngestCommonPipelineSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(IngestSimulatePipelineSimulationSchema) })),
  postIngestPipelineIdSimulate: oc
    .route({
      method: 'POST',
      path: '/_ingest/pipeline/{id}/_simulate',
      description: 'Simulates an ingest pipeline with example documents.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(IngestSimulateDocumentSchema)
          .meta({ description: 'A list of sample documents to test in the pipeline.' })
          .exactOptional(),
        pipeline: IngestCommonPipelineSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(IngestSimulatePipelineSimulationSchema) })),
  getIngestProcessorGrok: oc
    .route({
      method: 'GET',
      path: '/_ingest/processor/grok',
      description: 'Returns a list of built-in grok patterns.',
    })
    .input(
      z.object({
        s: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ patterns: z.record(z.string(), z.string()) })),
  getInsightsTopQueries: oc
    .route({
      method: 'GET',
      path: '/_insights/top_queries',
      description:
        'Retrieves the top queries based on the given metric type (latency, CPU, or memory).',
    })
    .input(
      z.object({
        type: InsightsCommonMetricTypeSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(InsightsCommonTopQueriesResponseSchema),
  getList: oc
    .route({ method: 'GET', path: '/_list', description: 'Returns help for the List APIs.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getListIndices: oc
    .route({
      method: 'GET',
      path: '/_list/indices',
      description:
        'Returns paginated information about indexes including number of primaries and replicas, document counts, disk size.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: CommonHealthStatusSchema.exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of indexes.' })
          .exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_token: z.string().nullable().exactOptional(),
        indices: z.array(CatIndicesIndicesRecordSchema).exactOptional(),
      }),
    ),
  getListIndicesIndex: oc
    .route({
      method: 'GET',
      path: '/_list/indices/{index}',
      description:
        'Returns paginated information about indexes including number of primaries and replicas, document counts, disk size.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        health: CommonHealthStatusSchema.exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of indexes.' })
          .exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_token: z.string().nullable().exactOptional(),
        indices: z.array(CatIndicesIndicesRecordSchema).exactOptional(),
      }),
    ),
  getListShards: oc
    .route({
      method: 'GET',
      path: '/_list/shards',
      description: 'Returns paginated details of shard allocation on nodes.',
    })
    .input(
      z.object({
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of shards.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_token: z.string().nullable().exactOptional(),
        shards: z.array(CatShardsShardsRecordSchema).exactOptional(),
      }),
    ),
  getListShardsIndex: oc
    .route({
      method: 'GET',
      path: '/_list/shards/{index}',
      description: 'Returns paginated details of shard allocation on nodes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        bytes: CommonByteUnitSchema.exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        format: z
          .string()
          .meta({ description: 'A short version of the Accept header, such as `JSON`, `YAML`.' })
          .exactOptional(),
        h: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of column names to display.' })
          .exactOptional(),
        help: z
          .stringbool()
          .default(false)
          .meta({ description: 'Return help information.' })
          .exactOptional(),
        local: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return local information, do not retrieve the state from cluster-manager node.',
          })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        next_token: z
          .string()
          .nullable()
          .meta({ description: 'Token to retrieve next page of shards.' })
          .exactOptional(),
        s: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: 'A comma-separated list of column names or column aliases to sort by.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: CommonSortOrderSchema.exactOptional(),
        time: CommonTimeUnitSchema.exactOptional(),
        v: z
          .stringbool()
          .default(false)
          .meta({ description: 'Verbose mode. Display column headers.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        next_token: z.string().nullable().exactOptional(),
        shards: z.array(CatShardsShardsRecordSchema).exactOptional(),
      }),
    ),
  getLtr: oc
    .route({
      method: 'GET',
      path: '/_ltr',
      description: 'Lists all available feature stores.',
      successDescription: 'Returns a list of available feature stores.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonListStoresResponseSchema),
  putLtr: oc
    .route({
      method: 'PUT',
      path: '/_ltr',
      description: 'Creates the default feature store.',
      successDescription: 'Successfully created the default feature store.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema),
  deleteLtr: oc
    .route({
      method: 'DELETE',
      path: '/_ltr',
      description: 'Deletes the default feature store.',
      successDescription: 'Successfully deleted the default feature store.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema),
  getLtrCachestats: oc
    .route({
      method: 'GET',
      path: '/_ltr/_cachestats',
      description: 'Retrieves cache statistics for all feature stores.',
      successDescription: 'Returns cache statistics for all feature stores.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonCacheStatsResponseSchema),
  postLtrClearcache: oc
    .route({
      method: 'POST',
      path: '/_ltr/_clearcache',
      description: 'Clears the store caches.',
      successDescription: 'Successfully cleared the feature store cache.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema),
  getLtrFeature: oc
    .route({
      method: 'GET',
      path: '/_ltr/_feature',
      description: 'Search for features in a feature store.',
      successDescription: 'Returns search results for features.',
    })
    .input(
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({}))),
  getLtrFeatureId: oc
    .route({
      method: 'GET',
      path: '/_ltr/_feature/{id}',
      description: 'Get a feature from the default feature store.',
      successDescription: 'Successfully retrieved the feature.',
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  postLtrFeatureId: oc
    .route({
      method: 'POST',
      path: '/_ltr/_feature/{id}',
      description: 'Update a feature in the default feature store.',
      successDescription: 'Successfully updated the feature.',
    })
    .input(
      z.object({
        id: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  putLtrFeatureId: oc
    .route({
      method: 'PUT',
      path: '/_ltr/_feature/{id}',
      description: 'Create or update a feature in the default feature store.',
      successDescription: 'Successfully updated the feature.',
    })
    .input(
      z.object({
        id: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deleteLtrFeatureId: oc
    .route({
      method: 'DELETE',
      path: '/_ltr/_feature/{id}',
      description: 'Delete a feature from the default feature store.',
      successDescription: 'Successfully deleted the feature.',
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getLtrFeatureset: oc
    .route({
      method: 'GET',
      path: '/_ltr/_featureset',
      description: 'Search for feature sets in a feature store.',
      successDescription: 'Returns search results for feature sets.',
    })
    .input(
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({}))),
  getLtrFeaturesetId: oc
    .route({
      method: 'GET',
      path: '/_ltr/_featureset/{id}',
      description: 'Get a feature set from the default feature store.',
      successDescription: 'Successfully retrieved the feature set.',
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  postLtrFeaturesetId: oc
    .route({
      method: 'POST',
      path: '/_ltr/_featureset/{id}',
      description: 'Update a feature set in the default feature store.',
      successDescription: 'Successfully updated the feature set.',
    })
    .input(
      z.object({
        id: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  putLtrFeaturesetId: oc
    .route({
      method: 'PUT',
      path: '/_ltr/_featureset/{id}',
      description: 'Create or update a feature set in the default feature store.',
      successDescription: 'Successfully updated the feature set.',
    })
    .input(
      z.object({
        id: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deleteLtrFeaturesetId: oc
    .route({
      method: 'DELETE',
      path: '/_ltr/_featureset/{id}',
      description: 'Delete a feature set from the default feature store.',
      successDescription: 'Successfully deleted the feature set.',
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postLtrFeaturesetNameAddfeatures: oc
    .route({
      method: 'POST',
      path: '/_ltr/_featureset/{name}/_addfeatures',
      description: 'Add features to an existing feature set in the default feature store.',
      successDescription: 'Successfully updated the feature set with new features.',
    })
    .input(
      z.object({
        name: z.string(),
        merge: z.stringbool().default(false).exactOptional(),
        routing: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postLtrFeaturesetNameAddfeaturesQuery: oc
    .route({
      method: 'POST',
      path: '/_ltr/_featureset/{name}/_addfeatures/{query}',
      description: 'Add features to an existing feature set in the default feature store.',
      successDescription: 'Successfully updated the feature set with filtered features.',
    })
    .input(
      z.object({
        name: z.string(),
        query: z.string(),
        merge: z.stringbool().default(false).exactOptional(),
        routing: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postLtrFeaturesetNameCreatemodel: oc
    .route({
      method: 'POST',
      path: '/_ltr/_featureset/{name}/_createmodel',
      description: 'Create a model from an existing feature set in the default feature store.',
      successDescription: 'Successfully updated the model.',
    })
    .input(
      z.object({
        name: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getLtrModel: oc
    .route({
      method: 'GET',
      path: '/_ltr/_model',
      description: 'Search for models in a feature store.',
      successDescription: 'Returns search results for models.',
    })
    .input(
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({}))),
  getLtrModelId: oc
    .route({
      method: 'GET',
      path: '/_ltr/_model/{id}',
      description: 'Get a model from the default feature store.',
      successDescription: 'Successfully retrieved the model.',
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  putLtrModelId: oc
    .route({
      method: 'PUT',
      path: '/_ltr/_model/{id}',
      description: 'Create or update a model in the default feature store.',
      successDescription: 'Successfully updated the model.',
    })
    .input(
      z.object({
        id: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deleteLtrModelId: oc
    .route({
      method: 'DELETE',
      path: '/_ltr/_model/{id}',
      description: 'Delete a model from the default feature store.',
      successDescription: 'Successfully deleted the model.',
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getLtrStore: oc
    .route({
      method: 'GET',
      path: '/_ltr/{store}',
      description: 'Checks if a store exists.',
      successDescription: 'Returns information about the store existence.',
    })
    .input(
      z.object({
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonStoreExistsResponseSchema),
  putLtrStore: oc
    .route({
      method: 'PUT',
      path: '/_ltr/{store}',
      description: 'Creates a new feature store with the specified name.',
      successDescription: 'Successfully created the feature store.',
    })
    .input(
      z.object({
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema),
  deleteLtrStore: oc
    .route({
      method: 'DELETE',
      path: '/_ltr/{store}',
      description: 'Deletes a feature store with the specified name.',
      successDescription: 'Successfully deleted the feature store.',
    })
    .input(
      z.object({
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema),
  postLtrStoreClearcache: oc
    .route({
      method: 'POST',
      path: '/_ltr/{store}/_clearcache',
      description: 'Clears the store caches.',
      successDescription: 'Successfully cleared the feature store cache.',
    })
    .input(
      z.object({
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonAcknowledgedResponseSchema),
  getLtrStoreFeature: oc
    .route({
      method: 'GET',
      path: '/_ltr/{store}/_feature',
      description: 'Search for features in a feature store.',
      successDescription: 'Returns search results for features.',
    })
    .input(
      z.object({
        store: z.string(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({}))),
  getLtrStoreFeatureId: oc
    .route({
      method: 'GET',
      path: '/_ltr/{store}/_feature/{id}',
      description: 'Get a feature from the default feature store.',
      successDescription: 'Successfully retrieved the feature.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  postLtrStoreFeatureId: oc
    .route({
      method: 'POST',
      path: '/_ltr/{store}/_feature/{id}',
      description: 'Update a feature in the default feature store.',
      successDescription: 'Successfully updated the feature.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  putLtrStoreFeatureId: oc
    .route({
      method: 'PUT',
      path: '/_ltr/{store}/_feature/{id}',
      description: 'Create or update a feature in the default feature store.',
      successDescription: 'Successfully updated the feature.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deleteLtrStoreFeatureId: oc
    .route({
      method: 'DELETE',
      path: '/_ltr/{store}/_feature/{id}',
      description: 'Delete a feature from the default feature store.',
      successDescription: 'Successfully deleted the feature.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getLtrStoreFeatureset: oc
    .route({
      method: 'GET',
      path: '/_ltr/{store}/_featureset',
      description: 'Search for feature sets in a feature store.',
      successDescription: 'Returns search results for feature sets.',
    })
    .input(
      z.object({
        store: z.string(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({}))),
  getLtrStoreFeaturesetId: oc
    .route({
      method: 'GET',
      path: '/_ltr/{store}/_featureset/{id}',
      description: 'Get a feature set from the default feature store.',
      successDescription: 'Successfully retrieved the feature set.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  postLtrStoreFeaturesetId: oc
    .route({
      method: 'POST',
      path: '/_ltr/{store}/_featureset/{id}',
      description: 'Update a feature set in the default feature store.',
      successDescription: 'Successfully updated the feature set.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  putLtrStoreFeaturesetId: oc
    .route({
      method: 'PUT',
      path: '/_ltr/{store}/_featureset/{id}',
      description: 'Create or update a feature set in the default feature store.',
      successDescription: 'Successfully updated the feature set.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deleteLtrStoreFeaturesetId: oc
    .route({
      method: 'DELETE',
      path: '/_ltr/{store}/_featureset/{id}',
      description: 'Delete a feature set from the default feature store.',
      successDescription: 'Successfully deleted the feature set.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postLtrStoreFeaturesetNameAddfeatures: oc
    .route({
      method: 'POST',
      path: '/_ltr/{store}/_featureset/{name}/_addfeatures',
      description: 'Add features to an existing feature set in the default feature store.',
      successDescription: 'Successfully updated the feature set with new features.',
    })
    .input(
      z.object({
        name: z.string(),
        store: z.string(),
        merge: z.stringbool().default(false).exactOptional(),
        routing: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postLtrStoreFeaturesetNameAddfeaturesQuery: oc
    .route({
      method: 'POST',
      path: '/_ltr/{store}/_featureset/{name}/_addfeatures/{query}',
      description: 'Add features to an existing feature set in the default feature store.',
      successDescription: 'Successfully updated the feature set with filtered features.',
    })
    .input(
      z.object({
        name: z.string(),
        query: z.string(),
        store: z.string(),
        merge: z.stringbool().default(false).exactOptional(),
        routing: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postLtrStoreFeaturesetNameCreatemodel: oc
    .route({
      method: 'POST',
      path: '/_ltr/{store}/_featureset/{name}/_createmodel',
      description: 'Create a model from an existing feature set in the default feature store.',
      successDescription: 'Successfully updated the model.',
    })
    .input(
      z.object({
        name: z.string(),
        store: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getLtrStoreModel: oc
    .route({
      method: 'GET',
      path: '/_ltr/{store}/_model',
      description: 'Search for models in a feature store.',
      successDescription: 'Returns search results for models.',
    })
    .input(
      z.object({
        store: z.string(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        prefix: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({}))),
  getLtrStoreModelId: oc
    .route({
      method: 'GET',
      path: '/_ltr/{store}/_model/{id}',
      description: 'Get a model from the default feature store.',
      successDescription: 'Successfully retrieved the model.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.any()),
  putLtrStoreModelId: oc
    .route({
      method: 'PUT',
      path: '/_ltr/{store}/_model/{id}',
      description: 'Create or update a model in the default feature store.',
      successDescription: 'Successfully updated the model.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        routing: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deleteLtrStoreModelId: oc
    .route({
      method: 'DELETE',
      path: '/_ltr/{store}/_model/{id}',
      description: 'Delete a model from the default feature store.',
      successDescription: 'Successfully deleted the model.',
    })
    .input(
      z.object({
        id: z.string(),
        store: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getMapping: oc
    .route({
      method: 'GET',
      path: '/_mapping',
      description: 'Returns mappings for one or more indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        index: CommonIndicesSchema.exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema)),
  getMappingFieldFields: oc
    .route({
      method: 'GET',
      path: '/_mapping/field/{fields}',
      description: 'Returns mapping for one or more fields.',
    })
    .input(
      z.object({
        fields: CommonFieldsSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema)),
  getMget: oc
    .route({
      method: 'GET',
      path: '/_mget',
      description: 'Allows to get multiple documents in one request.',
    })
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: CommonIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) })),
  postMget: oc
    .route({
      method: 'POST',
      path: '/_mget',
      description: 'Allows to get multiple documents in one request.',
    })
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: CommonIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) })),
  getMsearch: oc
    .route({
      method: 'GET',
      path: '/_msearch',
      description: 'Allows to execute several search operations in one request.',
    })
    .input(
      z.object({
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema),
  postMsearch: oc
    .route({
      method: 'POST',
      path: '/_msearch',
      description: 'Allows to execute several search operations in one request.',
    })
    .input(
      z.object({
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema),
  getMsearchTemplate: oc
    .route({
      method: 'GET',
      path: '/_msearch/template',
      description: 'Allows to execute several search template operations in one request.',
    })
    .input(
      z.object({
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema),
  postMsearchTemplate: oc
    .route({
      method: 'POST',
      path: '/_msearch/template',
      description: 'Allows to execute several search template operations in one request.',
    })
    .input(
      z.object({
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema),
  getMtermvectors: oc
    .route({
      method: 'GET',
      path: '/_mtermvectors',
      description: 'Returns multiple termvectors in one request.',
    })
    .input(
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonIdSchema),
          )
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMtermvectorsOperationSchema)
          .meta({ description: 'Array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) })),
  postMtermvectors: oc
    .route({
      method: 'POST',
      path: '/_mtermvectors',
      description: 'Returns multiple termvectors in one request.',
    })
    .input(
      z.object({
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonIdSchema),
          )
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMtermvectorsOperationSchema)
          .meta({ description: 'Array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) })),
  getNodes: oc
    .route({
      method: 'GET',
      path: '/_nodes',
      description: 'Returns information about nodes in the cluster.',
    })
    .input(
      z.object({
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
          }),
        )
        .meta({ description: 'The response containing node information.' }),
    ),
  getNodesNodeIdOrMetric: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id_or_metric}',
      description: 'Returns information about nodes in the cluster.',
    })
    .input(
      z.object({
        node_id_or_metric: z.union([
          CommonNodeIdsSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesInfoMetricSchema),
          ),
        ]),
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
          }),
        )
        .meta({ description: 'The response containing node information.' }),
    ),
  getNodesNodeIdMetric: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id}/{metric}',
      description: 'Returns information about nodes in the cluster.',
    })
    .input(
      z.object({
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesInfoMetricSchema),
          ),
        ),
        node_id: CommonNodeIdsSchema,
        flat_settings: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesInfoNodeInfoSchema),
          }),
        )
        .meta({ description: 'The response containing node information.' }),
    ),
  getNodesNodeIdHotThreads: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id}/hot_threads',
      description: 'Returns information about hot threads on each node in the cluster.',
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  postNodesNodeIdReloadSecureSettings: oc
    .route({
      method: 'POST',
      path: '/_nodes/{node_id}/reload_secure_settings',
      description: 'Reloads secure settings.',
    })
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        secure_settings_password: CommonPasswordSchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesReloadSecureSettingsNodeReloadResultSchema),
          }),
        )
        .meta({ description: 'The response containing secure settings reload results.' }),
    ),
  getNodesNodeIdStats: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id}/stats',
      description: 'Returns statistical information about nodes in the cluster.',
    })
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    ),
  getNodesNodeIdStatsMetric: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id}/stats/{metric}',
      description: 'Returns statistical information about nodes in the cluster.',
    })
    .input(
      z.object({
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsMetricSchema),
          ),
        ),
        node_id: CommonNodeIdsSchema,
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    ),
  getNodesNodeIdStatsMetricIndexMetric: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id}/stats/{metric}/{index_metric}',
      description: 'Returns statistical information about nodes in the cluster.',
    })
    .input(
      z.object({
        index_metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsIndexMetricSchema),
          ),
        ),
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsMetricSchema),
          ),
        ),
        node_id: CommonNodeIdsSchema,
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    ),
  getNodesNodeIdUsage: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id}/usage',
      description: 'Returns low-level information about REST actions usage on nodes.',
    })
    .input(
      z.object({
        node_id: CommonNodeIdsSchema,
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
          }),
        )
        .meta({ description: 'The response containing node usage information.' }),
    ),
  getNodesNodeIdUsageMetric: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id}/usage/{metric}',
      description: 'Returns low-level information about REST actions usage on nodes.',
    })
    .input(
      z.object({
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesUsageMetricSchema),
          ),
        ),
        node_id: CommonNodeIdsSchema,
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
          }),
        )
        .meta({ description: 'The response containing node usage information.' }),
    ),
  getNodesHotThreads: oc
    .route({
      method: 'GET',
      path: '/_nodes/hot_threads',
      description: 'Returns information about hot threads on each node in the cluster.',
    })
    .input(
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  postNodesReloadSecureSettings: oc
    .route({
      method: 'POST',
      path: '/_nodes/reload_secure_settings',
      description: 'Reloads secure settings.',
    })
    .input(
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        secure_settings_password: CommonPasswordSchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesReloadSecureSettingsNodeReloadResultSchema),
          }),
        )
        .meta({ description: 'The response containing secure settings reload results.' }),
    ),
  getNodesStats: oc
    .route({
      method: 'GET',
      path: '/_nodes/stats',
      description: 'Returns statistical information about nodes in the cluster.',
    })
    .input(
      z.object({
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    ),
  getNodesStatsMetric: oc
    .route({
      method: 'GET',
      path: '/_nodes/stats/{metric}',
      description: 'Returns statistical information about nodes in the cluster.',
    })
    .input(
      z.object({
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsMetricSchema),
          ),
        ),
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    ),
  getNodesStatsMetricIndexMetric: oc
    .route({
      method: 'GET',
      path: '/_nodes/stats/{metric}/{index_metric}',
      description: 'Returns statistical information about nodes in the cluster.',
    })
    .input(
      z.object({
        index_metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsIndexMetricSchema),
          ),
        ),
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesStatsMetricSchema),
          ),
        ),
        completion_fields: CommonFieldsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema.exactOptional(),
            nodes: z.record(z.string(), NodesStatsStatsSchema),
          }),
        )
        .meta({ description: 'The response containing node statistics.' }),
    ),
  getNodesUsage: oc
    .route({
      method: 'GET',
      path: '/_nodes/usage',
      description: 'Returns low-level information about REST actions usage on nodes.',
    })
    .input(
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
          }),
        )
        .meta({ description: 'The response containing node usage information.' }),
    ),
  getNodesUsageMetric: oc
    .route({
      method: 'GET',
      path: '/_nodes/usage/{metric}',
      description: 'Returns low-level information about REST actions usage on nodes.',
    })
    .input(
      z.object({
        metric: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NodesUsageMetricSchema),
          ),
        ),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          NodesCommonNodesResponseBaseSchema,
          z.object({
            cluster_name: CommonNameSchema,
            nodes: z.record(z.string(), NodesUsageNodeUsageSchema),
          }),
        )
        .meta({ description: 'The response containing node usage information.' }),
    ),
  getOpendistroSecuritySslinfo: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/sslinfo',
      description: 'Retrieves information about the SSL configuration.',
    })
    .input(
      z.object({
        show_dn: CommonStringifiedBooleanSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonSSLInfoSchema),
  postPluginsAsynchronousSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_asynchronous_search',
      description: 'Performs an asynchronous search.',
    })
    .input(
      z.object({
        index: z.string().exactOptional(),
        keep_alive: z.string().exactOptional(),
        keep_on_completion: z.stringbool().exactOptional(),
        wait_for_completion_timeout: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(AsynchronousSearchCommonResponseBodySchema),
  getPluginsAsynchronousSearchId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_asynchronous_search/{id}',
      description: 'Gets partial responses from an asynchronous search.',
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(AsynchronousSearchCommonResponseBodySchema),
  deletePluginsAsynchronousSearchId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_asynchronous_search/{id}',
      description: 'Deletes any responses from an asynchronous search.',
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean().exactOptional() })),
  getPluginsAsynchronousSearchStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_asynchronous_search/stats',
      description:
        'Monitors any asynchronous searches that are `running`, `completed`, or `persisted`.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(AsynchronousSearchCommonStatsResponseSchema),
  postPluginsFlowFrameworkWorkflow: oc
    .route({
      method: 'POST',
      path: '/_plugins/_flow_framework/workflow',
      description: 'Creates a new workflow template.',
      successStatus: 201,
    })
    .input(
      z.object({
        provision: FlowFrameworkCommonProvisionSchema.exactOptional(),
        reprovision: FlowFrameworkCommonReprovisionSchema.exactOptional(),
        update_fields: FlowFrameworkCommonUpdateFieldsSchema.exactOptional(),
        use_case: FlowFrameworkCommonUseCaseSchema.exactOptional(),
        validation: FlowFrameworkCommonValidationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ workflow_id: z.string().meta({ description: 'The ID of the workflow.' }) })),
  getPluginsFlowFrameworkWorkflowSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_flow_framework/workflow/_search',
      description: 'Search for workflows by using a query matching a field.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchResponseSchema),
  postPluginsFlowFrameworkWorkflowSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_flow_framework/workflow/_search',
      description: 'Search for workflows by using a query matching a field.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchResponseSchema),
  getPluginsFlowFrameworkWorkflowSteps: oc
    .route({
      method: 'GET',
      path: '/_plugins/_flow_framework/workflow/_steps',
      description: 'Retrieves available workflow steps.',
    })
    .input(
      z.object({
        workflow_step: FlowFrameworkCommonWorkflowStepNameSchema.meta({
          description: 'The name of the step to retrieve.',
        }).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowStepsSchema),
  getPluginsFlowFrameworkWorkflowWorkflowId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_flow_framework/workflow/{workflow_id}',
      description: 'Retrieves a workflow template.',
    })
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonFlowFrameworkGetResponseSchema),
  putPluginsFlowFrameworkWorkflowWorkflowId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_flow_framework/workflow/{workflow_id}',
      description: 'Updates a workflow template that has not been provisioned.',
      successStatus: 201,
    })
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        provision: FlowFrameworkCommonProvisionSchema.exactOptional(),
        reprovision: FlowFrameworkCommonReprovisionSchema.exactOptional(),
        update_fields: FlowFrameworkCommonUpdateFieldsSchema.exactOptional(),
        use_case: FlowFrameworkCommonUseCaseSchema.exactOptional(),
        validation: FlowFrameworkCommonValidationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  deletePluginsFlowFrameworkWorkflowWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_flow_framework/workflow/{workflow_id}',
      description: 'Deletes a workflow template.',
    })
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        clear_status: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to delete the workflow state without deprovisioning resources. OpenSearch deletes the workflow state only if the provisioning status is not `IN_PROGRESS`. .',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postPluginsFlowFrameworkWorkflowWorkflowIdDeprovision: oc
    .route({
      method: 'POST',
      path: '/_plugins/_flow_framework/workflow/{workflow_id}/_deprovision',
      description: "Deprovision workflow's resources when you no longer need them.",
    })
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        allow_delete: FlowFrameworkCommonAllowDeleteSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowIDResponseSchema),
  postPluginsFlowFrameworkWorkflowWorkflowIdProvision: oc
    .route({
      method: 'POST',
      path: '/_plugins/_flow_framework/workflow/{workflow_id}/_provision',
      description:
        'Provisioning a workflow. This API is also executed when the Create or Update Workflow API is called with the provision parameter set to true.',
    })
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowIDResponseSchema),
  getPluginsFlowFrameworkWorkflowWorkflowIdStatus: oc
    .route({
      method: 'GET',
      path: '/_plugins/_flow_framework/workflow/{workflow_id}/_status',
      description: 'Retrieves the current workflow provisioning status.',
    })
    .input(
      z.object({
        workflow_id: FlowFrameworkCommonWorkflowIDSchema,
        all: FlowFrameworkCommonAllSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.union([
        FlowFrameworkCommonWorkFlowStatusFullResponseSchema,
        FlowFrameworkCommonWorkFlowStatusDefaultResponseSchema,
      ]),
    ),
  getPluginsFlowFrameworkWorkflowStateSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_flow_framework/workflow/state/_search',
      description: 'Search for workflows by using a query matching a field.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchStateResponseSchema),
  postPluginsFlowFrameworkWorkflowStateSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_flow_framework/workflow/state/_search',
      description: 'Search for workflows by using a query matching a field.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(FlowFrameworkCommonWorkflowSearchStateResponseSchema),
  postPluginsIsmAdd: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/add',
      description: 'Adds a policy to an index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy_id: z.string().meta({ description: 'The ID of the policy to add.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postPluginsIsmAddIndex: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/add/{index}',
      description: 'Adds a policy to an index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy_id: z.string().meta({ description: 'The ID of the policy to add.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postPluginsIsmChangePolicy: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/change_policy',
      description: 'Updates the managed index policy to a new policy.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(IsmCommonChangeResponseSchema),
  postPluginsIsmChangePolicyIndex: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/change_policy/{index}',
      description: 'Updates the managed index policy to a new policy.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(IsmCommonChangeResponseSchema),
  getPluginsIsmExplain: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ism/explain',
      description: 'Retrieves the currently applied policy on the specified indexes.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema),
  postPluginsIsmExplain: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/explain',
      description: 'Retrieves the currently applied policy on the specified indexes.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema),
  getPluginsIsmExplainIndex: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ism/explain/{index}',
      description: 'Retrieves the currently applied policy on the specified indexes.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema),
  postPluginsIsmExplainIndex: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/explain/{index}',
      description: 'Retrieves the currently applied policy on the specified indexes.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema),
  getPluginsIsmPolicies: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ism/policies',
      description: 'Retrieves the policies.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonGetPoliciesResponseSchema),
  putPluginsIsmPolicies: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ism/policies',
      description: 'Creates or updates policies.',
    })
    .input(
      z.object({
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        policyID: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy: IsmCommonPolicySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPutPolicyResponseSchema),
  getPluginsIsmPoliciesPolicyId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ism/policies/{policy_id}',
      description: 'Retrieves a specific policy.',
    })
    .input(
      z.object({
        policy_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPolicyWithMetadataSchema),
  putPluginsIsmPoliciesPolicyId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ism/policies/{policy_id}',
      description: 'Creates or updates a policy.',
    })
    .input(
      z.object({
        policy_id: z.string(),
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy: IsmCommonPolicySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPutPolicyResponseSchema),
  deletePluginsIsmPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ism/policies/{policy_id}',
      description: 'Deletes a policy.',
    })
    .input(
      z.object({
        policy_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postPluginsIsmRemove: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/remove',
      description: 'Removes a policy from an index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postPluginsIsmRemoveIndex: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/remove/{index}',
      description: 'Removes a policy from an index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postPluginsIsmRetry: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/retry',
      description: 'Retries the failed action for an index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        state: z.string().meta({ description: 'The state to retry.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postPluginsIsmRetryIndex: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ism/retry/{index}',
      description: 'Retries the failed action for an index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        state: z.string().meta({ description: 'The state to retry.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  getPluginsKnnNodeIdStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_knn/{node_id}/stats',
      description: 'Provides information about the current status of the k-NN plugin.',
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonStatsSchema),
  getPluginsKnnNodeIdStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_knn/{node_id}/stats/{stat}',
      description: 'Provides information about the current status of the k-NN plugin.',
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        stat: z.union([
          KnnCommonKnnStatNameSchema,
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(KnnCommonKnnStatNameSchema),
            )
            .meta({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
        ]),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonStatsSchema),
  getPluginsKnnModelsSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_knn/models/_search',
      description: 'Use an OpenSearch query to search for models in the index.',
    })
    .input(
      z.object({
        _source: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Set to `true` or `false` to return the `_source` field or not, or a list of fields to return.',
          })
          .exactOptional(),
        _source_excludes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        allow_partial_search_results: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Indicate if an error should be returned if there is a partial search failure or timeout.',
          })
          .exactOptional(),
        analyze_wildcard: z
          .stringbool()
          .default(false)
          .meta({ description: 'Specify whether wildcard and prefix queries should be analyzed.' })
          .exactOptional(),
        analyzer: z
          .string()
          .meta({ description: 'The analyzer to use for the query string.' })
          .exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .meta({
            description:
              'The number of shard results that should be reduced at once on the coordinating node. This value should be used as a protection mechanism to reduce the memory overhead per search request if the potential number of shards in the request can be large.',
          })
          .exactOptional(),
        ccs_minimize_roundtrips: z
          .stringbool()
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
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of fields to return as the docvalue representation of a field for each hit.',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z
          .stringbool()
          .meta({
            description:
              'Specify whether to return detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({ description: 'Starting offset.' })
          .exactOptional(),
        ignore_throttled: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete, expanded or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        lenient: z
          .stringbool()
          .meta({
            description:
              'Specify whether format-based query failures (such as providing text to a numeric field) should be ignored.',
          })
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .meta({
            description:
              'The number of concurrent shard requests per node this search executes concurrently. This value should be used to limit the impact of the search on the cluster in order to limit the number of concurrent shard requests.',
          })
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
          .stringbool()
          .meta({
            description:
              'Specify if request cache should be used for this request or not, defaults to index level setting.',
          })
          .exactOptional(),
        rest_total_hits_as_int: z
          .stringbool()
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
          .stringbool()
          .meta({
            description:
              'Specify whether to return sequence number and primary term of the last modification of each hit.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({ description: 'Number of hits to return.' })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of <field>:<direction> pairs.' })
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: "Specific 'tag' of the request for logging and statistical purposes.",
          })
          .exactOptional(),
        stored_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of stored fields to return.' })
          .exactOptional(),
        suggest_field: z
          .string()
          .meta({ description: 'Specify which field to use for suggestions.' })
          .exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'How many suggestions to return in response.' })
          .exactOptional(),
        suggest_text: z
          .string()
          .meta({ description: 'The source text for which the suggestions should be returned.' })
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The maximum number of documents to collect for each shard, upon reaching which the query execution will terminate early.',
          })
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z
          .stringbool()
          .meta({
            description:
              'Whether to calculate and return scores even if they are not used for sorting.',
          })
          .exactOptional(),
        track_total_hits: z
          .stringbool()
          .meta({
            description:
              'Indicate if the number of documents that match the query should be tracked.',
          })
          .exactOptional(),
        typed_keys: z
          .stringbool()
          .meta({
            description:
              'Specify whether aggregation and suggester names should be prefixed by their respective types in the response.',
          })
          .exactOptional(),
        version: z
          .stringbool()
          .meta({ description: 'Whether to return document version as part of a hit.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({}))),
  postPluginsKnnModelsSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_knn/models/_search',
      description: 'Use an OpenSearch query to search for models in the index.',
    })
    .input(
      z.object({
        _source: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Set to `true` or `false` to return the `_source` field or not, or a list of fields to return.',
          })
          .exactOptional(),
        _source_excludes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        allow_partial_search_results: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Indicate if an error should be returned if there is a partial search failure or timeout.',
          })
          .exactOptional(),
        analyze_wildcard: z
          .stringbool()
          .default(false)
          .meta({ description: 'Specify whether wildcard and prefix queries should be analyzed.' })
          .exactOptional(),
        analyzer: z
          .string()
          .meta({ description: 'The analyzer to use for the query string.' })
          .exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .meta({
            description:
              'The number of shard results that should be reduced at once on the coordinating node. This value should be used as a protection mechanism to reduce the memory overhead per search request if the potential number of shards in the request can be large.',
          })
          .exactOptional(),
        ccs_minimize_roundtrips: z
          .stringbool()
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
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of fields to return as the docvalue representation of a field for each hit.',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z
          .stringbool()
          .meta({
            description:
              'Specify whether to return detailed information about score computation as part of a hit.',
          })
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .meta({ description: 'Starting offset.' })
          .exactOptional(),
        ignore_throttled: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete, expanded or aliased indexes should be ignored when throttled.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        lenient: z
          .stringbool()
          .meta({
            description:
              'Specify whether format-based query failures (such as providing text to a numeric field) should be ignored.',
          })
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .meta({
            description:
              'The number of concurrent shard requests per node this search executes concurrently. This value should be used to limit the impact of the search on the cluster in order to limit the number of concurrent shard requests.',
          })
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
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
          .stringbool()
          .meta({
            description:
              'Specify if request cache should be used for this request or not, defaults to index level setting.',
          })
          .exactOptional(),
        rest_total_hits_as_int: z
          .stringbool()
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
          .stringbool()
          .meta({
            description:
              'Specify whether to return sequence number and primary term of the last modification of each hit.',
          })
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .meta({ description: 'Number of hits to return.' })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of <field>:<direction> pairs.' })
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description: "Specific 'tag' of the request for logging and statistical purposes.",
          })
          .exactOptional(),
        stored_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'A comma-separated list of stored fields to return.' })
          .exactOptional(),
        suggest_field: z
          .string()
          .meta({ description: 'Specify which field to use for suggestions.' })
          .exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'How many suggestions to return in response.' })
          .exactOptional(),
        suggest_text: z
          .string()
          .meta({ description: 'The source text for which the suggestions should be returned.' })
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The maximum number of documents to collect for each shard, upon reaching which the query execution will terminate early.',
          })
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z
          .stringbool()
          .meta({
            description:
              'Whether to calculate and return scores even if they are not used for sorting.',
          })
          .exactOptional(),
        track_total_hits: z
          .stringbool()
          .meta({
            description:
              'Indicate if the number of documents that match the query should be tracked.',
          })
          .exactOptional(),
        typed_keys: z
          .stringbool()
          .meta({
            description:
              'Specify whether aggregation and suggester names should be prefixed by their respective types in the response.',
          })
          .exactOptional(),
        version: z
          .stringbool()
          .meta({ description: 'Whether to return document version as part of a hit.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({}))),
  postPluginsKnnModelsTrain: oc
    .route({
      method: 'POST',
      path: '/_plugins/_knn/models/_train',
      description:
        'Create and train a model that can be used for initializing k-NN native library indexes during indexing.',
    })
    .input(
      z.object({
        preference: z
          .string()
          .meta({ description: 'Preferred node to execute training.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ model_id: z.string() })),
  getPluginsKnnModelsModelId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_knn/models/{model_id}',
      description: 'Used to retrieve information about models present in the cluster.',
    })
    .input(
      z.object({
        model_id: z.string().meta({ description: 'The id of the model.' }),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({})),
  deletePluginsKnnModelsModelId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_knn/models/{model_id}',
      description: 'Used to delete a particular model in the cluster.',
    })
    .input(
      z.object({
        model_id: z.string().meta({ description: 'The id of the model.' }),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonDeletedModelSchema),
  postPluginsKnnModelsModelIdTrain: oc
    .route({
      method: 'POST',
      path: '/_plugins/_knn/models/{model_id}/_train',
      description:
        'Create and train a model that can be used for initializing k-NN native library indexes during indexing.',
    })
    .input(
      z.object({
        model_id: z.string().meta({ description: 'The id of the model.' }),
        preference: z
          .string()
          .meta({ description: 'Preferred node to execute training.' })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ model_id: z.string() })),
  getPluginsKnnStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_knn/stats',
      description: 'Provides information about the current status of the k-NN plugin.',
    })
    .input(
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonStatsSchema),
  getPluginsKnnStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_knn/stats/{stat}',
      description: 'Provides information about the current status of the k-NN plugin.',
    })
    .input(
      z.object({
        stat: z.union([
          KnnCommonKnnStatNameSchema,
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(KnnCommonKnnStatNameSchema),
            )
            .meta({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
        ]),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonStatsSchema),
  getPluginsKnnWarmupIndex: oc
    .route({
      method: 'GET',
      path: '/_plugins/_knn/warmup/{index}',
      description:
        'Preloads native library files into memory, reducing initial search latency for specified indexes.',
    })
    .input(
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  getPluginsLtrNodeIdStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ltr/{node_id}/stats',
      description: 'Provides information about the current status of the LTR plugin.',
      successDescription: 'Provides information about the current status of the LTR plugin.',
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonStatsSchema),
  getPluginsLtrNodeIdStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ltr/{node_id}/stats/{stat}',
      description: 'Provides information about the current status of the LTR plugin.',
      successDescription: 'Provides information about the current status of the LTR plugin.',
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        stat: z.union([
          LtrCommonLtrStatNameSchema,
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LtrCommonLtrStatNameSchema),
            )
            .meta({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
        ]),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonStatsSchema),
  getPluginsLtrStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ltr/stats',
      description: 'Provides information about the current status of the LTR plugin.',
      successDescription: 'Provides information about the current status of the LTR plugin.',
    })
    .input(
      z.object({
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonStatsSchema),
  getPluginsLtrStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ltr/stats/{stat}',
      description: 'Provides information about the current status of the LTR plugin.',
      successDescription: 'Provides information about the current status of the LTR plugin.',
    })
    .input(
      z.object({
        stat: z.union([
          LtrCommonLtrStatNameSchema,
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LtrCommonLtrStatNameSchema),
            )
            .meta({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
        ]),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(LtrCommonStatsSchema),
  postPluginsMlExecuteAlgorithmName: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/_execute/{algorithm_name}',
      description: 'Execute an algorithm.',
    })
    .input(
      z.object({
        algorithm_name: MlCommonFunctionNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        operation: MlCommonLocalSampleCalculatorOperationSchema.exactOptional(),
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
    .output(MlCommonExecuteAlgorithmResponseSchema),
  postPluginsMlPredictAlgorithmNameModelId: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/_predict/{algorithm_name}/{model_id}',
      description: 'Predicts new data with trained model.',
    })
    .input(
      z.object({
        algorithm_name: z.string(),
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonPredictResponseSchema),
  postPluginsMlTrainPredictAlgorithmName: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/_train_predict/{algorithm_name}',
      description: 'Trains a model and predicts against the same training dataset.',
    })
    .input(
      z.object({
        algorithm_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonTrainParametersSchema.exactOptional(),
        input_query: MlCommonInputQuerySchema.exactOptional(),
        input_index: z.array(z.string()).meta({ description: 'The input index.' }).exactOptional(),
        input_data: MlCommonPredictionResultSchema.exactOptional(),
      }),
    )
    .output(MlCommonTrainPredictResponseSchema),
  postPluginsMlTrainAlgorithmName: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/_train/{algorithm_name}',
      description: 'Trains a model synchronously.',
    })
    .input(
      z.object({
        algorithm_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonTrainParametersSchema.exactOptional(),
        input_query: MlCommonInputQuerySchema.exactOptional(),
        input_index: z.array(z.string()).meta({ description: 'The input index.' }).exactOptional(),
      }),
    )
    .output(MlCommonTrainResponseSchema),
  getPluginsMlNodeIdStats: oc
    .route({ method: 'GET', path: '/_plugins/_ml/{node_id}/stats', description: 'Get stats.' })
    .input(
      z.object({
        node_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetStatsResponseSchema),
  getPluginsMlNodeIdStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/{node_id}/stats/{stat}',
      description: 'Get stats.',
    })
    .input(
      z.object({
        node_id: z.string(),
        stat: z.union([
          MlCommonMlStatNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MlCommonMlStatNameSchema),
          ),
        ]),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetStatsResponseSchema),
  postPluginsMlAgentsRegister: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/agents/_register',
      description: 'Register an agent.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ agent_id: z.string().exactOptional() })),
  getPluginsMlAgentsSearch: oc
    .route({ method: 'GET', path: '/_plugins/_ml/agents/_search', description: 'Search agents.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of agents to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  postPluginsMlAgentsSearch: oc
    .route({ method: 'POST', path: '/_plugins/_ml/agents/_search', description: 'Search agents.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of agents to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  getPluginsMlAgentsAgentId: oc
    .route({ method: 'GET', path: '/_plugins/_ml/agents/{agent_id}', description: 'Get an agent.' })
    .input(
      z.object({
        agent_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetAgentResponseSchema),
  deletePluginsMlAgentsAgentId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/agents/{agent_id}',
      description: 'Delete an agent.',
    })
    .input(
      z.object({
        agent_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postPluginsMlAgentsAgentIdExecute: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/agents/{agent_id}/_execute',
      description: 'Execute an agent.',
    })
    .input(
      z.object({
        agent_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonParametersSchema,
        'parameters.verbose': z
          .boolean()
          .meta({ description: 'Whether to provide verbose output.' })
          .exactOptional(),
      }),
    )
    .output(MlCommonPredictResponseSchema),
  postPluginsMlAgentsAgentIdExecuteStream: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/agents/{agent_id}/_execute/stream',
      description: 'Execute an agent in streaming mode.',
    })
    .input(
      z.object({
        agent_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonParametersSchema,
      }),
    ),
  postPluginsMlConnectorsCreate: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/connectors/_create',
      description: 'Creates a standalone connector.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ connector_id: z.string().exactOptional() })),
  getPluginsMlConnectorsSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/connectors/_search',
      description: 'Searches for standalone connectors.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of connectors to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  postPluginsMlConnectorsSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/connectors/_search',
      description: 'Searches for standalone connectors.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of connectors to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  getPluginsMlConnectorsConnectorId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/connectors/{connector_id}',
      description: 'Retrieves a standalone connector.',
    })
    .input(
      z.object({
        connector_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetConnectorResponseSchema),
  putPluginsMlConnectorsConnectorId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ml/connectors/{connector_id}',
      description: 'Updates a standalone connector.',
    })
    .input(
      z.object({
        connector_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(CommonWriteResponseBaseSchema),
  deletePluginsMlConnectorsConnectorId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/connectors/{connector_id}',
      description: 'Deletes a standalone connector.',
    })
    .input(
      z.object({
        connector_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsMlControllersModelId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/controllers/{model_id}',
      description: 'Retrieves a controller.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        user_rate_limiter: z.record(z.string(), MlCommonRateLimiterSchema).exactOptional(),
        model_id: CommonNameSchema.exactOptional(),
      }),
    ),
  postPluginsMlControllersModelId: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/controllers/{model_id}',
      description: 'Creates a controller.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  putPluginsMlControllersModelId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ml/controllers/{model_id}',
      description: 'Updates a controller.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        user_rate_limiter: z.record(z.string(), MlCommonRateLimiterSchema).exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deletePluginsMlControllersModelId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/controllers/{model_id}',
      description: 'Deletes a controller.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsMlMemory: oc
    .route({ method: 'GET', path: '/_plugins/_ml/memory', description: 'Get all memories.' })
    .input(
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The maximum number of results to return. If there are fewer memories than the number set in `max_results`, the response returns only the number of memories that exist. Default is `10`.',
          })
          .exactOptional(),
        next_token: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The index of the first memory in the sorted list of memories to return. Memories are ordered by `create_time`. For example, if memories `A`, `B`, and `C` exist, `next_token=1` returns memories `B` and `C`. Default is `0` (return all memories).',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  postPluginsMlMemory: oc
    .route({ method: 'POST', path: '/_plugins/_ml/memory', description: 'Create a memory.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: CommonNameSchema.exactOptional(),
      }),
    )
    .output(z.object({ memory_id: CommonNameSchema })),
  postPluginsMlMemoryContainersCreate: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/memory_containers/_create',
      description: 'Create a memory container.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsMlMemoryContainersSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory_containers/_search',
      description: 'Search memory containers.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonSearchResponseSchema),
  postPluginsMlMemoryContainersSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/memory_containers/_search',
      description: 'Search memory containers.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonSearchResponseSchema),
  getPluginsMlMemoryContainersMemoryContainerId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}',
      description: 'Get a memory container.',
    })
    .input(
      z.object({
        memory_container_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetMemoryContainerResponseSchema),
  putPluginsMlMemoryContainersMemoryContainerId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}',
      description: 'Update a memory container.',
    })
    .input(
      z.object({
        memory_container_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: CommonNameSchema.exactOptional(),
        description: z.string().exactOptional(),
        configuration: MlCommonMemoryContainerConfigurationSchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deletePluginsMlMemoryContainersMemoryContainerId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}',
      description: 'Delete a memory container.',
    })
    .input(
      z.object({
        memory_container_id: z.string(),
        delete_all_memories: z.stringbool().default(false).exactOptional(),
        delete_memories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MlCommonMemoryTypeSchema),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postPluginsMlMemoryContainersMemoryContainerIdMemories: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}/memories',
      description: 'Add agentic memory to a memory container.',
    })
    .input(
      z.object({
        memory_container_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeDeleteByQuery: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/_delete_by_query',
      description: 'Delete multiple memories using a query to match specific criteria.',
    })
    .input(
      z.object({
        memory_container_id: z.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(MlCommonDeleteAgenticMemoryResponseSchema),
  getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/_search',
      description: 'Search for memories of a specific type within a memory container.',
    })
    .input(
      z.object({
        memory_container_id: z.string(),
        type: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonSearchResponseSchema),
  getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/{id}',
      description: 'Get a specific memory by its type and ID.',
    })
    .input(
      z.object({
        id: z.string(),
        memory_container_id: z.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetAgenticMemoryResponseSchema),
  putPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/{id}',
      description: 'Update a specific memory by its type and ID.',
    })
    .input(
      z.object({
        id: z.string(),
        memory_container_id: z.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(CommonWriteResponseBaseSchema),
  deletePluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}/memories/{type}/{id}',
      description: 'Delete a specific memory by its type and ID.',
    })
    .input(
      z.object({
        id: z.string(),
        memory_container_id: z.string(),
        type: MlCommonMemoryTypeSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postPluginsMlMemoryContainersMemoryContainerIdMemoriesSessions: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/memory_containers/{memory_container_id}/memories/sessions',
      description: 'Create session in a memory container.',
    })
    .input(
      z.object({
        memory_container_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsMlMemorySearch: oc
    .route({ method: 'GET', path: '/_plugins/_ml/memory/_search', description: 'Search memory.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of memories to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  postPluginsMlMemorySearch: oc
    .route({ method: 'POST', path: '/_plugins/_ml/memory/_search', description: 'Search memory.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of memories to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  getPluginsMlMemoryMemoryId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory/{memory_id}',
      description: 'Get a memory.',
    })
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonMemorySchema),
  putPluginsMlMemoryMemoryId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ml/memory/{memory_id}',
      description: 'Update a memory.',
    })
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: CommonNameSchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deletePluginsMlMemoryMemoryId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/memory/{memory_id}',
      description: 'Delete a memory.',
    })
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().meta({ description: 'Whether the memory was deleted successfully.' }),
      }),
    ),
  getPluginsMlMemoryMemoryIdSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory/{memory_id}/_search',
      description: 'Search messages.',
    })
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of messages to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  postPluginsMlMemoryMemoryIdSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/memory/{memory_id}/_search',
      description: 'Search messages.',
    })
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of messages to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  getPluginsMlMemoryMemoryIdMessages: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory/{memory_id}/messages',
      description: 'Get all messages in a memory.',
    })
    .input(
      z.object({
        memory_id: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        next_token: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  postPluginsMlMemoryMemoryIdMessages: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/memory/{memory_id}/messages',
      description: 'Create a message.',
    })
    .input(
      z.object({
        memory_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ message_id: CommonNameSchema })),
  getPluginsMlMemoryMessageMessageId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory/message/{message_id}',
      description: 'Get a message.',
    })
    .input(
      z.object({
        message_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonMessageSchema),
  putPluginsMlMemoryMessageMessageId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ml/memory/message/{message_id}',
      description: 'Update a message.',
    })
    .input(
      z.object({
        message_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(CommonWriteResponseBaseSchema),
  getPluginsMlMemoryMessageMessageIdTraces: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/memory/message/{message_id}/traces',
      description: 'Get a message traces.',
    })
    .input(
      z.object({
        message_id: z.string(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        next_token: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ traces: z.array(MlCommonMessageSchema), next_token: z.int32().exactOptional() }),
    ),
  postPluginsMlModelGroupsRegister: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/model_groups/_register',
      description: 'Registers a model group.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The model group name.' }),
        description: z
          .string()
          .meta({ description: 'The model group description.' })
          .exactOptional(),
        access_mode: MlCommonModelGroupAccessModeSchema.exactOptional(),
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
    .output(MlCommonModelGroupRegistrationSchema),
  getPluginsMlModelGroupsSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/model_groups/_search',
      description: 'Searches for model groups.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of model groups to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  postPluginsMlModelGroupsSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/model_groups/_search',
      description: 'Searches for model groups.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of model groups to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  getPluginsMlModelGroupsModelGroupId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/model_groups/{model_group_id}',
      description: 'Retrieves a model group.',
    })
    .input(
      z.object({
        model_group_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonModelGroupSchema),
  putPluginsMlModelGroupsModelGroupId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ml/model_groups/{model_group_id}',
      description: 'Updates a model group.',
    })
    .input(
      z.object({
        model_group_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonUpdateModelGroupResponseSchema),
  deletePluginsMlModelGroupsModelGroupId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/model_groups/{model_group_id}',
      description: 'Deletes a model group.',
    })
    .input(
      z.object({
        model_group_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postPluginsMlModelsRegister: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/_register',
      description: 'Registers a model.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  postPluginsMlModelsRegisterMeta: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/_register_meta',
      description: 'Registers model metadata.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ status: z.string(), model_id: z.string() })),
  getPluginsMlModelsSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/models/_search',
      description: 'Searches for models.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of models to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  postPluginsMlModelsSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/_search',
      description: 'Searches for models.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of models to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  postPluginsMlModelsUndeploy: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/_undeploy',
      description: 'Undeploys a model.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
      }),
    )
    .output(MlCommonUndeployModelResponseSchema),
  postPluginsMlModelsUnload: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/_unload',
      description: 'Unloads a model.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
      }),
    )
    .output(MlCommonUnloadModelResponseSchema),
  postPluginsMlModelsUpload: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/_upload',
      description: 'Registers a model.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().meta({ description: 'The model name.' }),
        version: CommonVersionStringSchema,
        model_format: MlCommonModelFormatSchema.exactOptional(),
        description: z.string().meta({ description: 'The model description.' }).exactOptional(),
        model_group_id: CommonIdSchema.exactOptional(),
      }),
    )
    .output(z.object({ status: z.string(), task_id: z.string() })),
  getPluginsMlModelsModelId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/models/{model_id}',
      description: 'Retrieves a model.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonModelSchema),
  putPluginsMlModelsModelId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_ml/models/{model_id}',
      description: 'Updates a model.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(CommonWriteResponseBaseSchema),
  deletePluginsMlModelsModelId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/models/{model_id}',
      description: 'Deletes a model.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postPluginsMlModelsModelIdDeploy: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/{model_id}/_deploy',
      description: 'Deploys a model.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ status: z.string(), task_id: z.string(), task_type: z.string().exactOptional() }),
    ),
  postPluginsMlModelsModelIdLoad: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/{model_id}/_load',
      description: 'Deploys a model.',
      deprecated: true,
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ status: z.string(), task_id: z.string(), task_type: MlCommonMlTaskTypeSchema }),
    ),
  postPluginsMlModelsModelIdPredict: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/{model_id}/_predict',
      description: 'Predicts a model.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query_text: z.string().meta({ description: 'The query text.' }).exactOptional(),
        text_docs: z.array(z.string()).meta({ description: 'The text documents.' }),
      }),
    )
    .output(MlCommonPredictModelResponseSchema),
  postPluginsMlModelsModelIdPredictStream: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/{model_id}/_predict/stream',
      description: 'Predicts a model in streaming mode.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonParametersSchema,
      }),
    ),
  postPluginsMlModelsModelIdUndeploy: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/{model_id}/_undeploy',
      description: 'Undeploys a model.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
      }),
    )
    .output(MlCommonUndeployModelResponseSchema),
  postPluginsMlModelsModelIdUnload: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/{model_id}/_unload',
      description: 'Unloads a model.',
      deprecated: true,
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        node_ids: z.array(CommonIdSchema).exactOptional(),
        model_ids: z.array(CommonIdSchema).exactOptional(),
      }),
    )
    .output(MlCommonUnloadModelResponseSchema),
  postPluginsMlModelsModelIdChunkChunkNumber: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/{model_id}/chunk/{chunk_number}',
      description: 'Uploads model chunk.',
      deprecated: true,
    })
    .input(
      z.object({
        chunk_number: z.coerce.bigint().pipe(z.int64()),
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        chunk: z.string().meta({ description: 'The model chunk.' }),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the chunk upload operation.' }),
      }),
    ),
  postPluginsMlModelsModelIdUploadChunkChunkNumber: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/{model_id}/upload_chunk/{chunk_number}',
      description: 'Uploads model chunk.',
    })
    .input(
      z.object({
        chunk_number: z.coerce.bigint().pipe(z.int64()),
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        chunk: z.string().meta({ description: 'The model chunk.' }),
      }),
    )
    .output(
      z.object({
        status: z.string().meta({ description: 'The status of the chunk upload operation.' }),
      }),
    ),
  postPluginsMlModelsMeta: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/models/meta',
      description: 'Registers model metadata.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ status: z.string(), model_id: z.string() })),
  getPluginsMlProfile: oc
    .route({ method: 'GET', path: '/_plugins/_ml/profile', description: 'Get a profile.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonGetProfileResponseSchema),
  getPluginsMlProfileModels: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/profile/models',
      description: 'Get a profile models.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonGetProfileResponseSchema),
  getPluginsMlProfileModelsModelId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/profile/models/{model_id}',
      description: 'Get a profile models.',
    })
    .input(
      z.object({
        model_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonGetProfileResponseSchema),
  getPluginsMlProfileTasks: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/profile/tasks',
      description: 'Get a profile tasks.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonGetProfileResponseSchema),
  getPluginsMlProfileTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/profile/tasks/{task_id}',
      description: 'Get a profile tasks.',
    })
    .input(
      z.object({
        task_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(MlCommonGetProfileResponseSchema),
  getPluginsMlStats: oc
    .route({ method: 'GET', path: '/_plugins/_ml/stats', description: 'Get stats.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetStatsResponseSchema),
  getPluginsMlStatsStat: oc
    .route({ method: 'GET', path: '/_plugins/_ml/stats/{stat}', description: 'Get stats.' })
    .input(
      z.object({
        stat: z.union([
          MlCommonMlStatNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MlCommonMlStatNameSchema),
          ),
        ]),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonGetStatsResponseSchema),
  getPluginsMlTasksSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/tasks/_search',
      description: 'Searches for tasks.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of tasks to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  postPluginsMlTasksSearch: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/tasks/_search',
      description: 'Searches for tasks.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The number of tasks to return.' })
          .exactOptional(),
        sort: CommonSortSchema.exactOptional(),
      }),
    )
    .output(MlCommonSearchResponseSchema),
  getPluginsMlTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ml/tasks/{task_id}',
      description: 'Retrieves a task.',
    })
    .input(
      z.object({
        task_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonTaskSchema),
  deletePluginsMlTasksTaskId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_ml/tasks/{task_id}',
      description: 'Deletes a task.',
    })
    .input(
      z.object({
        task_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsMlTools: oc
    .route({ method: 'GET', path: '/_plugins/_ml/tools', description: 'Get tools.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.array(MlCommonToolSchema)),
  postPluginsMlToolsExecuteToolName: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ml/tools/_execute/{tool_name}',
      description: 'Execute a tool.',
    })
    .input(
      z.object({
        tool_name: MlCommonToolNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        parameters: MlCommonParametersSchema.exactOptional(),
      }),
    )
    .output(MlCommonExecuteToolResponseSchema),
  getPluginsMlToolsToolName: oc
    .route({ method: 'GET', path: '/_plugins/_ml/tools/{tool_name}', description: 'Get tools.' })
    .input(
      z.object({
        tool_name: MlCommonToolNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(MlCommonToolSchema),
  getPluginsNeuralNodeIdStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_neural/{node_id}/stats',
      description: 'Provides information about the current status of the neural-search plugin.',
      successDescription: 'Successful response containing neural stats',
    })
    .input(
      z.object({
        node_id: z.string(),
        flat_stat_paths: z.stringbool().default(false).exactOptional(),
        include_all_nodes: z.stringbool().default(true).exactOptional(),
        include_individual_nodes: z.stringbool().default(true).exactOptional(),
        include_info: z.stringbool().default(true).exactOptional(),
        include_metadata: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema),
  getPluginsNeuralNodeIdStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_neural/{node_id}/stats/{stat}',
      description: 'Provides information about the current status of the neural-search plugin.',
      successDescription: 'Successful response containing neural stats',
    })
    .input(
      z.object({
        node_id: z.string(),
        stat: z.union([
          NeuralCommonNeuralStatNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NeuralCommonNeuralStatNameSchema),
          ),
        ]),
        flat_stat_paths: z.stringbool().default(false).exactOptional(),
        include_all_nodes: z.stringbool().default(true).exactOptional(),
        include_individual_nodes: z.stringbool().default(true).exactOptional(),
        include_info: z.stringbool().default(true).exactOptional(),
        include_metadata: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema),
  getPluginsNeuralStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_neural/stats',
      description: 'Provides information about the current status of the neural-search plugin.',
      successDescription: 'Successful response containing neural stats',
    })
    .input(
      z.object({
        flat_stat_paths: z.stringbool().default(false).exactOptional(),
        include_all_nodes: z.stringbool().default(true).exactOptional(),
        include_individual_nodes: z.stringbool().default(true).exactOptional(),
        include_info: z.stringbool().default(true).exactOptional(),
        include_metadata: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema),
  getPluginsNeuralStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_neural/stats/{stat}',
      description: 'Provides information about the current status of the neural-search plugin.',
      successDescription: 'Successful response containing neural stats',
    })
    .input(
      z.object({
        stat: z.union([
          NeuralCommonNeuralStatNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NeuralCommonNeuralStatNameSchema),
          ),
        ]),
        flat_stat_paths: z.stringbool().default(false).exactOptional(),
        include_all_nodes: z.stringbool().default(true).exactOptional(),
        include_individual_nodes: z.stringbool().default(true).exactOptional(),
        include_info: z.stringbool().default(true).exactOptional(),
        include_metadata: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NeuralCommonNeuralStatsSchema),
  getPluginsNotificationsChannels: oc
    .route({
      method: 'GET',
      path: '/_plugins/_notifications/channels',
      description: 'List created notification channels.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsNotificationsConfigs: oc
    .route({
      method: 'GET',
      path: '/_plugins/_notifications/configs',
      description: 'Get multiple channel configurations with filtering.',
    })
    .input(
      z.object({
        'chime.url': z.string().exactOptional(),
        'chime.url.keyword': z.string().exactOptional(),
        config_id: z.string().exactOptional(),
        config_id_list: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        config_type: NotificationsCommonNotificationConfigTypeSchema.exactOptional(),
        created_time_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        description: z.string().exactOptional(),
        'description.keyword': z.string().exactOptional(),
        'email.email_account_id': z.string().exactOptional(),
        'email.email_group_id_list': z.string().exactOptional(),
        'email.recipient_list.recipient': z.string().exactOptional(),
        'email.recipient_list.recipient.keyword': z.string().exactOptional(),
        'email_group.recipient_list.recipient': z.string().exactOptional(),
        'email_group.recipient_list.recipient.keyword': z.string().exactOptional(),
        is_enabled: z.stringbool().exactOptional(),
        last_updated_time_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        sort_field: z.string().exactOptional(),
        sort_order: z.string().exactOptional(),
        from_index: z.int32().exactOptional(),
        max_items: z.int32().exactOptional(),
      }),
    )
    .output(NotificationsCommonGetConfigsResponseSchema),
  postPluginsNotificationsConfigs: oc
    .route({
      method: 'POST',
      path: '/_plugins/_notifications/configs',
      description: 'Create channel configuration.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        config_id: z.string().exactOptional(),
        config: NotificationsCommonNotificationsConfigItemSchema,
      }),
    )
    .output(z.object({ config_id: z.string().exactOptional() })),
  deletePluginsNotificationsConfigs: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_notifications/configs',
      description: 'Delete multiple channel configurations.',
    })
    .input(
      z.object({
        config_id: z.string(),
        config_id_list: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NotificationsCommonDeleteConfigsResponseSchema),
  getPluginsNotificationsConfigsConfigId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_notifications/configs/{config_id}',
      description: 'Get a specific channel configuration.',
    })
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NotificationsCommonGetConfigsResponseSchema),
  putPluginsNotificationsConfigsConfigId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_notifications/configs/{config_id}',
      description: 'Update channel configuration.',
    })
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        config: NotificationsCommonNotificationsConfigItemSchema,
      }),
    )
    .output(z.object({ config_id: z.string().exactOptional() })),
  deletePluginsNotificationsConfigsConfigId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_notifications/configs/{config_id}',
      description: 'Delete a channel configuration.',
    })
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(NotificationsCommonDeleteConfigsResponseSchema),
  getPluginsNotificationsFeatureTestConfigId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_notifications/feature/test/{config_id}',
      description: 'Send a test notification.',
      deprecated: true,
    })
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        event_source: NotificationsCommonEventSourceSchema.exactOptional(),
        status_list: z.array(NotificationsCommonEventStatusSchema).exactOptional(),
      }),
    ),
  postPluginsNotificationsFeatureTestConfigId: oc
    .route({
      method: 'POST',
      path: '/_plugins/_notifications/feature/test/{config_id}',
      description: 'Send a test notification.',
    })
    .input(
      z.object({
        config_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        event_source: NotificationsCommonEventSourceSchema.exactOptional(),
        status_list: z.array(NotificationsCommonEventStatusSchema).exactOptional(),
      }),
    ),
  getPluginsNotificationsFeatures: oc
    .route({
      method: 'GET',
      path: '/_plugins/_notifications/features',
      description: 'List supported channel configurations.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsObservabilityLocalStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_observability/_local/stats',
      description: 'Retrieves local stats of all observability objects.',
      successDescription: 'The API successfully retrieved local statistics.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getPluginsObservabilityObject: oc
    .route({
      method: 'GET',
      path: '/_plugins/_observability/object',
      description: 'Retrieves list of all observability objects.',
      successDescription: 'The API successfully retrieved all observability objects.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ObservabilityCommonObservabilityObjectListSchema),
  postPluginsObservabilityObject: oc
    .route({
      method: 'POST',
      path: '/_plugins/_observability/object',
      description: 'Creates a new observability object.',
      successDescription: 'The API successfully created the observability object.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.object({ objectId: z.string().exactOptional() })),
  deletePluginsObservabilityObject: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_observability/object',
      description: 'Deletes specific observability objects specified by ID or a list of IDs.',
      successDescription: 'The API successfully deleted the specified observability objects.',
    })
    .input(
      z.object({
        objectId: z.string().exactOptional(),
        objectIdList: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsObservabilityObjectObjectId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_observability/object/{object_id}',
      description: 'Retrieves specific observability object specified by ID.',
      successDescription: 'The API successfully retrieved the specified observability object.',
    })
    .input(
      z.object({
        object_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ObservabilityCommonObservabilityObjectListSchema),
  putPluginsObservabilityObjectObjectId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_observability/object/{object_id}',
      description: 'Updates an existing observability object.',
      successDescription: 'The API successfully updated the observability object.',
    })
    .input(
      z.object({
        object_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  deletePluginsObservabilityObjectObjectId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_observability/object/{object_id}',
      description: 'Deletes specific observability object specified by ID.',
      successDescription: 'The API successfully deleted the observability object.',
    })
    .input(
      z.object({
        object_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  postPluginsPpl: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ppl',
      description: 'Executes a PPL query against OpenSearch indexes.',
      successDescription: 'Returns query results and metadata.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SqlCommonQueryResponseSchema),
  postPluginsPplExplain: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ppl/_explain',
      description: 'Returns the execution plan for a PPL query.',
      successDescription: 'Returns the query execution plan.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SqlCommonExplainResponseSchema),
  getPluginsPplStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_ppl/stats',
      description: 'Retrieves performance metrics for the PPL plugin.',
      successDescription: 'Returns plugin performance metrics.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  postPluginsPplStats: oc
    .route({
      method: 'POST',
      path: '/_plugins/_ppl/stats',
      description: 'Retrieves filtered performance metrics for the PPL plugin.',
      successDescription: 'Returns filtered plugin performance metrics.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsQueryDatasources: oc
    .route({
      method: 'GET',
      path: '/_plugins/_query/_datasources',
      description: 'Retrieves a list of all available data sources.',
      successDescription: 'Returns all available data sources.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(QueryCommonDataSourceListSchema),
  postPluginsQueryDatasources: oc
    .route({
      method: 'POST',
      path: '/_plugins/_query/_datasources',
      description: 'Creates a new query data source.',
      successStatus: 201,
      successDescription: 'Confirms successful data source creation.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.string()),
  putPluginsQueryDatasources: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_query/_datasources',
      description: 'Updates an existing query data source.',
      successDescription: 'Confirms successful data source update.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(z.string()),
  getPluginsQueryDatasourcesDatasourceName: oc
    .route({
      method: 'GET',
      path: '/_plugins/_query/_datasources/{datasource_name}',
      description: 'Retrieves a specific data source by name.',
      successDescription: 'Returns the requested data source.',
    })
    .input(
      z.object({
        datasource_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(QueryCommonDataSourceRetrieveSchema),
  deletePluginsQueryDatasourcesDatasourceName: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_query/_datasources/{datasource_name}',
      description: 'Deletes a specific data source by name.',
      successStatus: 204,
      successDescription: 'Confirms successful data source deletion.',
    })
    .input(
      z.object({
        datasource_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({})),
  putPluginsQuerySettings: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_query/settings',
      description: 'Updates SQL plugin settings in the OpenSearch cluster configuration.',
      successDescription: 'Returns the updated SQL settings.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SqlCommonSqlSettingsResponseSchema),
  postPluginsRefreshSearchAnalyzersIndex: oc
    .route({
      method: 'POST',
      path: '/_plugins/_refresh_search_analyzers/{index}',
      description: 'Refreshes search analyzers in real time.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonRefreshSearchAnalyzersResponseSchema),
  postPluginsReplicationAutofollow: oc
    .route({
      method: 'POST',
      path: '/_plugins/_replication/_autofollow',
      description: 'Automatically starts the replication on indexes matching a specified pattern.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(CommonAcknowledgedResponseBaseSchema),
  deletePluginsReplicationAutofollow: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_replication/_autofollow',
      description: 'Deletes the specified replication rule.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        leader_alias: CommonIndexAliasSchema.exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the replication rule to delete.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postPluginsReplicationIndexPause: oc
    .route({
      method: 'POST',
      path: '/_plugins/_replication/{index}/_pause',
      description: 'Pauses the replication of the leader index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postPluginsReplicationIndexResume: oc
    .route({
      method: 'POST',
      path: '/_plugins/_replication/{index}/_resume',
      description: 'Resumes replication of the leader index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putPluginsReplicationIndexStart: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_replication/{index}/_start',
      description:
        'Initiates the replication of an index from the leader cluster to the follower cluster.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        leader_alias: CommonIndexAliasSchema.exactOptional(),
        leader_index: CommonIndexNameSchema.exactOptional(),
        use_roles: ReplicationCommonUseRolesSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getPluginsReplicationIndexStatus: oc
    .route({
      method: 'GET',
      path: '/_plugins/_replication/{index}/_status',
      description: 'Retrieves the the status of an index replication.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ReplicationCommonStatusSchema),
  postPluginsReplicationIndexStop: oc
    .route({
      method: 'POST',
      path: '/_plugins/_replication/{index}/_stop',
      description:
        'Terminates the replication and converts the follower index to a standard index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putPluginsReplicationIndexUpdate: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_replication/{index}/_update',
      description: 'Updates any settings on the follower index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(CommonAcknowledgedResponseBaseSchema),
  getPluginsReplicationAutofollowStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_replication/autofollow_stats',
      description:
        'Retrieves information about any auto-follow activity and any replication rules configured on the specified cluster.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ReplicationCommonAutoFollowStatusSchema),
  getPluginsReplicationFollowerStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_replication/follower_stats',
      description:
        'Retrieves information about any follower (syncing) indexes on a specified cluster.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ReplicationCommonFollowerStatusSchema),
  getPluginsReplicationLeaderStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_replication/leader_stats',
      description:
        'Retrieves information about any replicated leader indexes on a specified cluster.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(ReplicationCommonLeaderStatusSchema),
  getPluginsRollupJobsId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_rollup/jobs/{id}',
      description: 'Retrieves an index rollup job configuration by ID.',
      successDescription: 'Returns the requested rollup job configuration.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(RollupsCommonRollupEntitySchema),
  putPluginsRollupJobsId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_rollup/jobs/{id}',
      description: 'Creates or updates an index rollup job configuration.',
      successStatus: 201,
      successDescription: 'Returns the created or updated rollup job configuration.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(RollupsCommonRollupEntitySchema),
  deletePluginsRollupJobsId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_rollup/jobs/{id}',
      description: 'Deletes an index rollup job configuration.',
      successDescription: 'Confirms the successful deletion of the rollup job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsRollupJobsIdExplain: oc
    .route({
      method: 'GET',
      path: '/_plugins/_rollup/jobs/{id}/_explain',
      description: 'Retrieves the execution status information for an index rollup job.',
      successDescription: 'Returns any status information about the rollup job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(RollupsCommonExplainEntitiesSchema),
  postPluginsRollupJobsIdStart: oc
    .route({
      method: 'POST',
      path: '/_plugins/_rollup/jobs/{id}/_start',
      description: 'Starts the execution of an index rollup job.',
      successDescription: 'Confirms the successful start of the rollup job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postPluginsRollupJobsIdStop: oc
    .route({
      method: 'POST',
      path: '/_plugins/_rollup/jobs/{id}/_stop',
      description: 'Stops the execution of an index rollup job.',
      successDescription: 'Confirms the successful stop of the rollup job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getPluginsSearchRelevanceNodeIdStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/{node_id}/stats',
      description: 'Gets stats by node.',
    })
    .input(
      z.object({
        node_id: z.string(),
        flat_stat_paths: z.string().exactOptional(),
        include_all_nodes: z.string().exactOptional(),
        include_individual_nodes: z.string().exactOptional(),
        include_info: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsSearchRelevanceNodeIdStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/{node_id}/stats/{stat}',
      description: 'Gets stats by node.',
    })
    .input(
      z.object({
        node_id: z.string(),
        stat: z.string(),
        flat_stat_paths: z.string().exactOptional(),
        include_all_nodes: z.string().exactOptional(),
        include_individual_nodes: z.string().exactOptional(),
        include_info: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsSearchRelevanceExperiments: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/experiments',
      description: 'Gets experiments.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  putPluginsSearchRelevanceExperiments: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_search_relevance/experiments',
      description: 'Creates an experiment.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPutExperimentResponseSchema),
  getPluginsSearchRelevanceExperimentsExperimentId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/experiments/{experiment_id}',
      description: 'Gets experiments.',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  deletePluginsSearchRelevanceExperimentsExperimentId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_search_relevance/experiments/{experiment_id}',
      description: 'Deletes a specified experiment.',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsSearchRelevanceExperimentsSchedule: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/experiments/schedule',
      description: 'Gets the scheduled experiments.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  postPluginsSearchRelevanceExperimentsSchedule: oc
    .route({
      method: 'POST',
      path: '/_plugins/_search_relevance/experiments/schedule',
      description: 'Creates a scheduled experiment.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        experimentId: z.string().exactOptional(),
        cronExpression: z.string().exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPostScheduledExperimentsResponseSchema),
  getPluginsSearchRelevanceExperimentsScheduleExperimentId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/experiments/schedule/{experiment_id}',
      description: 'Gets the scheduled experiments.',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  deletePluginsSearchRelevanceExperimentsScheduleExperimentId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_search_relevance/experiments/schedule/{experiment_id}',
      description: 'Deletes a specified scheduled experiment.',
    })
    .input(
      z.object({
        experiment_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsSearchRelevanceJudgments: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/judgments',
      description: 'Gets judgments.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  putPluginsSearchRelevanceJudgments: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_search_relevance/judgments',
      description: 'Creates a judgment.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPutJudgmentsResponseSchema),
  getPluginsSearchRelevanceJudgmentsJudgmentId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/judgments/{judgment_id}',
      description: 'Gets judgments.',
    })
    .input(
      z.object({
        judgment_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  deletePluginsSearchRelevanceJudgmentsJudgmentId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_search_relevance/judgments/{judgment_id}',
      description: 'Deletes a specified judgment.',
    })
    .input(
      z.object({
        judgment_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsSearchRelevanceQuerySets: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/query_sets',
      description: 'Lists the current query sets available.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  postPluginsSearchRelevanceQuerySets: oc
    .route({
      method: 'POST',
      path: '/_plugins/_search_relevance/query_sets',
      description: 'Creates a new query set by sampling queries from the user behavior data.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        sampling: z.string().exactOptional(),
        querySetSize: z.int().exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPostQuerySetsResponseSchema),
  putPluginsSearchRelevanceQuerySets: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_search_relevance/query_sets',
      description: 'Creates a new query set by uploading manually.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        sampling: z.string().exactOptional(),
        querySetQueries: z.array(z.object({})).exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPutQuerySetsResponseSchema),
  getPluginsSearchRelevanceQuerySetsQuerySetId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/query_sets/{query_set_id}',
      description: 'Lists the current query sets available.',
    })
    .input(
      z.object({
        query_set_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  deletePluginsSearchRelevanceQuerySetsQuerySetId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_search_relevance/query_sets/{query_set_id}',
      description: 'Deletes a query set.',
    })
    .input(
      z.object({
        query_set_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsSearchRelevanceSearchConfigurations: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/search_configurations',
      description: 'Gets the search configurations.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  putPluginsSearchRelevanceSearchConfigurations: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_search_relevance/search_configurations',
      description: 'Creates a search configuration.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string().exactOptional(),
        index: z.string().exactOptional(),
        query: z.string().exactOptional(),
        searchPipeline: z.string().exactOptional(),
      }),
    )
    .output(SearchRelevanceCommonPutSearchConfigurationResponseSchema),
  getPluginsSearchRelevanceSearchConfigurationsSearchConfigurationId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/search_configurations/{search_configuration_id}',
      description: 'Gets the search configurations.',
    })
    .input(
      z.object({
        search_configuration_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResultSchema),
  deletePluginsSearchRelevanceSearchConfigurationsSearchConfigurationId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_search_relevance/search_configurations/{search_configuration_id}',
      description: 'Deletes a specified search configuration.',
    })
    .input(
      z.object({
        search_configuration_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsSearchRelevanceStats: oc
    .route({ method: 'GET', path: '/_plugins/_search_relevance/stats', description: 'Gets stats.' })
    .input(
      z.object({
        flat_stat_paths: z.string().exactOptional(),
        include_all_nodes: z.string().exactOptional(),
        include_individual_nodes: z.string().exactOptional(),
        include_info: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsSearchRelevanceStatsStat: oc
    .route({
      method: 'GET',
      path: '/_plugins/_search_relevance/stats/{stat}',
      description: 'Gets stats.',
    })
    .input(
      z.object({
        stat: z.string(),
        flat_stat_paths: z.string().exactOptional(),
        include_all_nodes: z.string().exactOptional(),
        include_individual_nodes: z.string().exactOptional(),
        include_info: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsSecurityAnalyticsAlerts: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security_analytics/alerts',
      description: 'Retrieve alerts related to a specific detector type or detector ID.',
    })
    .input(
      z.object({
        alertState: SecurityAnalyticsAlertsAlertStateSchema.exactOptional(),
        detectorType: z.string().exactOptional(),
        detector_id: z.string().exactOptional(),
        endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        missing: z.string().exactOptional(),
        searchString: z.string().exactOptional(),
        severityLevel: SecurityAnalyticsAlertsAlertSeverityLevelSchema.exactOptional(),
        size: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
        sortOrder: CommonSortOrderSchema.default('asc').exactOptional(),
        sortString: z.string().default('start_time').exactOptional(),
        startIndex: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityAnalyticsAlertsGetAlertsResponseSchema),
  getPluginsSecurityAnalyticsFindingsSearch: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security_analytics/findings/_search',
      description: 'Retrieve findings related to a specific detector type or detector ID.',
    })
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
        size: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
        sortOrder: CommonSortOrderSchema.default('asc').exactOptional(),
        sortString: z.string().default('timestamp').exactOptional(),
        startIndex: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityAnalyticsFindingsGetFindingsResponseSchema),
  getPluginsSecurityAnalyticsFindingsCorrelate: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security_analytics/findings/correlate',
      description: 'List correlations for a finding.',
    })
    .input(
      z.object({
        detector_type: z.string(),
        finding: z.string(),
        nearby_findings: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
        time_window: z.coerce.bigint().pipe(z.int64()).default(300000n).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityAnalyticsFindingsSearchFindingCorrelationsResponseSchema),
  getPluginsSecurityApiUpgradeCheck: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/_upgrade_check',
      description:
        'Checks whether or not an upgrade can be performed and which security resources can be updated.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUpgradeCheckSchema),
  postPluginsSecurityApiUpgradePerform: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/api/_upgrade_perform',
      description:
        'Assists the cluster operator with upgrading missing default values and stale default definitions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        config: z
          .array(z.string())
          .meta({ description: 'A list of configurations to upgrade.' })
          .exactOptional(),
      }),
    )
    .output(SecurityCommonUpgradePerformSchema),
  getPluginsSecurityApiAccount: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/account',
      description: 'Returns account information for the current user.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAccountDetailsSchema),
  putPluginsSecurityApiAccount: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/account',
      description: 'Changes the password for the current user.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        current_password: z.string().meta({ description: 'The current password.' }),
        password: z.string().meta({ description: 'The new password to set.' }),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiActiongroups: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/actiongroups',
      description: 'Retrieves all action groups.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonActionGroupsMapSchema),
  patchPluginsSecurityApiActiongroups: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/actiongroups',
      description: 'Creates, updates, or deletes multiple action groups in a single request.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiActiongroupsActionGroup: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/actiongroups/{action_group}',
      description: 'Retrieves one action group.',
    })
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonActionGroupsMapSchema),
  putPluginsSecurityApiActiongroupsActionGroup: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/actiongroups/{action_group}',
      description: 'Creates or replaces the specified action group.',
    })
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deletePluginsSecurityApiActiongroupsActionGroup: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_security/api/actiongroups/{action_group}',
      description: 'Deletes the specified action group.',
    })
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchPluginsSecurityApiActiongroupsActionGroup: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/actiongroups/{action_group}',
      description: 'Updates the individual attributes of an action group.',
    })
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiAllowlist: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/allowlist',
      description: 'Retrieves the current list of allowed APIs accessible to a normal user.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema),
  putPluginsSecurityApiAllowlist: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/allowlist',
      description:
        'Creates or replaces APIs permitted for users on the allow list. Requires a super admin certificate or REST API permissions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        requests: z
          .record(z.string(), z.array(z.string()))
          .meta({ description: 'An object with APIs as key and array of HTTP methods as values.' })
          .exactOptional(),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema),
  patchPluginsSecurityApiAllowlist: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/allowlist',
      description: 'Updates the current list of APIs accessible for users on the allow list.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema),
  getPluginsSecurityApiAudit: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/audit',
      description: 'Retrieves the audit configuration.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAuditConfigWithReadOnlySchema),
  patchPluginsSecurityApiAudit: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/audit',
      description: 'Updates the specified fields in the audit configuration.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  putPluginsSecurityApiAuditConfig: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/audit/config',
      description: 'Updates the audit configuration.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        compliance: SecurityCommonComplianceConfigSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        audit: SecurityCommonAuditLogsConfigSchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  postPluginsSecurityApiAuthtoken: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/api/authtoken',
      description: 'Returns the authorization token for the current user.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiCache: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/cache',
      description: 'Not supported for the Cache API.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  postPluginsSecurityApiCache: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/api/cache',
      description: 'Not supported for the Cache API.',
      successStatus: 201,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  putPluginsSecurityApiCache: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/cache',
      description: 'Not supported for the Cache API.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  deletePluginsSecurityApiCache: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_security/api/cache',
      description: "Flushes the Security plugin's user, authentication, and authorization cache.",
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiCertificates: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/certificates',
      description: 'Retrieves the cluster security certificates.',
    })
    .input(
      z.object({
        cert_type: z.string().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonGetCertificatesNewSchema),
  getPluginsSecurityApiCertificatesNodeId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/certificates/{node_id}',
      description: "Retrieves the specified node's security certificates.",
    })
    .input(
      z.object({
        node_id: z.string(),
        cert_type: z.string().exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonGetCertificatesNewSchema),
  postPluginsSecurityApiGenerateonbehalfoftoken: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/api/generateonbehalfoftoken',
      description: 'Generates a `On-Behalf-Of` token for the current user.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonGenerateOBOTokenSchema),
  getPluginsSecurityApiInternalusers: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/internalusers',
      description: 'Retrieve all internal users.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema),
  patchPluginsSecurityApiInternalusers: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/internalusers',
      description: 'Creates, updates, or deletes multiple internal users in a single request.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiInternalusersUsername: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/internalusers/{username}',
      description: 'Retrieve information about the specified internal user.',
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema),
  putPluginsSecurityApiInternalusersUsername: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/internalusers/{username}',
      description: 'Creates or replaces the specified user.',
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deletePluginsSecurityApiInternalusersUsername: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_security/api/internalusers/{username}',
      description: 'Deletes the specified internal user.',
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchPluginsSecurityApiInternalusersUsername: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/internalusers/{username}',
      description: 'Updates individual attributes for an internal user.',
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  postPluginsSecurityApiInternalusersUsernameAuthtoken: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/api/internalusers/{username}/authtoken',
      description: 'Generates an authorization token for the specified user.',
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  postPluginsSecurityApiMigrate: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/api/migrate',
      description: 'Migrates the security configuration from v6 to v7.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiNodesdn: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/nodesdn',
      description:
        'Retrieves all node distinguished names. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        show_all: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDistinguishedNamesMapSchema),
  patchPluginsSecurityApiNodesdn: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/nodesdn',
      description:
        'Bulk updates specified node distinguished names. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiNodesdnClusterName: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/nodesdn/{cluster_name}',
      description:
        'Retrieves all node distinguished names. Requires super admin or REST API permissions.',
      successDescription: 'Show `nodesDn` setting for given cluster.',
    })
    .input(
      z.object({
        cluster_name: z.string(),
        show_all: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDistinguishedNamesMapSchema),
  putPluginsSecurityApiNodesdnClusterName: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/nodesdn/{cluster_name}',
      description:
        'Adds or updates the specified distinguished names in the cluster or node allowlist. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        nodes_dn: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  deletePluginsSecurityApiNodesdnClusterName: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_security/api/nodesdn/{cluster_name}',
      description:
        'Deletes all distinguished names in the specified cluster or node allowlist. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchPluginsSecurityApiNodesdnClusterName: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/nodesdn/{cluster_name}',
      description:
        'Updates the distinguished cluster name for the specified cluster. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiPermissionsinfo: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/permissionsinfo',
      description: 'Retrieves the evaluated REST API permissions for the currently logged in user.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonPermissionsInfoSchema),
  getPluginsSecurityApiRoles: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/roles',
      description: 'Retrieves all roles.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonRolesMapSchema),
  patchPluginsSecurityApiRoles: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/roles',
      description: 'Creates, updates, or deletes multiple roles in a single call.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiRolesRole: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/roles/{role}',
      description: 'Retrieves one role.',
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonRolesMapSchema),
  putPluginsSecurityApiRolesRole: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/roles/{role}',
      description: 'Creates or replaces the specified role.',
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deletePluginsSecurityApiRolesRole: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_security/api/roles/{role}',
      description: 'Deletes the specified role.',
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchPluginsSecurityApiRolesRole: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/roles/{role}',
      description: 'Updates the individual attributes of a role.',
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiRolesmapping: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/rolesmapping',
      description: 'Retrieves all role mappings.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonRoleMappingsSchema),
  patchPluginsSecurityApiRolesmapping: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/rolesmapping',
      description: 'Creates or updates multiple role mappings in a single request.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiRolesmappingRole: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/rolesmapping/{role}',
      description: 'Retrieves the specified role mapping.',
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonRoleMappingsSchema),
  putPluginsSecurityApiRolesmappingRole: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/rolesmapping/{role}',
      description: 'Creates or replaces the specified role mapping.',
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deletePluginsSecurityApiRolesmappingRole: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_security/api/rolesmapping/{role}',
      description: 'Deletes the specified role mapping.',
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchPluginsSecurityApiRolesmappingRole: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/rolesmapping/{role}',
      description: 'Updates the individual attributes of a role mapping.',
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiSecurityconfig: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/securityconfig',
      description: 'Returns the current Security plugin configuration in a JSON format.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonSecurityConfigSchema),
  patchPluginsSecurityApiSecurityconfig: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/securityconfig',
      description:
        'Updates the existing security configuration using the REST API. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  putPluginsSecurityApiSecurityconfigConfig: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/securityconfig/config',
      description:
        'Updates the settings for an existing security configuration. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        dynamic: SecurityCommonDynamicOptionsSchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiSslCerts: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/ssl/certs',
      description: 'Retrieves the cluster security certificates.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonGetCertificatesSchema),
  putPluginsSecurityApiSslHttpReloadcerts: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/ssl/http/reloadcerts',
      description: 'Reloads the HTTP communication certificates.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  putPluginsSecurityApiSslTransportReloadcerts: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/ssl/transport/reloadcerts',
      description: 'Reloads the transport communication certificates.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiTenancyConfig: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/tenancy/config',
      description:
        'Retrieves the multi-tenancy configuration. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonMultiTenancyConfigSchema),
  putPluginsSecurityApiTenancyConfig: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/tenancy/config',
      description:
        'Creates or replaces the multi-tenancy configuration. Requires super admin or REST API permissions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        default_tenant: z.string().exactOptional(),
        private_tenant_enabled: z.boolean().exactOptional(),
        multitenancy_enabled: z.boolean().exactOptional(),
        sign_in_options: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SecurityCommonMultiTenancyConfigSchema),
  getPluginsSecurityApiTenants: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/tenants',
      description: 'Retrieves all tenants.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantsMapSchema),
  patchPluginsSecurityApiTenants: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/tenants',
      description: 'Adds, deletes, or modifies multiple tenants in a single request.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiTenantsTenant: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/tenants/{tenant}',
      description: 'Retrieves the specified tenant.',
    })
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantsMapSchema),
  putPluginsSecurityApiTenantsTenant: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/tenants/{tenant}',
      description: 'Creates or replaces the specified tenant.',
    })
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  deletePluginsSecurityApiTenantsTenant: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_security/api/tenants/{tenant}',
      description: 'Deletes the specified tenant.',
    })
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchPluginsSecurityApiTenantsTenant: oc
    .route({
      method: 'PATCH',
      path: '/_plugins/_security/api/tenants/{tenant}',
      description: 'Adds, deletes, or modifies a single tenant.',
    })
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityApiUser: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/user',
      description: 'Retrieve all internal users. Legacy API.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema),
  getPluginsSecurityApiUserUsername: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/user/{username}',
      description: 'Retrieve one user. Legacy API.',
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema),
  putPluginsSecurityApiUserUsername: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_security/api/user/{username}',
      description: 'Creates or replaces the specified user. Legacy API.',
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deletePluginsSecurityApiUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_security/api/user/{username}',
      description: 'Delete the specified user. Legacy API.',
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  postPluginsSecurityApiUserUsernameAuthtoken: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/api/user/{username}/authtoken',
      description: 'Generates authorization token for the given user. Legacy API. Not Implemented.',
      successStatus: 201,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getPluginsSecurityApiValidate: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/api/validate',
      description:
        'Checks whether the v6 security configuration is valid and ready to be migrated to v7.',
    })
    .input(
      z.object({
        accept_invalid: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getPluginsSecurityAuthinfo: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/authinfo',
      description:
        'Returns or updates authentication information for the currently authenticated user.',
    })
    .input(
      z.object({
        auth_type: z.string().exactOptional(),
        verbose: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAuthInfoSchema),
  postPluginsSecurityAuthinfo: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/authinfo',
      description:
        'Returns or updates authentication information for the currently authenticated user.',
    })
    .input(
      z.object({
        auth_type: z.string().exactOptional(),
        verbose: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAuthInfoSchema),
  getPluginsSecurityDashboardsinfo: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/dashboardsinfo',
      description:
        'Retrieves the current values for dynamic security settings for OpenSearch Dashboards.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDashboardsInfoSchema),
  postPluginsSecurityDashboardsinfo: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/dashboardsinfo',
      description:
        'Retrieves the current values for dynamic security settings for OpenSearch Dashboards.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDashboardsInfoSchema),
  getPluginsSecurityHealth: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/health',
      description: 'Checks to see if the Security plugin is running.',
    })
    .input(
      z.object({
        mode: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonHealthInfoSchema),
  postPluginsSecurityHealth: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/health',
      description: 'Checks to see if the Security plugin is running.',
    })
    .input(
      z.object({
        mode: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonHealthInfoSchema),
  getPluginsSecurityTenantinfo: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/tenantinfo',
      description:
        'Retrieves the names of current tenants. Requires super admin or `kibanaserver` permissions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantInfoSchema),
  postPluginsSecurityTenantinfo: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/tenantinfo',
      description:
        'Retrieves the names of current tenants. Requires super admin or `kibanaserver` permissions.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantInfoSchema),
  getPluginsSecurityWhoami: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/whoami',
      description: 'Gets the identity information for the user currently logged in.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonWhoAmISchema),
  postPluginsSecurityWhoami: oc
    .route({
      method: 'POST',
      path: '/_plugins/_security/whoami',
      description: 'Gets the identity information for the user currently logged in.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonWhoAmISchema),
  getPluginsSecurityWhoamiprotected: oc
    .route({
      method: 'GET',
      path: '/_plugins/_security/whoamiprotected',
      description:
        'Gets the identity information for the user currently logged in. To use this operation, you must have access to this endpoint when authorization at REST layer is enabled.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonWhoAmISchema),
  getPluginsSmPolicies: oc
    .route({
      method: 'GET',
      path: '/_plugins/_sm/policies',
      description:
        'Retrieves all snapshot management policies with optional pagination and filtering.',
      successDescription:
        'The API successfully retrieved the list of snapshot management policies.',
    })
    .input(
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        queryString: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sortField: z.string().exactOptional(),
        sortOrder: CommonSortOrderSchema.default('asc').exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SmCommonGetPoliciesResponseSchema),
  getPluginsSmPoliciesPolicyName: oc
    .route({
      method: 'GET',
      path: '/_plugins/_sm/policies/{policy_name}',
      description: 'Retrieves a specific snapshot management policy by name.',
      successDescription: 'The API successfully retrieved the snapshot management policy.',
    })
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SmCommonPolicyResponseSchema),
  postPluginsSmPoliciesPolicyName: oc
    .route({
      method: 'POST',
      path: '/_plugins/_sm/policies/{policy_name}',
      description: 'Creates a snapshot management policy.',
      successStatus: 201,
      successDescription: 'The API successfully created the snapshot management policy.',
    })
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'A user-provided description of the snapshot policy.' })
          .exactOptional(),
        creation: SmCommonCreationConfigSchema,
        deletion: SmCommonDeletionConfigSchema.exactOptional(),
        snapshot_config: SmCommonSnapshotConfigSchema,
        notification: SmCommonNotificationConfigSchema.exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the policy should be enabled at creation.' })
          .exactOptional(),
      }),
    )
    .output(SmCommonPolicyResponseSchema),
  putPluginsSmPoliciesPolicyName: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_sm/policies/{policy_name}',
      description:
        'Updates an existing snapshot management policy. Requires `if_seq_no` and `if_primary_term`.',
      successDescription: 'The API successfully updated the snapshot management policy.',
    })
    .input(
      z.object({
        policy_name: z.string(),
        if_primary_term: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        if_seq_no: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z
          .string()
          .meta({ description: 'A user-provided description of the snapshot policy.' })
          .exactOptional(),
        creation: SmCommonCreationConfigSchema,
        deletion: SmCommonDeletionConfigSchema.exactOptional(),
        snapshot_config: SmCommonSnapshotConfigSchema,
        notification: SmCommonNotificationConfigSchema.exactOptional(),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the policy should be enabled at creation.' })
          .exactOptional(),
      }),
    )
    .output(SmCommonPolicyResponseSchema),
  deletePluginsSmPoliciesPolicyName: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_sm/policies/{policy_name}',
      description: 'Deletes a snapshot management policy.',
      successDescription: 'The API successfully deleted the snapshot management policy.',
    })
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getPluginsSmPoliciesPolicyNameExplain: oc
    .route({
      method: 'GET',
      path: '/_plugins/_sm/policies/{policy_name}/_explain',
      description: 'Explains the state of the snapshot management policy.',
      successDescription:
        'The API successfully explained the state of the snapshot management policy.',
    })
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SmCommonPolicyExplanationSchema),
  postPluginsSmPoliciesPolicyNameStart: oc
    .route({
      method: 'POST',
      path: '/_plugins/_sm/policies/{policy_name}/_start',
      description: 'Starts a snapshot management policy.',
      successDescription: 'The API successfully started the snapshot management policy.',
    })
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  postPluginsSmPoliciesPolicyNameStop: oc
    .route({
      method: 'POST',
      path: '/_plugins/_sm/policies/{policy_name}/_stop',
      description: 'Stops a snapshot management policy.',
      successDescription: 'The API successfully stopped the snapshot management policy.',
    })
    .input(
      z.object({
        policy_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  postPluginsSql: oc
    .route({
      method: 'POST',
      path: '/_plugins/_sql',
      description: 'Executes SQL or PPL queries against OpenSearch indexes.',
      successDescription: 'Returns query results and metadata.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SqlCommonQueryResponseSchema),
  postPluginsSqlExplain: oc
    .route({
      method: 'POST',
      path: '/_plugins/_sql/_explain',
      description: 'Returns the execution plan for a SQL or PPL query.',
      successDescription: 'Returns the query execution plan.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SqlCommonExplainResponseSchema),
  postPluginsSqlClose: oc
    .route({
      method: 'POST',
      path: '/_plugins/_sql/close',
      description: 'Closes an open cursor to free server-side resources.',
      successDescription: 'Returns cursor closing status.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        cursor: z.string().meta({ description: 'The cursor identifier to close.' }).exactOptional(),
      }),
    )
    .output(SqlCommonSqlCloseResponseSchema),
  getPluginsSqlStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/_sql/stats',
      description: 'Retrieves performance metrics for the SQL plugin.',
      successDescription: 'Returns plugin performance metrics.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  postPluginsSqlStats: oc
    .route({
      method: 'POST',
      path: '/_plugins/_sql/stats',
      description: 'Retrieves filtered performance metrics for the SQL plugin.',
      successDescription: 'Returns filtered plugin performance metrics.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getPluginsTransform: oc
    .route({
      method: 'GET',
      path: '/_plugins/_transform',
      description: 'Returns the details of all transform jobs.',
    })
    .input(
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sortDirection: z.string().exactOptional(),
        sortField: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TransformsCommonTransformsResponseSchema),
  postPluginsTransformPreview: oc
    .route({
      method: 'POST',
      path: '/_plugins/_transform/_preview',
      description: 'Returns a preview of what a transformed index would look like.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        transform: TransformsCommonTransformSchema,
      }),
    )
    .output(TransformsCommonPreviewSchema),
  getPluginsTransformId: oc
    .route({
      method: 'GET',
      path: '/_plugins/_transform/{id}',
      description: 'Returns the status and metadata of a transform job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TransformsCommonTransformResponseSchema),
  putPluginsTransformId: oc
    .route({
      method: 'PUT',
      path: '/_plugins/_transform/{id}',
      description:
        'Create an index transform, or update a transform if `if_seq_no` and `if_primary_term` are provided.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        transform: TransformsCommonTransformSchema,
      }),
    )
    .output(TransformsCommonTransformResponseSchema),
  deletePluginsTransformId: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/_transform/{id}',
      description: 'Delete an index transform.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  getPluginsTransformIdExplain: oc
    .route({
      method: 'GET',
      path: '/_plugins/_transform/{id}/_explain',
      description: 'Returns the status and metadata of a transform job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TransformsCommonExplainResponseSchema),
  postPluginsTransformIdStart: oc
    .route({
      method: 'POST',
      path: '/_plugins/_transform/{id}/_start',
      description: 'Start transform.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postPluginsTransformIdStop: oc
    .route({
      method: 'POST',
      path: '/_plugins/_transform/{id}/_stop',
      description: 'Stop transform.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getPluginsGeospatialUploadStats: oc
    .route({
      method: 'GET',
      path: '/_plugins/geospatial/_upload/stats',
      description: 'Retrieves statistics for all geospatial uploads.',
      successDescription: 'Provides information for getting all stats for upload.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(GeospatialCommonGeoSpatialUploadStatsSchema),
  postPluginsGeospatialGeojsonUpload: oc
    .route({
      method: 'POST',
      path: '/_plugins/geospatial/geojson/_upload',
      description:
        'Use an OpenSearch query to upload `GeoJSON`, operation will fail if index exists.\n- When type is `geo_point`, only Point geometry is allowed\n- When type is `geo_shape`, all geometry types are allowed (Point, MultiPoint, LineString, MultiLineString, Polygon, MultiPolygon, GeometryCollection, Envelope).',
      successDescription: 'Provides information for uploading `GeoJSON` result.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index: CommonIndexNameSchema,
        field: z
          .string()
          .default('location')
          .meta({ description: 'Field name for the geospatial data.' })
          .exactOptional(),
        type: GeospatialCommonGeospatialFieldTypeSchema,
        data: z
          .array(GeospatialCommonGeoJSONDataSchema)
          .max(10000)
          .meta({ description: 'Array of GeoJSON features.' }),
      }),
    )
    .output(GeospatialCommonGeoSpatialGeojsonUploadResponseSchema),
  putPluginsGeospatialGeojsonUpload: oc
    .route({
      method: 'PUT',
      path: '/_plugins/geospatial/geojson/_upload',
      description:
        'Use an OpenSearch query to upload `GeoJSON` regardless if index exists.\n- When type is `geo_point`, only Point geometry is allowed\n- When type is `geo_shape`, all geometry types are allowed (Point, MultiPoint, LineString, MultiLineString, Polygon, MultiPolygon, GeometryCollection, Envelope).',
      successDescription: 'Provides information for uploading `GeoJSON` result.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index: CommonIndexNameSchema,
        field: z
          .string()
          .default('location')
          .meta({ description: 'Field name for the geospatial data.' })
          .exactOptional(),
        type: GeospatialCommonGeospatialFieldTypeSchema,
        data: z
          .array(GeospatialCommonGeoJSONDataSchema)
          .max(10000)
          .meta({ description: 'Array of GeoJSON features.' }),
      }),
    )
    .output(GeospatialCommonGeoSpatialGeojsonUploadResponseSchema),
  getPluginsGeospatialIp2geoDatasource: oc
    .route({
      method: 'GET',
      path: '/_plugins/geospatial/ip2geo/datasource',
      description:
        'Get one or more IP2Geo data sources, defaulting to returning all if no names specified.',
      successDescription: 'Provides information for getting IP2Geo data source.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(GeospatialCommonGetDataSourceResponseSchema),
  getPluginsGeospatialIp2geoDatasourceName: oc
    .route({
      method: 'GET',
      path: '/_plugins/geospatial/ip2geo/datasource/{name}',
      description:
        'Get one or more IP2Geo data sources, defaulting to returning all if no names specified.',
      successDescription: 'Provides information for getting IP2Geo data source.',
    })
    .input(
      z.object({
        name: CommonStringOrStringArraySchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(GeospatialCommonGetDataSourceResponseSchema),
  putPluginsGeospatialIp2geoDatasourceName: oc
    .route({
      method: 'PUT',
      path: '/_plugins/geospatial/ip2geo/datasource/{name}',
      description:
        'Create a specific IP2Geo data source.\nDefault values:\n  - `endpoint`: `"https://geoip.maps.opensearch.org/v1/geolite2-city/manifest.json"`\n  - `update_interval_in_days`: 3.',
      successDescription: 'Provides information for deleting IP2Geo data source.',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(CommonAcknowledgedResponseBaseSchema),
  deletePluginsGeospatialIp2geoDatasourceName: oc
    .route({
      method: 'DELETE',
      path: '/_plugins/geospatial/ip2geo/datasource/{name}',
      description: 'Delete a specific IP2Geo data source.',
      successDescription: 'Provides information for deleting IP2Geo data source.',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putPluginsGeospatialIp2geoDatasourceNameSettings: oc
    .route({
      method: 'PUT',
      path: '/_plugins/geospatial/ip2geo/datasource/{name}/_settings',
      description: 'Update a specific IP2Geo data source.',
      successDescription: 'Acknowledged response when create, delete or update a data source.',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(CommonAcknowledgedResponseBaseSchema),
  postPluginsUbiInitialize: oc
    .route({
      method: 'POST',
      path: '/_plugins/ubi/initialize',
      description: 'Initializes the UBI indexes.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getRankEval: oc
    .route({
      method: 'GET',
      path: '/_rank_eval',
      description:
        'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        requests: z
          .array(CoreRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: CoreRankEvalRankEvalMetricSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        metric_score: z
          .number()
          .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
        details: z
          .record(z.string(), CoreRankEvalRankEvalMetricDetailSchema)
          .meta({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
        failures: z.any(),
      }),
    ),
  postRankEval: oc
    .route({
      method: 'POST',
      path: '/_rank_eval',
      description:
        'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        requests: z
          .array(CoreRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: CoreRankEvalRankEvalMetricSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        metric_score: z
          .number()
          .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
        details: z
          .record(z.string(), CoreRankEvalRankEvalMetricDetailSchema)
          .meta({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
        failures: z.any(),
      }),
    ),
  getRecovery: oc
    .route({
      method: 'GET',
      path: '/_recovery',
      description: 'Returns information about ongoing index shard recoveries.',
    })
    .input(
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesRecoveryRecoveryStatusSchema)),
  getRefresh: oc
    .route({
      method: 'GET',
      path: '/_refresh',
      description: 'Performs the refresh operation in one or more indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  postRefresh: oc
    .route({
      method: 'POST',
      path: '/_refresh',
      description: 'Performs the refresh operation in one or more indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  postReindex: oc
    .route({
      method: 'POST',
      path: '/_reindex',
      description:
        'Allows to copy documents from one index to another, optionally filtering the source\ndocuments by a query, changing the destination index settings, or fetching the\ndocuments from a remote cluster.',
    })
    .input(
      z.object({
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Maximum number of documents to process. By default, all documents.',
          })
          .exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        require_alias: z.stringbool().exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        slices: CommonSlicesSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        conflicts: CommonConflictsSchema.exactOptional(),
        dest: CoreReindexDestinationSchema,
        script: CommonScriptSchema.exactOptional(),
        size: z.int32().exactOptional(),
      }),
    )
    .output(
      z.xor([
        CommonBulkByScrollResponseBaseSchema,
        z.object({ task: CommonTaskIdSchema.exactOptional() }),
      ]),
    ),
  postReindexTaskIdRethrottle: oc
    .route({
      method: 'POST',
      path: '/_reindex/{task_id}/_rethrottle',
      description: 'Changes the number of requests per second for a particular reindex operation.',
    })
    .input(
      z.object({
        task_id: CommonIdSchema,
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ nodes: z.record(z.string(), CoreReindexRethrottleReindexNodeSchema) })),
  getRemoteInfo: oc
    .route({
      method: 'GET',
      path: '/_remote/info',
      description: 'Returns the information about configured remote clusters.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), ClusterRemoteInfoClusterRemoteInfoSchema)),
  postRemotestoreRestore: oc
    .route({
      method: 'POST',
      path: '/_remotestore/_restore',
      description: 'Restores from remote store.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        indices: z.array(z.string()),
      }),
    )
    .output(
      z.object({
        accepted: z.boolean().exactOptional(),
        remote_store: RemoteStoreCommonRemoteStoreRestoreInfoSchema.exactOptional(),
      }),
    ),
  getRenderTemplate: oc
    .route({
      method: 'GET',
      path: '/_render/template',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        id: CommonIdSchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ template_output: z.any() })),
  postRenderTemplate: oc
    .route({
      method: 'POST',
      path: '/_render/template',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        id: CommonIdSchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ template_output: z.any() })),
  getRenderTemplateId: oc
    .route({
      method: 'GET',
      path: '/_render/template/{id}',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ template_output: z.any() })),
  postRenderTemplateId: oc
    .route({
      method: 'POST',
      path: '/_render/template/{id}',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ template_output: z.any() })),
  getResolveIndexName: oc
    .route({
      method: 'GET',
      path: '/_resolve/index/{name}',
      description: 'Returns information about any matching indexes, aliases, and data streams.',
    })
    .input(
      z.object({
        name: CommonNamesSchema,
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.array(IndicesResolveIndexResolveIndexItemSchema),
        aliases: z.array(IndicesResolveIndexResolveIndexAliasItemSchema),
        data_streams: z.array(IndicesResolveIndexResolveIndexDataStreamsItemSchema),
      }),
    ),
  getScriptContext: oc
    .route({ method: 'GET', path: '/_script_context', description: 'Returns all script contexts.' })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ contexts: z.array(CoreGetScriptContextContextSchema) })),
  getScriptLanguage: oc
    .route({
      method: 'GET',
      path: '/_script_language',
      description: 'Returns available script types, languages and contexts.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        language_contexts: z.array(CoreGetScriptLanguagesLanguageContextSchema),
        types_allowed: z.array(z.string()),
      }),
    ),
  getScriptsId: oc
    .route({ method: 'GET', path: '/_scripts/{id}', description: 'Returns a script.' })
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _id: CommonIdSchema,
        found: z.boolean(),
        script: CommonStoredScriptSchema.exactOptional(),
      }),
    ),
  postScriptsId: oc
    .route({ method: 'POST', path: '/_scripts/{id}', description: 'Creates or updates a script.' })
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        context: z.string().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        script: CommonStoredScriptSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putScriptsId: oc
    .route({ method: 'PUT', path: '/_scripts/{id}', description: 'Creates or updates a script.' })
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        context: z.string().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        script: CommonStoredScriptSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteScriptsId: oc
    .route({ method: 'DELETE', path: '/_scripts/{id}', description: 'Deletes a script.' })
    .input(
      z.object({
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postScriptsIdContext: oc
    .route({
      method: 'POST',
      path: '/_scripts/{id}/{context}',
      description: 'Creates or updates a script.',
    })
    .input(
      z.object({
        context: CommonNameSchema,
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        script: CommonStoredScriptSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putScriptsIdContext: oc
    .route({
      method: 'PUT',
      path: '/_scripts/{id}/{context}',
      description: 'Creates or updates a script.',
    })
    .input(
      z.object({
        context: CommonNameSchema,
        id: CommonIdSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        script: CommonStoredScriptSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getScriptsPainlessExecute: oc
    .route({
      method: 'GET',
      path: '/_scripts/painless/_execute',
      description: 'Allows an arbitrary script to be executed and a result to be returned.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        context: z
          .string()
          .meta({ description: 'The context that the script should run in.' })
          .exactOptional(),
        context_setup: CoreScriptsPainlessExecutePainlessContextSetupSchema.exactOptional(),
        script: CommonInlineScriptSchema.exactOptional(),
      }),
    )
    .output(z.object({ result: CommonTResultSchema })),
  postScriptsPainlessExecute: oc
    .route({
      method: 'POST',
      path: '/_scripts/painless/_execute',
      description: 'Allows an arbitrary script to be executed and a result to be returned.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        context: z
          .string()
          .meta({ description: 'The context that the script should run in.' })
          .exactOptional(),
        context_setup: CoreScriptsPainlessExecutePainlessContextSetupSchema.exactOptional(),
        script: CommonInlineScriptSchema.exactOptional(),
      }),
    )
    .output(z.object({ result: CommonTResultSchema })),
  getSearch: oc
    .route({ method: 'GET', path: '/_search', description: 'Returns results matching a query.' })
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_named_queries_score: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        index: CommonIndicesSchema.exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sort: CommonStringOrStringArraySchema.exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        verbose_pipeline: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aggregations: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        aggs: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        collapse: CoreSearchFieldCollapseSchema.exactOptional(),
        ext: z
          .any()
          .meta({
            description: 'Configuration of search extensions defined by OpenSearch plugins.',
          })
          .exactOptional(),
        highlight: CoreSearchHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.float32()))
          .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
          .exactOptional(),
        min_score: z
          .float32()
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
        rescore: z
          .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          })
          .exactOptional(),
        script_fields: z
          .record(z.string(), CommonScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: CommonSortResultsSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
        fields: z
          .array(CommonQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: CoreSearchSuggesterSchema.exactOptional(),
        pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
        derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema),
  postSearch: oc
    .route({ method: 'POST', path: '/_search', description: 'Returns results matching a query.' })
    .input(
      z.object({
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_named_queries_score: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        index: CommonIndicesSchema.exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sort: CommonStringOrStringArraySchema.exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        verbose_pipeline: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aggregations: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        aggs: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        collapse: CoreSearchFieldCollapseSchema.exactOptional(),
        ext: z
          .any()
          .meta({
            description: 'Configuration of search extensions defined by OpenSearch plugins.',
          })
          .exactOptional(),
        highlight: CoreSearchHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.float32()))
          .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
          .exactOptional(),
        min_score: z
          .float32()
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
        rescore: z
          .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          })
          .exactOptional(),
        script_fields: z
          .record(z.string(), CommonScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: CommonSortResultsSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
        fields: z
          .array(CommonQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: CoreSearchSuggesterSchema.exactOptional(),
        pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
        derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema),
  getSearchShards: oc
    .route({
      method: 'GET',
      path: '/_search_shards',
      description:
        'Returns information about the indexes and shards that a search request would be executed against.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CommonNodeAttributesSchema),
        shards: z.array(z.array(CommonNodeShardSchema)),
        indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    ),
  postSearchShards: oc
    .route({
      method: 'POST',
      path: '/_search_shards',
      description:
        'Returns information about the indexes and shards that a search request would be executed against.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CommonNodeAttributesSchema),
        shards: z.array(z.array(CommonNodeShardSchema)),
        indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    ),
  getSearchPipeline: oc
    .route({
      method: 'GET',
      path: '/_search/pipeline',
      description: 'Retrieves information about a specified search pipeline.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SearchPipelineCommonSearchPipelineMapSchema),
  getSearchPipelineId: oc
    .route({
      method: 'GET',
      path: '/_search/pipeline/{id}',
      description: 'Retrieves information about a specified search pipeline.',
    })
    .input(
      z.object({
        id: z.string(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SearchPipelineCommonSearchPipelineMapSchema),
  putSearchPipelineId: oc
    .route({
      method: 'PUT',
      path: '/_search/pipeline/{id}',
      description: 'Creates or replaces the specified search pipeline.',
    })
    .input(
      z.object({
        id: z.string(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z.string().exactOptional(),
        version: z.int32().exactOptional(),
        request_processors: z.array(SearchPipelineCommonRequestProcessorSchema).exactOptional(),
        response_processors: z.array(SearchPipelineCommonResponseProcessorSchema).exactOptional(),
        phase_results_processors: z
          .array(SearchPipelineCommonPhaseResultsProcessorSchema)
          .exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean().exactOptional() })),
  deleteSearchPipelineId: oc
    .route({
      method: 'DELETE',
      path: '/_search/pipeline/{id}',
      description: 'Deletes the specified search pipeline.',
    })
    .input(
      z.object({
        id: z.string(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean().exactOptional() })),
  deleteSearchPointInTime: oc
    .route({
      method: 'DELETE',
      path: '/_search/point_in_time',
      description: 'Deletes one or more point in time searches based on the IDs passed.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        pit_id: z.array(z.string()),
      }),
    )
    .output(z.object({ pits: z.array(CorePitDeletedPitSchema).exactOptional() })),
  getSearchPointInTimeAll: oc
    .route({
      method: 'GET',
      path: '/_search/point_in_time/_all',
      description: 'Lists all active point in time searches.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ pits: z.array(CorePitPitDetailSchema).exactOptional() })),
  deleteSearchPointInTimeAll: oc
    .route({
      method: 'DELETE',
      path: '/_search/point_in_time/_all',
      description: 'Deletes all active point in time searches.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ pits: z.array(CorePitDeletedPitSchema).exactOptional() })),
  getSearchScroll: oc
    .route({
      method: 'GET',
      path: '/_search/scroll',
      description: 'Allows to retrieve a large numbers of results from a single search request.',
    })
    .input(
      z.object({
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema),
  postSearchScroll: oc
    .route({
      method: 'POST',
      path: '/_search/scroll',
      description: 'Allows to retrieve a large numbers of results from a single search request.',
    })
    .input(
      z.object({
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_id: CommonScrollIdSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema),
  deleteSearchScroll: oc
    .route({
      method: 'DELETE',
      path: '/_search/scroll',
      description: 'Explicitly clears the search context for a scroll.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        scroll_id: CommonScrollIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ succeeded: z.boolean(), num_freed: z.int32() })),
  getSearchScrollScrollId: oc
    .route({
      method: 'GET',
      path: '/_search/scroll/{scroll_id}',
      description: 'Allows to retrieve a large numbers of results from a single search request.',
      deprecated: true,
    })
    .input(
      z.object({
        scroll_id: CommonScrollIdSchema,
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema),
  postSearchScrollScrollId: oc
    .route({
      method: 'POST',
      path: '/_search/scroll/{scroll_id}',
      description: 'Allows to retrieve a large numbers of results from a single search request.',
      deprecated: true,
    })
    .input(
      z.object({
        scroll_id: CommonScrollIdSchema,
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema),
  deleteSearchScrollScrollId: oc
    .route({
      method: 'DELETE',
      path: '/_search/scroll/{scroll_id}',
      description: 'Explicitly clears the search context for a scroll.',
      deprecated: true,
    })
    .input(
      z.object({
        scroll_id: CommonScrollIdsSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ succeeded: z.boolean(), num_freed: z.int32() })),
  getSearchTemplate: oc
    .route({
      method: 'GET',
      path: '/_search/template',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        id: CommonIdSchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(CoreSearchSearchResultSchema, z.object({ status: z.int32().exactOptional() })),
    ),
  postSearchTemplate: oc
    .route({
      method: 'POST',
      path: '/_search/template',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        id: CommonIdSchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(CoreSearchSearchResultSchema, z.object({ status: z.int32().exactOptional() })),
    ),
  getSegments: oc
    .route({
      method: 'GET',
      path: '/_segments',
      description: 'Provides low-level information about segments in a Lucene index.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: CommonShardStatisticsSchema,
      }),
    ),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/_settings',
      description: 'Returns settings for one or more indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonIndexStateSchema)),
  putSettings: oc
    .route({ method: 'PUT', path: '/_settings', description: 'Updates the index settings.' })
    .input(
      z.object({
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        preserve_existing: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index: IndicesCommonIndexSettingsSchema.exactOptional(),
        mode: z.string().exactOptional(),
        routing_path: CommonStringOrStringArraySchema.exactOptional(),
        soft_deletes: IndicesCommonSoftDeletesSchema.exactOptional(),
        'soft_deletes.retention_lease.period': CommonDurationSchema.exactOptional(),
        sort: IndicesCommonIndexSegmentSortSchema.exactOptional(),
        number_of_shards: CommonStringifiedIntegerSchema.exactOptional(),
        number_of_replicas: CommonStringifiedIntegerSchema.exactOptional(),
        number_of_routing_shards: CommonStringifiedIntegerSchema.exactOptional(),
        check_on_startup: IndicesCommonIndexCheckOnStartupSchema.exactOptional(),
        codec: z
          .string()
          .meta({ description: 'The compression type for stored data.' })
          .exactOptional(),
        routing_partition_size: CommonStringifiedIntegerSchema.exactOptional(),
        load_fixed_bitset_filters_eagerly: CommonStringifiedBooleanSchema.exactOptional(),
        hidden: CommonStringifiedBooleanSchema.exactOptional(),
        auto_expand_replicas: z
          .string()
          .meta({ description: 'The range of replicas to maintain.' })
          .exactOptional(),
        merge: IndicesCommonIndexSettingsMergeSchema.exactOptional(),
        'merge.scheduler.max_thread_count': CommonStringifiedIntegerSchema.exactOptional(),
        search: IndicesCommonIndexSettingsSearchSchema.exactOptional(),
        'search.idle.after': CommonDurationSchema.exactOptional(),
        refresh_interval: CommonDurationSchema.exactOptional(),
        max_result_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_inner_result_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_rescore_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_docvalue_fields_search: CommonStringifiedIntegerSchema.exactOptional(),
        max_script_fields: CommonStringifiedIntegerSchema.exactOptional(),
        max_ngram_diff: CommonStringifiedIntegerSchema.exactOptional(),
        max_shingle_diff: CommonStringifiedIntegerSchema.exactOptional(),
        blocks: IndicesCommonIndexSettingBlocksSchema.exactOptional(),
        'blocks.read_only': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.read_only_allow_delete': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.read': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.write': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.metadata': CommonStringifiedBooleanSchema.exactOptional(),
        max_refresh_listeners: CommonStringifiedIntegerSchema.exactOptional(),
        analyze: IndicesCommonIndexSettingsAnalyzeSchema.exactOptional(),
        'analyze.max_token_count': CommonStringifiedIntegerSchema.exactOptional(),
        highlight: IndicesCommonIndexSettingsHighlightSchema.exactOptional(),
        'highlight.max_analyzed_offset': CommonStringifiedIntegerSchema.exactOptional(),
        max_terms_count: CommonStringifiedIntegerSchema.exactOptional(),
        max_regex_length: CommonStringifiedIntegerSchema.exactOptional(),
        routing: IndicesCommonIndexRoutingSchema.exactOptional(),
        gc_deletes: CommonDurationSchema.exactOptional(),
        default_pipeline: CommonPipelineNameSchema.exactOptional(),
        final_pipeline: CommonPipelineNameSchema.exactOptional(),
        lifecycle: IndicesCommonIndexSettingsLifecycleSchema.exactOptional(),
        'lifecycle.name': CommonNameSchema.exactOptional(),
        provided_name: CommonNameSchema.exactOptional(),
        creation_date: CommonStringifiedEpochTimeUnitMillisSchema.exactOptional(),
        creation_date_string: CommonDateTimeSchema.exactOptional(),
        uuid: CommonUuidSchema.exactOptional(),
        version: IndicesCommonIndexVersioningSchema.exactOptional(),
        verified_before_close: CommonStringifiedBooleanSchema.exactOptional(),
        format: CommonStringifiedIntegerSchema.exactOptional(),
        max_slices_per_scroll: CommonStringifiedIntegerSchema.exactOptional(),
        translog: IndicesCommonTranslogSchema.exactOptional(),
        'translog.durability': IndicesCommonTranslogDurabilitySchema.exactOptional(),
        'translog.flush_threshold_size': CommonHumanReadableByteCountSchema.exactOptional(),
        query_string: IndicesCommonIndexSettingsQueryStringSchema.exactOptional(),
        'query_string.lenient': CommonStringifiedBooleanSchema.exactOptional(),
        priority: CommonStringifiedIntegerSchema.exactOptional(),
        top_metrics_max_size: CommonStringifiedIntegerSchema.exactOptional(),
        analysis: IndicesCommonIndexSettingsAnalysisSchema.exactOptional(),
        settings: IndicesCommonIndexSettingsSchema.exactOptional(),
        queries: IndicesCommonIndexSettingsQueriesSchema.exactOptional(),
        similarity: IndicesCommonIndexSettingsSimilaritySchema.exactOptional(),
        mapping: IndicesCommonIndexSettingsMappingSchema.exactOptional(),
        indexing: IndicesCommonIndexSettingsIndexingSchema.exactOptional(),
        indexing_pressure: IndicesCommonIndexingPressureSchema.exactOptional(),
        store: IndicesCommonIndexSettingsStoreSchema.exactOptional(),
        knn: CommonStringifiedBooleanSchema.exactOptional(),
        'knn.algo_param.ef_search': CommonStringifiedIntegerSchema.exactOptional(),
        'composite_index.star_tree': IndicesCommonIndexSettingsStarTreeSchema.exactOptional(),
        ingestion_source: IndicesCommonIngestionSourceSchema.exactOptional(),
        'replication.type': IndicesCommonReplicationTypeSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getSettingsName: oc
    .route({
      method: 'GET',
      path: '/_settings/{name}',
      description: 'Returns settings for one or more indexes.',
    })
    .input(
      z.object({
        name: CommonNamesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonIndexStateSchema)),
  getShardStores: oc
    .route({
      method: 'GET',
      path: '/_shard_stores',
      description: 'Provides store information for shard copies of indexes.',
    })
    .input(
      z.object({
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        status: z
          .union([
            IndicesShardStoresShardStoreStatusSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(IndicesShardStoresShardStoreStatusSchema),
            ),
          ])
          .default(['yellow', 'red'])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ indices: z.record(z.string(), IndicesShardStoresIndicesShardStoresSchema) }),
    ),
  getSnapshot: oc
    .route({
      method: 'GET',
      path: '/_snapshot',
      description: 'Returns information about a snapshot repository.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), SnapshotCommonRepositorySchema)),
  getSnapshotStatus: oc
    .route({
      method: 'GET',
      path: '/_snapshot/_status',
      description: 'Returns information about the status of a snapshot.',
    })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ snapshots: z.array(SnapshotCommonSnapshotStatusSchema) })),
  getSnapshotRepository: oc
    .route({
      method: 'GET',
      path: '/_snapshot/{repository}',
      description: 'Returns information about a snapshot repository.',
    })
    .input(
      z.object({
        repository: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), SnapshotCommonRepositorySchema)),
  postSnapshotRepository: oc
    .route({
      method: 'POST',
      path: '/_snapshot/{repository}',
      description: 'Creates a snapshot repository.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        verify: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        type: z.string(),
        settings: SnapshotCommonRepositorySettingsSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putSnapshotRepository: oc
    .route({
      method: 'PUT',
      path: '/_snapshot/{repository}',
      description: 'Creates a snapshot repository.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        verify: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        type: z.string(),
        settings: SnapshotCommonRepositorySettingsSchema,
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteSnapshotRepository: oc
    .route({
      method: 'DELETE',
      path: '/_snapshot/{repository}',
      description: 'Deletes a snapshot repository.',
    })
    .input(
      z.object({
        repository: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postSnapshotRepositoryCleanup: oc
    .route({
      method: 'POST',
      path: '/_snapshot/{repository}/_cleanup',
      description: 'Removes any stale data from a snapshot repository.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ results: SnapshotCleanupRepositoryCleanupRepositoryResultsSchema })),
  getSnapshotRepositoryStatus: oc
    .route({
      method: 'GET',
      path: '/_snapshot/{repository}/_status',
      description: 'Returns information about the status of a snapshot.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ snapshots: z.array(SnapshotCommonSnapshotStatusSchema) })),
  postSnapshotRepositoryVerify: oc
    .route({
      method: 'POST',
      path: '/_snapshot/{repository}/_verify',
      description: 'Verifies a repository.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ nodes: z.record(z.string(), SnapshotVerifyRepositoryCompactNodeInfoSchema) }),
    ),
  getSnapshotRepositorySnapshot: oc
    .route({
      method: 'GET',
      path: '/_snapshot/{repository}/{snapshot}',
      description: 'Returns information about a snapshot.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        snapshot: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        verbose: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ snapshots: z.array(SnapshotCommonSnapshotInfoSchema) })),
  postSnapshotRepositorySnapshot: oc
    .route({
      method: 'POST',
      path: '/_snapshot/{repository}/{snapshot}',
      description: 'Creates a snapshot within an existing repository.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        snapshot: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'When `true`, the request ignores any data streams and indexes that are missing or closed. \nWhen `false`, the request returns an error for any data streams or indexes that is missing or closed.',
          })
          .exactOptional(),
        include_global_state: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When `true`, includes the current cluster state in the snapshot. \nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies. \nThe cluster state also includes data stored in system indexes, such as watches and task records (configurable with `feature_states`).',
          })
          .exactOptional(),
        indices: CommonIndicesSchema.exactOptional(),
        feature_states: z
          .array(z.string())
          .meta({
            description:
              'A list of feature states to include in the snapshot. Each feature state includes one or more system indexes which contain related data. You can view a list of features using the Get Feature API.  \nIf `include_global_state` is `true`, all current feature states are included by default. If `include_global_state` is `false`, no feature states are included by default.',
          })
          .exactOptional(),
        metadata: CommonMetadataSchema.exactOptional(),
        partial: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, enables the restoration of a partial snapshot from indexes with unavailable shards. \nOnly shards that were successfully included in the snapshot will be restored. All missing shards will be recreated as empty. \nWhen `false`, the entire restore operation will fail if one or more indexes included in the snapshot do not have all primary shards available.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accepted: z
          .boolean()
          .meta({
            description:
              'Returns `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`.',
          })
          .exactOptional(),
        snapshot: SnapshotCommonSnapshotInfoSchema.exactOptional(),
      }),
    ),
  putSnapshotRepositorySnapshot: oc
    .route({
      method: 'PUT',
      path: '/_snapshot/{repository}/{snapshot}',
      description: 'Creates a snapshot within an existing repository.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        snapshot: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        ignore_unavailable: z
          .boolean()
          .meta({
            description:
              'When `true`, the request ignores any data streams and indexes that are missing or closed. \nWhen `false`, the request returns an error for any data streams or indexes that is missing or closed.',
          })
          .exactOptional(),
        include_global_state: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When `true`, includes the current cluster state in the snapshot. \nThe cluster state includes persistent cluster settings, composable index templates, legacy index templates, ingest pipelines, and ILM policies. \nThe cluster state also includes data stored in system indexes, such as watches and task records (configurable with `feature_states`).',
          })
          .exactOptional(),
        indices: CommonIndicesSchema.exactOptional(),
        feature_states: z
          .array(z.string())
          .meta({
            description:
              'A list of feature states to include in the snapshot. Each feature state includes one or more system indexes which contain related data. You can view a list of features using the Get Feature API.  \nIf `include_global_state` is `true`, all current feature states are included by default. If `include_global_state` is `false`, no feature states are included by default.',
          })
          .exactOptional(),
        metadata: CommonMetadataSchema.exactOptional(),
        partial: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When `true`, enables the restoration of a partial snapshot from indexes with unavailable shards. \nOnly shards that were successfully included in the snapshot will be restored. All missing shards will be recreated as empty. \nWhen `false`, the entire restore operation will fail if one or more indexes included in the snapshot do not have all primary shards available.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accepted: z
          .boolean()
          .meta({
            description:
              'Returns `true` if the snapshot was accepted. Present when the request had `wait_for_completion` set to `false`.',
          })
          .exactOptional(),
        snapshot: SnapshotCommonSnapshotInfoSchema.exactOptional(),
      }),
    ),
  deleteSnapshotRepositorySnapshot: oc
    .route({
      method: 'DELETE',
      path: '/_snapshot/{repository}/{snapshot}',
      description: 'Deletes a snapshot.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        snapshot: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putSnapshotRepositorySnapshotCloneTargetSnapshot: oc
    .route({
      method: 'PUT',
      path: '/_snapshot/{repository}/{snapshot}/_clone/{target_snapshot}',
      description:
        'Creates a clone of all or part of a snapshot in the same repository as the original snapshot.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        snapshot: CommonNameSchema,
        target_snapshot: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        indices: z.string(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postSnapshotRepositorySnapshotRestore: oc
    .route({
      method: 'POST',
      path: '/_snapshot/{repository}/{snapshot}/_restore',
      description: 'Restores a snapshot.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        snapshot: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        ignore_index_settings: z
          .array(z.string())
          .meta({
            description:
              'A comma-delimited list of index settings to ignore when restoring indexes from a snapshot.',
          })
          .exactOptional(),
        ignore_unavailable: z
          .boolean()
          .default(false)
          .meta({
            description:
              'How to handle data streams or indexes that are missing or closed. \nWhen `false`, the request returns an error for any data stream or index that is missing or closed. \nWhen `true`, the request ignores data streams and indexes in indexes that are missing or closed. ',
          })
          .exactOptional(),
        include_aliases: z
          .boolean()
          .default(true)
          .meta({
            description:
              'How to handle index aliases from the original snapshot. \nWhen `true`, index aliases from the original snapshot are restored. \nWhen `false`, aliases along with associated indexes are not restored. ',
          })
          .exactOptional(),
        include_global_state: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to restore the current cluster state. When `false`, the cluster state is not restored. \nWhen `true`, the current cluster state is restored. ',
          })
          .exactOptional(),
        index_settings: IndicesCommonIndexSettingsSchema.exactOptional(),
        indices: CommonIndicesSchema.exactOptional(),
        partial: z
          .boolean()
          .default(false)
          .meta({
            description:
              'How the restore operation will behave if indexes in the snapshot do not have all primary shards available.\nWhen `false`, the entire restore operation fails if any indexes in the snapshot do not have all primary shards available.\nWhen `true`, allows the restoration of a partial snapshot of indexes with unavailable shards. Only shards that were successfully included in the snapshot are restored. \nAll missing shards are recreated as empty. By default, the entire restore operation fails if one or more indexes included in the snapshot do not have all primary shards available. To change this behavior, set `partial` to `true`.',
          })
          .exactOptional(),
        rename_pattern: z
          .string()
          .meta({
            description:
              'The pattern to apply to the restored data streams and indexes. Data streams and indexes matching the rename pattern will be renamed according to the `rename_replacement` setting.\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text.\nThe request fails if two or more data streams or indexes are renamed into the same name.\nIf you rename a restored data stream, its backing indexes are also renamed. For example, if you rename the logs data stream to `recovered-logs`, the backing index `.ds-logs-1` is renamed to `.ds-recovered-logs-1`.\nIf you rename a restored stream, ensure an index template matches the new stream name. If there are no matching index template names, the stream cannot roll over and new backing indexes are not created.',
          })
          .exactOptional(),
        rename_replacement: z
          .string()
          .meta({ description: 'The rename replacement string.' })
          .exactOptional(),
        rename_alias_pattern: z
          .string()
          .meta({
            description:
              'The pattern to apply to the restored aliases. Aliases matching the rename pattern will be renamed according to the `rename_alias_replacement` setting.\nThe rename pattern is applied as defined by the regular expression that supports referencing the original text.\nIf two or more aliases are renamed into the same name, these aliases will be merged into one.',
          })
          .exactOptional(),
        rename_alias_replacement: z
          .string()
          .meta({ description: 'The rename replacement string for aliases.' })
          .exactOptional(),
        source_remote_store_repository: z
          .string()
          .meta({
            description:
              'The name of the remote store repository of the source index being restored. If not provided, the Snapshot Restore API will use the repository that was registered when the snapshot was created.',
          })
          .exactOptional(),
        storage_type: z
          .string()
          .default('local')
          .meta({
            description:
              "Where will be the authoritative store of the restored indexes' data.\nA value of `local` indicates that all snapshot metadata and index data will be downloaded to local storage.\nA value of `remote_snapshot` indicates that snapshot metadata will be downloaded to the cluster, but the remote repository will remain the authoritative store of the index data. Data will be downloaded and cached as necessary to service queries. At least one node in the cluster must be configured with the search role in order to restore a snapshot using the type `remote_snapshot`.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        accepted: z
          .boolean()
          .meta({
            description:
              'Returns `true` if the restore was accepted. Present when the request had `wait_for_completion` set to `false`.',
          })
          .exactOptional(),
        snapshot: SnapshotRestoreSnapshotRestoreSchema.exactOptional(),
      }),
    ),
  getSnapshotRepositorySnapshotStatus: oc
    .route({
      method: 'GET',
      path: '/_snapshot/{repository}/{snapshot}/_status',
      description: 'Returns information about the status of a snapshot.',
    })
    .input(
      z.object({
        repository: CommonNameSchema,
        snapshot: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ snapshots: z.array(SnapshotCommonSnapshotStatusSchema) })),
  getStats: oc
    .route({
      method: 'GET',
      path: '/_stats',
      description: 'Provides statistics on operations happening in an index.',
    })
    .input(
      z.object({
        completion_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: CommonStringOrStringArraySchema.exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
      }),
    ),
  getStatsMetric: oc
    .route({
      method: 'GET',
      path: '/_stats/{metric}',
      description: 'Provides statistics on operations happening in an index.',
    })
    .input(
      z.object({
        metric: z.union([
          IndicesStatsMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IndicesStatsMetricSchema),
          ),
        ]),
        completion_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: CommonStringOrStringArraySchema.exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
      }),
    ),
  getTasks: oc
    .route({ method: 'GET', path: '/_tasks', description: 'Returns a list of tasks.' })
    .input(
      z.object({
        actions: CommonStringOrStringArraySchema.exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        group_by: TasksCommonGroupBySchema.default('nodes').exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names used to limit the returned information. Use `_local` to return information from the node you're connecting to, specify the node name to get information from a specific node, or keep the parameter empty to get information from all nodes.",
          })
          .exactOptional(),
        parent_task_id: CommonIdSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema),
  postTasksCancel: oc
    .route({
      method: 'POST',
      path: '/_tasks/_cancel',
      description: 'Cancels a task, if it can be cancelled through an API.',
    })
    .input(
      z.object({
        actions: CommonStringOrStringArraySchema.exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema),
  getTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/_tasks/{task_id}',
      description: 'Returns information about a task.',
    })
    .input(
      z.object({
        task_id: CommonIdSchema,
        timeout: CommonDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        completed: z.boolean(),
        task: TasksCommonTaskInfoSchema,
        response: TasksCommonTaskResponseSchema.exactOptional(),
        error: CommonErrorCauseSchema.exactOptional(),
      }),
    ),
  postTasksTaskIdCancel: oc
    .route({
      method: 'POST',
      path: '/_tasks/{task_id}/_cancel',
      description: 'Cancels a task, if it can be cancelled through an API.',
    })
    .input(
      z.object({
        task_id: CommonTaskIdSchema,
        actions: CommonStringOrStringArraySchema.exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(TasksCommonTaskListResponseBaseSchema),
  getTemplate: oc
    .route({ method: 'GET', path: '/_template', description: 'Returns an index template.' })
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonTemplateMappingSchema)),
  getTemplateName: oc
    .route({ method: 'GET', path: '/_template/{name}', description: 'Returns an index template.' })
    .input(
      z.object({
        name: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonTemplateMappingSchema)),
  postTemplateName: oc
    .route({
      method: 'POST',
      path: '/_template/{name}',
      description: 'Creates or updates an index template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the index.' })
          .exactOptional(),
        index_patterns: CommonStringOrStringArraySchema.exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the index.' })
          .exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putTemplateName: oc
    .route({
      method: 'PUT',
      path: '/_template/{name}',
      description: 'Creates or updates an index template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        create: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the index.' })
          .exactOptional(),
        index_patterns: CommonStringOrStringArraySchema.exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the index.' })
          .exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteTemplateName: oc
    .route({
      method: 'DELETE',
      path: '/_template/{name}',
      description: 'Deletes an index template.',
    })
    .input(
      z.object({
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postUpdateByQueryTaskIdRethrottle: oc
    .route({
      method: 'POST',
      path: '/_update_by_query/{task_id}/_rethrottle',
      description:
        'Changes the number of requests per second for a particular Update By Query operation.',
    })
    .input(
      z.object({
        task_id: CommonIdSchema,
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CoreUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
        node_failures: z.array(CommonErrorCauseSchema).exactOptional(),
      }),
    ),
  getUpgrade: oc
    .route({
      method: 'GET',
      path: '/_upgrade',
      description: 'The `_upgrade` API is no longer useful and will be removed.',
    })
    .input(
      z.object({
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IndicesCommonIndexGetUpgradeStatusSchema),
  postUpgrade: oc
    .route({
      method: 'POST',
      path: '/_upgrade',
      description: 'The `_upgrade` API is no longer useful and will be removed.',
    })
    .input(
      z.object({
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        only_ancient_segments: z
          .stringbool()
          .meta({
            description:
              'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonShardsOperationResponseBaseSchema,
        z.object({
          upgraded_indices: z
            .record(z.string(), IndicesCommonUpgradeVersionStatusSchema)
            .exactOptional(),
        }),
      ),
    ),
  getValidateQuery: oc
    .route({
      method: 'GET',
      path: '/_validate/query',
      description: 'Allows a user to validate a potentially expensive query without executing it.',
    })
    .input(
      z.object({
        all_shards: z.stringbool().exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    ),
  postValidateQuery: oc
    .route({
      method: 'POST',
      path: '/_validate/query',
      description: 'Allows a user to validate a potentially expensive query without executing it.',
    })
    .input(
      z.object({
        all_shards: z.stringbool().exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    ),
  getWlmQueryGroup: oc
    .route({
      method: 'GET',
      path: '/_wlm/query_group',
      description:
        'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ query_groups: z.array(WlmCommonQueryGroupResponseSchema).exactOptional() })),
  putWlmQueryGroup: oc
    .route({
      method: 'PUT',
      path: '/_wlm/query_group',
      description:
        'Creates a new query group and sets the resource limits for the new query group.',
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        name: z.string(),
        resiliency_mode: WlmCommonResiliencyModeSchema,
        resource_limits: z.union([
          z.object({ memory: z.number(), cpu: z.number().exactOptional() }),
          z.object({ memory: z.number().exactOptional(), cpu: z.number() }),
        ]),
      }),
    )
    .output(WlmCommonQueryGroupResponseSchema),
  getWlmQueryGroupName: oc
    .route({
      method: 'GET',
      path: '/_wlm/query_group/{name}',
      description:
        'Retrieves the specified query group. If no query group is specified, all query groups in the cluster are retrieved.',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ query_groups: z.array(WlmCommonQueryGroupResponseSchema).exactOptional() })),
  putWlmQueryGroupName: oc
    .route({
      method: 'PUT',
      path: '/_wlm/query_group/{name}',
      description: 'Updates the specified query group.',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        resiliency_mode: WlmCommonResiliencyModeSchema.exactOptional(),
        resource_limits: WlmCommonResourceLimitsSchemaSchema.exactOptional(),
      }),
    )
    .output(WlmCommonQueryGroupResponseSchema),
  deleteWlmQueryGroupName: oc
    .route({
      method: 'DELETE',
      path: '/_wlm/query_group/{name}',
      description: 'Deletes the specified query group.',
    })
    .input(
      z.object({
        name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean().exactOptional() })),
  postAliasRollover: oc
    .route({
      method: 'POST',
      path: '/{alias}/_rollover',
      description:
        'Updates an alias to point to a new index when the existing index\nis considered to be too large or too old.',
    })
    .input(
      z.object({
        alias: CommonIndexAliasSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({
            description:
              'Aliases for the target index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
        conditions: IndicesRolloverRolloverConditionsSchema.exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: z
          .any()
          .meta({
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          conditions: z.record(z.string(), z.boolean()),
          dry_run: z.boolean(),
          new_index: z.string(),
          old_index: z.string(),
          rolled_over: z.boolean(),
          shards_acknowledged: z.boolean(),
        }),
      ),
    ),
  postAliasRolloverNewIndex: oc
    .route({
      method: 'POST',
      path: '/{alias}/_rollover/{new_index}',
      description:
        'Updates an alias to point to a new index when the existing index\nis considered to be too large or too old.',
    })
    .input(
      z.object({
        alias: CommonIndexAliasSchema,
        new_index: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        dry_run: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({
            description:
              'Aliases for the target index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
        conditions: IndicesRolloverRolloverConditionsSchema.exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: z
          .any()
          .meta({
            description:
              'Configuration options for the index.\nData streams do not support this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          conditions: z.record(z.string(), z.boolean()),
          dry_run: z.boolean(),
          new_index: z.string(),
          old_index: z.string(),
          rolled_over: z.boolean(),
          shards_acknowledged: z.boolean(),
        }),
      ),
    ),
  getIndex: oc
    .route({
      method: 'GET',
      path: '/{index}',
      description: 'Returns information about one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonIndexStateSchema)),
  putIndex: oc
    .route({
      method: 'PUT',
      path: '/{index}',
      description: 'Creates an index with optional settings and mappings.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the index.' })
          .exactOptional(),
        mappings: CommonMappingTypeMappingSchema.exactOptional(),
        settings: IndicesCommonIndexSettingsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        index: CommonIndexNameSchema,
        shards_acknowledged: z.boolean(),
        acknowledged: z.boolean(),
      }),
    ),
  deleteIndex: oc
    .route({ method: 'DELETE', path: '/{index}', description: 'Deletes an index.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonIndicesResponseBaseSchema),
  getIndexAlias: oc
    .route({ method: 'GET', path: '/{index}/_alias', description: 'Returns an alias.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema)),
  putIndexAlias: oc
    .route({ method: 'PUT', path: '/{index}/_alias', description: 'Creates or updates an alias.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getIndexAliasName: oc
    .route({ method: 'GET', path: '/{index}/_alias/{name}', description: 'Returns an alias.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetAliasIndexAliasesSchema)),
  postIndexAliasName: oc
    .route({
      method: 'POST',
      path: '/{index}/_alias/{name}',
      description: 'Creates or updates an alias.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putIndexAliasName: oc
    .route({
      method: 'PUT',
      path: '/{index}/_alias/{name}',
      description: 'Creates or updates an alias.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteIndexAliasName: oc
    .route({ method: 'DELETE', path: '/{index}/_alias/{name}', description: 'Deletes an alias.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putIndexAliases: oc
    .route({
      method: 'PUT',
      path: '/{index}/_aliases',
      description: 'Creates or updates an alias.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postIndexAliasesName: oc
    .route({
      method: 'POST',
      path: '/{index}/_aliases/{name}',
      description: 'Creates or updates an alias.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  putIndexAliasesName: oc
    .route({
      method: 'PUT',
      path: '/{index}/_aliases/{name}',
      description: 'Creates or updates an alias.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        alias: z.string().exactOptional(),
        filter: CommonQueryDslQueryContainerSchema.exactOptional(),
        index_routing: CommonRoutingSchema.exactOptional(),
        is_write_index: z
          .boolean()
          .meta({
            description:
              "If `true`, sets the write index or data stream for the alias.\nIf an alias points to multiple indexes or data streams and `is_write_index` isn't set, the alias rejects write requests.\nIf an index alias points to one index and `is_write_index` isn't set, the index automatically acts as the write index.\nData stream aliases don't automatically set a write data stream, even if the alias points to one data stream.",
          })
          .exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        search_routing: CommonRoutingSchema.exactOptional(),
        is_hidden: z
          .boolean()
          .default(false)
          .meta({ description: 'If `true`, the alias will be hidden`.' })
          .exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  deleteIndexAliasesName: oc
    .route({ method: 'DELETE', path: '/{index}/_aliases/{name}', description: 'Deletes an alias.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getIndexAnalyze: oc
    .route({
      method: 'GET',
      path: '/{index}/_analyze',
      description:
        'Performs the analysis process on a text and return the tokens breakdown of the text.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        analyzer: z
          .string()
          .meta({
            description:
              "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(CommonAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: CommonFieldSchema.exactOptional(),
        filter: z
          .array(CommonAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
        tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
        tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
      }),
    ),
  postIndexAnalyze: oc
    .route({
      method: 'POST',
      path: '/{index}/_analyze',
      description:
        'Performs the analysis process on a text and return the tokens breakdown of the text.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        analyzer: z
          .string()
          .meta({
            description:
              "The name of the analyzer that should be applied to the provided `text`.\nThis could be a built-in analyzer, or an analyzer that's been configured in the index.",
          })
          .exactOptional(),
        attributes: z
          .array(z.string())
          .meta({
            description:
              'Array of token attributes used to filter the output of the `explain` parameter.',
          })
          .exactOptional(),
        char_filter: z
          .array(CommonAnalysisCharFilterSchema)
          .meta({
            description:
              'Array of character filters used to preprocess characters before the tokenizer.',
          })
          .exactOptional(),
        explain: z
          .boolean()
          .meta({
            description:
              'If `true`, the response includes token attributes and additional details.',
          })
          .exactOptional(),
        field: CommonFieldSchema.exactOptional(),
        filter: z
          .array(CommonAnalysisTokenFilterSchema)
          .meta({ description: 'Array of token filters used to apply after the tokenizer.' })
          .exactOptional(),
        normalizer: z
          .string()
          .meta({ description: 'Normalizer to use to convert text into a single token.' })
          .exactOptional(),
        text: IndicesAnalyzeTextToAnalyzeSchema.exactOptional(),
        tokenizer: CommonAnalysisTokenizerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        detail: IndicesAnalyzeAnalyzeDetailSchema.exactOptional(),
        tokens: z.array(IndicesAnalyzeAnalyzeTokenSchema).exactOptional(),
      }),
    ),
  putIndexBlockBlock: oc
    .route({
      method: 'PUT',
      path: '/{index}/_block/{block}',
      description: 'Adds a block to an index.',
    })
    .input(
      z.object({
        block: IndicesAddBlockIndicesBlockOptionsSchema,
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          shards_acknowledged: z.boolean(),
          indices: z.array(IndicesAddBlockIndicesBlockStatusSchema),
        }),
      ),
    ),
  postIndexBulk: oc
    .route({
      method: 'POST',
      path: '/{index}/_bulk',
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  putIndexBulk: oc
    .route({
      method: 'PUT',
      path: '/{index}/_bulk',
      description: 'Allows to perform multiple index/update/delete operations in a single request.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonRoutingSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  postIndexBulkStream: oc
    .route({
      method: 'POST',
      path: '/{index}/_bulk/stream',
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: CommonBatchSizeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  putIndexBulkStream: oc
    .route({
      method: 'PUT',
      path: '/{index}/_bulk/stream',
      description:
        'Allows to perform multiple index/update/delete operations using request response streaming.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        batch_interval: CommonDurationSchema.exactOptional(),
        batch_size: CommonBatchSizeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: "Default document type for items which don't provide one." })
          .exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreBulkBulkResponseSchema),
  postIndexCacheClear: oc
    .route({
      method: 'POST',
      path: '/{index}/_cache/clear',
      description: 'Clears all or specific caches for one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata: z.stringbool().exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        file: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        query: z.stringbool().exactOptional(),
        request: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  postIndexCloneTarget: oc
    .route({ method: 'POST', path: '/{index}/_clone/{target}', description: 'Clones an index.' })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    ),
  putIndexCloneTarget: oc
    .route({ method: 'PUT', path: '/{index}/_clone/{target}', description: 'Clones an index.' })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    ),
  postIndexClose: oc
    .route({ method: 'POST', path: '/{index}/_close', description: 'Closes an index.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({
          indices: z.record(z.string(), IndicesCloseCloseIndexResultSchema),
          shards_acknowledged: z.boolean(),
        }),
      ),
    ),
  getIndexCount: oc
    .route({
      method: 'GET',
      path: '/{index}/_count',
      description: 'Returns number of documents matching a query.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        terminated_early: z.boolean().exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _shards: CommonShardStatisticsSchema,
      }),
    ),
  postIndexCount: oc
    .route({
      method: 'POST',
      path: '/{index}/_count',
      description: 'Returns number of documents matching a query.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        terminated_early: z.boolean().exactOptional(),
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _shards: CommonShardStatisticsSchema,
      }),
    ),
  postIndexCreateId: oc
    .route({
      method: 'POST',
      path: '/{index}/_create/{id}',
      description:
        'Creates a new document in the index.\n\nReturns a 409 response when a document with a same ID already exists in the index.',
      successStatus: 201,
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  putIndexCreateId: oc
    .route({
      method: 'PUT',
      path: '/{index}/_create/{id}',
      description:
        'Creates a new document in the index.\n\nReturns a 409 response when a document with a same ID already exists in the index.',
      successStatus: 201,
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postIndexDeleteByQuery: oc
    .route({
      method: 'POST',
      path: '/{index}/_delete_by_query',
      description: 'Deletes documents matching the provided query.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        conflicts: CommonConflictsSchema.exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        search_timeout: CommonDurationSchema.exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Deprecated, use `max_docs` instead.' })
          .exactOptional(),
        slices: CommonSlicesSchema.exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.stringbool().exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        CommonBulkByScrollResponseBaseSchema,
        z.object({ task: CommonTaskIdSchema.exactOptional() }),
      ]),
    ),
  postIndexDoc: oc
    .route({
      method: 'POST',
      path: '/{index}/_doc',
      description: 'Creates or updates a document in an index.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        op_type: CommonOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getIndexDocId: oc
    .route({ method: 'GET', path: '/{index}/_doc/{id}', description: 'Returns a document.' })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CoreGetGetResultBaseSchema,
        z.object({ _source: CommonTDocumentSchema.exactOptional() }),
      ),
    ),
  postIndexDocId: oc
    .route({
      method: 'POST',
      path: '/{index}/_doc/{id}',
      description: 'Creates or updates a document in an index.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        op_type: CommonOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  putIndexDocId: oc
    .route({
      method: 'PUT',
      path: '/{index}/_doc/{id}',
      description: 'Creates or updates a document in an index.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        op_type: CommonOpTypeSchema.exactOptional(),
        pipeline: z.string().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  deleteIndexDocId: oc
    .route({
      method: 'DELETE',
      path: '/{index}/_doc/{id}',
      description: 'Removes a document from the index.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getIndexExplainId: oc
    .route({
      method: 'GET',
      path: '/{index}/_explain/{id}',
      description:
        "Returns information about why a specific document matches (or doesn't match) a query.",
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().default('_all').exactOptional(),
        lenient: z.stringbool().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _type: CommonTypeSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        _id: CommonIdSchema,
        matched: z.boolean(),
        explanation: CoreExplainExplanationSchema.exactOptional(),
        get: z
          .intersection(
            CommonInlineGetSchema,
            z.object({ _source: CommonTDocumentSchema.exactOptional() }),
          )
          .exactOptional(),
      }),
    ),
  postIndexExplainId: oc
    .route({
      method: 'POST',
      path: '/{index}/_explain/{id}',
      description:
        "Returns information about why a specific document matches (or doesn't match) a query.",
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().default('_all').exactOptional(),
        lenient: z.stringbool().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _type: CommonTypeSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        _id: CommonIdSchema,
        matched: z.boolean(),
        explanation: CoreExplainExplanationSchema.exactOptional(),
        get: z
          .intersection(
            CommonInlineGetSchema,
            z.object({ _source: CommonTDocumentSchema.exactOptional() }),
          )
          .exactOptional(),
      }),
    ),
  getIndexFieldCaps: oc
    .route({
      method: 'GET',
      path: '/{index}/_field_caps',
      description:
        'Returns the information about the capabilities of fields among multiple indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_unmapped: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: CommonIndicesSchema,
        fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    ),
  postIndexFieldCaps: oc
    .route({
      method: 'POST',
      path: '/{index}/_field_caps',
      description:
        'Returns the information about the capabilities of fields among multiple indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_unmapped: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        index_filter: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: CommonIndicesSchema,
        fields: z.record(z.string(), z.record(z.string(), CoreFieldCapsFieldCapabilitySchema)),
      }),
    ),
  getIndexFlush: oc
    .route({
      method: 'GET',
      path: '/{index}/_flush',
      description: 'Performs the flush operation on one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        force: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  postIndexFlush: oc
    .route({
      method: 'POST',
      path: '/{index}/_flush',
      description: 'Performs the flush operation on one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        force: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        wait_if_ongoing: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  postIndexForcemerge: oc
    .route({
      method: 'POST',
      path: '/{index}/_forcemerge',
      description: 'Performs the force merge operation on one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flush: z.stringbool().default(true).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        max_num_segments: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        only_expunge_deletes: z.stringbool().exactOptional(),
        primary_only: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Specify whether the operation should only perform on primary shards. Defaults to false.',
          })
          .exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonShardsOperationResponseBaseSchema,
        z.object({
          task: z
            .string()
            .meta({
              description:
                'Task contains a task id returned when `wait_for_completion=false`,\nyou can use the `task_id` to get the status of the task at _tasks/<task_id>.',
            })
            .exactOptional(),
        }),
      ),
    ),
  getIndexMapping: oc
    .route({
      method: 'GET',
      path: '/{index}/_mapping',
      description: 'Returns mappings for one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetMappingIndexMappingRecordSchema)),
  postIndexMapping: oc
    .route({
      method: 'POST',
      path: '/{index}/_mapping',
      description: 'Updates the index mappings.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        write_index_only: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        date_detection: z
          .boolean()
          .meta({ description: 'Controls whether dynamic date detection is enabled.' })
          .exactOptional(),
        dynamic: CommonMappingDynamicMappingSchema.exactOptional(),
        dynamic_date_formats: z
          .array(z.string())
          .meta({
            description:
              'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
          })
          .exactOptional(),
        dynamic_templates: z
          .xor([
            z.record(z.string(), CommonMappingDynamicTemplateSchema),
            z.array(z.record(z.string(), CommonMappingDynamicTemplateSchema)),
          ])
          .meta({ description: 'Specify dynamic templates for the mapping.' })
          .exactOptional(),
        _field_names: CommonMappingFieldNamesFieldSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
        numeric_detection: z
          .boolean()
          .meta({
            description: 'Automatically map strings into numeric data types for all fields.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), CommonMappingPropertySchema)
          .meta({
            description:
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          })
          .exactOptional(),
        _routing: CommonMappingRoutingFieldSchema.exactOptional(),
        _source: CommonMappingSourceFieldSchema.exactOptional(),
      }),
    )
    .output(CommonIndicesResponseBaseSchema),
  putIndexMapping: oc
    .route({ method: 'PUT', path: '/{index}/_mapping', description: 'Updates the index mappings.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        write_index_only: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        date_detection: z
          .boolean()
          .meta({ description: 'Controls whether dynamic date detection is enabled.' })
          .exactOptional(),
        dynamic: CommonMappingDynamicMappingSchema.exactOptional(),
        dynamic_date_formats: z
          .array(z.string())
          .meta({
            description:
              'If date detection is enabled then new string fields are checked\nagainst `dynamic_date_formats` and if the value matches then\na new date field is added instead of string.',
          })
          .exactOptional(),
        dynamic_templates: z
          .xor([
            z.record(z.string(), CommonMappingDynamicTemplateSchema),
            z.array(z.record(z.string(), CommonMappingDynamicTemplateSchema)),
          ])
          .meta({ description: 'Specify dynamic templates for the mapping.' })
          .exactOptional(),
        _field_names: CommonMappingFieldNamesFieldSchema.exactOptional(),
        _meta: CommonMetadataSchema.exactOptional(),
        numeric_detection: z
          .boolean()
          .meta({
            description: 'Automatically map strings into numeric data types for all fields.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), CommonMappingPropertySchema)
          .meta({
            description:
              'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
          })
          .exactOptional(),
        _routing: CommonMappingRoutingFieldSchema.exactOptional(),
        _source: CommonMappingSourceFieldSchema.exactOptional(),
      }),
    )
    .output(CommonIndicesResponseBaseSchema),
  getIndexMappingFieldFields: oc
    .route({
      method: 'GET',
      path: '/{index}/_mapping/field/{fields}',
      description: 'Returns mapping for one or more fields.',
    })
    .input(
      z.object({
        fields: CommonFieldsSchema,
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesGetFieldMappingTypeFieldMappingsSchema)),
  getIndexMget: oc
    .route({
      method: 'GET',
      path: '/{index}/_mget',
      description: 'Allows to get multiple documents in one request.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: CommonIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) })),
  postIndexMget: oc
    .route({
      method: 'POST',
      path: '/{index}/_mget',
      description: 'Allows to get multiple documents in one request.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMgetOperationSchema)
          .meta({
            description:
              'The documents you want to retrieve. Required if no index is specified in the request URI.',
          })
          .exactOptional(),
        ids: CommonIdsSchema.exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMgetResponseItemSchema) })),
  getIndexMsearch: oc
    .route({
      method: 'GET',
      path: '/{index}/_msearch',
      description: 'Allows to execute several search operations in one request.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema),
  postIndexMsearch: oc
    .route({
      method: 'POST',
      path: '/{index}/_msearch',
      description: 'Allows to execute several search operations in one request.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_partial_results: z.stringbool().default(true).exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema),
  getIndexMsearchTemplate: oc
    .route({
      method: 'GET',
      path: '/{index}/_msearch/template',
      description: 'Allows to execute several search template operations in one request.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema),
  postIndexMsearchTemplate: oc
    .route({
      method: 'POST',
      path: '/{index}/_msearch/template',
      description: 'Allows to execute several search template operations in one request.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        max_concurrent_searches: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CoreMsearchMultiSearchResultSchema),
  getIndexMtermvectors: oc
    .route({
      method: 'GET',
      path: '/{index}/_mtermvectors',
      description: 'Returns multiple termvectors in one request.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonIdSchema),
          )
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMtermvectorsOperationSchema)
          .meta({ description: 'Array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) })),
  postIndexMtermvectors: oc
    .route({
      method: 'POST',
      path: '/{index}/_mtermvectors',
      description: 'Returns multiple termvectors in one request.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommonIdSchema),
          )
          .exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        docs: z
          .array(CoreMtermvectorsOperationSchema)
          .meta({ description: 'Array of existing or artificial documents.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ docs: z.array(CoreMtermvectorsTermVectorsResultSchema) })),
  postIndexOpen: oc
    .route({ method: 'POST', path: '/{index}/_open', description: 'Opens an index.' })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.strictObject({ task: CommonTaskIdSchema.exactOptional() }),
        z.strictObject({ acknowledged: z.boolean(), shards_acknowledged: z.boolean() }),
      ]),
    ),
  getIndexRankEval: oc
    .route({
      method: 'GET',
      path: '/{index}/_rank_eval',
      description:
        'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        requests: z
          .array(CoreRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: CoreRankEvalRankEvalMetricSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        metric_score: z
          .number()
          .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
        details: z
          .record(z.string(), CoreRankEvalRankEvalMetricDetailSchema)
          .meta({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
        failures: z.any(),
      }),
    ),
  postIndexRankEval: oc
    .route({
      method: 'POST',
      path: '/{index}/_rank_eval',
      description:
        'Allows to evaluate the quality of ranked search results over a set of typical search queries.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        requests: z
          .array(CoreRankEvalRankEvalRequestItemSchema)
          .meta({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
        metric: CoreRankEvalRankEvalMetricSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        metric_score: z
          .number()
          .meta({ description: 'The overall evaluation quality calculated by the defined metric' }),
        details: z
          .record(z.string(), CoreRankEvalRankEvalMetricDetailSchema)
          .meta({
            description:
              'The details section contains one entry for every query in the original requests section, keyed by the search request id',
          }),
        failures: z.any(),
      }),
    ),
  getIndexRecovery: oc
    .route({
      method: 'GET',
      path: '/{index}/_recovery',
      description: 'Returns information about ongoing index shard recoveries.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        active_only: z.stringbool().default(false).exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesRecoveryRecoveryStatusSchema)),
  getIndexRefresh: oc
    .route({
      method: 'GET',
      path: '/{index}/_refresh',
      description: 'Performs the refresh operation in one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  postIndexRefresh: oc
    .route({
      method: 'POST',
      path: '/{index}/_refresh',
      description: 'Performs the refresh operation in one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  getIndexSearch: oc
    .route({
      method: 'GET',
      path: '/{index}/_search',
      description: 'Returns results matching a query.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_named_queries_score: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sort: CommonStringOrStringArraySchema.exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        verbose_pipeline: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aggregations: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        aggs: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        collapse: CoreSearchFieldCollapseSchema.exactOptional(),
        ext: z
          .any()
          .meta({
            description: 'Configuration of search extensions defined by OpenSearch plugins.',
          })
          .exactOptional(),
        highlight: CoreSearchHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.float32()))
          .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
          .exactOptional(),
        min_score: z
          .float32()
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
        rescore: z
          .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          })
          .exactOptional(),
        script_fields: z
          .record(z.string(), CommonScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: CommonSortResultsSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
        fields: z
          .array(CommonQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: CoreSearchSuggesterSchema.exactOptional(),
        pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
        derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema),
  postIndexSearch: oc
    .route({
      method: 'POST',
      path: '/{index}/_search',
      description: 'Returns results matching a query.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        allow_partial_search_results: z.stringbool().default(true).exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        batched_reduce_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(512)
          .exactOptional(),
        cancel_after_time_interval: CommonDurationSchema.exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        docvalue_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_named_queries_score: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Indicates whether `hit.matched_queries` should be rendered as a map that includes the name of the matched query associated with its score (true) or as an array containing the name of the matched queries (false)',
          })
          .exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_concurrent_shard_requests: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(5)
          .exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        pre_filter_shard_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z.string().exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        seq_no_primary_term: z.stringbool().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sort: CommonStringOrStringArraySchema.exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stored_fields: CommonFieldsSchema.exactOptional(),
        suggest_field: CommonFieldSchema.exactOptional(),
        suggest_mode: CommonSuggestModeSchema.exactOptional(),
        suggest_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        suggest_text: z.string().exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        track_scores: z.stringbool().exactOptional(),
        track_total_hits: CoreSearchTrackHitsSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        verbose_pipeline: z.stringbool().exactOptional(),
        version: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aggregations: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        aggs: z
          .record(z.string(), CommonAggregationsAggregationContainerSchema)
          .meta({
            description: 'Defines the aggregations that are run as part of the search request.',
          })
          .exactOptional(),
        collapse: CoreSearchFieldCollapseSchema.exactOptional(),
        ext: z
          .any()
          .meta({
            description: 'Configuration of search extensions defined by OpenSearch plugins.',
          })
          .exactOptional(),
        highlight: CoreSearchHighlightSchema.exactOptional(),
        indices_boost: z
          .array(z.record(z.string(), z.float32()))
          .meta({ description: 'Boosts the `_score` of documents from specified indexes.' })
          .exactOptional(),
        min_score: z
          .float32()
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
        rescore: z
          .xor([CoreSearchRescoreSchema, z.array(CoreSearchRescoreSchema)])
          .meta({
            description:
              'Can be used to improve precision by reordering just the top (for example 100 - 500) documents returned by the `query` and `post_filter` phases.',
          })
          .exactOptional(),
        script_fields: z
          .record(z.string(), CommonScriptFieldSchema)
          .meta({
            description: 'Retrieve a script evaluation (based on different fields) for each hit.',
          })
          .exactOptional(),
        search_after: CommonSortResultsSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
        fields: z
          .array(CommonQueryDslFieldAndFormatSchema)
          .meta({
            description:
              'Array of wildcard (`*`) patterns.\nThe request returns values for field names matching these patterns in the `hits.fields` property of the response.',
          })
          .exactOptional(),
        suggest: CoreSearchSuggesterSchema.exactOptional(),
        pit: CoreSearchPointInTimeReferenceSchema.exactOptional(),
        derived: z.record(z.string(), CommonDerivedFieldSchema).exactOptional(),
      }),
    )
    .output(CoreSearchSearchResponseSchema),
  getIndexSearchShards: oc
    .route({
      method: 'GET',
      path: '/{index}/_search_shards',
      description:
        'Returns information about the indexes and shards that a search request would be executed against.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CommonNodeAttributesSchema),
        shards: z.array(z.array(CommonNodeShardSchema)),
        indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    ),
  postIndexSearchShards: oc
    .route({
      method: 'POST',
      path: '/{index}/_search_shards',
      description:
        'Returns information about the indexes and shards that a search request would be executed against.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        nodes: z.record(z.string(), CommonNodeAttributesSchema),
        shards: z.array(z.array(CommonNodeShardSchema)),
        indices: z.record(z.string(), CoreSearchShardsShardStoreIndexSchema),
      }),
    ),
  postIndexSearchPointInTime: oc
    .route({
      method: 'POST',
      path: '/{index}/_search/point_in_time',
      description: 'Creates point in time context.',
    })
    .input(
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        allow_partial_pit_creation: z
          .stringbool()
          .meta({ description: 'Allow if point in time can be created with partial failures.' })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        keep_alive: CommonDurationSchema.exactOptional(),
        preference: z
          .string()
          .default('random')
          .meta({ description: 'Specify the node or shard the operation should be performed on.' })
          .exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        pit_id: z.string().exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
        creation_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    ),
  getIndexSearchTemplate: oc
    .route({
      method: 'GET',
      path: '/{index}/_search/template',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        id: CommonIdSchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(CoreSearchSearchResultSchema, z.object({ status: z.int32().exactOptional() })),
    ),
  postIndexSearchTemplate: oc
    .route({
      method: 'POST',
      path: '/{index}/_search/template',
      description: 'Allows to use the Mustache language to pre-render a search definition.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        ccs_minimize_roundtrips: z.stringbool().default(true).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_throttled: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        phase_took: z.stringbool().default(false).exactOptional(),
        preference: z.string().default('random').exactOptional(),
        profile: z.stringbool().exactOptional(),
        rest_total_hits_as_int: z.stringbool().default(false).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        search_pipeline: z
          .string()
          .meta({
            description: 'Customizable sequence of processing stages applied to search queries.',
          })
          .exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        typed_keys: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        id: CommonIdSchema.exactOptional(),
        params: z
          .any()
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(CoreSearchSearchResultSchema, z.object({ status: z.int32().exactOptional() })),
    ),
  getIndexSegments: oc
    .route({
      method: 'GET',
      path: '/{index}/_segments',
      description: 'Provides low-level information about segments in a Lucene index.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        indices: z.record(z.string(), IndicesSegmentsIndexSegmentSchema),
        _shards: CommonShardStatisticsSchema,
      }),
    ),
  getIndexSettings: oc
    .route({
      method: 'GET',
      path: '/{index}/_settings',
      description: 'Returns settings for one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonIndexStateSchema)),
  putIndexSettings: oc
    .route({
      method: 'PUT',
      path: '/{index}/_settings',
      description: 'Updates the index settings.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        preserve_existing: z.stringbool().default(false).exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        mode: z.string().exactOptional(),
        routing_path: CommonStringOrStringArraySchema.exactOptional(),
        soft_deletes: IndicesCommonSoftDeletesSchema.exactOptional(),
        'soft_deletes.retention_lease.period': CommonDurationSchema.exactOptional(),
        sort: IndicesCommonIndexSegmentSortSchema.exactOptional(),
        number_of_shards: CommonStringifiedIntegerSchema.exactOptional(),
        number_of_replicas: CommonStringifiedIntegerSchema.exactOptional(),
        number_of_routing_shards: CommonStringifiedIntegerSchema.exactOptional(),
        check_on_startup: IndicesCommonIndexCheckOnStartupSchema.exactOptional(),
        codec: z
          .string()
          .meta({ description: 'The compression type for stored data.' })
          .exactOptional(),
        routing_partition_size: CommonStringifiedIntegerSchema.exactOptional(),
        load_fixed_bitset_filters_eagerly: CommonStringifiedBooleanSchema.exactOptional(),
        hidden: CommonStringifiedBooleanSchema.exactOptional(),
        auto_expand_replicas: z
          .string()
          .meta({ description: 'The range of replicas to maintain.' })
          .exactOptional(),
        merge: IndicesCommonIndexSettingsMergeSchema.exactOptional(),
        'merge.scheduler.max_thread_count': CommonStringifiedIntegerSchema.exactOptional(),
        search: IndicesCommonIndexSettingsSearchSchema.exactOptional(),
        'search.idle.after': CommonDurationSchema.exactOptional(),
        refresh_interval: CommonDurationSchema.exactOptional(),
        max_result_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_inner_result_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_rescore_window: CommonStringifiedIntegerSchema.exactOptional(),
        max_docvalue_fields_search: CommonStringifiedIntegerSchema.exactOptional(),
        max_script_fields: CommonStringifiedIntegerSchema.exactOptional(),
        max_ngram_diff: CommonStringifiedIntegerSchema.exactOptional(),
        max_shingle_diff: CommonStringifiedIntegerSchema.exactOptional(),
        blocks: IndicesCommonIndexSettingBlocksSchema.exactOptional(),
        'blocks.read_only': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.read_only_allow_delete': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.read': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.write': CommonStringifiedBooleanSchema.exactOptional(),
        'blocks.metadata': CommonStringifiedBooleanSchema.exactOptional(),
        max_refresh_listeners: CommonStringifiedIntegerSchema.exactOptional(),
        analyze: IndicesCommonIndexSettingsAnalyzeSchema.exactOptional(),
        'analyze.max_token_count': CommonStringifiedIntegerSchema.exactOptional(),
        highlight: IndicesCommonIndexSettingsHighlightSchema.exactOptional(),
        'highlight.max_analyzed_offset': CommonStringifiedIntegerSchema.exactOptional(),
        max_terms_count: CommonStringifiedIntegerSchema.exactOptional(),
        max_regex_length: CommonStringifiedIntegerSchema.exactOptional(),
        routing: IndicesCommonIndexRoutingSchema.exactOptional(),
        gc_deletes: CommonDurationSchema.exactOptional(),
        default_pipeline: CommonPipelineNameSchema.exactOptional(),
        final_pipeline: CommonPipelineNameSchema.exactOptional(),
        lifecycle: IndicesCommonIndexSettingsLifecycleSchema.exactOptional(),
        'lifecycle.name': CommonNameSchema.exactOptional(),
        provided_name: CommonNameSchema.exactOptional(),
        creation_date: CommonStringifiedEpochTimeUnitMillisSchema.exactOptional(),
        creation_date_string: CommonDateTimeSchema.exactOptional(),
        uuid: CommonUuidSchema.exactOptional(),
        version: IndicesCommonIndexVersioningSchema.exactOptional(),
        verified_before_close: CommonStringifiedBooleanSchema.exactOptional(),
        format: CommonStringifiedIntegerSchema.exactOptional(),
        max_slices_per_scroll: CommonStringifiedIntegerSchema.exactOptional(),
        translog: IndicesCommonTranslogSchema.exactOptional(),
        'translog.durability': IndicesCommonTranslogDurabilitySchema.exactOptional(),
        'translog.flush_threshold_size': CommonHumanReadableByteCountSchema.exactOptional(),
        query_string: IndicesCommonIndexSettingsQueryStringSchema.exactOptional(),
        'query_string.lenient': CommonStringifiedBooleanSchema.exactOptional(),
        priority: CommonStringifiedIntegerSchema.exactOptional(),
        top_metrics_max_size: CommonStringifiedIntegerSchema.exactOptional(),
        analysis: IndicesCommonIndexSettingsAnalysisSchema.exactOptional(),
        settings: IndicesCommonIndexSettingsSchema.exactOptional(),
        queries: IndicesCommonIndexSettingsQueriesSchema.exactOptional(),
        similarity: IndicesCommonIndexSettingsSimilaritySchema.exactOptional(),
        mapping: IndicesCommonIndexSettingsMappingSchema.exactOptional(),
        indexing: IndicesCommonIndexSettingsIndexingSchema.exactOptional(),
        indexing_pressure: IndicesCommonIndexingPressureSchema.exactOptional(),
        store: IndicesCommonIndexSettingsStoreSchema.exactOptional(),
        knn: CommonStringifiedBooleanSchema.exactOptional(),
        'knn.algo_param.ef_search': CommonStringifiedIntegerSchema.exactOptional(),
        'composite_index.star_tree': IndicesCommonIndexSettingsStarTreeSchema.exactOptional(),
        ingestion_source: IndicesCommonIngestionSourceSchema.exactOptional(),
        'replication.type': IndicesCommonReplicationTypeSchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getIndexSettingsName: oc
    .route({
      method: 'GET',
      path: '/{index}/_settings/{name}',
      description: 'Returns settings for one or more indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        name: CommonNamesSchema,
        allow_no_indices: z.stringbool().exactOptional(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        flat_settings: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        include_defaults: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.record(z.string(), IndicesCommonIndexStateSchema)),
  getIndexShardStores: oc
    .route({
      method: 'GET',
      path: '/{index}/_shard_stores',
      description: 'Provides store information for shard copies of indexes.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        allow_no_indices: z.stringbool().default(false).exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.default('open').exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        status: z
          .union([
            IndicesShardStoresShardStoreStatusSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(IndicesShardStoresShardStoreStatusSchema),
            ),
          ])
          .default(['yellow', 'red'])
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({ indices: z.record(z.string(), IndicesShardStoresIndicesShardStoresSchema) }),
    ),
  postIndexShrinkTarget: oc
    .route({
      method: 'POST',
      path: '/{index}/_shrink/{target}',
      description: 'Allow to shrink an existing index into a new index with fewer primary shards.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'The key is the alias name.\nIndex alias names support date math.' })
          .exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    ),
  putIndexShrinkTarget: oc
    .route({
      method: 'PUT',
      path: '/{index}/_shrink/{target}',
      description: 'Allow to shrink an existing index into a new index with fewer primary shards.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'The key is the alias name.\nIndex alias names support date math.' })
          .exactOptional(),
        settings: z
          .any()
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    ),
  getIndexSourceId: oc
    .route({
      method: 'GET',
      path: '/{index}/_source/{id}',
      description: 'Returns the source of a document.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        preference: z.string().default('random').exactOptional(),
        realtime: z.stringbool().exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonTDocumentSchema),
  postIndexSplitTarget: oc
    .route({
      method: 'POST',
      path: '/{index}/_split/{target}',
      description:
        'Allows you to split an existing index into a new index with more primary shards.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.any())
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    ),
  putIndexSplitTarget: oc
    .route({
      method: 'PUT',
      path: '/{index}/_split/{target}',
      description:
        'Allows you to split an existing index into a new index with more primary shards.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        target: CommonIndexNameSchema,
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        copy_settings: z
          .stringbool()
          .default(false)
          .meta({ description: 'whether or not to copy settings from the source index.' })
          .exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        task_execution_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        aliases: z
          .record(z.string(), IndicesCommonAliasSchema)
          .meta({ description: 'Aliases for the resulting index.' })
          .exactOptional(),
        settings: z
          .record(z.string(), z.any())
          .meta({ description: 'Configuration options for the target index.' })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonAcknowledgedResponseBaseSchema,
        z.object({ shards_acknowledged: z.boolean(), index: CommonIndexNameSchema }),
      ),
    ),
  getIndexStats: oc
    .route({
      method: 'GET',
      path: '/{index}/_stats',
      description: 'Provides statistics on operations happening in an index.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        completion_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: CommonStringOrStringArraySchema.exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
      }),
    ),
  getIndexStatsMetric: oc
    .route({
      method: 'GET',
      path: '/{index}/_stats/{metric}',
      description: 'Provides statistics on operations happening in an index.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        metric: z.union([
          IndicesStatsMetricSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(IndicesStatsMetricSchema),
          ),
        ]),
        completion_fields: CommonFieldsSchema.exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        fielddata_fields: CommonFieldsSchema.exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        forbid_closed_indices: z.stringbool().default(true).exactOptional(),
        groups: CommonStringOrStringArraySchema.exactOptional(),
        include_segment_file_sizes: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        level: CommonLevelSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        _shards: CommonShardStatisticsSchema,
        _all: IndicesStatsAllIndicesStatsSchema,
        indices: z.record(z.string(), IndicesStatsIndicesStatsSchema).exactOptional(),
      }),
    ),
  getIndexTermvectors: oc
    .route({
      method: 'GET',
      path: '/{index}/_termvectors',
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: CoreTermvectorsFilterSchema.exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({ description: 'Overrides the default per-field analyzer.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: CommonIdSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        term_vectors: z.record(z.string(), CoreTermvectorsTermVectorSchema).exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _version: CommonVersionNumberSchema,
        _type: CommonTypeSchema.exactOptional(),
      }),
    ),
  postIndexTermvectors: oc
    .route({
      method: 'POST',
      path: '/{index}/_termvectors',
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: CoreTermvectorsFilterSchema.exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({ description: 'Overrides the default per-field analyzer.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: CommonIdSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        term_vectors: z.record(z.string(), CoreTermvectorsTermVectorSchema).exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _version: CommonVersionNumberSchema,
        _type: CommonTypeSchema.exactOptional(),
      }),
    ),
  getIndexTermvectorsId: oc
    .route({
      method: 'GET',
      path: '/{index}/_termvectors/{id}',
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: CoreTermvectorsFilterSchema.exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({ description: 'Overrides the default per-field analyzer.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: CommonIdSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        term_vectors: z.record(z.string(), CoreTermvectorsTermVectorSchema).exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _version: CommonVersionNumberSchema,
        _type: CommonTypeSchema.exactOptional(),
      }),
    ),
  postIndexTermvectorsId: oc
    .route({
      method: 'POST',
      path: '/{index}/_termvectors/{id}',
      description:
        'Returns information and statistics about terms in the fields of a particular document.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        field_statistics: z.stringbool().default(true).exactOptional(),
        fields: CommonFieldsSchema.exactOptional(),
        offsets: z.stringbool().default(true).exactOptional(),
        payloads: z.stringbool().default(true).exactOptional(),
        positions: z.stringbool().default(true).exactOptional(),
        preference: z.string().exactOptional(),
        realtime: z.stringbool().default(true).exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        term_statistics: z.stringbool().default(false).exactOptional(),
        version: CommonVersionNumberSchema.exactOptional(),
        version_type: CommonVersionTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        doc: z
          .object({})
          .meta({
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          })
          .exactOptional(),
        filter: CoreTermvectorsFilterSchema.exactOptional(),
        per_field_analyzer: z
          .record(z.string(), z.string())
          .meta({ description: 'Overrides the default per-field analyzer.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        found: z.boolean(),
        _id: CommonIdSchema.exactOptional(),
        _index: CommonIndexNameSchema,
        term_vectors: z.record(z.string(), CoreTermvectorsTermVectorSchema).exactOptional(),
        took: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        _version: CommonVersionNumberSchema,
        _type: CommonTypeSchema.exactOptional(),
      }),
    ),
  postIndexUpdateByQuery: oc
    .route({
      method: 'POST',
      path: '/{index}/_update_by_query',
      description:
        'Performs an update on every document in the index without changing the source,\nfor example to pick up a mapping change.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to exclude from the returned `_source` field.' })
          .exactOptional(),
        _source_includes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'List of fields to extract and return from the `_source` field.' })
          .exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        conflicts: CommonConflictsSchema.exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        max_docs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pipeline: z.string().exactOptional(),
        preference: z.string().default('random').exactOptional(),
        q: z
          .string()
          .meta({ description: 'Query in the Lucene query string syntax.' })
          .exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        request_cache: z.stringbool().exactOptional(),
        requests_per_second: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .default(0)
          .exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        scroll: CommonDurationSchema.exactOptional(),
        scroll_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        search_timeout: CommonDurationSchema.exactOptional(),
        search_type: CommonSearchTypeSchema.exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Deprecated, use `max_docs` instead.' })
          .exactOptional(),
        slices: CommonSlicesSchema.exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        stats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        terminate_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        version: z.stringbool().exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        wait_for_completion: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
        script: CommonScriptSchema.exactOptional(),
        slice: CommonSlicedScrollSchema.exactOptional(),
      }),
    )
    .output(
      z.xor([
        CommonBulkByScrollResponseBaseSchema,
        z.object({ task: CommonTaskIdSchema.exactOptional() }),
      ]),
    ),
  postIndexUpdateId: oc
    .route({
      method: 'POST',
      path: '/{index}/_update/{id}',
      description: 'Updates a document with a script or partial document.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        index: CommonIndexNameSchema,
        _source: CoreSearchSourceConfigParamSchema.exactOptional(),
        _source_excludes: CommonFieldsSchema.exactOptional(),
        _source_includes: CommonFieldsSchema.exactOptional(),
        if_primary_term: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        lang: z.string().default('painless').exactOptional(),
        refresh: CommonRefreshSchema.exactOptional(),
        require_alias: z.stringbool().default(false).exactOptional(),
        retry_on_conflict: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        routing: CommonStringOrStringArraySchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        wait_for_active_shards: CommonWaitForActiveShardsSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        detect_noop: z
          .boolean()
          .meta({
            description:
              'Set to `false` to disable setting `result` in the response\nto `noop` if no change to the document occurred.',
          })
          .exactOptional(),
        doc: z
          .object({})
          .meta({ description: 'A partial update to an existing document.' })
          .exactOptional(),
        doc_as_upsert: z
          .boolean()
          .meta({
            description: "Set to `true` to use the contents of 'doc' as the value of 'upsert'",
          })
          .exactOptional(),
        script: CommonScriptSchema.exactOptional(),
        scripted_upsert: z
          .boolean()
          .meta({
            description: 'Set to `true` to execute the script whether or not the document exists.',
          })
          .exactOptional(),
        upsert: z
          .object({})
          .meta({
            description:
              "If the document does not already exist, the contents of 'upsert' are inserted as a\nnew document. If the document exists, the 'script' is executed.",
          })
          .exactOptional(),
      }),
    )
    .output(CoreUpdateUpdateWriteResponseBaseSchema),
  getIndexUpgrade: oc
    .route({
      method: 'GET',
      path: '/{index}/_upgrade',
      description: 'The `_upgrade` API is no longer useful and will be removed.',
    })
    .input(
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IndicesCommonIndexGetUpgradeStatusSchema),
  postIndexUpgrade: oc
    .route({
      method: 'POST',
      path: '/{index}/_upgrade',
      description: 'The `_upgrade` API is no longer useful and will be removed.',
    })
    .input(
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        allow_no_indices: z
          .stringbool()
          .meta({
            description:
              'Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).',
          })
          .exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        ignore_unavailable: z
          .stringbool()
          .meta({
            description:
              'Whether specified concrete indexes should be ignored when unavailable (missing or closed).',
          })
          .exactOptional(),
        only_ancient_segments: z
          .stringbool()
          .meta({
            description:
              'If `true`, only ancient (an older Lucene major release) segments will be upgraded.',
          })
          .exactOptional(),
        wait_for_completion: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CommonShardsOperationResponseBaseSchema,
        z.object({
          upgraded_indices: z
            .record(z.string(), IndicesCommonUpgradeVersionStatusSchema)
            .exactOptional(),
        }),
      ),
    ),
  getIndexValidateQuery: oc
    .route({
      method: 'GET',
      path: '/{index}/_validate/query',
      description: 'Allows a user to validate a potentially expensive query without executing it.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        all_shards: z.stringbool().exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    ),
  postIndexValidateQuery: oc
    .route({
      method: 'POST',
      path: '/{index}/_validate/query',
      description: 'Allows a user to validate a potentially expensive query without executing it.',
    })
    .input(
      z.object({
        index: CommonIndicesSchema,
        all_shards: z.stringbool().exactOptional(),
        allow_no_indices: z.stringbool().exactOptional(),
        analyze_wildcard: z.stringbool().default(false).exactOptional(),
        analyzer: z.string().exactOptional(),
        default_operator: CommonQueryDslOperatorSchema.exactOptional(),
        df: z.string().exactOptional(),
        expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
        explain: z.stringbool().exactOptional(),
        ignore_unavailable: z.stringbool().exactOptional(),
        lenient: z.stringbool().exactOptional(),
        q: z.string().exactOptional(),
        rewrite: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        query: CommonQueryDslQueryContainerSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        explanations: z
          .array(IndicesValidateQueryIndicesValidationExplanationSchema)
          .exactOptional(),
        _shards: CommonShardStatisticsSchema.exactOptional(),
        valid: z.boolean(),
        error: z.string().exactOptional(),
      }),
    ),
  postIndexIngestionPause: oc
    .route({
      method: 'POST',
      path: '/{index}/ingestion/_pause',
      summary: 'Pause streaming ingestion for the given index.',
      description: 'Use this API to pause ingestion for a given index.',
      successDescription: 'Ingestion pause request acknowledged.',
    })
    .input(
      z.object({
        index: z.string(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IngestionCommonPauseIngestionResponseSchema),
  postIndexIngestionResume: oc
    .route({
      method: 'POST',
      path: '/{index}/ingestion/_resume',
      summary: 'Resume streaming ingestion for the given index.',
      description: 'Use this API to resume ingestion for the given index.',
      successDescription: 'Ingestion resume request acknowledged.',
    })
    .input(
      z.object({
        index: z.string(),
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        reset_settings: z
          .array(IngestionCommonResetSettingsSchema)
          .meta({
            description:
              'Reset settings to be applied before resuming ingestion on a shard. This is optional.',
          })
          .exactOptional(),
      }),
    )
    .output(IngestionCommonResumeIngestionResponseSchema),
  getIndexIngestionState: oc
    .route({
      method: 'GET',
      path: '/{index}/ingestion/_state',
      summary: 'Get the current ingestion state for a given index.',
      description: 'Use this API to retrieve the ingestion state for a given index.',
      successDescription: 'Ingestion state retrieved successfully.',
    })
    .input(
      z.object({
        index: z.string(),
        next_token: z.string().exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IngestionCommonGetIngestionStateResponseSchema),
  postOpendistroAsynchronousSearch: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_asynchronous_search',
      description: 'Performs an asynchronous search.',
      deprecated: true,
    })
    .input(
      z.object({
        index: z.string().exactOptional(),
        keep_alive: z.string().exactOptional(),
        keep_on_completion: z.stringbool().exactOptional(),
        wait_for_completion_timeout: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(AsynchronousSearchCommonResponseBodySchema),
  getOpendistroAsynchronousSearchStats: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_asynchronous_search/stats',
      description:
        'Monitors any asynchronous searches that are `running`, `completed`, or `persisted`.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(AsynchronousSearchCommonStatsResponseSchema),
  getOpendistroAsynchronousSearchId: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_asynchronous_search/{id}',
      description: 'Gets partial responses from an asynchronous search.',
      deprecated: true,
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(AsynchronousSearchCommonResponseBodySchema),
  deleteOpendistroAsynchronousSearchId: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_asynchronous_search/{id}',
      description: 'Deletes any responses from an asynchronous search.',
      deprecated: true,
    })
    .input(
      z.object({
        id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(z.object({ acknowledged: z.boolean().exactOptional() })),
  postOpendistroIsmAdd: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/add',
      description: 'Adds a policy to an index.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy_id: z.string().meta({ description: 'The ID of the policy to add.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postOpendistroIsmAddIndex: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/add/{index}',
      description: 'Adds a policy to an index.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy_id: z.string().meta({ description: 'The ID of the policy to add.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postOpendistroIsmChangePolicy: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/change_policy',
      description: 'Updates the managed index policy to a new policy.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(IsmCommonChangeResponseSchema),
  postOpendistroIsmChangePolicyIndex: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/change_policy/{index}',
      description: 'Updates the managed index policy to a new policy.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(IsmCommonChangeResponseSchema),
  getOpendistroIsmExplain: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_ism/explain',
      description: 'Retrieves the currently applied policy on the specified indexes.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema),
  postOpendistroIsmExplain: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/explain',
      description: 'Retrieves the currently applied policy on the specified indexes.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema),
  getOpendistroIsmExplainIndex: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_ism/explain/{index}',
      description: 'Retrieves the currently applied policy on the specified indexes.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema),
  postOpendistroIsmExplainIndex: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/explain/{index}',
      description: 'Retrieves the currently applied policy on the specified indexes.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonExplainIndexResponseSchema),
  getOpendistroIsmPolicies: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_ism/policies',
      description: 'Retrieves the policies.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonGetPoliciesResponseSchema),
  putOpendistroIsmPolicies: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_ism/policies',
      description: 'Creates or updates policies.',
      deprecated: true,
    })
    .input(
      z.object({
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        policyID: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy: IsmCommonPolicySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPutPolicyResponseSchema),
  getOpendistroIsmPoliciesPolicyId: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_ism/policies/{policy_id}',
      description: 'Retrieves a specific policy.',
      deprecated: true,
    })
    .input(
      z.object({
        policy_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPolicyWithMetadataSchema),
  putOpendistroIsmPoliciesPolicyId: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_ism/policies/{policy_id}',
      description: 'Creates or updates a policy.',
      deprecated: true,
    })
    .input(
      z.object({
        policy_id: z.string(),
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        policy: IsmCommonPolicySchema.exactOptional(),
      }),
    )
    .output(IsmCommonPutPolicyResponseSchema),
  deleteOpendistroIsmPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_ism/policies/{policy_id}',
      description: 'Deletes a policy.',
      deprecated: true,
    })
    .input(
      z.object({
        policy_id: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  postOpendistroIsmRemove: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/remove',
      description: 'Removes a policy from an index.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postOpendistroIsmRemoveIndex: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/remove/{index}',
      description: 'Removes a policy from an index.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postOpendistroIsmRetry: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/retry',
      description: 'Retries the failed action for an index.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        state: z.string().meta({ description: 'The state to retry.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  postOpendistroIsmRetryIndex: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ism/retry/{index}',
      description: 'Retries the failed action for an index.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        state: z.string().meta({ description: 'The state to retry.' }),
      }),
    )
    .output(IsmCommonChangeResponseSchema),
  getOpendistroKnnStatsStat: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_knn/stats/{stat}',
      description: 'Provides information about the current status of the k-NN plugin.',
      deprecated: true,
    })
    .input(
      z.object({
        stat: z.union([
          KnnCommonKnnStatNameSchema,
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(KnnCommonKnnStatNameSchema),
            )
            .meta({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
        ]),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonStatsSchema),
  getOpendistroKnnWarmupIndex: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_knn/warmup/{index}',
      description:
        'Preloads native library files into memory, reducing initial search latency for specified indexes.',
      deprecated: true,
    })
    .input(
      z.object({
        index: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
          }),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonShardsOperationResponseBaseSchema),
  getOpendistroKnnNodeIdStatsStat: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_knn/{node_id}/stats/{stat}',
      description: 'Provides information about the current status of the k-NN plugin.',
      deprecated: true,
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        stat: z.union([
          KnnCommonKnnStatNameSchema,
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(KnnCommonKnnStatNameSchema),
            )
            .meta({
              description:
                'A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.',
            }),
        ]),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(KnnCommonStatsSchema),
  postOpendistroPpl: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ppl',
      description: 'Executes a PPL query against OpenSearch indexes.',
      deprecated: true,
      successDescription: 'Returns query results and metadata.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SqlCommonQueryResponseSchema),
  postOpendistroPplExplain: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ppl/_explain',
      description: 'Returns the execution plan for a PPL query.',
      deprecated: true,
      successDescription: 'Returns the query execution plan.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SqlCommonExplainResponseSchema),
  getOpendistroPplStats: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_ppl/stats',
      description: 'Retrieves performance metrics for the PPL plugin.',
      deprecated: true,
      successDescription: 'Returns plugin performance metrics.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  postOpendistroPplStats: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_ppl/stats',
      description: 'Retrieves filtered performance metrics for the PPL plugin.',
      deprecated: true,
      successDescription: 'Returns filtered plugin performance metrics.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  postOpendistroRefreshSearchAnalyzersIndex: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_refresh_search_analyzers/{index}',
      description: 'Refreshes search analyzers in real time.',
      deprecated: true,
    })
    .input(
      z.object({
        index: CommonIndexNameSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(IsmCommonRefreshSearchAnalyzersResponseSchema),
  getOpendistroRollupJobsId: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_rollup/jobs/{id}',
      description: 'Retrieves an index rollup job configuration by ID.',
      deprecated: true,
      successDescription: 'Returns the requested rollup job configuration.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(RollupsCommonRollupEntitySchema),
  putOpendistroRollupJobsId: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_rollup/jobs/{id}',
      description: 'Creates or updates an index rollup job configuration.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Returns the created or updated rollup job configuration.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        if_primary_term: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        if_seq_no: CommonSequenceNumberSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(RollupsCommonRollupEntitySchema),
  deleteOpendistroRollupJobsId: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_rollup/jobs/{id}',
      description: 'Deletes an index rollup job configuration.',
      deprecated: true,
      successDescription: 'Confirms the successful deletion of the rollup job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonWriteResponseBaseSchema),
  getOpendistroRollupJobsIdExplain: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_rollup/jobs/{id}/_explain',
      description: 'Retrieves the execution status information for an index rollup job.',
      deprecated: true,
      successDescription: 'Returns any status information about the rollup job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(RollupsCommonExplainEntitiesSchema),
  postOpendistroRollupJobsIdStart: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_rollup/jobs/{id}/_start',
      description: 'Starts the execution of an index rollup job.',
      deprecated: true,
      successDescription: 'Confirms the successful start of the rollup job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  postOpendistroRollupJobsIdStop: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_rollup/jobs/{id}/_stop',
      description: 'Stops the execution of an index rollup job.',
      deprecated: true,
      successDescription: 'Confirms the successful stop of the rollup job.',
    })
    .input(
      z.object({
        id: CommonIdSchema,
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(CommonAcknowledgedResponseBaseSchema),
  getOpendistroSecurityApiAccount: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/account',
      description: 'Returns account information for the current user.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAccountDetailsSchema),
  putOpendistroSecurityApiAccount: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/account',
      description: 'Changes the password for the current user.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        current_password: z.string().meta({ description: 'The current password.' }),
        password: z.string().meta({ description: 'The new password to set.' }),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiActiongroupsActionGroup: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/actiongroups/{action_group}',
      description: 'Retrieves one action group.',
      deprecated: true,
    })
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonActionGroupsMapSchema),
  putOpendistroSecurityApiActiongroupsActionGroup: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/actiongroups/{action_group}',
      description: 'Creates or replaces the specified action group.',
      deprecated: true,
    })
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deleteOpendistroSecurityApiActiongroupsActionGroup: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_security/api/actiongroups/{action_group}',
      description: 'Deletes the specified action group.',
      deprecated: true,
    })
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchOpendistroSecurityApiActiongroupsActionGroup: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/actiongroups/{action_group}',
      description: 'Updates the individual attributes of an action group.',
      deprecated: true,
    })
    .input(
      z.object({
        action_group: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  putOpendistroSecurityApiAuditConfig: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/audit/config',
      description: 'Updates the audit configuration.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        compliance: SecurityCommonComplianceConfigSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        audit: SecurityCommonAuditLogsConfigSchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  postOpendistroSecurityApiAuthtoken: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/api/authtoken',
      description: 'Returns the authorization token for the current user.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiCache: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/cache',
      description: 'Not supported for the Cache API.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  postOpendistroSecurityApiCache: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/api/cache',
      description: 'Not supported for the Cache API.',
      deprecated: true,
      successStatus: 201,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  putOpendistroSecurityApiCache: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/cache',
      description: 'Not supported for the Cache API.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  deleteOpendistroSecurityApiCache: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_security/api/cache',
      description: "Flushes the Security plugin's user, authentication, and authorization cache.",
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiInternalusersUsername: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/internalusers/{username}',
      description: 'Retrieve information about the specified internal user.',
      deprecated: true,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema),
  putOpendistroSecurityApiInternalusersUsername: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/internalusers/{username}',
      description: 'Creates or replaces the specified user.',
      deprecated: true,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deleteOpendistroSecurityApiInternalusersUsername: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_security/api/internalusers/{username}',
      description: 'Deletes the specified internal user.',
      deprecated: true,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchOpendistroSecurityApiInternalusersUsername: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/internalusers/{username}',
      description: 'Updates individual attributes for an internal user.',
      deprecated: true,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  postOpendistroSecurityApiInternalusersUsernameAuthtoken: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/api/internalusers/{username}/authtoken',
      description: 'Generates an authorization token for the specified user.',
      deprecated: true,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  postOpendistroSecurityApiMigrate: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/api/migrate',
      description: 'Migrates the security configuration from v6 to v7.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiPermissionsinfo: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/permissionsinfo',
      description: 'Retrieves the evaluated REST API permissions for the currently logged in user.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonPermissionsInfoSchema),
  getOpendistroSecurityApiRolesRole: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/roles/{role}',
      description: 'Retrieves one role.',
      deprecated: true,
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonRolesMapSchema),
  putOpendistroSecurityApiRolesRole: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/roles/{role}',
      description: 'Creates or replaces the specified role.',
      deprecated: true,
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deleteOpendistroSecurityApiRolesRole: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_security/api/roles/{role}',
      description: 'Deletes the specified role.',
      deprecated: true,
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchOpendistroSecurityApiRolesRole: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/roles/{role}',
      description: 'Updates the individual attributes of a role.',
      deprecated: true,
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiRolesmappingRole: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/rolesmapping/{role}',
      description: 'Retrieves the specified role mapping.',
      deprecated: true,
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonRoleMappingsSchema),
  putOpendistroSecurityApiRolesmappingRole: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/rolesmapping/{role}',
      description: 'Creates or replaces the specified role mapping.',
      deprecated: true,
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deleteOpendistroSecurityApiRolesmappingRole: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_security/api/rolesmapping/{role}',
      description: 'Deletes the specified role mapping.',
      deprecated: true,
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchOpendistroSecurityApiRolesmappingRole: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/rolesmapping/{role}',
      description: 'Updates the individual attributes of a role mapping.',
      deprecated: true,
    })
    .input(
      z.object({
        role: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiSecurityconfig: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/securityconfig',
      description: 'Returns the current Security plugin configuration in a JSON format.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonSecurityConfigSchema),
  patchOpendistroSecurityApiSecurityconfig: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/securityconfig',
      description:
        'Updates the existing security configuration using the REST API. Requires super admin or REST API permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  putOpendistroSecurityApiSecurityconfigConfig: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/securityconfig/config',
      description:
        'Updates the settings for an existing security configuration. Requires super admin or REST API permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        dynamic: SecurityCommonDynamicOptionsSchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiSslCerts: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/ssl/certs',
      description: 'Retrieves the cluster security certificates.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonGetCertificatesSchema),
  putOpendistroSecurityApiSslTransportReloadcerts: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/ssl/transport/reloadcerts',
      description: 'Reloads the transport communication certificates.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  putOpendistroSecurityApiSslHttpReloadcerts: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/ssl/http/reloadcerts',
      description: 'Reloads the HTTP communication certificates.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiNodesdnClusterName: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/nodesdn/{cluster_name}',
      description:
        'Retrieves all node distinguished names. Requires super admin or REST API permissions.',
      deprecated: true,
      successDescription: 'Show `nodesDn` setting for given cluster.',
    })
    .input(
      z.object({
        cluster_name: z.string(),
        show_all: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDistinguishedNamesMapSchema),
  putOpendistroSecurityApiNodesdnClusterName: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/nodesdn/{cluster_name}',
      description:
        'Adds or updates the specified distinguished names in the cluster or node allowlist. Requires super admin or REST API permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        nodes_dn: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  deleteOpendistroSecurityApiNodesdnClusterName: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_security/api/nodesdn/{cluster_name}',
      description:
        'Deletes all distinguished names in the specified cluster or node allowlist. Requires super admin or REST API permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchOpendistroSecurityApiNodesdnClusterName: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/nodesdn/{cluster_name}',
      description:
        'Updates the distinguished cluster name for the specified cluster. Requires super admin or REST API permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        cluster_name: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiTenancyConfig: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/tenancy/config',
      description:
        'Retrieves the multi-tenancy configuration. Requires super admin or REST API permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonMultiTenancyConfigSchema),
  putOpendistroSecurityApiTenancyConfig: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/tenancy/config',
      description:
        'Creates or replaces the multi-tenancy configuration. Requires super admin or REST API permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        default_tenant: z.string().exactOptional(),
        private_tenant_enabled: z.boolean().exactOptional(),
        multitenancy_enabled: z.boolean().exactOptional(),
        sign_in_options: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SecurityCommonMultiTenancyConfigSchema),
  getOpendistroSecurityApiTenants: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/tenants',
      description: 'Retrieves all tenants.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantsMapSchema),
  patchOpendistroSecurityApiTenants: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/tenants',
      description: 'Adds, deletes, or modifies multiple tenants in a single request.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiTenantsTenant: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/tenants/{tenant}',
      description: 'Retrieves the specified tenant.',
      deprecated: true,
    })
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantsMapSchema),
  putOpendistroSecurityApiTenantsTenant: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/tenants/{tenant}',
      description: 'Creates or replaces the specified tenant.',
      deprecated: true,
    })
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        description: z.string().exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  deleteOpendistroSecurityApiTenantsTenant: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_security/api/tenants/{tenant}',
      description: 'Deletes the specified tenant.',
      deprecated: true,
    })
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  patchOpendistroSecurityApiTenantsTenant: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/tenants/{tenant}',
      description: 'Adds, deletes, or modifies a single tenant.',
      deprecated: true,
    })
    .input(
      z.object({
        tenant: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiUser: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/user',
      description: 'Retrieve all internal users. Legacy API.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema),
  getOpendistroSecurityApiUserUsername: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/user/{username}',
      description: 'Retrieve one user. Legacy API.',
      deprecated: true,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonUsersMapSchema),
  putOpendistroSecurityApiUserUsername: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/user/{username}',
      description: 'Creates or replaces the specified user. Legacy API.',
      deprecated: true,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SecurityCommonOkSchema),
  deleteOpendistroSecurityApiUserUsername: oc
    .route({
      method: 'DELETE',
      path: '/_opendistro/_security/api/user/{username}',
      description: 'Delete the specified user. Legacy API.',
      deprecated: true,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  postOpendistroSecurityApiUserUsernameAuthtoken: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/api/user/{username}/authtoken',
      description: 'Generates authorization token for the given user. Legacy API. Not Implemented.',
      deprecated: true,
      successStatus: 201,
    })
    .input(
      z.object({
        username: z.string(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getOpendistroSecurityApiValidate: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/validate',
      description:
        'Checks whether the v6 security configuration is valid and ready to be migrated to v7.',
      deprecated: true,
    })
    .input(
      z.object({
        accept_invalid: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonOkSchema),
  getOpendistroSecurityApiAllowlist: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/api/allowlist',
      description: 'Retrieves the current list of allowed APIs accessible to a normal user.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema),
  putOpendistroSecurityApiAllowlist: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_security/api/allowlist',
      description:
        'Creates or replaces APIs permitted for users on the allow list. Requires a super admin certificate or REST API permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        requests: z
          .record(z.string(), z.array(z.string()))
          .meta({ description: 'An object with APIs as key and array of HTTP methods as values.' })
          .exactOptional(),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema),
  patchOpendistroSecurityApiAllowlist: oc
    .route({
      method: 'PATCH',
      path: '/_opendistro/_security/api/allowlist',
      description: 'Updates the current list of APIs accessible for users on the allow list.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAllowListConfigSchema),
  getOpendistroSecurityAuthinfo: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/authinfo',
      description:
        'Returns or updates authentication information for the currently authenticated user.',
      deprecated: true,
    })
    .input(
      z.object({
        auth_type: z.string().exactOptional(),
        verbose: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAuthInfoSchema),
  postOpendistroSecurityAuthinfo: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/authinfo',
      description:
        'Returns or updates authentication information for the currently authenticated user.',
      deprecated: true,
    })
    .input(
      z.object({
        auth_type: z.string().exactOptional(),
        verbose: z.stringbool().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonAuthInfoSchema),
  getOpendistroSecurityHealth: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/health',
      description: 'Checks to see if the Security plugin is running.',
      deprecated: true,
    })
    .input(
      z.object({
        mode: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonHealthInfoSchema),
  postOpendistroSecurityHealth: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/health',
      description: 'Checks to see if the Security plugin is running.',
      deprecated: true,
    })
    .input(
      z.object({
        mode: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonHealthInfoSchema),
  getOpendistroSecurityKibanainfo: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/kibanainfo',
      description:
        'Retrieves the current values for dynamic security settings for OpenSearch Dashboards.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDashboardsInfoSchema),
  postOpendistroSecurityKibanainfo: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/kibanainfo',
      description:
        'Retrieves the current values for dynamic security settings for OpenSearch Dashboards.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonDashboardsInfoSchema),
  getOpendistroSecurityTenantinfo: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_security/tenantinfo',
      description:
        'Retrieves the names of current tenants. Requires super admin or `kibanaserver` permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantInfoSchema),
  postOpendistroSecurityTenantinfo: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_security/tenantinfo',
      description:
        'Retrieves the names of current tenants. Requires super admin or `kibanaserver` permissions.',
      deprecated: true,
    })
    .input(
      z.object({
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SecurityCommonTenantInfoSchema),
  postOpendistroSql: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_sql',
      description: 'Executes SQL or PPL queries against OpenSearch indexes.',
      deprecated: true,
      successDescription: 'Returns query results and metadata.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SqlCommonQueryResponseSchema),
  postOpendistroSqlExplain: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_sql/_explain',
      description: 'Returns the execution plan for a SQL or PPL query.',
      deprecated: true,
      successDescription: 'Returns the query execution plan.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    .output(SqlCommonExplainResponseSchema),
  postOpendistroSqlClose: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_sql/close',
      description: 'Closes an open cursor to free server-side resources.',
      deprecated: true,
      successDescription: 'Returns cursor closing status.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
        cursor: z.string().meta({ description: 'The cursor identifier to close.' }).exactOptional(),
      }),
    )
    .output(SqlCommonSqlCloseResponseSchema),
  putOpendistroSqlSettings: oc
    .route({
      method: 'PUT',
      path: '/_opendistro/_sql/settings',
      description: 'Updates SQL plugin settings in the OpenSearch cluster configuration.',
      deprecated: true,
      successDescription: 'Returns the updated SQL settings.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    )
    .output(SqlCommonSqlSettingsResponseSchema),
  getOpendistroSqlStats: oc
    .route({
      method: 'GET',
      path: '/_opendistro/_sql/stats',
      description: 'Retrieves performance metrics for the SQL plugin.',
      deprecated: true,
      successDescription: 'Returns plugin performance metrics.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  postOpendistroSqlStats: oc
    .route({
      method: 'POST',
      path: '/_opendistro/_sql/stats',
      description: 'Retrieves filtered performance metrics for the SQL plugin.',
      deprecated: true,
      successDescription: 'Returns filtered plugin performance metrics.',
    })
    .input(
      z.object({
        format: z.string().exactOptional(),
        sanitize: z.stringbool().default(true).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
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
    ),
  getClusterNodesHotthreads: oc
    .route({
      method: 'GET',
      path: '/_cluster/nodes/hotthreads',
      description: 'Returns information about hot threads on each node in the cluster.',
      deprecated: true,
    })
    .input(
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getClusterNodesNodeIdHotthreads: oc
    .route({
      method: 'GET',
      path: '/_cluster/nodes/{node_id}/hotthreads',
      description: 'Returns information about hot threads on each node in the cluster.',
      deprecated: true,
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getNodesNodeIdHotthreads: oc
    .route({
      method: 'GET',
      path: '/_nodes/{node_id}/hotthreads',
      description: 'Returns information about hot threads on each node in the cluster.',
      deprecated: true,
    })
    .input(
      z.object({
        node_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              "A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.",
          }),
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
  getNodesHotthreads: oc
    .route({
      method: 'GET',
      path: '/_nodes/hotthreads',
      description: 'Returns information about hot threads on each node in the cluster.',
      deprecated: true,
    })
    .input(
      z.object({
        ignore_idle_threads: z.stringbool().default(true).exactOptional(),
        interval: CommonDurationSchema.exactOptional(),
        snapshots: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        threads: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(3)
          .exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        type: NodesCommonSampleTypeSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: CommonStringOrStringArraySchema.exactOptional(),
      }),
    ),
}
