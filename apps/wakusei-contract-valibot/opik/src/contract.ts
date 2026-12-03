import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AgentBlueprintPublicSchema,
  AgentConfigCreateWriteSchema,
  AgentConfigEnvUpdateSchema,
  AgentConfigRemoveValuesSchema,
  AgentInsightsIssuePageSchema,
  AgentInsightsIssueWithDetailsSchema,
  AgentInsightsJobSchema,
  AgentInsightsReportSchema,
  AlertPagePublicSchema,
  AlertPublicSchema,
  AlertTriggerWriteSchema,
  AlertWriteSchema,
  AnalyticsQueryResponseSchema,
  AnnotationQueueAnnotatorViewSchema,
  AnnotationQueueAutomationSchema,
  AnnotationQueueBatchWriteSchema,
  AnnotationQueueItemsPublicSchema,
  AnnotationQueuePagePublicSchema,
  AnnotationQueuePublicSchema,
  AnnotationQueueWriteSchema,
  AssertionResultBatchSchema,
  AttachmentPageSchema,
  AuthDetailsHolderSchema,
  AuthorizationServerMetadataSchema,
  AuthorizeContextSchema,
  AutomationRuleEvaluatorPagePublicSchema,
  AutomationRuleEvaluatorPublicSchema,
  AutomationRuleEvaluatorWriteSchema,
  BatchDeleteByProjectSchema,
  BatchDeleteSchema,
  BiInformationResponseSchema,
  BlueprintPageHistorySchema,
  BreakdownConfigPublicSchema,
  BridgeCommandBatchResponseSchema,
  BridgeCommandSchema,
  BridgeCommandSubmitResponseSchema,
  ChatCompletionRequestSchema,
  ChatCompletionResponseSchema,
  ClientRegistrationRequestSchema,
  ClientRegistrationResponseSchema,
  CommentSchema,
  CompleteMultipartUploadRequestSchema,
  ConsentRequestSchema,
  ConsentResponseSchema,
  CreateLocalRunnerJobRequestSchema,
  CreatePromptVersionDetailSchema,
  CreateSessionRequestSchema,
  CreateSessionResponseSchema,
  DashboardPagePublicSchema,
  DashboardPublicSchema,
  DashboardSavedQuerySchema,
  DashboardWriteSchema,
  DatasetExpansionResponseSchema,
  DatasetExperimentItemStreamRequestSchema,
  DatasetExportJobPublicSchema,
  DatasetIdentifierPublicSchema,
  DatasetIdentifierSchema,
  DatasetItemBatchUpdateSchema,
  DatasetItemBatchWriteSchema,
  DatasetItemPageCompareSchema,
  DatasetItemPagePublicSchema,
  DatasetItemPublicSchema,
  DatasetItemStreamRequestSchema,
  DatasetItemsDeleteSchema,
  DatasetPagePublicSchema,
  DatasetPublicSchema,
  DatasetVersionDiffSchema,
  DatasetVersionPagePublicSchema,
  DatasetVersionPublicSchema,
  DatasetWriteSchema,
  DeleteIdsHolderSchema,
  DeleteThreadFeedbackScoresSchema,
  DeleteTraceThreadsSchema,
  EnvironmentPagePublicSchema,
  EnvironmentPublicSchema,
  EnvironmentWriteSchema,
  ErrorInfoSchema,
  EvaluatorItemSchema,
  EvaluatorItemWriteSchema,
  ExecutionPolicySchema,
  ExecutionPolicyWriteSchema,
  ExistenceResponseSchema,
  ExperimentBatchUpdateSchema,
  ExperimentExecutionRequestSchema,
  ExperimentExecutionResponseSchema,
  ExperimentGroupAggregationsResponseSchema,
  ExperimentGroupResponseSchema,
  ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema,
  ExperimentItemPublicSchema,
  ExperimentItemStreamRequestSchema,
  ExperimentItemsBatchSchema,
  ExperimentItemsDeleteSchema,
  ExperimentPagePublicSchema,
  ExperimentPublicSchema,
  ExperimentScoreSchema,
  ExperimentStreamRequestPublicSchema,
  ExperimentWriteSchema,
  FeedbackCreateSchema,
  FeedbackDefinitionPagePublicSchema,
  FeedbackPublicSchema,
  FeedbackScoreBatchSchema,
  FeedbackScoreBatchThreadSchema,
  FeedbackScoreNamesPublicSchema,
  FeedbackScoreNamesSchema,
  GenerateReportResponseSchema,
  GuardrailBatchWriteSchema,
  GuardrailModelPageSchema,
  GuardrailModelSchema,
  GuardrailPolicyPagePublicSchema,
  GuardrailPolicyPublicSchema,
  GuardrailPolicyRuleWriteSchema,
  GuardrailPolicyWriteSchema,
  GuardrailTrainingRunPageSchema,
  GuardrailTrainingRunSchema,
  GuardrailsValidationRequestSchema,
  GuardrailsValidationResponseSchema,
  IdsHolderSchema,
  JsonListStringSchema,
  JsonNodePublicSchema,
  JsonNodeSchema,
  KpiCardResponseSchema,
  LocalRunnerHeartbeatResponseSchema,
  LocalRunnerJobPageSchema,
  LocalRunnerJobSchema,
  LocalRunnerLogEntrySchema,
  LocalRunnerPageSchema,
  LocalRunnerSchema,
  LockResponseSchema,
  LocksResponseSchema,
  LogPageSchema,
  ManualEvaluationRequestSchema,
  ManualEvaluationResponseSchema,
  ModelParamsSchema,
  OllamaConnectionTestResponseSchema,
  OllamaInstanceBaseUrlRequestSchema,
  OllamaModelSchema,
  OllieReportPageSchema,
  OnlineScoringStatusListSchema,
  OpenRouterRegionResponseSchema,
  OptimizationPagePublicSchema,
  OptimizationPublicSchema,
  OptimizationStudioLogSchema,
  OptimizationWriteSchema,
  PageColumnsSchema,
  ProjectDetailedSchema,
  ProjectMetricResponsePublicSchema,
  ProjectPagePublicSchema,
  ProjectPublicSchema,
  ProjectRetrieveDetailedSchema,
  ProjectStatsPublicSchema,
  ProjectStatsSummarySchema,
  ProjectTopicsSchema,
  ProjectWriteSchema,
  PromptDetailSchema,
  PromptPagePublicSchema,
  PromptVersionBatchUpdateSchema,
  PromptVersionCommitsRequestPublicSchema,
  PromptVersionDetailSchema,
  PromptVersionIdsRequestDetailSchema,
  PromptVersionLinkPublicSchema,
  PromptVersionPagePublicSchema,
  PromptVersionRetrieveDetailSchema,
  PromptWriteSchema,
  ProviderApiKeyPagePublicSchema,
  ProviderApiKeyPublicSchema,
  ProviderApiKeyWriteSchema,
  ProviderAuthCheckSchema,
  ProviderAuthConfigSchema,
  RecentActivityPagePublicSchema,
  ReportFailurePageSchema,
  ReportFailureSchema,
  ReportPreferenceSchema,
  RequestSchema,
  ResponseSchema,
  ResultSchema,
  RetentionRulePagePublicSchema,
  RetentionRulePublicSchema,
  RetentionRuleWriteSchema,
  ScopedAnalyticsQueryRequestSchema,
  ServiceTogglesConfigSchema,
  SpanBatchUpdateSchema,
  SpanBatchWriteSchema,
  SpanEnrichmentOptionsSchema,
  SpanFilterPublicSchema,
  SpanPagePublicSchema,
  SpanPublicSchema,
  SpanSearchStreamRequestPublicSchema,
  SpanWriteSchema,
  SpansCountResponseSchema,
  StartMultipartUploadRequestSchema,
  StartMultipartUploadResponseSchema,
  TokenResponseSchema,
  TokenUsageNamesSchema,
  TraceBatchUpdateSchema,
  TraceBatchWriteSchema,
  TraceCountResponseSchema,
  TraceEnrichmentOptionsSchema,
  TraceFilterPublicSchema,
  TracePagePublicSchema,
  TracePublicSchema,
  TraceSearchStreamRequestPublicSchema,
  TraceThreadBatchIdentifierSchema,
  TraceThreadBatchUpdateSchema,
  TraceThreadFilterPublicSchema,
  TraceThreadIdentifierSchema,
  TraceThreadPageSchema,
  TraceThreadSchema,
  TraceThreadSearchStreamRequestSchema,
  TraceWriteSchema,
  UsageByWorkspaceProjectUserResponseSchema,
  UsageProjectsRequestSchema,
  UsageProjectsResponseSchema,
  ValidatedTokenSchema,
  ValueEntrySchema,
  ViewCreateSchema,
  ViewInputSchema,
  ViewSchema,
  ViewVersionPageSchema,
  ViewVersionSchema,
  WebhookExamplesSchema,
  WebhookTestResultSchema,
  WebhookWriteSchema,
  WelcomeWizardSubmissionSchema,
  WelcomeWizardTrackingSchema,
  WorkspaceConfigurationSchema,
  WorkspaceMetricResponseSchema,
  WorkspaceMetricsSummaryRequestSchema,
  WorkspaceMetricsSummaryResponseSchema,
  WorkspaceNameHolderSchema,
  WorkspaceSpanMetricRequestSchema,
  WorkspaceTokenUsageNamesRequestSchema,
  WorkspaceUserPermissionsSchema,
} from './components'

export const contract = {
  getOauthAuthorize: oc
    .route({
      method: 'GET',
      path: '/oauth/authorize',
      tags: ['MCP OAuth'],
      summary: 'OAuth Authorization Endpoint',
      description:
        'OAuth 2.1 authorization endpoint (RFC 6749 §3.1). Validates the client and PKCE parameters, then redirects to the login or consent page',
    })
    .input(
      v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
        response_type: v.optional(v.string()),
        code_challenge: v.optional(v.string()),
        code_challenge_method: v.optional(v.string()),
        resource: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    ),
  postOauthAuthorize: oc
    .route({
      method: 'POST',
      path: '/oauth/authorize',
      tags: ['MCP OAuth'],
      summary: 'Submit Authorization Consent',
      description:
        "Submit the user's consent, issue an authorization code, and return the client redirect target",
      successDescription: 'Consent response with the client redirect target',
    })
    .input(ConsentRequestSchema)
    .output(ConsentResponseSchema),
  getOauthAuthorizeContext: oc
    .route({
      method: 'GET',
      path: '/oauth/authorize/context',
      tags: ['MCP OAuth'],
      summary: 'Get Authorization Consent Context',
      description:
        'Get the client details, eligible workspaces, and a CSRF token used to render the consent screen',
      successDescription: 'Authorization consent context',
    })
    .input(
      v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(AuthorizeContextSchema),
  getWellKnownOauthAuthorizationServer: oc
    .route({
      method: 'GET',
      path: '/.well-known/oauth-authorization-server',
      tags: ['MCP OAuth'],
      summary: 'Get OAuth Authorization Server Metadata',
      description: 'Get OAuth 2.1 Authorization Server Metadata (RFC 8414)',
      successDescription: 'Authorization Server Metadata',
    })
    .output(AuthorizationServerMetadataSchema),
  postOauthRegister: oc
    .route({
      method: 'POST',
      path: '/oauth/register',
      tags: ['MCP OAuth'],
      summary: 'OAuth Dynamic Client Registration Endpoint',
      description:
        'OAuth 2.0 Dynamic Client Registration (RFC 7591). Registers a public client for the MCP OAuth flow; throttled per source IP',
      successStatus: 201,
      successDescription: 'Registered client metadata',
    })
    .input(ClientRegistrationRequestSchema)
    .output(ClientRegistrationResponseSchema),
  postOauthRevoke: oc.route({
    method: 'POST',
    path: '/oauth/revoke',
    tags: ['MCP OAuth'],
    summary: 'OAuth Token Revocation Endpoint',
    description:
      'OAuth 2.0 token revocation endpoint (RFC 7009). Always returns 200, whether the token was revoked, never existed, or was invalid',
    successDescription: 'Revocation acknowledged',
  }),
  postOauthToken: oc
    .route({
      method: 'POST',
      path: '/oauth/token',
      tags: ['MCP OAuth'],
      summary: 'OAuth Token Endpoint',
      description:
        'OAuth 2.1 token endpoint (RFC 6749 §4.1.3, §6). Exchanges an authorization code with PKCE or a refresh token for an access/refresh token pair',
      successDescription: 'Token response',
    })
    .output(TokenResponseSchema),
  postOpikAuthOauth: oc
    .route({
      method: 'POST',
      path: '/opik/auth-oauth',
      tags: ['MCP OAuth'],
      summary: 'Validate OAuth Access Token',
      description: 'Introspects a bearer access token and returns the identity it resolves to',
      successDescription: 'Validated token identity',
    })
    .output(ValidatedTokenSchema),
  postV1InternalAgentInsightsEnrollment: oc
    .route({
      method: 'POST',
      path: '/v1/internal/agent-insights/enrollment',
      tags: ['Agent Insights enrollment'],
      summary: 'Enrol projects in the auto-first-run rollout',
      description:
        'Enrols the given projects, creating their job row if needed, or clears their enrolment. Idempotent.',
      successDescription: 'Enrollment result',
    })
    .input(RequestSchema)
    .output(ResponseSchema),
  postV1InternalAnalyticsQueriesProjectsProjectId: oc
    .route({
      method: 'POST',
      path: '/v1/internal/analytics-queries/projects/{projectId}',
      tags: ['System analytics queries'],
      summary: 'Execute Agent Insights free-form SQL',
      description:
        "Runs Ollie-generated read-only SQL bounded to the caller's workspace and the requested project. Returns 501 when the Agent Insights toggle is off.",
      successDescription: 'Query results',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        query: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
          ),
        ),
      }),
    )
    .output(AnalyticsQueryResponseSchema),
  postV1InternalAnalyticsQueries: oc
    .route({
      method: 'POST',
      path: '/v1/internal/analytics-queries',
      tags: ['System analytics queries'],
      summary: 'Execute free-form analytics SQL',
      description:
        "Runs read-only SQL bounded to the caller's workspace. Supply project_id to restrict traces, spans, feedback scores and trace threads to one project, or omit it to cover the whole workspace. Experiments, experiment items and dataset items always cover the whole workspace.",
      successDescription: 'Query results',
    })
    .input(ScopedAnalyticsQueryRequestSchema)
    .output(AnalyticsQueryResponseSchema),
  postV1InternalDashboardSavedQueries: oc
    .route({
      method: 'POST',
      path: '/v1/internal/dashboard-saved-queries',
      tags: ['Dashboard saved queries'],
      summary: 'Save a chart query',
      description:
        'Saves the query of an Ollie chart so a dashboard widget can reference it by id.',
      successStatus: 201,
    })
    .input(DashboardSavedQuerySchema)
    .output(DashboardSavedQuerySchema),
  getV1InternalDashboardSavedQueriesId: oc
    .route({
      method: 'GET',
      path: '/v1/internal/dashboard-saved-queries/{id}',
      tags: ['Dashboard saved queries'],
      summary: 'Get a chart query',
      description: 'Gets a dashboard saved query by id.',
      successDescription: 'Dashboard saved query',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DashboardSavedQuerySchema),
  postV1InternalTopicsProjectsProjectIdReset: oc
    .route({
      method: 'POST',
      path: '/v1/internal/topics/projects/{projectId}/reset',
      tags: ['Topics'],
      summary: "Forget a project's topic list",
      description:
        "Deletes the project's topics and clears the list on its topic_projects row, in one transaction, so its next discovery run, planned or by hand, builds a new list. The row's run and vectors backfill state stay. The workspace is opted in to topics at stage build or later, and the project has a topic_projects row and no run in flight.",
      successStatus: 204,
      successDescription: 'The list is forgotten',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        workspace_id: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
  postV1InternalTopicsReset: oc
    .route({
      method: 'POST',
      path: '/v1/internal/topics/reset',
      tags: ['Topics'],
      summary: "Forget a workspace's topic lists",
      description:
        'Resets, as the project reset does, every project of the workspace that has a saved list, topics.storage.deleteBatchSize projects per transaction. A project with a run in flight keeps its list and is listed in the answer. The workspace is opted in to topics at stage build or later.',
      successDescription:
        'The counts of lists reset and of projects skipped for a run in flight, with the skipped project ids',
    })
    .input(v.object({ workspace_id: v.pipe(v.string(), v.minCodePoints(1)) })),
  postV1InternalTopicsProjectsProjectIdRun: oc
    .route({
      method: 'POST',
      path: '/v1/internal/topics/projects/{projectId}/run',
      tags: ['Topics'],
      summary: "Run a project's topics now",
      description:
        "Queues the project's discovery run and returns its run id; any pod runs it. The run's outcome is on the project's topic_projects row while it is the project's latest run, and in the run's logs. The window ends at the start of the night date (UTC; default today, at most tomorrow, at least the vectors backfill window ago). The workspace is opted in to topics at stage build or later, the window holds topics.run.minVectors vectors of the project, and the project has no list and no run in flight. The project's vectors backfill must have drained: ignore_backfill=true builds it from the vectors it has so far. A failed discovery run's retry wait and topics.runs.maxInFlight do not apply.",
      successStatus: 202,
      successDescription: 'The run is queued',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        workspace_id: v.pipe(v.string(), v.minCodePoints(1)),
        night: v.optional(v.string()),
        ignore_backfill: v.optional(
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
    ),
  postV1InternalTopicsProjectsProjectIdNight: oc
    .route({
      method: 'POST',
      path: '/v1/internal/topics/projects/{projectId}/night',
      tags: ['Topics'],
      summary: "Run a project's nightly update now",
      description:
        "Queues the project's nightly update for the night date (UTC; default today, at most tomorrow, at least the vectors backfill window ago) and returns its run id; any pod runs it. Its window ends at the night's start. The run's outcome is on the project's topic_projects row while it is the project's latest run, and in the run's logs. The workspace is opted in to topics at stage nightly or later, the project has a list whose window ends before the night, its window holds topics.run.minVectors vectors, and it has no run in flight. topics.runs.maxInFlight and the night's budget do not apply, and the project's night fields are not written.",
      successStatus: 202,
      successDescription: 'The run is queued',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        workspace_id: v.pipe(v.string(), v.minCodePoints(1)),
        night: v.optional(v.string()),
      }),
    ),
  postV1InternalUsageProjects: oc
    .route({
      method: 'POST',
      path: '/v1/internal/usage/projects',
      tags: ['System usage'],
      summary: 'Find projects across workspaces by ids or name',
      description:
        'Find projects across the given workspaces, optionally narrowed by project ids or a case-insensitive name substring. Unknown or deleted projects are omitted.',
      successDescription: 'UsageProjectsResponse resource',
    })
    .input(UsageProjectsRequestSchema)
    .output(UsageProjectsResponseSchema),
  getV1InternalUsageBiDatasets: oc
    .route({
      method: 'GET',
      path: '/v1/internal/usage/bi-datasets',
      tags: ['System usage'],
      summary: 'Get datasets information for BI events',
      description: 'Get datasets information for BI events per user per workspace',
      successDescription: 'Datasets BiInformationResponse resource',
    })
    .output(BiInformationResponseSchema),
  getV1InternalUsageBiExperiments: oc
    .route({
      method: 'GET',
      path: '/v1/internal/usage/bi-experiments',
      tags: ['System usage'],
      summary: 'Get experiments information for BI events',
      description: 'Get experiments information for BI events per user per workspace',
      successDescription: 'Experiments BiInformationResponse resource',
    })
    .output(BiInformationResponseSchema),
  getV1InternalUsageBiSpans: oc
    .route({
      method: 'GET',
      path: '/v1/internal/usage/bi-spans',
      tags: ['System usage'],
      summary: 'Get spans information for BI events',
      description: 'Get spans information for BI events per user per workspace',
      successDescription: 'Spans BiInformationResponse resource',
    })
    .output(BiInformationResponseSchema),
  getV1InternalUsageWorkspaceSpanCountsBreakdown: oc
    .route({
      method: 'GET',
      path: '/v1/internal/usage/workspace-span-counts-breakdown',
      tags: ['System usage'],
      summary: 'Get spans count on previous day grouped by workspace, project and user',
      description: 'Get spans count on previous day grouped by workspace, project and user',
      successDescription: 'UsageByWorkspaceProjectUserResponse resource',
    })
    .output(UsageByWorkspaceProjectUserResponseSchema),
  getV1InternalUsageWorkspaceSpanCounts: oc
    .route({
      method: 'GET',
      path: '/v1/internal/usage/workspace-span-counts',
      tags: ['System usage'],
      summary: 'Get spans count on previous day for all available workspaces',
      description: 'Get spans count on previous day for all available workspaces',
      successDescription: 'SpanCountResponse resource',
    })
    .output(SpansCountResponseSchema),
  getV1InternalUsageBiTraces: oc
    .route({
      method: 'GET',
      path: '/v1/internal/usage/bi-traces',
      tags: ['System usage'],
      summary: 'Get traces information for BI events',
      description: 'Get traces information for BI events per user per workspace',
      successDescription: 'Traces BiInformationResponse resource',
    })
    .output(BiInformationResponseSchema),
  getV1InternalUsageWorkspaceTraceCounts: oc
    .route({
      method: 'GET',
      path: '/v1/internal/usage/workspace-trace-counts',
      tags: ['System usage'],
      summary: 'Get traces count on previous day for all available workspaces',
      description: 'Get traces count on previous day for all available workspaces',
      successDescription: 'TraceCountResponse resource',
    })
    .output(TraceCountResponseSchema),
  postV1PrivateAgentConfigsBlueprints: oc
    .route({
      method: 'POST',
      path: '/v1/private/agent-configs/blueprints',
      tags: ['Agent Configs'],
      summary: 'Create optimizer config with initial blueprint',
      description:
        'Creates a new optimizer config with initial blueprint. Fails if the project already has a config.',
      successStatus: 201,
    })
    .input(AgentConfigCreateWriteSchema),
  patchV1PrivateAgentConfigsBlueprints: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/agent-configs/blueprints',
      tags: ['Agent Configs'],
      summary: 'Add blueprint to existing config',
      description:
        'Adds a new blueprint to an existing optimizer config. Fails if the project has no config yet.',
      successStatus: 201,
    })
    .input(AgentConfigCreateWriteSchema),
  postV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskId: oc
    .route({
      method: 'POST',
      path: '/v1/private/agent-configs/blueprints/projects/{project_id}/masks/{mask_id}',
      tags: ['Agent Configs'],
      summary: 'Create blueprint from mask',
      description:
        "Creates a new blueprint by applying a mask's changes on top of the latest blueprint for the project.",
      successStatus: 201,
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mask_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateAgentConfigsBlueprintsEnvironments: oc
    .route({
      method: 'POST',
      path: '/v1/private/agent-configs/blueprints/environments',
      tags: ['Agent Configs'],
      summary: 'Create or update environments',
      description: 'Creates or updates environment-to-blueprint mappings',
      successStatus: 204,
      successDescription: 'Environments updated',
    })
    .input(AgentConfigEnvUpdateSchema),
  getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-configs/blueprints/environments/{env_name}/projects/{project_id}',
      tags: ['Agent Configs'],
      summary: 'Retrieve blueprint by environment',
      description: 'Retrieves the blueprint associated with a specific environment',
      successDescription: 'Blueprint retrieved',
    })
    .input(
      v.object({
        env_name: v.string(),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mask_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(AgentBlueprintPublicSchema),
  putV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: oc
    .route({
      method: 'PUT',
      path: '/v1/private/agent-configs/blueprints/environments/{env_name}/projects/{project_id}',
      tags: ['Agent Configs'],
      summary: 'Set environment by blueprint name',
      description: 'Sets an environment to point to a blueprint identified by name',
      successStatus: 204,
      successDescription: 'Environment updated',
    })
    .input(
      v.object({
        env_name: v.string(),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        blueprint_name: v.string(),
      }),
    ),
  deleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/agent-configs/blueprints/environments/{env_name}/projects/{project_id}',
      tags: ['Agent Configs'],
      summary: 'Delete environment',
      description: 'Soft-deletes an environment by setting its ended_at timestamp',
      successStatus: 204,
      successDescription: 'Environment deleted',
    })
    .input(
      v.object({
        env_name: v.string(),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1PrivateAgentConfigsBlueprintsBlueprintId: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-configs/blueprints/{blueprint_id}',
      tags: ['Agent Configs'],
      summary: 'Retrieve blueprint by ID',
      description: 'Retrieves a specific blueprint by its ID',
      successDescription: 'Blueprint retrieved',
    })
    .input(
      v.object({
        blueprint_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mask_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(AgentBlueprintPublicSchema),
  getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesName: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-configs/blueprints/projects/{project_id}/names/{name}',
      tags: ['Agent Configs'],
      summary: 'Retrieve blueprint by name',
      description: 'Retrieves a specific blueprint by its name within a project',
      successDescription: 'Blueprint retrieved',
    })
    .input(
      v.object({
        name: v.string(),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mask_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(AgentBlueprintPublicSchema),
  getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-configs/blueprints/history/projects/{project_id}',
      tags: ['Agent Configs'],
      summary: 'Get blueprint history',
      description: 'Retrieves paginated blueprint history for a project',
      successDescription: 'History retrieved',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(BlueprintPageHistorySchema),
  getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltas: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-configs/blueprints/{blueprint_id}/deltas',
      tags: ['Agent Configs'],
      summary: 'Retrieve delta by blueprint ID',
      description: 'Retrieves only the changes (delta) introduced in a specific blueprint',
      successDescription: 'Delta retrieved',
    })
    .input(
      v.object({
        blueprint_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AgentBlueprintPublicSchema),
  getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-configs/blueprints/latest/projects/{project_id}',
      tags: ['Agent Configs'],
      summary: 'Retrieve latest blueprint',
      description: 'Retrieves the latest blueprint for a project',
      successDescription: 'Blueprint retrieved',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mask_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(AgentBlueprintPublicSchema),
  postV1PrivateAgentConfigsBlueprintsRemoveKeys: oc
    .route({
      method: 'POST',
      path: '/v1/private/agent-configs/blueprints/remove-keys',
      tags: ['Agent Configs'],
      summary: 'Remove configuration parameters',
      description:
        'Removes configuration parameters by creating a new blueprint that closes the specified keys. Returns 204 if no changes were needed (idempotent).',
      successStatus: 201,
    })
    .input(AgentConfigRemoveValuesSchema),
  getV1PrivateAgentInsightsJobsProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-insights/jobs/{projectId}',
      tags: ['Agent Insights Jobs'],
      summary: 'Get Agent Insights job',
      description:
        'Returns the Agent Insights job for the (workspace, project), or 404 if none exists.',
      successDescription: 'Job',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AgentInsightsJobSchema),
  postV1PrivateAgentInsightsJobsProjectId: oc
    .route({
      method: 'POST',
      path: '/v1/private/agent-insights/jobs/{projectId}',
      tags: ['Agent Insights Jobs'],
      summary: 'Create Agent Insights job',
      description:
        'Creates the Agent Insights job for a project, disabled: the daily schedule stays off until the job is enabled with PATCH. 409 if one already exists.',
      successStatus: 201,
      successDescription: 'Job created',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AgentInsightsJobSchema),
  patchV1PrivateAgentInsightsJobsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/agent-insights/jobs/{projectId}',
      tags: ['Agent Insights Jobs'],
      summary: 'Update Agent Insights job',
      description:
        'Partially updates the Agent Insights job for a project (e.g. status; never deletes). Returns the updated job, or 404 if none exists.',
      successDescription: 'Job updated',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('New status for the job'),
        ),
      }),
    )
    .output(AgentInsightsJobSchema),
  postV1PrivateAgentInsightsJobsProjectIdTrigger: oc
    .route({
      method: 'POST',
      path: '/v1/private/agent-insights/jobs/{projectId}/trigger',
      tags: ['Agent Insights Jobs'],
      summary: 'Trigger Agent Insights job',
      description:
        'Triggers an immediate report run for an existing job (over the last 24h). Fire-and-forget; returns 202. 404 if none exists.',
      successStatus: 202,
      successDescription: 'Run accepted',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putV1PrivateAgentInsightsJobsProjectIdGuidance: oc
    .route({
      method: 'PUT',
      path: '/v1/private/agent-insights/jobs/{projectId}/guidance',
      tags: ['Agent Insights Jobs'],
      summary: 'Update Agent Insights project guidance',
      description:
        'Saves the project guidance sent to every Agent Insights run, creating the job (disabled) if the project has none. Empty or whitespace-only clears it. The guidance version is bumped only when the text changes. 404 while guidance is not enabled.',
      successDescription: 'Job with the saved guidance',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        guidance: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(5000)),
          v.description(
            'Project guidance for Agent Insights runs. Empty or whitespace-only clears it',
          ),
        ),
      }),
    )
    .output(AgentInsightsJobSchema),
  getV1PrivateAgentInsightsIssues: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-insights/issues',
      tags: ['Agent Insights'],
      summary: 'Find agent insights issues',
      description:
        'Returns a paginated list of issues that have at least one detail row within the requested time window, with metrics aggregated over the window',
      successDescription: 'Issues page',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['open', 'resolved', 'closed'])),
        severity: v.optional(v.picklist(['critical', 'high', 'medium', 'low'])),
        sorting: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(AgentInsightsIssuePageSchema),
  postV1PrivateAgentInsightsIssues: oc
    .route({
      method: 'POST',
      path: '/v1/private/agent-insights/issues',
      tags: ['Agent Insights'],
      summary: 'Store agent insights report results',
      description:
        'Upserts the detected issues and their per-day metrics for the given report day in a single transaction. Issue status is never modified by this endpoint.',
      successStatus: 204,
      successDescription: 'Report stored',
    })
    .input(AgentInsightsReportSchema),
  getV1PrivateAgentInsightsIssuesIssueId: oc
    .route({
      method: 'GET',
      path: '/v1/private/agent-insights/issues/{issue_id}',
      tags: ['Agent Insights'],
      summary: 'Get agent insights issue by id',
      description:
        'Returns the issue together with its per-day breakdown within the requested time window',
      successDescription: 'Issue with details',
    })
    .input(
      v.object({
        issue_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        from_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        to_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(AgentInsightsIssueWithDetailsSchema),
  patchV1PrivateAgentInsightsIssuesIssueId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/agent-insights/issues/{issue_id}',
      tags: ['Agent Insights'],
      summary: 'Update agent insights issue status',
      description:
        'Moves an issue through its lifecycle: open, resolved or closed. close_note is kept only with closed; any other status clears it',
      successStatus: 204,
      successDescription: 'Issue updated',
    })
    .input(
      v.object({
        issue_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.picklist(['open', 'resolved', 'closed']),
        close_note: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description(
              'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
            ),
          ),
        ),
      }),
    ),
  getV1PrivateAlerts: oc
    .route({
      method: 'GET',
      path: '/v1/private/alerts',
      tags: ['Alerts'],
      summary: 'Find alerts',
      description: 'Find alerts',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(AlertPagePublicSchema),
  postV1PrivateAlerts: oc
    .route({
      method: 'POST',
      path: '/v1/private/alerts',
      tags: ['Alerts'],
      summary: 'Create alert',
      description: 'Create alert',
      successStatus: 201,
    })
    .input(AlertWriteSchema),
  postV1PrivateAlertsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/alerts/delete',
      tags: ['Alerts'],
      summary: 'Delete alert batch',
      description: 'Delete multiple alerts by their IDs',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  getV1PrivateAlertsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/alerts/{id}',
      tags: ['Alerts'],
      summary: 'Get Alert by id',
      description: 'Get Alert by id',
      successDescription: 'Alert resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AlertPublicSchema),
  putV1PrivateAlertsId: oc
    .route({
      method: 'PUT',
      path: '/v1/private/alerts/{id}',
      tags: ['Alerts'],
      summary: 'Update alert',
      description: 'Update alert',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
        enabled: v.optional(v.boolean()),
        alert_type: v.optional(v.picklist(['general', 'slack', 'pagerduty'])),
        metadata: v.optional(v.record(v.string(), v.string())),
        custom_fields: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description(
                  "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
                ),
              ),
            ),
            v.description(
              "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
            ),
          ),
        ),
        webhook: WebhookWriteSchema,
        triggers: v.optional(v.array(AlertTriggerWriteSchema)),
        project_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
            ),
          ),
        ),
      }),
    ),
  getV1PrivateAlertsWebhooksExamples: oc
    .route({
      method: 'GET',
      path: '/v1/private/alerts/webhooks/examples',
      tags: ['Alerts'],
      summary: 'Get webhook payload examples',
      description:
        'Get webhook payload examples for all alert event types, optionally filtered by alert type',
      successDescription: 'Webhook examples',
    })
    .input(v.object({ alert_type: v.optional(v.picklist(['general', 'slack', 'pagerduty'])) }))
    .output(WebhookExamplesSchema),
  postV1PrivateAlertsWebhooksTests: oc
    .route({
      method: 'POST',
      path: '/v1/private/alerts/webhooks/tests',
      tags: ['Alerts'],
      summary: 'Test alert webhook',
      description: 'Test alert webhook',
      successDescription: 'Webhook test',
    })
    .input(AlertWriteSchema)
    .output(WebhookTestResultSchema),
  postV1PrivateAnalyticsQueries: oc
    .route({
      method: 'POST',
      path: '/v1/private/analytics-queries',
      tags: ['Analytics queries'],
      summary: 'Run free-form analytics SQL',
      description:
        "Runs read-only SQL bounded to the caller's workspace. Supply project_id to restrict traces, spans, feedback scores and trace threads to one project, or omit it to cover the whole workspace. Experiments, experiment items and dataset items always cover the whole workspace. Returns 501 when Custom Charts or its public endpoints are not enabled.",
      successDescription: 'Query results',
    })
    .input(ScopedAnalyticsQueryRequestSchema)
    .output(AnalyticsQueryResponseSchema),
  postV1PrivateAnnotationQueuesIdItemsAdd: oc
    .route({
      method: 'POST',
      path: '/v1/private/annotation-queues/{id}/items/add',
      tags: ['Annotation Queues'],
      summary: 'Add items to annotation queue',
      description: 'Add traces or threads to annotation queue',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(1000),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
  getV1PrivateAnnotationQueues: oc
    .route({
      method: 'GET',
      path: '/v1/private/annotation-queues',
      tags: ['Annotation Queues'],
      summary: 'Find annotation queues',
      description: 'Find annotation queues with filtering and sorting',
      successDescription: 'Annotation queues page',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter annotation queues by name (partial match, case insensitive)'),
          ),
        ),
        filters: v.optional(v.string()),
        sorting: v.optional(v.string()),
      }),
    )
    .output(AnnotationQueuePagePublicSchema),
  postV1PrivateAnnotationQueues: oc
    .route({
      method: 'POST',
      path: '/v1/private/annotation-queues',
      tags: ['Annotation Queues'],
      summary: 'Create annotation queue',
      description: 'Create annotation queue for human annotation workflows',
      successStatus: 201,
    })
    .input(AnnotationQueueWriteSchema),
  postV1PrivateAnnotationQueuesBatch: oc
    .route({
      method: 'POST',
      path: '/v1/private/annotation-queues/batch',
      tags: ['Annotation Queues'],
      summary: 'Create annotation queue batch',
      description: 'Create multiple annotation queues for human annotation workflows',
      successStatus: 204,
    })
    .input(AnnotationQueueBatchWriteSchema),
  postV1PrivateAnnotationQueuesDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/annotation-queues/delete',
      tags: ['Annotation Queues'],
      summary: 'Delete annotation queue batch',
      description: 'Delete multiple annotation queues by their IDs',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  getV1PrivateAnnotationQueuesId: oc
    .route({
      method: 'GET',
      path: '/v1/private/annotation-queues/{id}',
      tags: ['Annotation Queues'],
      summary: 'Get annotation queue by id',
      description: 'Get annotation queue by id',
      successDescription: 'Annotation queue resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AnnotationQueuePublicSchema),
  patchV1PrivateAnnotationQueuesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/annotation-queues/{id}',
      tags: ['Annotation Queues'],
      summary: 'Update annotation queue',
      description: 'Update annotation queue by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
        description: v.optional(v.string()),
        instructions: v.optional(v.string()),
        comments_enabled: v.optional(v.boolean()),
        feedback_definition_names: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        annotators_per_item: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        lock_timeout_seconds: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(3600),
          ),
        ),
        automation: v.optional(AnnotationQueueAutomationSchema),
        annotator_view: v.optional(AnnotationQueueAnnotatorViewSchema),
      }),
    ),
  getV1PrivateAnnotationQueuesQueueIdLocks: oc
    .route({
      method: 'GET',
      path: '/v1/private/annotation-queues/{queueId}/locks',
      tags: ['Annotation Queues'],
      summary: 'Get all active locks for an annotation queue',
      description: 'Returns lock status for all actively locked items in the queue',
      successDescription: 'Queue locks',
    })
    .input(
      v.object({
        queueId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LocksResponseSchema),
  putV1PrivateAnnotationQueuesQueueIdItemsItemIdLock: oc
    .route({
      method: 'PUT',
      path: '/v1/private/annotation-queues/{queueId}/items/{itemId}/lock',
      tags: ['Annotation Queues'],
      summary: 'Create or extend annotation queue item lock',
      description:
        'Claim an annotation queue item for the current user, or extend an existing lock',
      successDescription: 'Lock result',
    })
    .input(
      v.object({
        queueId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LockResponseSchema),
  postV1PrivateAnnotationQueuesIdItemsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/annotation-queues/{id}/items/delete',
      tags: ['Annotation Queues'],
      summary: 'Remove items from annotation queue',
      description: 'Remove items from annotation queue',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(1000),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
  postV1PrivateAnnotationQueuesIdItemsSearch: oc
    .route({
      method: 'POST',
      path: '/v1/private/annotation-queues/{id}/items/search',
      tags: ['Annotation Queues'],
      summary: 'Search annotation queue items',
      description:
        'Returns queue membership metadata — how each item got into the queue — for the given item ids. A lookup rather than a listing: the caller renders the items table from the traces or threads API with its own sort and filters, so it asks for exactly the ids it is displaying. Ids that are not in the queue are omitted.',
      successDescription: 'Annotation queue items',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(1000),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(AnnotationQueueItemsPublicSchema),
  putV1PrivateAssertionResults: oc
    .route({
      method: 'PUT',
      path: '/v1/private/assertion-results',
      tags: ['Assertion Results'],
      summary: 'Batch ingestion of assertion results',
      description: 'Batch ingestion of assertion results for traces or spans',
      successStatus: 204,
    })
    .input(AssertionResultBatchSchema),
  getV1PrivateAttachmentList: oc
    .route({
      method: 'GET',
      path: '/v1/private/attachment/list',
      tags: ['Attachments'],
      summary: 'Attachments list for entity',
      description: 'Attachments list for entity',
      successDescription: 'Attachment Resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        entity_type: v.picklist(['trace', 'span']),
        entity_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        path: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(AttachmentPageSchema),
  postV1PrivateAttachmentUploadComplete: oc
    .route({
      method: 'POST',
      path: '/v1/private/attachment/upload-complete',
      tags: ['Attachments'],
      summary: 'Complete multipart attachment upload',
      description: 'Complete multipart attachment upload',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(CompleteMultipartUploadRequestSchema),
  postV1PrivateAttachmentDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/attachment/delete',
      tags: ['Attachments'],
      summary: 'Delete attachments',
      description: 'Delete attachments',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(CompleteMultipartUploadRequestSchema),
  getV1PrivateAttachmentDownload: oc
    .route({
      method: 'GET',
      path: '/v1/private/attachment/download',
      tags: ['Attachments'],
      summary: 'Download attachment from MinIO',
      description: 'Download attachment from MinIO',
      successDescription: 'Attachment Resource',
    })
    .input(
      v.object({
        workspace_name: v.optional(v.string()),
        container_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        entity_type: v.picklist(['trace', 'span']),
        entity_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        file_name: v.pipe(v.string(), v.minCodePoints(1)),
        mime_type: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    ),
  postV1PrivateAttachmentUploadStart: oc
    .route({
      method: 'POST',
      path: '/v1/private/attachment/upload-start',
      tags: ['Attachments'],
      summary: 'Start multipart attachment upload',
      description: 'Start multipart attachment upload',
      successDescription: 'MultipartUploadResponse',
    })
    .input(StartMultipartUploadRequestSchema)
    .output(StartMultipartUploadResponseSchema),
  putV1PrivateAttachmentUpload: oc
    .route({
      method: 'PUT',
      path: '/v1/private/attachment/upload',
      tags: ['Attachments'],
      summary: 'Upload attachment to MinIO',
      description: 'Upload attachment to MinIO',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        file_name: v.string(),
        project_name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
              v.minCodePoints(0),
              v.maxCodePoints(150),
            ),
            v.description('If null, the default project is used'),
          ),
        ),
        mime_type: v.optional(v.string()),
        entity_type: v.picklist(['trace', 'span']),
        entity_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateAuth: oc
    .route({
      method: 'POST',
      path: '/v1/private/auth',
      tags: ['Check'],
      summary: 'Check user access to workspace',
      description: 'Check user access to workspace',
      successStatus: 204,
    })
    .input(AuthDetailsHolderSchema),
  getV1PrivateAuthWorkspace: oc
    .route({
      method: 'GET',
      path: '/v1/private/auth/workspace',
      tags: ['Check'],
      summary: "User's default workspace name",
      description: "User's default workspace name",
      successDescription: 'Authentication resource',
    })
    .output(WorkspaceNameHolderSchema),
  getV1PrivateAutomationsEvaluators: oc
    .route({
      method: 'GET',
      path: '/v1/private/automations/evaluators',
      tags: ['Automation rule evaluators'],
      summary: 'Find project Evaluators',
      description: 'Find project Evaluators',
      successDescription: 'Evaluators resource',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter automation rules with rule ID containing this value (partial match, like %id%)',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter automation rule evaluators by name (partial match, case insensitive)',
            ),
          ),
        ),
        filters: v.optional(v.string()),
        sorting: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(AutomationRuleEvaluatorPagePublicSchema),
  postV1PrivateAutomationsEvaluators: oc
    .route({
      method: 'POST',
      path: '/v1/private/automations/evaluators',
      tags: ['Automation rule evaluators'],
      summary: 'Create automation rule evaluator',
      description: 'Create automation rule evaluator',
      successStatus: 201,
    })
    .input(AutomationRuleEvaluatorWriteSchema),
  postV1PrivateAutomationsEvaluatorsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/automations/evaluators/delete',
      tags: ['Automation rule evaluators'],
      summary: 'Delete automation rule evaluators',
      description: 'Delete automation rule evaluators batch',
      successStatus: 204,
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(1000),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
  getV1PrivateAutomationsEvaluatorsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/automations/evaluators/{id}',
      tags: ['Automation rule evaluators'],
      summary: 'Get automation rule evaluator by id',
      description: 'Get automation rule by id',
      successDescription: 'Automation Rule resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(AutomationRuleEvaluatorPublicSchema),
  patchV1PrivateAutomationsEvaluatorsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/automations/evaluators/{id}',
      tags: ['Automation rule evaluators'],
      summary: 'Update Automation Rule Evaluator by id',
      description: 'Update Automation Rule Evaluator by id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
        sampling_rate: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(0),
              v.maxValue(1),
            ),
            v.description(
              'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
            ),
          ),
        ),
        enabled: v.optional(v.boolean()),
        trigger_scope: v.optional(v.picklist(['production', 'experiment', 'both'])),
        project_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Primary project ID (legacy field, maintained for backwards compatibility)',
            ),
          ),
        ),
        project_ids: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Multiple project IDs (new field for multi-project support)'),
                ),
              ),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Multiple project IDs (new field for multi-project support)'),
          ),
        ),
        type: v.optional(
          v.picklist([
            'llm_as_judge',
            'user_defined_metric_python',
            'trace_thread_llm_as_judge',
            'trace_thread_user_defined_metric_python',
            'span_llm_as_judge',
            'span_user_defined_metric_python',
          ]),
        ),
        action: v.picklist(['evaluator', 'annotation_queue_router']),
      }),
    ),
  getV1PrivateAutomationsEvaluatorsIdLogs: oc
    .route({
      method: 'GET',
      path: '/v1/private/automations/evaluators/{id}/logs',
      tags: ['Automation rule evaluators'],
      summary: 'Get automation rule evaluator logs by id',
      description: 'Get automation rule evaluator logs by id',
      successDescription: 'Automation rule evaluator logs resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1000',
            ),
            v.metadata({ default: 1000 }),
          ),
        ),
        trace_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Only the logs about this trace'),
          ),
        ),
      }),
    )
    .output(LogPageSchema),
  getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatuses: oc
    .route({
      method: 'GET',
      path: '/v1/private/automations/evaluators/traces/{trace_id}/scoring-statuses',
      tags: ['Automation rule evaluators'],
      summary: 'Get why rules have not scored a trace',
      description:
        'Get, per rule, why an experiment trace has no score from it yet: retrying, failed or skipped. A rule with no entry has scored the trace or not reported on it',
      successDescription: 'Online scoring statuses',
    })
    .input(
      v.object({
        trace_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OnlineScoringStatusListSchema),
  postV1PrivateChatCompletions: oc
    .route({
      method: 'POST',
      path: '/v1/private/chat/completions',
      tags: ['Chat Completions'],
      summary: 'Create chat completions',
      description: 'Create chat completions',
      successDescription: 'Chat completions response',
    })
    .input(ChatCompletionRequestSchema)
    .output(ChatCompletionResponseSchema),
  getV1PrivateDashboards: oc
    .route({
      method: 'GET',
      path: '/v1/private/dashboards',
      tags: ['Dashboards'],
      summary: 'Find dashboards',
      description: 'Find dashboards in a workspace',
      successDescription: 'Dashboard page',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter dashboards by name (partial match, case insensitive)'),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(DashboardPagePublicSchema),
  postV1PrivateDashboards: oc
    .route({
      method: 'POST',
      path: '/v1/private/dashboards',
      tags: ['Dashboards'],
      summary: 'Create dashboard',
      description: 'Create a new dashboard in a workspace',
      successStatus: 201,
    })
    .input(DashboardWriteSchema)
    .output(DashboardPublicSchema),
  getV1PrivateDashboardsDashboardId: oc
    .route({
      method: 'GET',
      path: '/v1/private/dashboards/{dashboardId}',
      tags: ['Dashboards'],
      summary: 'Get dashboard by id',
      description: 'Get dashboard by id',
      successDescription: 'Dashboard resource',
    })
    .input(
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DashboardPublicSchema),
  deleteV1PrivateDashboardsDashboardId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/dashboards/{dashboardId}',
      tags: ['Dashboards'],
      summary: 'Delete dashboard',
      description: 'Delete dashboard by id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV1PrivateDashboardsDashboardId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/dashboards/{dashboardId}',
      tags: ['Dashboards'],
      summary: 'Update dashboard',
      description:
        'Update dashboard by id. Partial updates are supported - only provided fields will be updated.',
      successDescription: 'Updated dashboard',
    })
    .input(
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
            v.minCodePoints(1),
            v.maxCodePoints(120),
          ),
        ),
        type: v.optional(v.picklist(['multi_project', 'experiments'])),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
        config: v.optional(JsonNodePublicSchema),
      }),
    )
    .output(DashboardPublicSchema),
  postV1PrivateDashboardsDeleteBatch: oc
    .route({
      method: 'POST',
      path: '/v1/private/dashboards/delete-batch',
      tags: ['Dashboards'],
      summary: 'Delete dashboards',
      description: 'Delete dashboards batch',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchDeleteSchema),
  postV1PrivateDashboardsDashboardIdWidgetsWidgetIdQuery: oc
    .route({
      method: 'POST',
      path: '/v1/private/dashboards/{dashboardId}/widgets/{widgetId}/query',
      tags: ['Dashboards'],
      summary: 'Run a saved widget query',
      description:
        'Runs the query saved on an Ollie chart widget of this dashboard over the given date range and returns its rows. The query is read from the saved widget; the request carries no SQL. Returns 501 when Ollie or Custom Charts is not enabled for the workspace.',
      successDescription: 'Query results',
    })
    .input(
      v.object({
        dashboardId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        widgetId: v.string(),
        interval_start: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
            ),
          ),
        ),
        interval_end: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
            ),
          ),
        ),
      }),
    )
    .output(AnalyticsQueryResponseSchema),
  postV1PrivateDatasetsIdItemsChanges: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/{id}/items/changes',
      tags: ['Datasets'],
      summary: 'Apply changes to dataset items',
      description:
        "Apply delta changes (add, edit, delete) to a dataset version with conflict detection.\n\nThis endpoint:\n- Creates a new version with the applied changes\n- Validates that baseVersion matches the latest version (unless override=true)\n- Returns 409 Conflict if baseVersion is stale and override is not set\n\nUse `override=true` query parameter to force version creation even with stale baseVersion.\n\nSet 'copy_from_dataset_id' and 'copy_from_version_id' together on the request body to read\ncarry-forward rows from the supplied (dataset, version) pair instead of the destination's\nprior version. When the fields are null, carry-forward rows are read from the destination's\nprior version.\n",
      successStatus: 201,
      successDescription: 'Version created successfully',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        override: v.optional(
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
    .output(DatasetVersionPublicSchema),
  patchV1PrivateDatasetsItemsBatch: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/datasets/items/batch',
      tags: ['Datasets'],
      summary: 'Batch update dataset items',
      description: 'Update multiple dataset items',
      successStatus: 204,
    })
    .input(DatasetItemBatchUpdateSchema),
  getV1PrivateDatasets: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets',
      tags: ['Datasets'],
      summary: 'Find datasets',
      description: 'Find datasets',
      successDescription: 'Dataset resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        with_experiments_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_optimizations_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        prompt_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter datasets by name (partial match, case insensitive)'),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(DatasetPagePublicSchema),
  postV1PrivateDatasets: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets',
      tags: ['Datasets'],
      summary: 'Create dataset',
      description: 'Create dataset',
      successStatus: 201,
    })
    .input(DatasetWriteSchema),
  putV1PrivateDatasetsItems: oc
    .route({
      method: 'PUT',
      path: '/v1/private/datasets/items',
      tags: ['Datasets'],
      summary: 'Create/update dataset items',
      description:
        "Create/update dataset items based on dataset item id.\nEach item's 'id' field is the stable identifier and upsert key.\nProvide it to update an existing item, or omit it to create a new one.\n\nSet 'copy_from_dataset_id' and 'copy_from_version_id' together to read carry-forward rows\nfrom the supplied (dataset, version) pair instead of the destination's prior version. When\nthe fields are null, carry-forward rows are read from the destination's prior version.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(DatasetItemBatchWriteSchema),
  postV1PrivateDatasetsItemsFromCsv: oc.route({
    method: 'POST',
    path: '/v1/private/datasets/items/from-csv',
    tags: ['Datasets'],
    summary: 'Create dataset items from CSV file',
    description:
      'Create dataset items from uploaded CSV file. CSV should have headers in the first row. Processing happens asynchronously in batches.',
    successStatus: 202,
    successDescription: 'Accepted - CSV processing started',
  }),
  postV1PrivateDatasetsItemsFromJson: oc.route({
    method: 'POST',
    path: '/v1/private/datasets/items/from-json',
    tags: ['Datasets'],
    summary: 'Create dataset items from JSON file',
    description:
      "Create dataset items from an uploaded JSON or JSONL file. JSON files must contain a top-level array of objects.\nJSONL files contain one JSON object per non-blank line; multi-line JSON objects are not supported.\nReserved keys (id, source, description, tags, evaluators, execution_policy) are extracted into the\ncorresponding DatasetItem fields; all remaining keys form the item's data map and preserve their JSON types.\nTo link dataset items to specific traces or spans use the dedicated /items/from-traces or /items/from-spans endpoints.\nProcessing happens asynchronously in batches. With dataset versioning enabled, a supplied id acts as an upsert key.",
    successStatus: 202,
    successDescription: 'Accepted - JSON processing started',
  }),
  postV1PrivateDatasetsDatasetIdItemsFromSpans: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/{dataset_id}/items/from-spans',
      tags: ['Datasets'],
      summary: 'Create dataset items from spans',
      description: 'Create dataset items from spans with enriched metadata',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        span_ids: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Set of span IDs to add to the dataset'),
              ),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Set of span IDs to add to the dataset'),
        ),
        enrichment_options: SpanEnrichmentOptionsSchema,
        evaluators: v.optional(
          v.pipe(
            v.array(EvaluatorItemSchema),
            v.description('Optional evaluators to apply to the created items'),
          ),
        ),
        execution_policy: v.optional(ExecutionPolicySchema),
        field_mappings: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description(
                  "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
                ),
              ),
            ),
            v.description(
              "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
            ),
          ),
        ),
      }),
    ),
  postV1PrivateDatasetsDatasetIdItemsFromTraces: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/{dataset_id}/items/from-traces',
      tags: ['Datasets'],
      summary: 'Create dataset items from traces',
      description: 'Create dataset items from traces with enriched metadata',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        trace_ids: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Set of trace IDs to add to the dataset'),
              ),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('Set of trace IDs to add to the dataset'),
        ),
        enrichment_options: TraceEnrichmentOptionsSchema,
        evaluators: v.optional(
          v.pipe(
            v.array(EvaluatorItemSchema),
            v.description('Optional evaluators to apply to the created items'),
          ),
        ),
        execution_policy: v.optional(ExecutionPolicySchema),
        field_mappings: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description(
                  "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
                ),
              ),
            ),
            v.description(
              "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
            ),
          ),
        ),
      }),
    ),
  getV1PrivateDatasetsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/{id}',
      tags: ['Datasets'],
      summary: 'Get dataset by id',
      description: 'Get dataset by id',
      successDescription: 'Dataset resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetPublicSchema),
  putV1PrivateDatasetsId: oc
    .route({
      method: 'PUT',
      path: '/v1/private/datasets/{id}',
      tags: ['Datasets'],
      summary: 'Update dataset by id',
      description: 'Update dataset by id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        description: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
            v.minCodePoints(0),
            v.maxCodePoints(255),
          ),
        ),
        visibility: v.optional(v.picklist(['private', 'public'])),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
  deleteV1PrivateDatasetsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/datasets/{id}',
      tags: ['Datasets'],
      summary: 'Delete dataset by id',
      description: 'Delete dataset by id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateDatasetsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/delete',
      tags: ['Datasets'],
      summary: 'Delete dataset by name',
      description: 'Delete dataset by name',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(DatasetIdentifierSchema),
  postV1PrivateDatasetsItemsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/items/delete',
      tags: ['Datasets'],
      summary: 'Delete dataset items',
      description:
        "Delete dataset items using one of two modes:\n1. **Delete by IDs**: Provide 'item_ids' to delete specific items by their IDs\n2. **Delete by filters**: Provide 'dataset_id' with optional 'filters' to delete items matching criteria\n\nWhen using filters, an empty 'filters' array will delete all items in the specified dataset.\n",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(DatasetItemsDeleteSchema),
  postV1PrivateDatasetsDeleteBatch: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/delete-batch',
      tags: ['Datasets'],
      summary: 'Delete datasets',
      description: 'Delete datasets batch',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchDeleteSchema),
  getV1PrivateDatasetsExportJobsJobIdDownload: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/export-jobs/{jobId}/download',
      tags: ['Datasets'],
      summary: 'Download dataset export file',
      description:
        'Downloads the exported CSV file for a completed export job. This endpoint proxies the file download to avoid exposing internal storage URLs.',
      successDescription: 'CSV file content',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateDatasetsIdExpansions: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/{id}/expansions',
      tags: ['Datasets'],
      summary: 'Expand dataset with synthetic samples',
      description: 'Generate synthetic dataset samples using LLM based on existing data patterns',
      successDescription: 'Generated synthetic samples',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        model: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The model to use for synthetic data generation'),
          v.metadata({ examples: ['gpt-4'] }),
        ),
        sample_count: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(200),
            ),
            v.description('Number of synthetic samples to generate'),
            v.metadata({ examples: [10] }),
          ),
        ),
        preserve_fields: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Fields to preserve patterns from original data'),
                v.metadata({ examples: ['["input","expected_output"]'] }),
              ),
            ),
            v.description('Fields to preserve patterns from original data'),
            v.metadata({ examples: [['input', 'expected_output']] }),
          ),
        ),
        variation_instructions: v.optional(
          v.pipe(
            v.string(),
            v.description('Additional instructions for data variation'),
            v.metadata({ examples: ['Create variations that test edge cases'] }),
          ),
        ),
        custom_prompt: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom prompt to use for generation instead of auto-generated one'),
          ),
        ),
        max_completion_tokens: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(100),
            ),
            v.description(
              'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
            ),
          ),
        ),
      }),
    )
    .output(DatasetExpansionResponseSchema),
  getV1PrivateDatasetsIdItemsExperimentsItems: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/{id}/items/experiments/items',
      tags: ['Datasets'],
      summary: 'Find dataset items with experiment items',
      description: 'Find dataset items with experiment items',
      successDescription: 'Dataset item resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.description(
              'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        experiment_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
            ),
          ),
        ),
        dataset_versions: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
            ),
          ),
        ),
        filters: v.optional(v.string()),
        sorting: v.optional(v.string()),
        search: v.optional(v.string()),
        truncate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Truncate image included in either input, output or metadata'),
          ),
        ),
      }),
    )
    .output(DatasetItemPageCompareSchema),
  postV1PrivateDatasetsRetrieve: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/retrieve',
      tags: ['Datasets'],
      summary: 'Get dataset by name',
      description: 'Get dataset by name',
      successDescription: 'Dataset resource',
    })
    .input(DatasetIdentifierPublicSchema)
    .output(DatasetPublicSchema),
  getV1PrivateDatasetsIdItemsExperimentsItemsStats: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/{id}/items/experiments/items/stats',
      tags: ['Datasets'],
      summary: 'Get experiment items stats for dataset',
      description: 'Get experiment items stats for dataset',
      successDescription: 'Experiment items stats resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        experiment_ids: v.string(),
        filters: v.optional(v.string()),
      }),
    )
    .output(ProjectStatsPublicSchema),
  getV1PrivateDatasetsExportJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/export-jobs/{jobId}',
      tags: ['Datasets'],
      summary: 'Get dataset export job status',
      description: 'Retrieves the current status of a dataset export job',
      successDescription: 'Export job details',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetExportJobPublicSchema),
  getV1PrivateDatasetsExportJobs: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/export-jobs',
      tags: ['Datasets'],
      summary: 'Get all dataset export jobs',
      description:
        'Retrieves all export jobs for the workspace. This is used to restore the export panel state after page refresh.',
      successDescription: 'List of export jobs',
    })
    .output(v.array(DatasetExportJobPublicSchema)),
  getV1PrivateDatasetsItemsItemId: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/items/{itemId}',
      tags: ['Datasets'],
      summary: 'Get dataset item by id',
      description: 'Get dataset item by id',
      successDescription: 'Dataset item resource',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetItemPublicSchema),
  patchV1PrivateDatasetsItemsItemId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/datasets/items/{itemId}',
      tags: ['Datasets'],
      summary: 'Partially update dataset item by id',
      description: 'Partially update dataset item by id. Only provided fields will be updated.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
            ),
          ),
        ),
        trace_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        span_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        source: v.picklist(['manual', 'trace', 'span', 'sdk']),
        data: JsonNodeSchema,
        description: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        evaluators: v.optional(v.array(EvaluatorItemWriteSchema)),
        execution_policy: v.optional(ExecutionPolicyWriteSchema),
      }),
    ),
  getV1PrivateDatasetsIdItems: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/{id}/items',
      tags: ['Datasets'],
      summary: 'Get dataset items',
      description: 'Get dataset items',
      successDescription: 'Dataset items resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description('Version hash or tag to fetch specific dataset version'),
          ),
        ),
        filters: v.optional(v.string()),
        truncate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Truncate image included in either input, output or metadata'),
          ),
        ),
      }),
    )
    .output(DatasetItemPagePublicSchema),
  getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumns: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/{id}/items/experiments/items/output/columns',
      tags: ['Datasets'],
      summary: 'Get dataset items output columns',
      description: 'Get dataset items output columns',
      successDescription: 'Dataset item output columns',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        experiment_ids: v.optional(v.string()),
      }),
    )
    .output(PageColumnsSchema),
  putV1PrivateDatasetsExportJobsJobIdMarkViewed: oc
    .route({
      method: 'PUT',
      path: '/v1/private/datasets/export-jobs/{jobId}/mark-viewed',
      tags: ['Datasets'],
      summary: 'Mark dataset export job as viewed',
      description:
        "Marks a dataset export job as viewed by setting the viewed_at timestamp. This is used to track that a user has seen a failed job's error message. This operation is idempotent.",
      successStatus: 204,
      successDescription: 'Job marked as viewed',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateDatasetsIdExport: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/{id}/export',
      tags: ['Datasets'],
      summary: 'Start dataset CSV export',
      description:
        'Initiates an asynchronous CSV export job for the dataset. Returns immediately with job details for polling.',
      successDescription: 'Existing export job in progress',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetExportJobPublicSchema),
  postV1PrivateDatasetsItemsExperimentsItemsStream: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/items/experiments/items/stream',
      tags: ['Datasets'],
      summary: "Stream a dataset's experiment items",
      description:
        'Stream the experiment items of every regular experiment on a dataset, one experiment item per line.\nOptimizer trial, mini-batch and mutation experiments are excluded.\n\nRows are ordered by experiment, then dataset item. To read the next page, send the id of the last row\nreceived as last_retrieved_id; a page with fewer rows than the limit is the last one. Optionally also\nsend its experiment_id as last_retrieved_experiment_id: it is only used if that row was deleted, to\nresume from the start of its experiment instead of from the start of the stream.',
      successDescription: 'Experiment items stream or error during process',
    })
    .input(DatasetExperimentItemStreamRequestSchema),
  postV1PrivateDatasetsItemsStream: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/items/stream',
      tags: ['Datasets'],
      summary: 'Stream dataset items',
      description: 'Stream dataset items',
      successDescription: 'Dataset items stream or error during process',
    })
    .input(DatasetItemStreamRequestSchema),
  getV1PrivateDatasetsIdVersionsDiff: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/{id}/versions/diff',
      tags: ['Datasets'],
      summary: 'Compare latest version with draft',
      description:
        'Compare the latest committed dataset version with the current draft state. This endpoint provides insights into changes made since the last version was committed. The comparison calculates additions, modifications, deletions, and unchanged items between the latest version snapshot and current draft.',
      successDescription: 'Diff computed successfully',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetVersionDiffSchema),
  postV1PrivateDatasetsIdVersionsHashVersionHashTags: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/{id}/versions/hash/{versionHash}/tags',
      tags: ['Datasets'],
      summary: 'Create version tag',
      description:
        "Add a tag to a specific dataset version for easy reference (e.g., 'baseline', 'v1.0', 'production')",
      successStatus: 204,
      successDescription: 'Tag created successfully',
    })
    .input(
      v.object({
        versionHash: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tag: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
      }),
    ),
  deleteV1PrivateDatasetsIdVersionsVersionHashTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/datasets/{id}/versions/{versionHash}/tags/{tag}',
      tags: ['Datasets'],
      summary: 'Delete version tag',
      description:
        'Remove a tag from a dataset version. The version itself is not deleted, only the tag reference.',
      successStatus: 204,
      successDescription: 'Tag deleted successfully',
    })
    .input(
      v.object({
        versionHash: v.string(),
        tag: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1PrivateDatasetsIdVersionsHashVersionHash: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/{id}/versions/hash/{versionHash}',
      tags: ['Datasets'],
      summary: 'Get dataset version by hash',
      description: 'Get a specific version by its version hash',
      successDescription: 'Dataset version',
    })
    .input(
      v.object({
        versionHash: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetVersionPublicSchema),
  patchV1PrivateDatasetsIdVersionsHashVersionHash: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/datasets/{id}/versions/hash/{versionHash}',
      tags: ['Datasets'],
      summary: 'Update dataset version',
      description: "Update a dataset version's change_description and/or add new tags",
      successDescription: 'Version updated successfully',
    })
    .input(
      v.object({
        versionHash: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        change_description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional description of changes in this version'),
            v.metadata({ examples: ['Updated baseline version'] }),
          ),
        ),
        tags_to_add: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Optional list of tags to add to this version'),
                  v.metadata({ examples: ['["production","reviewed"]'] }),
                ),
              ),
              v.minLength(0),
              v.maxLength(100),
            ),
            v.description('Optional list of tags to add to this version'),
            v.metadata({ examples: [['production', 'reviewed']] }),
          ),
        ),
      }),
    )
    .output(DatasetVersionPublicSchema),
  getV1PrivateDatasetsIdVersions: oc
    .route({
      method: 'GET',
      path: '/v1/private/datasets/{id}/versions',
      tags: ['Datasets'],
      summary: 'List dataset versions',
      description:
        'Get paginated list of versions for a dataset, ordered by creation time (newest first)',
      successDescription: 'Dataset versions',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(DatasetVersionPagePublicSchema),
  postV1PrivateDatasetsIdVersionsRestore: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/{id}/versions/restore',
      tags: ['Datasets'],
      summary: 'Restore dataset to a previous version',
      description:
        'Restores the dataset to a previous version state by creating a new version with items copied from the specified version. If the version is already the latest, returns it as-is (no-op).',
      successDescription: 'Version restored successfully',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_ref: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Version hash or tag to restore from'),
        ),
      }),
    )
    .output(DatasetVersionPublicSchema),
  postV1PrivateDatasetsIdVersionsRetrieve: oc
    .route({
      method: 'POST',
      path: '/v1/private/datasets/{id}/versions/retrieve',
      tags: ['Datasets'],
      summary: 'Retrieve dataset version by name',
      description:
        "Get a specific version by its version name (e.g., 'v1', 'v373'). This is more efficient than paginating through all versions for large datasets.",
      successDescription: 'Dataset version',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version_name: v.pipe(
          v.pipe(v.string(), v.regex(/^v\d+$/), v.minCodePoints(1)),
          v.description("Version name in format 'vN' (e.g., 'v1', 'v373')"),
          v.metadata({ examples: ['v1'] }),
        ),
      }),
    )
    .output(DatasetVersionPublicSchema),
  getV1PrivateEnvironments: oc
    .route({
      method: 'GET',
      path: '/v1/private/environments',
      tags: ['Environments'],
      summary: 'Find environments',
      description:
        'Find environments for the workspace. Capped at the workspace limit (default 100).',
      successDescription: 'Environments page',
    })
    .output(EnvironmentPagePublicSchema),
  postV1PrivateEnvironments: oc
    .route({
      method: 'POST',
      path: '/v1/private/environments',
      tags: ['Environments'],
      summary: 'Create environment',
      description: 'Create environment',
      successStatus: 201,
    })
    .input(EnvironmentWriteSchema),
  postV1PrivateEnvironmentsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/environments/delete',
      tags: ['Environments'],
      summary: 'Delete environments',
      description: 'Delete environments batch. Idempotent — missing ids are silently ignored.',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  getV1PrivateEnvironmentsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/environments/{id}',
      tags: ['Environments'],
      summary: 'Get environment by id',
      description: 'Get environment by id',
      successDescription: 'Environment',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EnvironmentPublicSchema),
  patchV1PrivateEnvironmentsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/environments/{id}',
      tags: ['Environments'],
      summary: 'Update environment by id',
      description: 'Update environment by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
        ),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
        color: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(20))),
        position: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
  patchV1PrivateExperimentsBatch: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/experiments/batch',
      tags: ['Experiments'],
      summary: 'Batch update experiments',
      description: 'Update multiple experiments',
      successStatus: 204,
    })
    .input(ExperimentBatchUpdateSchema),
  putV1PrivateExperimentsCancel: oc
    .route({
      method: 'PUT',
      path: '/v1/private/experiments/cancel',
      tags: ['Experiments'],
      summary: 'Cancel running experiments',
      description:
        'Stops the given experiments: queued items are skipped and the experiments are marked cancelled',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(IdsHolderSchema),
  getV1PrivateExperiments: oc
    .route({
      method: 'GET',
      path: '/v1/private/experiments',
      tags: ['Experiments'],
      summary: 'Find experiments',
      description: 'Find experiments',
      successDescription: 'Experiments resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        datasetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        optimization_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        types: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter experiments by name (partial match, case insensitive)'),
          ),
        ),
        dataset_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        prompt_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
        experiment_ids: v.optional(
          v.pipe(v.string(), v.description('Filter experiments by a list of experiment IDs')),
        ),
        force_sorting: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
            ),
          ),
        ),
      }),
    )
    .output(ExperimentPagePublicSchema),
  postV1PrivateExperiments: oc
    .route({
      method: 'POST',
      path: '/v1/private/experiments',
      tags: ['Experiments'],
      summary: 'Create experiment',
      description: 'Create experiment',
      successStatus: 201,
    })
    .input(ExperimentWriteSchema),
  postV1PrivateExperimentsItems: oc
    .route({
      method: 'POST',
      path: '/v1/private/experiments/items',
      tags: ['Experiments'],
      summary: 'Create experiment items',
      description: 'Create experiment items',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(ExperimentItemsBatchSchema),
  postV1PrivateExperimentsItemsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/experiments/items/delete',
      tags: ['Experiments'],
      summary: 'Delete experiment items',
      description: 'Delete experiment items',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(ExperimentItemsDeleteSchema),
  postV1PrivateExperimentsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/experiments/delete',
      tags: ['Experiments'],
      summary: 'Delete experiments by id',
      description: 'Delete experiments by id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(DeleteIdsHolderSchema),
  postV1PrivateExperimentsExecute: oc
    .route({
      method: 'POST',
      path: '/v1/private/experiments/execute',
      tags: ['Experiments'],
      summary: 'Create and execute experiment',
      description:
        'Creates experiments for each prompt variant and asynchronously processes all dataset items',
      successStatus: 202,
      successDescription: 'Experiments created and processing started',
    })
    .input(ExperimentExecutionRequestSchema)
    .output(ExperimentExecutionResponseSchema),
  putV1PrivateExperimentsItemsBulk: oc
    .route({
      method: 'PUT',
      path: '/v1/private/experiments/items/bulk',
      tags: ['Experiments'],
      summary: 'Record experiment items in bulk',
      description:
        'Record experiment items in bulk with traces, spans, and feedback scores. Maximum request size is 4MB.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema),
  getV1PrivateExperimentsFeedbackScoresNames: oc
    .route({
      method: 'GET',
      path: '/v1/private/experiments/feedback-scores/names',
      tags: ['Experiments'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      successDescription: 'Feedback Scores resource',
    })
    .input(
      v.object({
        experiment_ids: v.optional(v.string()),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(FeedbackScoreNamesPublicSchema),
  getV1PrivateExperimentsGroups: oc
    .route({
      method: 'GET',
      path: '/v1/private/experiments/groups',
      tags: ['Experiments'],
      summary: 'Find experiment groups',
      description: 'Find experiments grouped by specified fields',
      successDescription: 'Experiment groups',
    })
    .input(
      v.object({
        groups: v.optional(v.string()),
        types: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter experiments by name (partial match, case insensitive)'),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filters: v.optional(v.string()),
      }),
    )
    .output(ExperimentGroupResponseSchema),
  getV1PrivateExperimentsGroupsAggregations: oc
    .route({
      method: 'GET',
      path: '/v1/private/experiments/groups/aggregations',
      tags: ['Experiments'],
      summary: 'Find experiment groups with aggregations',
      description: 'Find experiments grouped by specified fields with aggregation metrics',
      successDescription: 'Experiment groups with aggregations',
    })
    .input(
      v.object({
        groups: v.optional(v.string()),
        types: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter experiments by name (partial match, case insensitive)'),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_deleted: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter experiments by deleted projects'),
          ),
        ),
        filters: v.optional(v.string()),
      }),
    )
    .output(ExperimentGroupAggregationsResponseSchema),
  postV1PrivateExperimentsFinish: oc
    .route({
      method: 'POST',
      path: '/v1/private/experiments/finish',
      tags: ['Experiments'],
      summary: 'Finish experiments',
      description: 'Finish experiments and trigger alert events',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(DeleteIdsHolderSchema),
  getV1PrivateExperimentsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/experiments/{id}',
      tags: ['Experiments'],
      summary: 'Get experiment by id',
      description: 'Get experiment by id',
      successDescription: 'Experiment resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ExperimentPublicSchema),
  patchV1PrivateExperimentsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/experiments/{id}',
      tags: ['Experiments'],
      summary: 'Update experiment by id',
      description: 'Update experiment by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/))),
        metadata: v.optional(JsonNodeSchema),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags'),
          ),
        ),
        tags_to_add: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags to add'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags to add'),
          ),
        ),
        tags_to_remove: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags to remove'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags to remove'),
          ),
        ),
        type: v.optional(v.picklist(['regular', 'trial', 'mini-batch', 'mutation'])),
        status: v.optional(
          v.pipe(
            v.picklist(['running', 'completed', 'cancelled', 'failed']),
            v.description('The status of the experiment'),
          ),
        ),
        experiment_scores: v.optional(v.array(ExperimentScoreSchema)),
      }),
    ),
  getV1PrivateExperimentsItemsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/experiments/items/{id}',
      tags: ['Experiments'],
      summary: 'Get experiment item by id',
      description: 'Get experiment item by id',
      successDescription: 'Experiment item resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ExperimentItemPublicSchema),
  postV1PrivateExperimentsItemsStream: oc
    .route({
      method: 'POST',
      path: '/v1/private/experiments/items/stream',
      tags: ['Experiments'],
      summary: 'Stream experiment items',
      description: 'Stream experiment items',
      successDescription: 'Experiment items stream or error during process',
    })
    .input(ExperimentItemStreamRequestSchema),
  postV1PrivateExperimentsStream: oc
    .route({
      method: 'POST',
      path: '/v1/private/experiments/stream',
      tags: ['Experiments'],
      summary: 'Stream experiments',
      description: 'Stream experiments',
      successDescription: 'Experiments stream or error during process',
    })
    .input(ExperimentStreamRequestPublicSchema),
  getV1PrivateFeedbackDefinitions: oc
    .route({
      method: 'GET',
      path: '/v1/private/feedback-definitions',
      tags: ['Feedback-definitions'],
      summary: 'Find Feedback definitions',
      description: 'Find Feedback definitions',
      successDescription: 'Feedback definitions resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter feedback definitions by name (partial match, case insensitive)'),
          ),
        ),
        type: v.optional(v.picklist(['numerical', 'categorical', 'boolean'])),
      }),
    )
    .output(FeedbackDefinitionPagePublicSchema),
  postV1PrivateFeedbackDefinitions: oc
    .route({
      method: 'POST',
      path: '/v1/private/feedback-definitions',
      tags: ['Feedback-definitions'],
      summary: 'Create feedback definition',
      description: 'Get feedback definition',
      successStatus: 201,
    })
    .input(FeedbackCreateSchema),
  getV1PrivateFeedbackDefinitionsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/feedback-definitions/{id}',
      tags: ['Feedback-definitions'],
      summary: 'Get feedback definition by id',
      description: 'Get feedback definition by id',
      successDescription: 'Feedback definition resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(FeedbackPublicSchema),
  putV1PrivateFeedbackDefinitionsId: oc
    .route({
      method: 'PUT',
      path: '/v1/private/feedback-definitions/{id}',
      tags: ['Feedback-definitions'],
      summary: 'Update feedback definition by id',
      description: 'Update feedback definition by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('Optional description for the feedback definition'),
            v.metadata({ examples: ['This feedback definition is used to rate response quality'] }),
          ),
        ),
        type: v.picklist(['numerical', 'categorical', 'boolean']),
      }),
    ),
  deleteV1PrivateFeedbackDefinitionsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/feedback-definitions/{id}',
      tags: ['Feedback-definitions'],
      summary: 'Delete feedback definition by id',
      description: 'Delete feedback definition by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateFeedbackDefinitionsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/feedback-definitions/delete',
      tags: ['Feedback-definitions'],
      summary: 'Delete feedback definitions',
      description: 'Delete feedback definitions batch',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  postV1PrivateGuardrailsModelsIdRunsRunIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/private/guardrails/models/{id}/runs/{runId}/cancel',
      tags: ['Guardrail models'],
      summary: 'Cancel guardrail model training run',
      description:
        'Cancel a training run that is queued or running. Cancelling a cancelled run again changes nothing and answers 204 too',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        runId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1PrivateGuardrailsModels: oc
    .route({
      method: 'GET',
      path: '/v1/private/guardrails/models',
      tags: ['Guardrail models'],
      summary: 'Find guardrail models',
      description:
        "Find the workspace's guardrail models, each with its serving run and its latest run",
      successDescription: 'Guardrail model page',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter models by name (partial match, case insensitive)'),
          ),
        ),
        usable_only: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Only the models with a serving run, the ones a rule can use'),
          ),
        ),
        latest_run_status: v.optional(
          v.pipe(
            v.picklist(['queued', 'running', 'completed', 'failed', 'cancelled']),
            v.description("Filter models by their latest run's status"),
          ),
        ),
        sorting: v.optional(v.string()),
      }),
    )
    .output(GuardrailModelPageSchema),
  postV1PrivateGuardrailsModels: oc.route({
    method: 'POST',
    path: '/v1/private/guardrails/models',
    tags: ['Guardrail models'],
    summary: 'Create guardrail model',
    description:
      'Create a guardrail model and start its first training run from a labelled JSONL file',
    successStatus: 201,
  }),
  getV1PrivateGuardrailsModelsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/guardrails/models/{id}',
      tags: ['Guardrail models'],
      summary: 'Get guardrail model by id',
      description: 'Get a guardrail model with its serving run and its latest run',
      successDescription: 'Guardrail model',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GuardrailModelSchema),
  deleteV1PrivateGuardrailsModelsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/guardrails/models/{id}',
      tags: ['Guardrail models'],
      summary: 'Delete guardrail model',
      description: 'Delete a guardrail model and its runs',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV1PrivateGuardrailsModelsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/guardrails/models/{id}',
      tags: ['Guardrail models'],
      summary: 'Update guardrail model',
      description: "Update a guardrail model's description; its name never changes",
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
      }),
    ),
  getV1PrivateGuardrailsModelsIdRuns: oc
    .route({
      method: 'GET',
      path: '/v1/private/guardrails/models/{id}/runs',
      tags: ['Guardrail models'],
      summary: 'Find guardrail model training runs',
      description: "Find a guardrail model's training runs, newest first",
      successDescription: 'Training run page',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(GuardrailTrainingRunPageSchema),
  postV1PrivateGuardrailsModelsIdRuns: oc
    .route({
      method: 'POST',
      path: '/v1/private/guardrails/models/{id}/runs',
      tags: ['Guardrail models'],
      summary: 'Retrain guardrail model',
      description:
        'Start a new training of the model from a labelled JSONL file; the serving run keeps serving until the new one completes',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1PrivateGuardrailsModelsIdRunsRunId: oc
    .route({
      method: 'GET',
      path: '/v1/private/guardrails/models/{id}/runs/{runId}',
      tags: ['Guardrail models'],
      summary: 'Get guardrail model training run by id',
      description: 'Get one training run of a guardrail model',
      successDescription: 'Training run',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        runId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GuardrailTrainingRunSchema),
  getV1PrivateGuardrailsPolicies: oc
    .route({
      method: 'GET',
      path: '/v1/private/guardrails/policies',
      tags: ['Guardrail policies'],
      summary: 'Find guardrail policies',
      description: 'Find guardrail policies in a workspace',
      successDescription: 'Guardrail policy page',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter policies by name (partial match, case insensitive)'),
          ),
        ),
        names: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter policies by exact names, ignoring case, as a JSON array of names',
            ),
          ),
        ),
        execution_scope: v.optional(
          v.pipe(
            v.picklist(['on_request', 'global']),
            v.description('Filter policies by execution scope'),
          ),
        ),
        sorting: v.optional(v.string()),
      }),
    )
    .output(GuardrailPolicyPagePublicSchema),
  postV1PrivateGuardrailsPolicies: oc
    .route({
      method: 'POST',
      path: '/v1/private/guardrails/policies',
      tags: ['Guardrail policies'],
      summary: 'Create guardrail policy',
      description: 'Create a guardrail policy with its rules in a workspace',
      successStatus: 201,
    })
    .input(GuardrailPolicyWriteSchema),
  getV1PrivateGuardrailsPoliciesId: oc
    .route({
      method: 'GET',
      path: '/v1/private/guardrails/policies/{id}',
      tags: ['Guardrail policies'],
      summary: 'Get guardrail policy by id',
      description: 'Get guardrail policy by id',
      successDescription: 'Guardrail policy',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GuardrailPolicyPublicSchema),
  putV1PrivateGuardrailsPoliciesId: oc
    .route({
      method: 'PUT',
      path: '/v1/private/guardrails/policies/{id}',
      tags: ['Guardrail policies'],
      summary: 'Update guardrail policy',
      description:
        'Replace a guardrail policy, rules included: a rule left out of the request is removed',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.description(
            'The SDK names policies by name, so it is unique in the workspace, ignoring case',
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
        execution_scope: v.optional(
          v.pipe(
            v.optional(v.picklist(['on_request', 'global']), 'on_request'),
            v.description(
              'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
            ),
          ),
        ),
        rules: v.pipe(
          v.pipe(v.array(GuardrailPolicyRuleWriteSchema), v.minLength(1)),
          v.description('At most one rule per type'),
        ),
      }),
    ),
  deleteV1PrivateGuardrailsPoliciesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/guardrails/policies/{id}',
      tags: ['Guardrail policies'],
      summary: 'Delete guardrail policy',
      description: 'Delete a guardrail policy and its rules',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateGuardrails: oc
    .route({
      method: 'POST',
      path: '/v1/private/guardrails',
      tags: ['Guardrails'],
      summary: 'Create guardrails for traces in a batch',
      description: 'Batch guardrails for traces',
      successStatus: 204,
    })
    .input(GuardrailBatchWriteSchema),
  postV1PrivateGuardrailsValidations: oc
    .route({
      method: 'POST',
      path: '/v1/private/guardrails/validations',
      tags: ['Guardrails'],
      summary: 'Run guardrail checks on a text',
      description:
        'Runs the requested checks on the text through the Opik inference decision service and returns a verdict per check. Writes nothing: the SDK reports the results to the guardrails batch endpoint, as before.',
      successDescription: 'A verdict per check',
    })
    .input(GuardrailsValidationRequestSchema)
    .output(GuardrailsValidationResponseSchema),
  getV1PrivateInsightsViews: oc
    .route({
      method: 'GET',
      path: '/v1/private/insights-views',
      tags: ['Insights Views'],
      summary: 'Find insights views',
      description: 'Find insights views in a workspace',
      successDescription: 'Insights view page',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter insights views by name (partial match, case insensitive)'),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(DashboardPagePublicSchema),
  postV1PrivateInsightsViews: oc
    .route({
      method: 'POST',
      path: '/v1/private/insights-views',
      tags: ['Insights Views'],
      summary: 'Create insights view',
      description: 'Create a new insights view in a workspace',
      successStatus: 201,
    })
    .input(DashboardWriteSchema)
    .output(DashboardPublicSchema),
  getV1PrivateInsightsViewsInsightsViewId: oc
    .route({
      method: 'GET',
      path: '/v1/private/insights-views/{insightsViewId}',
      tags: ['Insights Views'],
      summary: 'Get insights view by id',
      description: 'Get insights view by id',
      successDescription: 'Insights view resource',
    })
    .input(
      v.object({
        insightsViewId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DashboardPublicSchema),
  deleteV1PrivateInsightsViewsInsightsViewId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/insights-views/{insightsViewId}',
      tags: ['Insights Views'],
      summary: 'Delete insights view',
      description: 'Delete insights view by id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        insightsViewId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV1PrivateInsightsViewsInsightsViewId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/insights-views/{insightsViewId}',
      tags: ['Insights Views'],
      summary: 'Update insights view',
      description:
        'Update insights view by id. Partial updates are supported - only provided fields will be updated.',
      successDescription: 'Updated insights view',
    })
    .input(
      v.object({
        insightsViewId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
            v.minCodePoints(1),
            v.maxCodePoints(120),
          ),
        ),
        type: v.optional(v.picklist(['multi_project', 'experiments'])),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000))),
        config: v.optional(JsonNodePublicSchema),
      }),
    )
    .output(DashboardPublicSchema),
  postV1PrivateInsightsViewsDeleteBatch: oc
    .route({
      method: 'POST',
      path: '/v1/private/insights-views/delete-batch',
      tags: ['Insights Views'],
      summary: 'Delete insights views',
      description: 'Delete insights views batch',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(BatchDeleteSchema),
  postV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQuery: oc
    .route({
      method: 'POST',
      path: '/v1/private/insights-views/{insightsViewId}/widgets/{widgetId}/query',
      tags: ['Insights Views'],
      summary: 'Run a saved widget query',
      description:
        'Runs the query saved on an Ollie chart widget of this insights view over the given date range and returns its rows. The query is read from the saved widget; the request carries no SQL. Returns 501 when Ollie or Custom Charts is not enabled for the workspace.',
      successDescription: 'Query results',
    })
    .input(
      v.object({
        insightsViewId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        widgetId: v.string(),
        interval_start: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
            ),
          ),
        ),
        interval_end: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
            ),
          ),
        ),
      }),
    )
    .output(AnalyticsQueryResponseSchema),
  getV1PrivateLlmModels: oc
    .route({
      method: 'GET',
      path: '/v1/private/llm/models',
      tags: ['LLM Models'],
      summary: 'Get LLM models',
      description: 'Get the list of supported LLM models grouped by provider',
      successDescription: 'LLM models by provider',
    })
    .output(v.string()),
  getV1PrivateLlmModelsProfiles: oc
    .route({
      method: 'GET',
      path: '/v1/private/llm/models/profiles',
      tags: ['LLM Models'],
      summary: 'Get LLM model profiles',
      description: "Get the params each provider's unlisted models take, keyed by provider",
      successDescription: 'Params by provider',
    })
    .output(v.record(v.string(), ModelParamsSchema)),
  postV1PrivateLlmProviderKeyDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/llm-provider-key/delete',
      tags: ['LlmProviderKey'],
      summary: "Delete LLM Provider's ApiKeys",
      description: "Delete LLM Provider's ApiKeys batch",
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  getV1PrivateLlmProviderKey: oc
    .route({
      method: 'GET',
      path: '/v1/private/llm-provider-key',
      tags: ['LlmProviderKey'],
      summary: "Find LLM Provider's ApiKeys",
      description: "Find LLM Provider's ApiKeys",
      successDescription: 'LLMProviderApiKey resource',
    })
    .output(ProviderApiKeyPagePublicSchema),
  postV1PrivateLlmProviderKey: oc
    .route({
      method: 'POST',
      path: '/v1/private/llm-provider-key',
      tags: ['LlmProviderKey'],
      summary: "Store LLM Provider's ApiKey",
      description: "Store LLM Provider's ApiKey",
      successStatus: 201,
    })
    .input(ProviderApiKeyWriteSchema),
  getV1PrivateLlmProviderKeyId: oc
    .route({
      method: 'GET',
      path: '/v1/private/llm-provider-key/{id}',
      tags: ['LlmProviderKey'],
      summary: "Get LLM Provider's ApiKey by id",
      description: "Get LLM Provider's ApiKey by id",
      successDescription: 'LLMProviderApiKey resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ProviderApiKeyPublicSchema),
  patchV1PrivateLlmProviderKeyId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/llm-provider-key/{id}',
      tags: ['LlmProviderKey'],
      summary: "Update LLM Provider's ApiKey",
      description:
        "Update LLM Provider's ApiKey. api_key and auth_config are mutually exclusive: setting a valid auth_config on a provider that holds a static api_key clears the stored key; send auth_config as an empty object to clear the recipe and switch back to a static key",
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        api_key: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
        provider_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150)),
            v.description(
              'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
            ),
            v.metadata({ examples: ['ollama'] }),
          ),
        ),
        headers: v.optional(v.record(v.string(), v.string())),
        configuration: v.optional(v.record(v.string(), v.string())),
        base_url: v.optional(v.string()),
        auth_config: v.optional(ProviderAuthConfigSchema),
      }),
    ),
  getV1PrivateLlmProviderKeyOpenrouterRegion: oc
    .route({
      method: 'GET',
      path: '/v1/private/llm-provider-key/openrouter/region',
      tags: ['LlmProviderKey'],
      summary: "Get the workspace's OpenRouter region",
      description:
        "Get the OpenRouter region the workspace's OpenRouter requests go to, from its OpenRouter provider's base_url or the server's default OpenRouter URL",
      successDescription: 'OpenRouter region',
    })
    .output(OpenRouterRegionResponseSchema),
  postV1PrivateLlmProviderKeyAuthConfigTest: oc
    .route({
      method: 'POST',
      path: '/v1/private/llm-provider-key/auth-config/test',
      tags: ['LlmProviderKey'],
      summary: "Test a provider's dynamic token auth",
      description:
        'Runs the token fetch once, backend-side, and reports the token lifetime. The token itself is never returned. Send provider_id to test the stored config, auth_config to test submitted values, or both to resolve secret sentinels against the stored config.',
      successDescription: 'Token fetched',
    })
    .input(ProviderAuthCheckSchema)
    .output(ResultSchema),
  getV1PrivateLocalRunnersJobsJobIdLogs: oc
    .route({
      method: 'GET',
      path: '/v1/private/local-runners/jobs/{jobId}/logs',
      tags: ['Runners'],
      summary: 'Get local runner job logs',
      description: 'Get log entries for a local runner job',
      successDescription: 'Log entries',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(LocalRunnerLogEntrySchema)),
  postV1PrivateLocalRunnersJobsJobIdLogs: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/jobs/{jobId}/logs',
      tags: ['Runners'],
      summary: 'Append local runner job logs',
      description: 'Append log entries for a running local runner job',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateLocalRunnersJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/jobs/{jobId}/cancel',
      tags: ['Runners'],
      summary: 'Cancel local runner job',
      description: 'Cancel a pending or running local runner job',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateLocalRunnersRunnerIdBridgeCommands: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/{runnerId}/bridge/commands',
      tags: ['Runners'],
      summary: 'Submit bridge command',
      description: 'Submit a bridge command for execution by the local daemon',
      successStatus: 201,
      successDescription: 'Command submitted',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        type: v.picklist(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
        args: JsonNodeSchema,
        timeout_seconds: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(BridgeCommandSubmitResponseSchema),
  postV1PrivateLocalRunnersJobs: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/jobs',
      tags: ['Runners'],
      summary: 'Create local runner job',
      description: 'Create a local runner job and enqueue it for execution',
      successStatus: 201,
      successDescription: 'Job created',
    })
    .input(CreateLocalRunnerJobRequestSchema),
  getV1PrivateLocalRunnersRunnerId: oc
    .route({
      method: 'GET',
      path: '/v1/private/local-runners/{runnerId}',
      tags: ['Runners'],
      summary: 'Get local runner',
      description: 'Get a single local runner with its registered agents',
      successDescription: 'Runner details',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LocalRunnerSchema),
  deleteV1PrivateLocalRunnersRunnerId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/local-runners/{runnerId}',
      tags: ['Runners'],
      summary: 'Disconnect local runner',
      description:
        'Disconnect a local runner, terminating its connection and failing any pending jobs',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandId: oc
    .route({
      method: 'GET',
      path: '/v1/private/local-runners/{runnerId}/bridge/commands/{commandId}',
      tags: ['Runners'],
      summary: 'Get bridge command',
      description: 'Get bridge command status, optionally long-polling for completion',
      successDescription: 'Command state',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        commandId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        wait: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '30',
            ),
            v.metadata({ default: 30 }),
          ),
        ),
      }),
    )
    .output(BridgeCommandSchema),
  getV1PrivateLocalRunnersJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/private/local-runners/jobs/{jobId}',
      tags: ['Runners'],
      summary: 'Get local runner job',
      description: "Get a single local runner job's status and results",
      successDescription: 'Job details',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LocalRunnerJobSchema),
  postV1PrivateLocalRunnersRunnerIdHeartbeats: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/{runnerId}/heartbeats',
      tags: ['Runners'],
      summary: 'Local runner heartbeat',
      description: 'Refresh local runner heartbeat',
      successDescription: 'Heartbeat response',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        capabilities: v.optional(v.array(v.string())),
      }),
    )
    .output(LocalRunnerHeartbeatResponseSchema),
  getV1PrivateLocalRunnersRunnerIdJobs: oc
    .route({
      method: 'GET',
      path: '/v1/private/local-runners/{runnerId}/jobs',
      tags: ['Runners'],
      summary: 'List local runner jobs',
      description: 'List jobs for a local runner',
      successDescription: 'Jobs list',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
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
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(LocalRunnerJobPageSchema),
  getV1PrivateLocalRunners: oc
    .route({
      method: 'GET',
      path: '/v1/private/local-runners',
      tags: ['Runners'],
      summary: 'List local runners',
      description: 'List local runners owned by the current user in the workspace',
      successDescription: 'Runners list',
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.optional(v.picklist(['pairing', 'connected', 'disconnected'])),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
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
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(LocalRunnerPageSchema),
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsNext: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/{runnerId}/bridge/commands/next',
      tags: ['Runners'],
      summary: 'Poll next bridge commands',
      description: 'Long-poll for pending bridge commands (batch)',
      successDescription: 'Commands batch',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        max_commands: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(BridgeCommandBatchResponseSchema),
  postV1PrivateLocalRunnersRunnerIdJobsNext: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/{runnerId}/jobs/next',
      tags: ['Runners'],
      summary: 'Next local runner job',
      description: 'Long-poll for the next pending local runner job',
      successDescription: 'Job available, or null if no pending jobs',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.nullable(LocalRunnerJobSchema)),
  patchV1PrivateLocalRunnersRunnerIdChecklist: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/local-runners/{runnerId}/checklist',
      tags: ['Runners'],
      summary: 'Patch runner checklist',
      description: "Partial update of the runner's checklist (deep merge)",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putV1PrivateLocalRunnersRunnerIdAgents: oc
    .route({
      method: 'PUT',
      path: '/v1/private/local-runners/{runnerId}/agents',
      tags: ['Runners'],
      summary: 'Register local runner agents',
      description: "Register or update the local runner's agent list",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResults: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/{runnerId}/bridge/commands/{commandId}/results',
      tags: ['Runners'],
      summary: 'Report bridge command result',
      description: 'Report bridge command completion or failure',
      successStatus: 204,
      successDescription: 'Result accepted',
    })
    .input(
      v.object({
        runnerId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        commandId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.picklist(['pending', 'picked_up', 'completed', 'failed', 'timed_out']),
        result: v.optional(JsonNodeSchema),
        error: v.optional(JsonNodeSchema),
        duration_ms: v.optional(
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
      }),
    ),
  postV1PrivateLocalRunnersJobsJobIdResults: oc
    .route({
      method: 'POST',
      path: '/v1/private/local-runners/jobs/{jobId}/results',
      tags: ['Runners'],
      summary: 'Report local runner job result',
      description: 'Report local runner job completion or failure',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        status: v.picklist(['pending', 'running', 'completed', 'failed', 'cancelled']),
        result: v.optional(JsonNodeSchema),
        error: v.optional(v.string()),
        trace_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
  postV1PrivateManualEvaluationSpans: oc
    .route({
      method: 'POST',
      path: '/v1/private/manual-evaluation/spans',
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate spans',
      description:
        'Manually trigger evaluation rules on selected spans. Bypasses sampling and enqueues all specified spans for evaluation.',
      successStatus: 202,
      successDescription: 'Accepted - Evaluation request queued successfully',
    })
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema),
  postV1PrivateManualEvaluationThreads: oc
    .route({
      method: 'POST',
      path: '/v1/private/manual-evaluation/threads',
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate threads',
      description:
        'Manually trigger evaluation rules on selected threads. Bypasses sampling and enqueues all specified threads for evaluation.',
      successStatus: 202,
      successDescription: 'Accepted - Evaluation request queued successfully',
    })
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema),
  postV1PrivateManualEvaluationTraces: oc
    .route({
      method: 'POST',
      path: '/v1/private/manual-evaluation/traces',
      tags: ['Manual Evaluation'],
      summary: 'Manually evaluate traces',
      description:
        'Manually trigger evaluation rules on selected traces. Bypasses sampling and enqueues all specified traces for evaluation.',
      successStatus: 202,
      successDescription: 'Accepted - Evaluation request queued successfully',
    })
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema),
  postV1PrivateOllamaModels: oc
    .route({
      method: 'POST',
      path: '/v1/private/ollama/models',
      tags: ['Ollama'],
      summary: 'List available Ollama models',
      description:
        'Fetches the list of models available from the Ollama instance. URL may be provided with or without /v1 suffix (e.g., http://localhost:11434 or http://localhost:11434/v1). The /v1 suffix will be automatically removed for model discovery. For actual LLM inference, use the URL with /v1 suffix for OpenAI-compatible endpoints.',
      successDescription: 'Models retrieved successfully',
    })
    .input(OllamaInstanceBaseUrlRequestSchema)
    .output(v.array(OllamaModelSchema)),
  postV1PrivateOllamaTestConnection: oc
    .route({
      method: 'POST',
      path: '/v1/private/ollama/test-connection',
      tags: ['Ollama'],
      summary: 'Test connection to Ollama instance',
      description:
        'Validates that the provided Ollama URL is reachable. URL may be provided with or without /v1 suffix (e.g., http://localhost:11434 or http://localhost:11434/v1). The /v1 suffix will be automatically removed for connection testing. For inference, use the URL with /v1 suffix.',
      successDescription: 'Connection test successful',
    })
    .input(OllamaInstanceBaseUrlRequestSchema)
    .output(OllamaConnectionTestResponseSchema),
  getV1PrivateOllieState: oc.route({
    method: 'GET',
    path: '/v1/private/ollie/state',
    tags: ['Ollie State'],
    summary: 'Download ollie state',
    description: 'Download stored ollie state file',
    successDescription: 'Ollie state file',
  }),
  putV1PrivateOllieState: oc.route({
    method: 'PUT',
    path: '/v1/private/ollie/state',
    tags: ['Ollie State'],
    summary: 'Replace ollie state',
    description: 'Upload gzip-compressed SQLite DB file, replacing any existing state',
    successStatus: 204,
    successDescription: 'No content',
  }),
  deleteV1PrivateOllieState: oc.route({
    method: 'DELETE',
    path: '/v1/private/ollie/state',
    tags: ['Ollie State'],
    summary: 'Delete ollie state',
    description: 'Clear stored ollie state',
    successStatus: 204,
    successDescription: 'No content',
  }),
  postV1PrivateOtelV1Traces: oc.route({
    method: 'POST',
    path: '/v1/private/otel/v1/traces',
    tags: ['OpenTelemetry Ingestion'],
    successStatus: 201,
  }),
  getV1PrivateOptimizations: oc
    .route({
      method: 'GET',
      path: '/v1/private/optimizations',
      tags: ['Optimizations'],
      summary: 'Find optimizations',
      description: 'Find optimizations',
      successDescription: 'Optimizations resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        dataset_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter optimizations by name (partial match, case insensitive)'),
          ),
        ),
        dataset_name: v.optional(
          v.pipe(v.string(), v.description('Filter optimizations by dataset name (partial match)')),
        ),
        dataset_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        filters: v.optional(v.string()),
      }),
    )
    .output(OptimizationPagePublicSchema),
  postV1PrivateOptimizations: oc
    .route({
      method: 'POST',
      path: '/v1/private/optimizations',
      tags: ['Optimizations'],
      summary: 'Create optimization',
      description: 'Create optimization',
      successStatus: 201,
    })
    .input(OptimizationWriteSchema),
  putV1PrivateOptimizations: oc
    .route({
      method: 'PUT',
      path: '/v1/private/optimizations',
      tags: ['Optimizations'],
      summary: 'Upsert optimization',
      description: 'Upsert optimization',
      successStatus: 201,
    })
    .input(OptimizationWriteSchema),
  postV1PrivateOptimizationsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/optimizations/delete',
      tags: ['Optimizations'],
      summary: 'Delete optimizations by id',
      description: 'Delete optimizations by id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(DeleteIdsHolderSchema),
  getV1PrivateOptimizationsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/optimizations/{id}',
      tags: ['Optimizations'],
      summary: 'Get optimization by id',
      description: 'Get optimization by id',
      successDescription: 'Optimization resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OptimizationPublicSchema),
  putV1PrivateOptimizationsId: oc
    .route({
      method: 'PUT',
      path: '/v1/private/optimizations/{id}',
      tags: ['Optimizations'],
      summary: 'Update optimization by id',
      description: 'Update optimization by id',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.string()),
        status: v.optional(
          v.picklist(['running', 'completed', 'cancelled', 'initialized', 'error']),
        ),
        error_info: v.optional(ErrorInfoSchema),
        metadata: v.optional(JsonListStringSchema),
      }),
    ),
  getV1PrivateOptimizationsStudioIdLogs: oc
    .route({
      method: 'GET',
      path: '/v1/private/optimizations/studio/{id}/logs',
      tags: ['Optimizations'],
      summary: 'Get Studio optimization logs',
      description: 'Get presigned S3 URL for downloading optimization logs',
      successDescription: 'Logs response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OptimizationStudioLogSchema),
  postV1PrivatePairingSessionsSessionIdActivate: oc
    .route({
      method: 'POST',
      path: '/v1/private/pairing/sessions/{sessionId}/activate',
      tags: ['Pairing'],
      summary: 'Activate a pairing session',
      description: 'Verify the activation HMAC and flip the runner row to CONNECTED',
      successStatus: 201,
      successDescription: 'Session activated',
    })
    .input(
      v.object({
        sessionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        runner_name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128)),
        hmac: v.pipe(v.string(), v.minCodePoints(43), v.maxCodePoints(44)),
      }),
    ),
  postV1PrivatePairingSessions: oc
    .route({
      method: 'POST',
      path: '/v1/private/pairing/sessions',
      tags: ['Pairing'],
      summary: 'Create a pairing session',
      description:
        'Register a short-lived pairing session that a local daemon will later activate via HMAC',
      successStatus: 201,
      successDescription: 'Session created',
    })
    .input(CreateSessionRequestSchema)
    .output(CreateSessionResponseSchema),
  getV1PrivateProjectsProjectIdAlerts: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/alerts',
      tags: ['Projects'],
      summary: 'Find alerts by project',
      description: 'Find alerts scoped to a project',
      successDescription: 'Alerts page',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(AlertPagePublicSchema),
  getV1PrivateProjectsProjectIdDashboards: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/dashboards',
      tags: ['Projects'],
      summary: 'Find dashboards by project',
      description: 'Find dashboards scoped to a project',
      successDescription: 'Dashboard page',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter dashboards by name (partial match, case insensitive)'),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(DashboardPagePublicSchema),
  getV1PrivateProjectsProjectIdDatasets: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/datasets',
      tags: ['Projects'],
      summary: 'Find datasets by project',
      description: 'Find datasets scoped to a project',
      successDescription: 'Dataset page',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        with_experiments_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_optimizations_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter datasets by name (partial match, case insensitive)'),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(DatasetPagePublicSchema),
  getV1PrivateProjectsProjectIdExperiments: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/experiments',
      tags: ['Projects'],
      summary: 'Find experiments by project',
      description: 'Find experiments scoped to a project',
      successDescription: 'Experiments page',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        datasetId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        optimization_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        types: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter experiments by name (partial match, case insensitive)'),
          ),
        ),
        dataset_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
        experiment_ids: v.optional(
          v.pipe(v.string(), v.description('Filter experiments by a list of experiment IDs')),
        ),
        force_sorting: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
            ),
          ),
        ),
      }),
    )
    .output(ExperimentPagePublicSchema),
  getV1PrivateProjectsProjectIdOptimizations: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/optimizations',
      tags: ['Projects'],
      summary: 'Find optimizations by project',
      description: 'Find optimizations scoped to a project',
      successDescription: 'Optimizations page',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        dataset_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        dataset_name: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter optimizations by name (partial match, case insensitive)'),
          ),
        ),
        dataset_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        filters: v.optional(v.string()),
      }),
    )
    .output(OptimizationPagePublicSchema),
  getV1PrivateProjectsProjectIdPrompts: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/prompts',
      tags: ['Projects'],
      summary: 'Get prompts by project',
      description: 'Get prompts scoped to a project',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter prompts by name (partial match, case insensitive)'),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(PromptPagePublicSchema),
  getV1PrivateProjects: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects',
      tags: ['Projects'],
      summary: 'Find projects',
      description: 'Find projects',
      successDescription: 'Project resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter projects by name (partial match, case insensitive)'),
          ),
        ),
        sorting: v.optional(v.string()),
      }),
    )
    .output(ProjectPagePublicSchema),
  postV1PrivateProjects: oc
    .route({
      method: 'POST',
      path: '/v1/private/projects',
      tags: ['Projects'],
      summary: 'Create project',
      description: 'Create project',
      successStatus: 201,
    })
    .input(ProjectWriteSchema),
  getV1PrivateProjectsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{id}',
      tags: ['Projects'],
      summary: 'Get project by id',
      description: 'Get project by id',
      successDescription: 'Project resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ProjectPublicSchema),
  deleteV1PrivateProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/projects/{id}',
      tags: ['Projects'],
      summary: 'Delete project by id',
      description: 'Delete project by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV1PrivateProjectsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/projects/{id}',
      tags: ['Projects'],
      summary: 'Update project by id',
      description: 'Update project by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
            v.minCodePoints(0),
            v.maxCodePoints(150),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
        visibility: v.optional(v.picklist(['private', 'public'])),
      }),
    ),
  postV1PrivateProjectsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/projects/delete',
      tags: ['Projects'],
      summary: 'Delete projects',
      description: 'Delete projects batch',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  getV1PrivateProjectsFeedbackScoresNames: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/feedback-scores/names',
      tags: ['Projects'],
      summary: 'Find Feedback Score names By Project Ids',
      description: 'Find Feedback Score names By Project Ids',
      successDescription: 'Feedback Scores resource',
    })
    .input(v.object({ project_ids: v.optional(v.string()) }))
    .output(FeedbackScoreNamesSchema),
  getV1PrivateProjectsIdTokenUsageNames: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{id}/token-usage/names',
      tags: ['Projects'],
      summary: 'Find Token Usage names',
      description: 'Find Token Usage names',
      successDescription: 'Token Usage names resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TokenUsageNamesSchema),
  postV1PrivateProjectsIdKpiCards: oc
    .route({
      method: 'POST',
      path: '/v1/private/projects/{id}/kpi-cards',
      tags: ['Projects'],
      summary: 'Get Project KPI Cards',
      description: 'Gets KPI card metrics for a project',
      successDescription: 'KPI Card Metrics',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        entity_type: v.picklist(['traces', 'spans', 'threads']),
        filters: v.optional(v.string()),
        interval_start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        interval_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(KpiCardResponseSchema),
  postV1PrivateProjectsIdMetrics: oc
    .route({
      method: 'POST',
      path: '/v1/private/projects/{id}/metrics',
      tags: ['Projects'],
      summary: 'Get Project Metrics',
      description: 'Gets specified metrics for a project',
      successDescription: 'Project Metrics',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        metric_type: v.optional(
          v.picklist([
            'FEEDBACK_SCORES',
            'TRACE_COUNT',
            'TOKEN_USAGE',
            'DURATION',
            'COST',
            'GUARDRAILS_FAILED_COUNT',
            'THREAD_COUNT',
            'THREAD_DURATION',
            'THREAD_FEEDBACK_SCORES',
            'SPAN_FEEDBACK_SCORES',
            'SPAN_COUNT',
            'SPAN_DURATION',
            'SPAN_TOKEN_USAGE',
            'TRACE_AVERAGE_DURATION',
            'TRACE_ERROR_RATE',
            'SPAN_AVERAGE_DURATION',
            'SPAN_COST',
            'SPAN_ERROR_RATE',
            'THREAD_AVERAGE_DURATION',
            'THREAD_COST',
          ]),
        ),
        interval: v.optional(v.picklist(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'])),
        interval_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        span_filters: v.optional(v.array(SpanFilterPublicSchema)),
        trace_filters: v.optional(v.array(TraceFilterPublicSchema)),
        thread_filters: v.optional(v.array(TraceThreadFilterPublicSchema)),
        breakdown: v.optional(BreakdownConfigPublicSchema),
      }),
    )
    .output(ProjectMetricResponsePublicSchema),
  getV1PrivateProjectsStats: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/stats',
      tags: ['Projects'],
      summary: 'Get Project Stats',
      description: 'Get Project Stats',
      successDescription: 'Project Stats',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter projects by name (partial match, case insensitive)'),
          ),
        ),
        filters: v.optional(v.string()),
        from_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
            ),
          ),
        ),
        sorting: v.optional(v.string()),
      }),
    )
    .output(ProjectStatsSummarySchema),
  postV1PrivateProjectsRetrieve: oc
    .route({
      method: 'POST',
      path: '/v1/private/projects/retrieve',
      tags: ['Projects'],
      summary: 'Retrieve project',
      description: 'Retrieve project',
      successDescription: 'Project resource',
    })
    .input(ProjectRetrieveDetailedSchema)
    .output(ProjectDetailedSchema),
  getV1PrivatePrompts: oc
    .route({
      method: 'GET',
      path: '/v1/private/prompts',
      tags: ['Prompts'],
      summary: 'Get prompts',
      description: 'Get prompts',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter prompts by name (partial match, case insensitive)'),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(PromptPagePublicSchema),
  postV1PrivatePrompts: oc
    .route({
      method: 'POST',
      path: '/v1/private/prompts',
      tags: ['Prompts'],
      summary: 'Create prompt',
      description: 'Create prompt',
      successStatus: 201,
    })
    .input(PromptWriteSchema),
  postV1PrivatePromptsVersions: oc
    .route({
      method: 'POST',
      path: '/v1/private/prompts/versions',
      tags: ['Prompts'],
      summary: 'Create prompt version',
      description: 'Create prompt version',
    })
    .input(CreatePromptVersionDetailSchema)
    .output(PromptVersionDetailSchema),
  patchV1PrivatePromptsVersions: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/prompts/versions',
      tags: ['Prompts'],
      summary: 'Update prompt versions',
      description:
        'Update one or more prompt versions.\n\nNote: Prompt versions are immutable by design.\nOnly organizational properties, such as tags etc., can be updated.\nCore properties like template and metadata cannot be modified after creation.\n\nPATCH semantics:\n- non-empty values update the field\n- null values preserve existing field values (no change)\n- empty values explicitly clear the field\n',
      successStatus: 204,
    })
    .input(PromptVersionBatchUpdateSchema),
  getV1PrivatePromptsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/prompts/{id}',
      tags: ['Prompts'],
      summary: 'Get prompt by id',
      description:
        'Get prompt by id; when mask_id or environment is provided, requestedVersion is populated with the resolved version. mask_id and environment are mutually exclusive.',
      successDescription: 'Prompt resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        mask_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        environment: v.optional(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]+$/), v.minCodePoints(0), v.maxCodePoints(150)),
        ),
      }),
    )
    .output(PromptDetailSchema),
  putV1PrivatePromptsId: oc
    .route({
      method: 'PUT',
      path: '/v1/private/prompts/{id}',
      tags: ['Prompts'],
      summary: 'Update prompt',
      description: 'Update prompt',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        description: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
            v.minCodePoints(0),
            v.maxCodePoints(255),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
  deleteV1PrivatePromptsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/prompts/{id}',
      tags: ['Prompts'],
      summary: 'Delete prompt',
      description: 'Delete prompt',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1PrivatePromptsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/prompts/delete',
      tags: ['Prompts'],
      summary: 'Delete prompts',
      description: 'Delete prompts batch',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  getV1PrivatePromptsByCommitCommit: oc
    .route({
      method: 'GET',
      path: '/v1/private/prompts/by-commit/{commit}',
      tags: ['Prompts'],
      summary: 'Get prompt by commit',
      description: 'Get prompt by commit',
    })
    .input(v.object({ commit: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)) }))
    .output(PromptDetailSchema),
  getV1PrivatePromptsVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/v1/private/prompts/versions/{versionId}',
      tags: ['Prompts'],
      summary: 'Get prompt version by id',
      description: 'Get prompt version by id',
      successDescription: 'Prompt version resource',
    })
    .input(
      v.object({
        versionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PromptVersionDetailSchema),
  getV1PrivatePromptsPromptIdVersionsByNumberVersionNumber: oc
    .route({
      method: 'GET',
      path: '/v1/private/prompts/{promptId}/versions/by-number/{versionNumber}',
      tags: ['Prompts'],
      summary: 'Get prompt version by sequential number',
      description: 'Get a prompt version by its sequential v<N> number for the given prompt.',
      successDescription: 'Prompt version resource',
    })
    .input(
      v.object({
        promptId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        versionNumber: v.pipe(v.string(), v.regex(/v\d+/), v.minCodePoints(0), v.maxCodePoints(10)),
      }),
    )
    .output(PromptVersionDetailSchema),
  getV1PrivatePromptsIdVersions: oc
    .route({
      method: 'GET',
      path: '/v1/private/prompts/{id}/versions',
      tags: ['Prompts'],
      summary: 'Get prompt versions',
      description: 'Get prompt versions',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        sorting: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .output(PromptVersionPagePublicSchema),
  postV1PrivatePromptsRetrieveByCommits: oc
    .route({
      method: 'POST',
      path: '/v1/private/prompts/retrieve-by-commits',
      tags: ['Prompts'],
      summary: 'Get prompts by commits',
      description: 'Get prompts by prompt version commits',
    })
    .input(PromptVersionCommitsRequestPublicSchema)
    .output(v.array(PromptVersionLinkPublicSchema)),
  postV1PrivatePromptsPromptIdVersionsVersionIdRestore: oc
    .route({
      method: 'POST',
      path: '/v1/private/prompts/{promptId}/versions/{versionId}/restore',
      tags: ['Prompts'],
      summary: 'Restore prompt version',
      description:
        'Restore a prompt version by creating a new version with the content from the specified version',
    })
    .input(
      v.object({
        promptId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        versionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PromptVersionDetailSchema),
  postV1PrivatePromptsVersionsRetrieve: oc
    .route({
      method: 'POST',
      path: '/v1/private/prompts/versions/retrieve',
      tags: ['Prompts'],
      summary: 'Retrieve prompt version',
      description:
        'Retrieve prompt version. When project_name is supplied the lookup is scoped to that project: a prompt belonging to a different project is never matched, and an unknown project name returns 404. Legacy prompts with no project are still resolved as a deprecated fallback, signalled by the X-Opik-Deprecation response header.',
    })
    .input(PromptVersionRetrieveDetailSchema)
    .output(PromptVersionDetailSchema),
  postV1PrivatePromptsVersionsRetrieveByIds: oc
    .route({
      method: 'POST',
      path: '/v1/private/prompts/versions/retrieve-by-ids',
      tags: ['Prompts'],
      summary: 'Retrieve prompt versions by ids',
      description:
        'Retrieve a batch of prompt versions by their ids. Typically used by the UI to resolve mask overlays.',
    })
    .input(PromptVersionIdsRequestDetailSchema)
    .output(v.array(PromptVersionDetailSchema)),
  patchV1PrivatePromptsVersionsVersionIdEnvironments: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/prompts/versions/{versionId}/environments',
      tags: ['Prompts'],
      summary: 'Set prompt version environment',
      description:
        'Set or clear the environment owned by a prompt version.\nSetting a non-null environment moves ownership atomically: any previous owner of that\nenvironment for the same prompt has its environment cleared in the same transaction.\nSetting null clears the environment from the version.\nThe environment must already exist in the workspace registry; unknown names return 404.\n',
      successStatus: 204,
    })
    .input(
      v.object({
        versionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        environments: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9_-]+$/),
              v.minCodePoints(0),
              v.maxCodePoints(150),
            ),
          ),
          v.minLength(0),
          v.maxLength(100),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
  getV1PrivateProjectsProjectIdActivities: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/activities',
      tags: ['Projects'],
      summary: 'Get recent activity for a project',
      description:
        'Returns the most recent activity items across all entity types for a project, sorted by date descending.',
      successDescription: 'Recent activity page',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(RecentActivityPagePublicSchema),
  getV1PrivateReportFailures: oc
    .route({
      method: 'GET',
      path: '/v1/private/report-failures',
      tags: ['Report Failures'],
      summary: 'List failures for a project',
      description: 'Returns failures for the given project id and type, most recent first.',
      successDescription: 'Failures page',
    })
    .input(
      v.object({
        type: v.literal('agent_insights'),
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(ReportFailurePageSchema),
  postV1PrivateReportFailures: oc
    .route({
      method: 'POST',
      path: '/v1/private/report-failures',
      tags: ['Report Failures'],
      summary: 'Record a report/job failure',
      description:
        'Appends a failure row keyed by (project_id, type). Append-only — never overwrites earlier failures.',
      successStatus: 201,
    })
    .input(ReportFailureSchema),
  postV1PrivateProjectsProjectIdReportsReportIdComplete: oc
    .route({
      method: 'POST',
      path: '/v1/private/projects/{projectId}/reports/{reportId}/complete',
      tags: ['Reports'],
      summary: 'Complete report generation',
      description: 'Callback from Ollie to update report status and content after generation.',
      successStatus: 204,
      successDescription: 'Report updated',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        reportId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        content: v.optional(v.string()),
        status: v.picklist(['pending', 'completed', 'failed']),
        session_id: v.optional(v.string()),
        recommended_actions: v.optional(JsonNodeSchema),
        failure_reason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description(
              "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
            ),
          ),
        ),
      }),
    ),
  postV1PrivateProjectsProjectIdReportsGenerate: oc
    .route({
      method: 'POST',
      path: '/v1/private/projects/{projectId}/reports/generate',
      tags: ['Reports'],
      summary: 'Trigger report generation',
      description:
        'Creates a pending report and triggers asynchronous generation via the orchestrator.',
      successStatus: 202,
      successDescription: 'Report generation triggered',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GenerateReportResponseSchema),
  getV1PrivateProjectsProjectIdReportsPreferences: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/reports/preferences',
      tags: ['Reports'],
      summary: 'Get report preferences',
      description: 'Returns report preferences for a project, or null if none have been set.',
      successDescription: 'Report preferences or null',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ReportPreferenceSchema),
  putV1PrivateProjectsProjectIdReportsPreferences: oc
    .route({
      method: 'PUT',
      path: '/v1/private/projects/{projectId}/reports/preferences',
      tags: ['Reports'],
      summary: 'Update report preferences',
      description: 'Enable or disable daily report generation for a project.',
      successDescription: 'Updated preferences',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        enabled: v.optional(v.boolean()),
        schedule_time: v.optional(v.pipe(v.string(), v.regex(/\d{2}:\d{2}:\d{2}/))),
        custom_prompt: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(5000))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(ReportPreferenceSchema),
  getV1PrivateProjectsProjectIdReports: oc
    .route({
      method: 'GET',
      path: '/v1/private/projects/{projectId}/reports',
      tags: ['Reports'],
      summary: 'Get reports for a project',
      description: 'Returns a paginated list of reports, newest first.',
      successDescription: 'Reports page',
    })
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(OllieReportPageSchema),
  getV1PrivateRetentionRules: oc
    .route({
      method: 'GET',
      path: '/v1/private/retention/rules',
      tags: ['Retention Rules'],
      summary: 'Find retention rules',
      description: "List retention rules for the caller's workspace. Defaults to active only.",
      successDescription: 'Retention rules page',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        include_inactive: v.optional(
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
    .output(RetentionRulePagePublicSchema),
  postV1PrivateRetentionRules: oc
    .route({
      method: 'POST',
      path: '/v1/private/retention/rules',
      tags: ['Retention Rules'],
      summary: 'Create retention rule',
      description:
        'Create a new retention rule. Auto-deactivates any existing active rule for the same scope.',
      successStatus: 201,
    })
    .input(RetentionRuleWriteSchema)
    .output(RetentionRulePublicSchema),
  getV1PrivateRetentionRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/v1/private/retention/rules/{ruleId}',
      tags: ['Retention Rules'],
      summary: 'Get retention rule by id',
      description: 'Get a specific retention rule by id',
      successDescription: 'Retention rule',
    })
    .input(
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RetentionRulePublicSchema),
  deleteV1PrivateRetentionRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/retention/rules/{ruleId}',
      tags: ['Retention Rules'],
      summary: 'Deactivate retention rule',
      description:
        'Soft-deactivate a retention rule (sets enabled=false). Rules are never hard-deleted for audit trail.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        ruleId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1PrivateToggles: oc
    .route({
      method: 'GET',
      path: '/v1/private/toggles',
      tags: ['Service Toggles'],
      summary: 'Get Service Toggles',
      description: 'Get Service Toggles',
      successDescription: 'Service Toggles',
    })
    .output(ServiceTogglesConfigSchema),
  postV1PrivateSpansIdComments: oc
    .route({
      method: 'POST',
      path: '/v1/private/spans/{id}/comments',
      tags: ['Spans'],
      summary: 'Add span comment',
      description: 'Add span comment',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        text: v.pipe(v.string(), v.minCodePoints(1)),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      }),
    ),
  putV1PrivateSpansIdFeedbackScores: oc
    .route({
      method: 'PUT',
      path: '/v1/private/spans/{id}/feedback-scores',
      tags: ['Spans'],
      summary: 'Add span feedback score',
      description: 'Add span feedback score',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        category_name: v.optional(v.string()),
        value: v.pipe(v.number(), v.minValue(-1000000000), v.maxValue(1000000000)),
        reason: v.optional(v.string()),
        source: v.picklist(['ui', 'sdk', 'online_scoring']),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        value_by_author: v.optional(
          v.pipe(v.record(v.string(), ValueEntrySchema), v.metadata({ readOnly: true })),
        ),
      }),
    ),
  postV1PrivateSpansBatch: oc
    .route({
      method: 'POST',
      path: '/v1/private/spans/batch',
      tags: ['Spans'],
      summary: 'Create spans',
      description: 'Create spans',
      successStatus: 204,
    })
    .input(SpanBatchWriteSchema),
  patchV1PrivateSpansBatch: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/spans/batch',
      tags: ['Spans'],
      summary: 'Batch update spans',
      description: 'Update multiple spans',
      successStatus: 204,
    })
    .input(SpanBatchUpdateSchema),
  getV1PrivateSpans: oc
    .route({
      method: 'GET',
      path: '/v1/private/spans',
      tags: ['Spans'],
      summary: 'Get spans by project_name or project_id and optionally by trace_id and/or type',
      description: 'Get spans by project_name or project_id and optionally by trace_id and/or type',
      successDescription: 'Spans resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        project_name: v.optional(v.string()),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        trace_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
        filters: v.optional(v.string()),
        truncate: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Truncate input, output and metadata to slim payloads'),
          ),
        ),
        strip_attachments: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
            ),
          ),
        ),
        sorting: v.optional(v.string()),
        exclude: v.optional(v.string()),
        search: v.optional(
          v.pipe(v.string(), v.description('Full-text search across span fields')),
        ),
        from_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter spans created from this time (ISO-8601 format).'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            ),
          ),
        ),
      }),
    )
    .output(SpanPagePublicSchema),
  postV1PrivateSpans: oc
    .route({
      method: 'POST',
      path: '/v1/private/spans',
      tags: ['Spans'],
      summary: 'Create span',
      description: 'Create span',
      successStatus: 201,
    })
    .input(SpanWriteSchema),
  getV1PrivateSpansId: oc
    .route({
      method: 'GET',
      path: '/v1/private/spans/{id}',
      tags: ['Spans'],
      summary: 'Get span by id',
      description: 'Get span by id',
      successDescription: 'Span resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        strip_attachments: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
            ),
          ),
        ),
      }),
    )
    .output(SpanPublicSchema),
  deleteV1PrivateSpansId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/spans/{id}',
      tags: ['Spans'],
      summary: 'Delete span by id',
      description: 'Delete span by id',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  patchV1PrivateSpansId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/spans/{id}',
      tags: ['Spans'],
      summary: 'Update span by id',
      description: 'Update span by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        project_name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
              v.minCodePoints(0),
              v.maxCodePoints(150),
            ),
            v.description('If null and project_id not specified, Default Project is assumed'),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('If null and project_name not specified, Default Project is assumed'),
          ),
        ),
        trace_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        parent_span_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        name: v.optional(v.string()),
        type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        input: v.optional(JsonListStringSchema),
        output: v.optional(JsonListStringSchema),
        metadata: v.optional(JsonListStringSchema),
        model: v.optional(v.string()),
        provider: v.optional(v.string()),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags'),
          ),
        ),
        tags_to_add: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags to add'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags to add'),
          ),
        ),
        tags_to_remove: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags to remove'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags to remove'),
          ),
        ),
        usage: v.optional(
          v.record(
            v.string(),
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        total_estimated_cost: v.optional(v.pipe(v.number(), v.minValue(0))),
        error_info: v.optional(ErrorInfoSchema),
        ttft: v.optional(v.number()),
        source: v.optional(
          v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
        ),
        environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
      }),
    ),
  postV1PrivateSpansCommentsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/spans/comments/delete',
      tags: ['Spans'],
      summary: 'Delete span comments',
      description: 'Delete span comments',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  postV1PrivateSpansIdFeedbackScoresDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/spans/{id}/feedback-scores/delete',
      tags: ['Spans'],
      summary: 'Delete span feedback score',
      description: 'Delete span feedback score',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        author: v.optional(v.string()),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
  getV1PrivateSpansFeedbackScoresNames: oc
    .route({
      method: 'GET',
      path: '/v1/private/spans/feedback-scores/names',
      tags: ['Spans'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      successDescription: 'Feedback Scores resource',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
      }),
    )
    .output(FeedbackScoreNamesPublicSchema),
  getV1PrivateSpansSpanIdCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/v1/private/spans/{spanId}/comments/{commentId}',
      tags: ['Spans'],
      summary: 'Get span comment',
      description: 'Get span comment',
      successDescription: 'Comment resource',
    })
    .input(
      v.object({
        commentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        spanId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CommentSchema),
  getV1PrivateSpansStats: oc
    .route({
      method: 'GET',
      path: '/v1/private/spans/stats',
      tags: ['Spans'],
      summary: 'Get span stats',
      description: 'Get span stats',
      successDescription: 'Span stats resource',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_name: v.optional(v.string()),
        trace_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        type: v.optional(v.picklist(['general', 'tool', 'llm', 'guardrail'])),
        filters: v.optional(v.string()),
        search: v.optional(
          v.pipe(v.string(), v.description('Full-text search across span fields')),
        ),
        from_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter spans created from this time (ISO-8601 format).'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            ),
          ),
        ),
      }),
    )
    .output(ProjectStatsPublicSchema),
  putV1PrivateSpansFeedbackScores: oc
    .route({
      method: 'PUT',
      path: '/v1/private/spans/feedback-scores',
      tags: ['Spans'],
      summary: 'Batch feedback scoring for spans',
      description: 'Batch feedback scoring for spans',
      successStatus: 204,
    })
    .input(FeedbackScoreBatchSchema),
  postV1PrivateSpansSearch: oc
    .route({
      method: 'POST',
      path: '/v1/private/spans/search',
      tags: ['Spans'],
      summary: 'Search spans',
      description: 'Search spans',
      successDescription: 'Spans stream or error during process',
    })
    .input(SpanSearchStreamRequestPublicSchema),
  getV1PrivateSpansExists: oc
    .route({
      method: 'GET',
      path: '/v1/private/spans/exists',
      tags: ['Spans'],
      summary: 'Check whether a project has spans',
      description:
        'Returns whether the project has at least one span matching the given scope. Cheap existence probe (LIMIT 1) used to drive empty-state decisions without scanning or aggregating the whole project.',
      successDescription: 'Span existence',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_name: v.optional(v.string()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
            ),
          ),
        ),
      }),
    )
    .output(ExistenceResponseSchema),
  patchV1PrivateSpansCommentsCommentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/spans/comments/{commentId}',
      tags: ['Spans'],
      summary: 'Update span comment by id',
      description: 'Update span comment by id',
      successStatus: 204,
    })
    .input(
      v.object({
        commentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        text: v.pipe(v.string(), v.minCodePoints(1)),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      }),
    ),
  getV1PrivateTopics: oc
    .route({
      method: 'GET',
      path: '/v1/private/topics',
      tags: ['Topics'],
      summary: "Get a project's topics",
      description:
        "The project's topics over the window, the last topics.run.windowDays UTC days (default 30), today included: per topic its count, share, rank and a daily series, plus Other's daily series. Counts can be up to 5 minutes old. status is disabled when the workspace is not opted in to topics, collecting while the project has no topics yet, too_large when a ClickHouse read hit a rows, bytes or memory guard (a retry answers the same, so do not retry), and ready otherwise. Fields of other states are omitted.",
      successDescription: "The project's topics, or status too_large when a read hit a size guard",
    })
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ProjectTopicsSchema),
  postV1PrivateTracesThreadsIdComments: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/threads/{id}/comments',
      tags: ['Traces'],
      summary: 'Add thread comment',
      description: 'Add thread comment',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        text: v.pipe(v.string(), v.minCodePoints(1)),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      }),
    ),
  postV1PrivateTracesIdComments: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/{id}/comments',
      tags: ['Traces'],
      summary: 'Add trace comment',
      description: 'Add trace comment',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        text: v.pipe(v.string(), v.minCodePoints(1)),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      }),
    ),
  putV1PrivateTracesIdFeedbackScores: oc
    .route({
      method: 'PUT',
      path: '/v1/private/traces/{id}/feedback-scores',
      tags: ['Traces'],
      summary: 'Add trace feedback score',
      description: 'Add trace feedback score',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        category_name: v.optional(v.string()),
        value: v.pipe(v.number(), v.minValue(-1000000000), v.maxValue(1000000000)),
        reason: v.optional(v.string()),
        source: v.picklist(['ui', 'sdk', 'online_scoring']),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        value_by_author: v.optional(
          v.pipe(v.record(v.string(), ValueEntrySchema), v.metadata({ readOnly: true })),
        ),
      }),
    ),
  postV1PrivateTracesBatch: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/batch',
      tags: ['Traces'],
      summary: 'Create traces',
      description: 'Create traces',
      successStatus: 204,
    })
    .input(TraceBatchWriteSchema),
  patchV1PrivateTracesBatch: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/traces/batch',
      tags: ['Traces'],
      summary: 'Batch update traces',
      description: 'Update multiple traces',
      successStatus: 204,
    })
    .input(TraceBatchUpdateSchema),
  patchV1PrivateTracesThreadsBatch: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/traces/threads/batch',
      tags: ['Traces'],
      summary: 'Batch update threads',
      description: 'Update multiple threads',
      successStatus: 204,
    })
    .input(TraceThreadBatchUpdateSchema),
  putV1PrivateTracesThreadsClose: oc
    .route({
      method: 'PUT',
      path: '/v1/private/traces/threads/close',
      tags: ['Traces'],
      summary: 'Close trace thread(s)',
      description:
        'Close one or multiple trace threads. Supports both single thread_id and multiple thread_ids for batch operations.',
      successStatus: 204,
    })
    .input(TraceThreadBatchIdentifierSchema),
  getV1PrivateTraces: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces',
      tags: ['Traces'],
      summary: 'Get traces by project_name or project_id',
      description: 'Get traces by project_name or project_id',
      successDescription: 'Trace resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        project_name: v.optional(v.string()),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        filters: v.optional(v.string()),
        truncate: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Truncate input, output and metadata to slim payloads'),
          ),
        ),
        strip_attachments: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
            ),
          ),
        ),
        sorting: v.optional(v.string()),
        exclude: v.optional(v.string()),
        search: v.optional(
          v.pipe(v.string(), v.description('Full-text search across trace fields')),
        ),
        from_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter traces created from this time (ISO-8601 format).'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            ),
          ),
        ),
        annotation_queue_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
            ),
          ),
        ),
      }),
    )
    .output(TracePagePublicSchema),
  postV1PrivateTraces: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces',
      tags: ['Traces'],
      summary: 'Create trace',
      description: 'Get trace',
      successStatus: 201,
    })
    .input(TraceWriteSchema),
  getV1PrivateTracesId: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/{id}',
      tags: ['Traces'],
      summary: 'Get trace by id',
      description: 'Get trace by id',
      successDescription: 'Trace resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        strip_attachments: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
            ),
          ),
        ),
      }),
    )
    .output(TracePublicSchema),
  deleteV1PrivateTracesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/traces/{id}',
      tags: ['Traces'],
      summary: 'Delete trace by id',
      description: 'Delete trace by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV1PrivateTracesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/traces/{id}',
      tags: ['Traces'],
      summary: 'Update trace by id',
      description: 'Update trace by id',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        project_name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
              v.minCodePoints(0),
              v.maxCodePoints(150),
            ),
            v.description('If null and project_id not specified, Default Project is assumed'),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('If null and project_name not specified, Default Project is assumed'),
          ),
        ),
        name: v.optional(v.string()),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        input: v.optional(JsonListStringSchema),
        output: v.optional(JsonListStringSchema),
        metadata: v.optional(JsonListStringSchema),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags'),
          ),
        ),
        tags_to_add: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags to add'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags to add'),
          ),
        ),
        tags_to_remove: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
                  v.description('Tags to remove'),
                ),
              ),
              v.minLength(0),
              v.maxLength(50),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Tags to remove'),
          ),
        ),
        error_info: v.optional(ErrorInfoSchema),
        thread_id: v.optional(v.string()),
        ttft: v.optional(v.number()),
        source: v.optional(
          v.picklist(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
        ),
        environment: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(150))),
      }),
    ),
  postV1PrivateTracesThreadsCommentsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/threads/comments/delete',
      tags: ['Traces'],
      summary: 'Delete thread comments',
      description: 'Delete thread comments',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  postV1PrivateTracesThreadsFeedbackScoresDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/threads/feedback-scores/delete',
      tags: ['Traces'],
      summary: 'Delete thread feedback scores',
      description: 'Delete thread feedback scores',
      successStatus: 204,
    })
    .input(DeleteThreadFeedbackScoresSchema),
  postV1PrivateTracesCommentsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/comments/delete',
      tags: ['Traces'],
      summary: 'Delete trace comments',
      description: 'Delete trace comments',
      successStatus: 204,
    })
    .input(BatchDeleteSchema),
  postV1PrivateTracesIdFeedbackScoresDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/{id}/feedback-scores/delete',
      tags: ['Traces'],
      summary: 'Delete trace feedback score',
      description: 'Delete trace feedback score',
      successStatus: 204,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        author: v.optional(v.string()),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    ),
  postV1PrivateTracesThreadsDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/threads/delete',
      tags: ['Traces'],
      summary: 'Delete trace threads',
      description: 'Delete trace threads',
      successStatus: 204,
    })
    .input(DeleteTraceThreadsSchema),
  postV1PrivateTracesDelete: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/delete',
      tags: ['Traces'],
      summary: 'Delete traces',
      description: 'Delete traces',
      successStatus: 204,
    })
    .input(BatchDeleteByProjectSchema),
  getV1PrivateTracesFeedbackScoresNames: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/feedback-scores/names',
      tags: ['Traces'],
      summary: 'Find Feedback Score names',
      description: 'Find Feedback Score names',
      successDescription: 'Feedback Scores resource',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(FeedbackScoreNamesPublicSchema),
  getV1PrivateTracesThreadsFeedbackScoresNames: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/threads/feedback-scores/names',
      tags: ['Traces'],
      summary: 'Find Trace Threads Feedback Score names',
      description: 'Find Trace Threads Feedback Score names',
      successDescription: 'Find Trace Threads Feedback Score names',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(FeedbackScoreNamesPublicSchema),
  getV1PrivateTracesStats: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/stats',
      tags: ['Traces'],
      summary: 'Get trace stats',
      description: 'Get trace stats',
      successDescription: 'Trace stats resource',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_name: v.optional(v.string()),
        filters: v.optional(v.string()),
        search: v.optional(
          v.pipe(v.string(), v.description('Full-text search across trace fields')),
        ),
        from_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter traces created from this time (ISO-8601 format).'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            ),
          ),
        ),
        annotation_queue_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
            ),
          ),
        ),
      }),
    )
    .output(ProjectStatsPublicSchema),
  getV1PrivateTracesThreadsThreadIdCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/threads/{threadId}/comments/{commentId}',
      tags: ['Traces'],
      summary: 'Get thread comment',
      description: 'Get thread comment',
      successDescription: 'Comment resource',
    })
    .input(
      v.object({
        commentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        threadId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CommentSchema),
  getV1PrivateTracesThreadsStats: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/threads/stats',
      tags: ['Traces'],
      summary: 'Get trace thread stats',
      description: 'Get trace thread stats',
      successDescription: 'Trace thread stats resource',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_name: v.optional(v.string()),
        filters: v.optional(v.string()),
        search: v.optional(
          v.pipe(v.string(), v.description('Full-text search across thread fields')),
        ),
        from_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter trace threads created from this time (ISO-8601 format).'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            ),
          ),
        ),
      }),
    )
    .output(ProjectStatsPublicSchema),
  getV1PrivateTracesTraceIdCommentsCommentId: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/{traceId}/comments/{commentId}',
      tags: ['Traces'],
      summary: 'Get trace comment',
      description: 'Get trace comment',
      successDescription: 'Comment resource',
    })
    .input(
      v.object({
        commentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        traceId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CommentSchema),
  postV1PrivateTracesThreadsRetrieve: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/threads/retrieve',
      tags: ['Traces'],
      summary: 'Get trace thread',
      description: 'Get trace thread',
      successDescription: 'Trace thread resource',
    })
    .input(TraceThreadIdentifierSchema)
    .output(TraceThreadSchema),
  getV1PrivateTracesThreads: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/threads',
      tags: ['Traces'],
      summary: 'Get trace threads',
      description: 'Get trace threads',
      successDescription: 'Trace threads resource',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        project_name: v.optional(v.string()),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        truncate: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Truncate input, output and metadata to slim payloads'),
          ),
        ),
        strip_attachments: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
            ),
          ),
        ),
        filters: v.optional(v.string()),
        sorting: v.optional(v.string()),
        exclude: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
            ),
          ),
        ),
        search: v.optional(
          v.pipe(v.string(), v.description('Full-text search across thread fields')),
        ),
        from_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Filter trace threads created from this time (ISO-8601 format).'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            ),
          ),
        ),
        annotation_queue_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
            ),
          ),
        ),
      }),
    )
    .output(TraceThreadPageSchema),
  putV1PrivateTracesThreadsOpen: oc
    .route({
      method: 'PUT',
      path: '/v1/private/traces/threads/open',
      tags: ['Traces'],
      summary: 'Open trace thread',
      description: 'Open trace thread',
      successStatus: 204,
    })
    .input(TraceThreadIdentifierSchema),
  putV1PrivateTracesThreadsFeedbackScores: oc
    .route({
      method: 'PUT',
      path: '/v1/private/traces/threads/feedback-scores',
      tags: ['Traces'],
      summary: 'Batch feedback scoring for threads',
      description: 'Batch feedback scoring for threads',
      successStatus: 204,
    })
    .input(FeedbackScoreBatchThreadSchema),
  putV1PrivateTracesFeedbackScores: oc
    .route({
      method: 'PUT',
      path: '/v1/private/traces/feedback-scores',
      tags: ['Traces'],
      summary: 'Batch feedback scoring for traces',
      description: 'Batch feedback scoring for traces',
      successStatus: 204,
    })
    .input(FeedbackScoreBatchSchema),
  postV1PrivateTracesThreadsSearch: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/threads/search',
      tags: ['Traces'],
      summary: 'Search trace threads',
      description: 'Search trace threads',
      successDescription: 'Trace threads stream or error during process',
    })
    .input(TraceThreadSearchStreamRequestSchema),
  postV1PrivateTracesSearch: oc
    .route({
      method: 'POST',
      path: '/v1/private/traces/search',
      tags: ['Traces'],
      summary: 'Search traces',
      description: 'Search traces',
      successDescription: 'Traces stream or error during process',
    })
    .input(TraceSearchStreamRequestPublicSchema),
  getV1PrivateTracesExists: oc
    .route({
      method: 'GET',
      path: '/v1/private/traces/exists',
      tags: ['Traces'],
      summary: 'Check whether a project has traces',
      description:
        'Returns whether the project has at least one trace matching the given scope. Cheap existence probe (LIMIT 1) used to drive empty-state decisions without scanning or aggregating the whole project.',
      successDescription: 'Trace existence',
    })
    .input(
      v.object({
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        project_name: v.optional(v.string()),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
            ),
          ),
        ),
        thread_only: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
            ),
          ),
        ),
      }),
    )
    .output(ExistenceResponseSchema),
  patchV1PrivateTracesThreadsThreadModelId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/traces/threads/{threadModelId}',
      tags: ['Traces'],
      summary: 'Update thread',
      description: 'Update thread',
      successStatus: 204,
    })
    .input(
      v.object({
        threadModelId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
            v.minLength(0),
            v.maxLength(50),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags_to_add: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
            v.minLength(0),
            v.maxLength(50),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        tags_to_remove: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
            v.minLength(0),
            v.maxLength(50),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    ),
  patchV1PrivateTracesThreadsCommentsCommentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/traces/threads/comments/{commentId}',
      tags: ['Traces'],
      summary: 'Update thread comment by id',
      description: 'Update thread comment by id',
      successStatus: 204,
    })
    .input(
      v.object({
        commentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        text: v.pipe(v.string(), v.minCodePoints(1)),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      }),
    ),
  patchV1PrivateTracesCommentsCommentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/traces/comments/{commentId}',
      tags: ['Traces'],
      summary: 'Update trace comment by id',
      description: 'Update trace comment by id',
      successStatus: 204,
    })
    .input(
      v.object({
        commentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        text: v.pipe(v.string(), v.minCodePoints(1)),
        source_queue_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        last_updated_by: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      }),
    ),
  postV1PrivateViews: oc
    .route({
      method: 'POST',
      path: '/v1/private/views',
      tags: ['Views'],
      summary: 'Create view',
      description: 'Create a view with its first version',
      successStatus: 201,
    })
    .input(ViewCreateSchema)
    .output(ViewSchema),
  getV1PrivateViewsIdVersions: oc
    .route({
      method: 'GET',
      path: '/v1/private/views/{id}/versions',
      tags: ['Views'],
      summary: 'Get view versions',
      description: 'List the versions of a view, newest first',
      successDescription: 'View versions',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(ViewVersionPageSchema),
  postV1PrivateViewsIdVersions: oc
    .route({
      method: 'POST',
      path: '/v1/private/views/{id}/versions',
      tags: ['Views'],
      summary: 'Create view version',
      description: 'Add a version to a view and make it current',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        summary: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description('What changed, one line'),
          ),
        ),
        author: v.optional(
          v.pipe(
            v.picklist(['user', 'ollie', 'agent']),
            v.description(
              'Who produced the version: user (default), ollie or agent. Informational only',
            ),
          ),
        ),
        type: v.pipe(v.literal('html'), v.description('View type')),
        engine_version: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.description('HTML contract version the view was written against'),
        ),
        libraries: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^[a-z][a-z0-9-]*$/),
                    v.minCodePoints(0),
                    v.maxCodePoints(50),
                  ),
                  v.description('Libraries the host loads before the view runs; none when omitted'),
                ),
              ),
              v.minLength(0),
              v.maxLength(10),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Libraries the host loads before the view runs; none when omitted'),
          ),
        ),
        inputs: v.pipe(
          v.record(v.string(), ViewInputSchema),
          v.description(
            'Input name to data source, one or several; the view receives one data object with a key per input',
          ),
        ),
        html: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000000)),
          v.description('The view: HTML, CSS and script rendered in a sandboxed iframe'),
        ),
      }),
    )
    .output(ViewVersionSchema),
  getV1PrivateViewsId: oc
    .route({
      method: 'GET',
      path: '/v1/private/views/{id}',
      tags: ['Views'],
      summary: 'Get view by id',
      description: 'Get a view with its current version',
      successDescription: 'View resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ViewSchema),
  deleteV1PrivateViewsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/views/{id}',
      tags: ['Views'],
      summary: 'Delete view',
      description: 'Soft delete a view.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV1PrivateViewsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/private/views/{id}',
      tags: ['Views'],
      summary: 'Update view',
      description: 'Update the name and description of a view',
      successDescription: 'View resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?s)^\s*(\S.*\S|\S)\s*$/),
            v.minCodePoints(0),
            v.maxCodePoints(150),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('Omit to keep the description; an empty or blank string clears it'),
          ),
        ),
      }),
    )
    .output(ViewSchema),
  getV1PrivateViewsIdVersionsVersion: oc
    .route({
      method: 'GET',
      path: '/v1/private/views/{id}/versions/{version}',
      tags: ['Views'],
      summary: 'Get view version',
      description: 'Get one version of a view',
      successDescription: 'View version',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    )
    .output(ViewVersionSchema),
  deleteV1PrivateViewsIdVersionsVersion: oc
    .route({
      method: 'DELETE',
      path: '/v1/private/views/{id}/versions/{version}',
      tags: ['Views'],
      summary: 'Delete view version',
      description:
        'Delete one version of a view. Refused for the current version, and so for the only version; version numbers are never reused.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      }),
    ),
  putV1PrivateViewsIdCurrent: oc
    .route({
      method: 'PUT',
      path: '/v1/private/views/{id}/current',
      tags: ['Views'],
      summary: 'Select view version',
      description:
        'Make an existing version the one that renders. Also used for rollback; writes no version.',
      successDescription: 'View resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
          v.description('An existing version number of the view, starting at 1'),
        ),
      }),
    )
    .output(ViewSchema),
  getV1PrivateWelcomeWizard: oc
    .route({
      method: 'GET',
      path: '/v1/private/welcome-wizard',
      tags: ['Welcome Wizard'],
      summary: 'Get welcome wizard tracking status',
      description: 'Get welcome wizard tracking status for the current workspace',
      successDescription: 'Welcome wizard tracking status',
    })
    .output(WelcomeWizardTrackingSchema),
  postV1PrivateWelcomeWizard: oc
    .route({
      method: 'POST',
      path: '/v1/private/welcome-wizard',
      tags: ['Welcome Wizard'],
      summary: 'Submit welcome wizard',
      description: 'Submit welcome wizard with user information',
      successStatus: 204,
      successDescription: 'Welcome wizard submitted successfully',
    })
    .input(WelcomeWizardSubmissionSchema),
  getV1PrivateWorkspacePermissions: oc
    .route({
      method: 'GET',
      path: '/v1/private/workspace-permissions',
      tags: ['Workspace permissions'],
      summary: 'Get workspace permissions for the authenticated user',
      description: 'Get workspace permissions for the authenticated user',
      successDescription: 'Workspace Permissions',
    })
    .output(WorkspaceUserPermissionsSchema),
  postV1PrivateWorkspacesCostsSummaries: oc
    .route({
      method: 'POST',
      path: '/v1/private/workspaces/costs/summaries',
      tags: ['Workspaces'],
      summary: 'Get costs summary',
      description: 'Get costs summary',
      successDescription: 'Workspace Metrics',
    })
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(ResultSchema),
  getV1PrivateWorkspacesConfigurations: oc
    .route({
      method: 'GET',
      path: '/v1/private/workspaces/configurations',
      tags: ['Workspaces'],
      summary: 'Get workspace configuration',
      description: 'Get workspace configuration',
      successDescription: 'Workspace Configuration',
    })
    .output(WorkspaceConfigurationSchema),
  putV1PrivateWorkspacesConfigurations: oc
    .route({
      method: 'PUT',
      path: '/v1/private/workspaces/configurations',
      tags: ['Workspaces'],
      summary: 'Upsert workspace configuration',
      description: 'Upsert workspace configuration',
      successDescription: 'Configuration Updated',
    })
    .input(WorkspaceConfigurationSchema)
    .output(WorkspaceConfigurationSchema),
  deleteV1PrivateWorkspacesConfigurations: oc.route({
    method: 'DELETE',
    path: '/v1/private/workspaces/configurations',
    tags: ['Workspaces'],
    summary: 'Delete workspace configuration',
    description: 'Delete workspace configuration',
    successStatus: 204,
    successDescription: 'Configuration Deleted',
  }),
  postV1PrivateWorkspacesCosts: oc
    .route({
      method: 'POST',
      path: '/v1/private/workspaces/costs',
      tags: ['Workspaces'],
      summary: 'Get cost daily data',
      description: 'Get cost daily data',
      successDescription: 'Workspace cost data by days',
    })
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricResponseSchema),
  postV1PrivateWorkspacesMetrics: oc
    .route({
      method: 'POST',
      path: '/v1/private/workspaces/metrics',
      tags: ['Workspaces'],
      summary: 'Get metric daily data',
      description: 'Get metric daily data',
      deprecated: true,
      successDescription: 'Workspace metric data by days',
    })
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricResponseSchema),
  postV1PrivateWorkspacesMetricsSpans: oc
    .route({
      method: 'POST',
      path: '/v1/private/workspaces/metrics/spans',
      tags: ['Workspaces'],
      summary: 'Get workspace span metric',
      description:
        'Gets a span metric time series aggregated across the workspace. When project_ids is empty, all projects in the workspace are included; otherwise only the given projects.',
      successDescription: 'Workspace span metric',
    })
    .input(WorkspaceSpanMetricRequestSchema)
    .output(WorkspaceMetricResponseSchema),
  postV1PrivateWorkspacesTokenUsageNames: oc
    .route({
      method: 'POST',
      path: '/v1/private/workspaces/token-usage/names',
      tags: ['Workspaces'],
      summary: 'Get workspace token usage names',
      description:
        'Gets the distinct span token usage key names aggregated across the workspace. When project_ids is empty, all projects in the workspace are included; otherwise only the given projects.',
      successDescription: 'Token Usage names resource',
    })
    .input(WorkspaceTokenUsageNamesRequestSchema)
    .output(TokenUsageNamesSchema),
  postV1PrivateWorkspacesMetricsSummaries: oc
    .route({
      method: 'POST',
      path: '/v1/private/workspaces/metrics/summaries',
      tags: ['Workspaces'],
      summary: 'Get metrics summary',
      description: 'Get metrics summary',
      deprecated: true,
      successDescription: 'Workspace Metrics',
    })
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricsSummaryResponseSchema),
  getV1SessionRedirectDatasets: oc
    .route({
      method: 'GET',
      path: '/v1/session/redirect/datasets',
      tags: ['Redirect'],
      summary: 'Create dataset redirect url',
      description: 'Create dataset redirect url',
    })
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        workspace_name: v.optional(v.string()),
        path: v.string(),
      }),
    ),
  getV1SessionRedirectExperiments: oc
    .route({
      method: 'GET',
      path: '/v1/session/redirect/experiments',
      tags: ['Redirect'],
      summary: 'Create experiment redirect url',
      description: 'Create experiment redirect url',
    })
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        experiment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        workspace_name: v.optional(v.string()),
        path: v.string(),
      }),
    ),
  getV1SessionRedirectOptimizations: oc
    .route({
      method: 'GET',
      path: '/v1/session/redirect/optimizations',
      tags: ['Redirect'],
      summary: 'Create optimization redirect url',
      description: 'Create optimization redirect url',
    })
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        optimization_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        workspace_name: v.optional(v.string()),
        path: v.string(),
      }),
    ),
  getV1SessionRedirectProjects: oc
    .route({
      method: 'GET',
      path: '/v1/session/redirect/projects',
      tags: ['Redirect'],
      summary: 'Create project redirect url',
      description: 'Create project redirect url',
    })
    .input(
      v.object({
        trace_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        workspace_name: v.optional(v.string()),
        path: v.string(),
      }),
    ),
  getIsAlivePing: oc.route({ method: 'GET', path: '/is-alive/ping' }),
  getIsAliveVer: oc.route({ method: 'GET', path: '/is-alive/ver' }),
}
