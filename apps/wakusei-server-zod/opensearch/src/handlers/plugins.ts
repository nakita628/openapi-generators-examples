import { os } from '@orpc/server'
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
  SqlCommonSqlSettingsResponseSchema,
  TransformsCommonExplainResponseSchema,
  TransformsCommonPreviewSchema,
  TransformsCommonTransformResponseSchema,
  TransformsCommonTransformSchema,
  TransformsCommonTransformsResponseSchema,
} from '../components'

export const postPluginsAsynchronousSearch = os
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
        .meta({ description: 'Configuration of search extensions defined by OpenSearch plugins.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsAsynchronousSearchId = os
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
  .output(AsynchronousSearchCommonResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsAsynchronousSearchId = os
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
  .output(z.object({ acknowledged: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsAsynchronousSearchStats = os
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
  .output(AsynchronousSearchCommonStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsFlowFrameworkWorkflow = os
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
  .output(z.object({ workflow_id: z.string().meta({ description: 'The ID of the workflow.' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsFlowFrameworkWorkflowSearch = os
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
  .output(FlowFrameworkCommonWorkflowSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsFlowFrameworkWorkflowSearch = os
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
  .output(FlowFrameworkCommonWorkflowSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsFlowFrameworkWorkflowSteps = os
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
  .output(FlowFrameworkCommonWorkflowStepsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsFlowFrameworkWorkflowWorkflowId = os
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
  .output(FlowFrameworkCommonFlowFrameworkGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsFlowFrameworkWorkflowWorkflowId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsFlowFrameworkWorkflowWorkflowId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsFlowFrameworkWorkflowWorkflowIdDeprovision = os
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
  .output(FlowFrameworkCommonWorkflowIDResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsFlowFrameworkWorkflowWorkflowIdProvision = os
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
  .output(FlowFrameworkCommonWorkflowIDResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsFlowFrameworkWorkflowWorkflowIdStatus = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsFlowFrameworkWorkflowStateSearch = os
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
  .output(FlowFrameworkCommonWorkflowSearchStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsFlowFrameworkWorkflowStateSearch = os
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
  .output(FlowFrameworkCommonWorkflowSearchStateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmAdd = os
  .route({ method: 'POST', path: '/_plugins/_ism/add', description: 'Adds a policy to an index.' })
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
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmAddIndex = os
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
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmChangePolicy = os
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
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmChangePolicyIndex = os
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
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsIsmExplain = os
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
  .output(IsmCommonExplainIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmExplain = os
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
  .output(IsmCommonExplainIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsIsmExplainIndex = os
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
  .output(IsmCommonExplainIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmExplainIndex = os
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
  .output(IsmCommonExplainIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsIsmPolicies = os
  .route({ method: 'GET', path: '/_plugins/_ism/policies', description: 'Retrieves the policies.' })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(IsmCommonGetPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsIsmPolicies = os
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
  .output(IsmCommonPutPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsIsmPoliciesPolicyId = os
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
  .output(IsmCommonPolicyWithMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsIsmPoliciesPolicyId = os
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
  .output(IsmCommonPutPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsIsmPoliciesPolicyId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmRemove = os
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
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmRemoveIndex = os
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
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmRetry = os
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
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsIsmRetryIndex = os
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
  .output(IsmCommonChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsKnnNodeIdStats = os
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
  .output(KnnCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsKnnNodeIdStatsStat = os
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
  .output(KnnCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsKnnModelsSearch = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsKnnModelsSearch = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(z.intersection(CoreSearchSearchResultJsonValueSchema, z.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsKnnModelsTrain = os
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
  .output(z.object({ model_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsKnnModelsModelId = os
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
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsKnnModelsModelId = os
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
  .output(KnnCommonDeletedModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsKnnModelsModelIdTrain = os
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
  .output(z.object({ model_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsKnnStats = os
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
  .output(KnnCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsKnnStatsStat = os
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
  .output(KnnCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsKnnWarmupIndex = os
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
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsLtrNodeIdStats = os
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
  .output(LtrCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsLtrNodeIdStatsStat = os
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
  .output(LtrCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsLtrStats = os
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
  .output(LtrCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsLtrStatsStat = os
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
  .output(LtrCommonStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlExecuteAlgorithmName = os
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
  .output(MlCommonExecuteAlgorithmResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlPredictAlgorithmNameModelId = os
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
  .output(MlCommonPredictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlTrainPredictAlgorithmName = os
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
  .output(MlCommonTrainPredictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlTrainAlgorithmName = os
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
  .output(MlCommonTrainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlNodeIdStats = os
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
  .output(MlCommonGetStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlNodeIdStatsStat = os
  .route({ method: 'GET', path: '/_plugins/_ml/{node_id}/stats/{stat}', description: 'Get stats.' })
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
  .output(MlCommonGetStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlAgentsRegister = os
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
  .output(z.object({ agent_id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlAgentsSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlAgentsSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlAgentsAgentId = os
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
  .output(MlCommonGetAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlAgentsAgentId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlAgentsAgentIdExecute = os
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
  .output(MlCommonPredictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlAgentsAgentIdExecuteStream = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlConnectorsCreate = os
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
  .output(z.object({ connector_id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlConnectorsSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlConnectorsSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlConnectorsConnectorId = os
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
  .output(MlCommonGetConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsMlConnectorsConnectorId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlConnectorsConnectorId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlControllersModelId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlControllersModelId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsMlControllersModelId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlControllersModelId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemory = os
  .route({ method: 'GET', path: '/_plugins/_ml/memory', description: 'Get all memories.' })
  .input(
    z.object({
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The maximum number of results to return. If there are fewer memories than the number set in `max_results`, the response returns only the number of memories that exist. Default is `10`.',
        })
        .exactOptional(),
      next_token: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemory = os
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
  .output(z.object({ memory_id: CommonNameSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemoryContainersCreate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryContainersSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemoryContainersSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryContainersMemoryContainerId = os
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
  .output(MlCommonGetMemoryContainerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsMlMemoryContainersMemoryContainerId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlMemoryContainersMemoryContainerId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemoryContainersMemoryContainerIdMemories = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeDeleteByQuery = os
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
  .output(MlCommonDeleteAgenticMemoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId = os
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
  .output(MlCommonGetAgenticMemoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlMemoryContainersMemoryContainerIdMemoriesTypeId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemoryContainersMemoryContainerIdMemoriesSessions = os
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
      summary: z.string().meta({ description: 'Session summary or description.' }).exactOptional(),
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
      status: z.string().meta({ description: 'Satus of the creation operation.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemorySearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemorySearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryMemoryId = os
  .route({ method: 'GET', path: '/_plugins/_ml/memory/{memory_id}', description: 'Get a memory.' })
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
  .output(MlCommonMemorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsMlMemoryMemoryId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlMemoryMemoryId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryMemoryIdSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemoryMemoryIdSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryMemoryIdMessages = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      next_token: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          description: 'The index of the next message after the last message in the returned list.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlMemoryMemoryIdMessages = os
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
  .output(z.object({ message_id: CommonNameSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryMessageMessageId = os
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
  .output(MlCommonMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsMlMemoryMessageMessageId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlMemoryMessageMessageIdTraces = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      next_token: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelGroupsRegister = os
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
      description: z.string().meta({ description: 'The model group description.' }).exactOptional(),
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
  .output(MlCommonModelGroupRegistrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlModelGroupsSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelGroupsSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlModelGroupsModelGroupId = os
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
  .output(MlCommonModelGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsMlModelGroupsModelGroupId = os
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
      description: z.string().meta({ description: 'The model group description.' }).exactOptional(),
      add_all_backend_roles: z
        .boolean()
        .meta({ description: 'Whether to include all backend roles.' })
        .exactOptional(),
      model_access_name: z.string().meta({ description: 'The model access name' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlModelGroupsModelGroupId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsRegister = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsRegisterMeta = os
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
  .output(z.object({ status: z.string(), model_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlModelsSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsUndeploy = os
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
  .output(MlCommonUndeployModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsUnload = os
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
  .output(MlCommonUnloadModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsUpload = os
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
  .output(z.object({ status: z.string(), task_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlModelsModelId = os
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
  .output(MlCommonModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsMlModelsModelId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlModelsModelId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsModelIdDeploy = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsModelIdLoad = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsModelIdPredict = os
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
  .output(MlCommonPredictModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsModelIdPredictStream = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsModelIdUndeploy = os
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
  .output(MlCommonUndeployModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsModelIdUnload = os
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
  .output(MlCommonUnloadModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsModelIdChunkChunkNumber = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsModelIdUploadChunkChunkNumber = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlModelsMeta = os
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
  .output(z.object({ status: z.string(), model_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlProfile = os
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
  .output(MlCommonGetProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlProfileModels = os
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
  .output(MlCommonGetProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlProfileModelsModelId = os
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
  .output(MlCommonGetProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlProfileTasks = os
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
  .output(MlCommonGetProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlProfileTasksTaskId = os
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
  .output(MlCommonGetProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlStats = os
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
  .output(MlCommonGetStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlStatsStat = os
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
  .output(MlCommonGetStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlTasksSearch = os
  .route({ method: 'GET', path: '/_plugins/_ml/tasks/_search', description: 'Searches for tasks.' })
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlTasksSearch = os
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
  .output(MlCommonSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlTasksTaskId = os
  .route({ method: 'GET', path: '/_plugins/_ml/tasks/{task_id}', description: 'Retrieves a task.' })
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
  .output(MlCommonTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsMlTasksTaskId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlTools = os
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
  .output(z.array(MlCommonToolSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsMlToolsExecuteToolName = os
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
  .output(MlCommonExecuteToolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsMlToolsToolName = os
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
  .output(MlCommonToolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNeuralNodeIdStats = os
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
  .output(NeuralCommonNeuralStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNeuralNodeIdStatsStat = os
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
  .output(NeuralCommonNeuralStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNeuralStats = os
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
  .output(NeuralCommonNeuralStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNeuralStatsStat = os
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
  .output(NeuralCommonNeuralStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNotificationsChannels = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNotificationsConfigs = os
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
  .output(NotificationsCommonGetConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsNotificationsConfigs = os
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
  .output(z.object({ config_id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsNotificationsConfigs = os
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
  .output(NotificationsCommonDeleteConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNotificationsConfigsConfigId = os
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
  .output(NotificationsCommonGetConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsNotificationsConfigsConfigId = os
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
  .output(z.object({ config_id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsNotificationsConfigsConfigId = os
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
  .output(NotificationsCommonDeleteConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNotificationsFeatureTestConfigId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsNotificationsFeatureTestConfigId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsNotificationsFeatures = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsObservabilityLocalStats = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsObservabilityObject = os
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
  .output(ObservabilityCommonObservabilityObjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsObservabilityObject = os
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
  .output(z.object({ objectId: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsObservabilityObject = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsObservabilityObjectObjectId = os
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
  .output(ObservabilityCommonObservabilityObjectListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsObservabilityObjectObjectId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsObservabilityObjectObjectId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPpl = os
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
  .output(SqlCommonQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPplExplain = os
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
  .output(SqlCommonExplainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsPplStats = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsPplStats = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsQueryDatasources = os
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
  .output(QueryCommonDataSourceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsQueryDatasources = os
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsQueryDatasources = os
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
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsQueryDatasourcesDatasourceName = os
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
  .output(QueryCommonDataSourceRetrieveSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsQueryDatasourcesDatasourceName = os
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
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsQuerySettings = os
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
  .output(SqlCommonSqlSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsRefreshSearchAnalyzersIndex = os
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
  .output(IsmCommonRefreshSearchAnalyzersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsReplicationAutofollow = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsReplicationAutofollow = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsReplicationIndexPause = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsReplicationIndexResume = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsReplicationIndexStart = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsReplicationIndexStatus = os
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
  .output(ReplicationCommonStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsReplicationIndexStop = os
  .route({
    method: 'POST',
    path: '/_plugins/_replication/{index}/_stop',
    description: 'Terminates the replication and converts the follower index to a standard index.',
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsReplicationIndexUpdate = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsReplicationAutofollowStats = os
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
  .output(ReplicationCommonAutoFollowStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsReplicationFollowerStats = os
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
  .output(ReplicationCommonFollowerStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsReplicationLeaderStats = os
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
  .output(ReplicationCommonLeaderStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsRollupJobsId = os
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
  .output(RollupsCommonRollupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsRollupJobsId = os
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
  .output(RollupsCommonRollupEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsRollupJobsId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsRollupJobsIdExplain = os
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
  .output(RollupsCommonExplainEntitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsRollupJobsIdStart = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsRollupJobsIdStop = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceNodeIdStats = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceNodeIdStatsStat = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceExperiments = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSearchRelevanceExperiments = os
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
  .output(SearchRelevanceCommonPutExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceExperimentsExperimentId = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSearchRelevanceExperimentsExperimentId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceExperimentsSchedule = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSearchRelevanceExperimentsSchedule = os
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
  .output(SearchRelevanceCommonPostScheduledExperimentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceExperimentsScheduleExperimentId = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSearchRelevanceExperimentsScheduleExperimentId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceJudgments = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSearchRelevanceJudgments = os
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
  .output(SearchRelevanceCommonPutJudgmentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceJudgmentsJudgmentId = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSearchRelevanceJudgmentsJudgmentId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceQuerySets = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSearchRelevanceQuerySets = os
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
  .output(SearchRelevanceCommonPostQuerySetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSearchRelevanceQuerySets = os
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
  .output(SearchRelevanceCommonPutQuerySetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceQuerySetsQuerySetId = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSearchRelevanceQuerySetsQuerySetId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceSearchConfigurations = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSearchRelevanceSearchConfigurations = os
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
  .output(SearchRelevanceCommonPutSearchConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceSearchConfigurationsSearchConfigurationId = os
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
  .output(CoreSearchSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSearchRelevanceSearchConfigurationsSearchConfigurationId = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceStats = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSearchRelevanceStatsStat = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityAnalyticsAlerts = os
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
  .output(SecurityAnalyticsAlertsGetAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityAnalyticsFindingsSearch = os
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
  .output(SecurityAnalyticsFindingsGetFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityAnalyticsFindingsCorrelate = os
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
  .output(SecurityAnalyticsFindingsSearchFindingCorrelationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiUpgradeCheck = os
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
  .output(SecurityCommonUpgradeCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityApiUpgradePerform = os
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
  .output(SecurityCommonUpgradePerformSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiAccount = os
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
  .output(SecurityCommonAccountDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiAccount = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiActiongroups = os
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
  .output(SecurityCommonActionGroupsMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiActiongroups = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiActiongroupsActionGroup = os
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
  .output(SecurityCommonActionGroupsMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiActiongroupsActionGroup = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSecurityApiActiongroupsActionGroup = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiActiongroupsActionGroup = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiAllowlist = os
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
  .output(SecurityCommonAllowListConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiAllowlist = os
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
  .output(SecurityCommonAllowListConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiAllowlist = os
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
  .output(SecurityCommonAllowListConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiAudit = os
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
  .output(SecurityCommonAuditConfigWithReadOnlySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiAudit = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiAuditConfig = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityApiAuthtoken = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiCache = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityApiCache = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiCache = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSecurityApiCache = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiCertificates = os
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
  .output(SecurityCommonGetCertificatesNewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiCertificatesNodeId = os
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
  .output(SecurityCommonGetCertificatesNewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityApiGenerateonbehalfoftoken = os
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
        .meta({ description: 'The name of the service when generating a token for that service.' })
        .exactOptional(),
      duration: z.string().meta({ description: 'A duration in seconds.' }).exactOptional(),
    }),
  )
  .output(SecurityCommonGenerateOBOTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiInternalusers = os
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
  .output(SecurityCommonUsersMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiInternalusers = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiInternalusersUsername = os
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
  .output(SecurityCommonUsersMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiInternalusersUsername = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSecurityApiInternalusersUsername = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiInternalusersUsername = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityApiInternalusersUsernameAuthtoken = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityApiMigrate = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiNodesdn = os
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
  .output(SecurityCommonDistinguishedNamesMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiNodesdn = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiNodesdnClusterName = os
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
  .output(SecurityCommonDistinguishedNamesMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiNodesdnClusterName = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSecurityApiNodesdnClusterName = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiNodesdnClusterName = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiPermissionsinfo = os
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
  .output(SecurityCommonPermissionsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiRoles = os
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
  .output(SecurityCommonRolesMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiRoles = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiRolesRole = os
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
  .output(SecurityCommonRolesMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiRolesRole = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSecurityApiRolesRole = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiRolesRole = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiRolesmapping = os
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
  .output(SecurityCommonRoleMappingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiRolesmapping = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiRolesmappingRole = os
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
  .output(SecurityCommonRoleMappingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiRolesmappingRole = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSecurityApiRolesmappingRole = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiRolesmappingRole = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiSecurityconfig = os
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
  .output(SecurityCommonSecurityConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiSecurityconfig = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiSecurityconfigConfig = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiSslCerts = os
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
  .output(SecurityCommonGetCertificatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiSslHttpReloadcerts = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiSslTransportReloadcerts = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiTenancyConfig = os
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
  .output(SecurityCommonMultiTenancyConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiTenancyConfig = os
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
  .output(SecurityCommonMultiTenancyConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiTenants = os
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
  .output(SecurityCommonTenantsMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiTenants = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiTenantsTenant = os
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
  .output(SecurityCommonTenantsMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiTenantsTenant = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSecurityApiTenantsTenant = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPluginsSecurityApiTenantsTenant = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiUser = os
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
  .output(SecurityCommonUsersMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiUserUsername = os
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
  .output(SecurityCommonUsersMapSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSecurityApiUserUsername = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSecurityApiUserUsername = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityApiUserUsernameAuthtoken = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityApiValidate = os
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
  .output(SecurityCommonOkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityAuthinfo = os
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
  .output(SecurityCommonAuthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityAuthinfo = os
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
  .output(SecurityCommonAuthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityDashboardsinfo = os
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
  .output(SecurityCommonDashboardsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityDashboardsinfo = os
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
  .output(SecurityCommonDashboardsInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityHealth = os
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
  .output(SecurityCommonHealthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityHealth = os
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
  .output(SecurityCommonHealthInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityTenantinfo = os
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
  .output(SecurityCommonTenantInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityTenantinfo = os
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
  .output(SecurityCommonTenantInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityWhoami = os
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
  .output(SecurityCommonWhoAmISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSecurityWhoami = os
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
  .output(SecurityCommonWhoAmISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSecurityWhoamiprotected = os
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
  .output(SecurityCommonWhoAmISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSmPolicies = os
  .route({
    method: 'GET',
    path: '/_plugins/_sm/policies',
    description:
      'Retrieves all snapshot management policies with optional pagination and filtering.',
    successDescription: 'The API successfully retrieved the list of snapshot management policies.',
  })
  .input(
    z.object({
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      queryString: z.string().exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  .output(SmCommonGetPoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSmPoliciesPolicyName = os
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
  .output(SmCommonPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSmPoliciesPolicyName = os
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
  .output(SmCommonPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsSmPoliciesPolicyName = os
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
  .output(SmCommonPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsSmPoliciesPolicyName = os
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
  .output(CommonWriteResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSmPoliciesPolicyNameExplain = os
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
  .output(SmCommonPolicyExplanationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSmPoliciesPolicyNameStart = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSmPoliciesPolicyNameStop = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSql = os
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
  .output(SqlCommonQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSqlExplain = os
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
  .output(SqlCommonExplainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSqlClose = os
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
  .output(SqlCommonSqlCloseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsSqlStats = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsSqlStats = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsTransform = os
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
  .output(TransformsCommonTransformsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsTransformPreview = os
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
  .output(TransformsCommonPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsTransformId = os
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
  .output(TransformsCommonTransformResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsTransformId = os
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
  .output(TransformsCommonTransformResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsTransformId = os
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
  .output(CoreBulkBulkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsTransformIdExplain = os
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
  .output(TransformsCommonExplainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsTransformIdStart = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsTransformIdStop = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsGeospatialUploadStats = os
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
  .output(GeospatialCommonGeoSpatialUploadStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsGeospatialGeojsonUpload = os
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
  .output(GeospatialCommonGeoSpatialGeojsonUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsGeospatialGeojsonUpload = os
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
  .output(GeospatialCommonGeoSpatialGeojsonUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsGeospatialIp2geoDatasource = os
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
  .output(GeospatialCommonGetDataSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPluginsGeospatialIp2geoDatasourceName = os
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
  .output(GeospatialCommonGetDataSourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsGeospatialIp2geoDatasourceName = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePluginsGeospatialIp2geoDatasourceName = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPluginsGeospatialIp2geoDatasourceNameSettings = os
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
  .output(CommonAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPluginsUbiInitialize = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
