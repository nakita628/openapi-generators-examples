import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  CommentSchema,
  CompleteMultipartUploadRequestSchema,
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
  DatasetItemChangesPublicSchema,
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1InternalAgentInsightsEnrollment: t.procedure
    .input(Schema.toStandardSchemaV1(RequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalAnalyticsQueriesProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalAnalyticsQueries: t.procedure
    .input(Schema.toStandardSchemaV1(ScopedAnalyticsQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalDashboardSavedQueries: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardSavedQuerySchema))
    .output(Schema.toStandardSchemaV1(DashboardSavedQuerySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalDashboardSavedQueriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DashboardSavedQuerySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          workspace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          workspace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          night: Schema.optionalKey(Schema.String),
          ignore_backfill: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdNight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          workspace_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          night: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalUsageProjects: t.procedure
    .input(Schema.toStandardSchemaV1(UsageProjectsRequestSchema))
    .output(Schema.toStandardSchemaV1(UsageProjectsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageBiDatasets: t.procedure
    .output(Schema.toStandardSchemaV1(BiInformationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageBiExperiments: t.procedure
    .output(Schema.toStandardSchemaV1(BiInformationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageBiSpans: t.procedure
    .output(Schema.toStandardSchemaV1(BiInformationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageWorkspaceSpanCountsBreakdown: t.procedure
    .output(Schema.toStandardSchemaV1(UsageByWorkspaceProjectUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageWorkspaceSpanCounts: t.procedure
    .output(Schema.toStandardSchemaV1(SpansCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageBiTraces: t.procedure
    .output(Schema.toStandardSchemaV1(BiInformationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageWorkspaceTraceCounts: t.procedure
    .output(Schema.toStandardSchemaV1(TraceCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprints: t.procedure
    .input(Schema.toStandardSchemaV1(AgentConfigCreateWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentConfigsBlueprints: t.procedure
    .input(Schema.toStandardSchemaV1(AgentConfigCreateWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          mask_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsEnvironments: t.procedure
    .input(Schema.toStandardSchemaV1(AgentConfigEnvUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
          mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
          blueprint_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsBlueprintId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blueprint_id: Schema.String.check(Schema.isUUID()),
          mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          project_id: Schema.String.check(Schema.isUUID()),
          mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlueprintPageHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ blueprint_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBlueprintPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsRemoveKeys: t.procedure
    .input(Schema.toStandardSchemaV1(AgentConfigRemoveValuesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AgentInsightsJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AgentInsightsJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          status: Schema.Literals(['enabled', 'disabled']).annotate({
            description: 'New status for the job',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentInsightsJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsJobsProjectIdTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAgentInsightsJobsProjectIdGuidance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          guidance: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 5000, {
              expected: 'a string of at most 5000 characters',
            }),
          ).annotate({
            description:
              'Project guidance for Agent Insights runs. Empty or whitespace-only clears it',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentInsightsJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentInsightsIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['open', 'resolved', 'closed'])),
          severity: Schema.optionalKey(Schema.Literals(['critical', 'high', 'medium', 'low'])),
          sorting: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentInsightsIssuePageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsIssues: t.procedure
    .input(Schema.toStandardSchemaV1(AgentInsightsReportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentInsightsIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String.check(Schema.isUUID()),
          project_id: Schema.String.check(Schema.isUUID()),
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentInsightsIssueWithDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentInsightsIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          issue_id: Schema.String.check(Schema.isUUID()),
          project_id: Schema.String.check(Schema.isUUID()),
          status: Schema.Literals(['open', 'resolved', 'closed']),
          close_note: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAlerts: t.procedure
    .input(Schema.toStandardSchemaV1(AlertWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAlertsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAlertsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(AlertPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAlertsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          alert_type: Schema.optionalKey(Schema.Literals(['general', 'slack', 'pagerduty'])),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          custom_fields: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({
                description:
                  "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
              }),
            ).annotate({
              description:
                "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
            }),
          ),
          webhook: WebhookWriteSchema,
          triggers: Schema.optionalKey(Schema.Array(AlertTriggerWriteSchema)),
          project_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAlertsWebhooksExamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alert_type: Schema.optionalKey(Schema.Literals(['general', 'slack', 'pagerduty'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookExamplesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAlertsWebhooksTests: t.procedure
    .input(Schema.toStandardSchemaV1(AlertWriteSchema))
    .output(Schema.toStandardSchemaV1(WebhookTestResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnalyticsQueries: t.procedure
    .input(Schema.toStandardSchemaV1(ScopedAnalyticsQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(1000),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAnnotationQueues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter annotation queues by name (partial match, case insensitive)',
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationQueuePagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueues: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationQueueWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesBatch: t.procedure
    .input(Schema.toStandardSchemaV1(AnnotationQueueBatchWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAnnotationQueuesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(AnnotationQueuePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAnnotationQueuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)),
          ),
          description: Schema.optionalKey(Schema.String),
          instructions: Schema.optionalKey(Schema.String),
          comments_enabled: Schema.optionalKey(Schema.Boolean),
          feedback_definition_names: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ),
          ),
          annotators_per_item: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          lock_timeout_seconds: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(3600),
            ),
          ),
          automation: Schema.optionalKey(AnnotationQueueAutomationSchema),
          annotator_view: Schema.optionalKey(AnnotationQueueAnnotatorViewSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAnnotationQueuesQueueIdLocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ queueId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(LocksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAnnotationQueuesQueueIdItemsItemIdLock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          queueId: Schema.String.check(Schema.isUUID()),
          itemId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LockResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(1000),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(1000),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotationQueueItemsPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAssertionResults: t.procedure
    .input(Schema.toStandardSchemaV1(AssertionResultBatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAttachmentList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          project_id: Schema.String.check(Schema.isUUID()),
          entity_type: Schema.Literals(['trace', 'span']),
          entity_id: Schema.String.check(Schema.isUUID()),
          path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentUploadComplete: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteMultipartUploadRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentDelete: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteMultipartUploadRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAttachmentDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_name: Schema.optionalKey(Schema.String),
          container_id: Schema.String.check(Schema.isUUID()),
          entity_type: Schema.Literals(['trace', 'span']),
          entity_id: Schema.String.check(Schema.isUUID()),
          file_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          mime_type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentUploadStart: t.procedure
    .input(Schema.toStandardSchemaV1(StartMultipartUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(StartMultipartUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAttachmentUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_name: Schema.String,
          project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({ description: 'If null, the default project is used' }),
          ),
          mime_type: Schema.optionalKey(Schema.String),
          entity_type: Schema.Literals(['trace', 'span']),
          entity_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAuth: t.procedure
    .input(Schema.toStandardSchemaV1(AuthDetailsHolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAuthWorkspace: t.procedure
    .output(Schema.toStandardSchemaV1(WorkspaceNameHolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter automation rules with rule ID containing this value (partial match, like %id%)',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter automation rule evaluators by name (partial match, case insensitive)',
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationRuleEvaluatorPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAutomationsEvaluators: t.procedure
    .input(Schema.toStandardSchemaV1(AutomationRuleEvaluatorWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAutomationsEvaluatorsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(1000),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationRuleEvaluatorPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAutomationsEvaluatorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 150, {
              expected: 'a string of at most 150 characters',
            }),
          ),
          sampling_rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1),
            ).annotate({
              description:
                'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
          trigger_scope: Schema.optionalKey(Schema.Literals(['production', 'experiment', 'both'])),
          project_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Primary project ID (legacy field, maintained for backwards compatibility)',
            }),
          ),
          project_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Multiple project IDs (new field for multi-project support)',
              }),
            )
              .check(Schema.isUnique())
              .annotate({
                description: 'Multiple project IDs (new field for multi-project support)',
              }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'llm_as_judge',
              'user_defined_metric_python',
              'trace_thread_llm_as_judge',
              'trace_thread_user_defined_metric_python',
              'span_llm_as_judge',
              'span_user_defined_metric_python',
            ]),
          ),
          action: Schema.Literals(['evaluator', 'annotation_queue_router']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
          trace_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Only the logs about this trace',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ trace_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(OnlineScoringStatusListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateChatCompletions: t.procedure
    .input(Schema.toStandardSchemaV1(ChatCompletionRequestSchema))
    .output(Schema.toStandardSchemaV1(ChatCompletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter dashboards by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDashboards: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardWriteSchema))
    .output(Schema.toStandardSchemaV1(DashboardPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDashboardsDashboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDashboardsDashboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDashboardsDashboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 120, {
                expected: 'a string of at most 120 characters',
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['multi_project', 'experiments'])),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          config: Schema.optionalKey(JsonNodePublicSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDashboardsDeleteBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDashboardsDashboardIdWidgetsWidgetIdQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardId: Schema.String.check(Schema.isUUID()),
          widgetId: Schema.String,
          interval_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
            }),
          ),
          interval_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdItemsChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          override: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          body: DatasetItemChangesPublicSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetVersionPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsItemsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetItemBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          with_experiments_only: Schema.optionalKey(Schema.Boolean),
          with_optimizations_only: Schema.optionalKey(Schema.Boolean),
          prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter datasets by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasets: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateDatasetsItems: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetItemBatchWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsItemsFromCsv: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsItemsFromJson: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsDatasetIdItemsFromSpans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.check(Schema.isUUID()),
          span_ids: Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Set of span IDs to add to the dataset',
            }),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .annotate({ description: 'Set of span IDs to add to the dataset' }),
          enrichment_options: SpanEnrichmentOptionsSchema,
          evaluators: Schema.optionalKey(
            Schema.Array(EvaluatorItemSchema).annotate({
              description: 'Optional evaluators to apply to the created items',
            }),
          ),
          execution_policy: Schema.optionalKey(ExecutionPolicySchema),
          field_mappings: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({
                description:
                  "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
              }),
            ).annotate({
              description:
                "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsDatasetIdItemsFromTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.check(Schema.isUUID()),
          trace_ids: Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Set of trace IDs to add to the dataset',
            }),
          )
            .check(Schema.isMinLength(1), Schema.isUnique())
            .annotate({ description: 'Set of trace IDs to add to the dataset' }),
          enrichment_options: TraceEnrichmentOptionsSchema,
          evaluators: Schema.optionalKey(
            Schema.Array(EvaluatorItemSchema).annotate({
              description: 'Optional evaluators to apply to the created items',
            }),
          ),
          execution_policy: Schema.optionalKey(ExecutionPolicySchema),
          field_mappings: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.annotate({
                description:
                  "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
              }),
            ).annotate({
              description:
                "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DatasetPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateDatasetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
          tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDatasetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsItemsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetItemsDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsDeleteBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsExportJobsJobIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdExpansions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          model: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'The model to use for synthetic data generation',
            jsonSchemaExamples: ['gpt-4'],
          }),
          sample_count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            ).annotate({
              description: 'Number of synthetic samples to generate',
              jsonSchemaExamples: [10],
            }),
          ),
          preserve_fields: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Fields to preserve patterns from original data',
                jsonSchemaExamples: ['["input","expected_output"]'],
              }),
            ).annotate({
              description: 'Fields to preserve patterns from original data',
              jsonSchemaExamples: [['input', 'expected_output']],
            }),
          ),
          variation_instructions: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional instructions for data variation',
              jsonSchemaExamples: ['Create variations that test edge cases'],
            }),
          ),
          custom_prompt: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom prompt to use for generation instead of auto-generated one',
            }),
          ),
          max_completion_tokens: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(100)).annotate({
              description:
                'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetExpansionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description:
                'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
            }),
          experiment_ids: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
            }),
          ),
          dataset_versions: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          truncate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Truncate image included in either input, output or metadata',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetItemPageCompareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsRetrieve: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetIdentifierPublicSchema))
    .output(Schema.toStandardSchemaV1(DatasetPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItemsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          experiment_ids: Schema.String,
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStatsPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsExportJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(DatasetExportJobPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsExportJobs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DatasetExportJobPublicSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(DatasetItemPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
            }),
          ),
          trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          source: Schema.Literals(['manual', 'trace', 'span', 'sdk']),
          data: JsonNodeSchema,
          description: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          evaluators: Schema.optionalKey(Schema.Array(EvaluatorItemWriteSchema)),
          execution_policy: Schema.optionalKey(ExecutionPolicyWriteSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Version hash or tag to fetch specific dataset version',
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          truncate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Truncate image included in either input, output or metadata',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetItemPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          experiment_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PageColumnsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateDatasetsExportJobsJobIdMarkViewed: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdExport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DatasetExportJobPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsItemsExperimentsItemsStream: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetExperimentItemStreamRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsItemsStream: t.procedure
    .input(Schema.toStandardSchemaV1(DatasetItemStreamRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersionsDiff: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(DatasetVersionDiffSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsHashVersionHashTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionHash: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          tag: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDatasetsIdVersionsVersionHashTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionHash: Schema.String,
          tag: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersionsHashVersionHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionHash: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetVersionPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsIdVersionsHashVersionHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionHash: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          change_description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional description of changes in this version',
              jsonSchemaExamples: ['Updated baseline version'],
            }),
          ),
          tags_to_add: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({
                description: 'Optional list of tags to add to this version',
                jsonSchemaExamples: ['["production","reviewed"]'],
              }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(100))
              .annotate({
                description: 'Optional list of tags to add to this version',
                jsonSchemaExamples: [['production', 'reviewed']],
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetVersionPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetVersionPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          version_ref: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Version hash or tag to restore from' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetVersionPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsRetrieve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          version_name: Schema.String.check(
            Schema.isPattern(/^v\d+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: "Version name in format 'vN' (e.g., 'v1', 'v373')",
            jsonSchemaExamples: ['v1'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetVersionPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateEnvironments: t.procedure
    .output(Schema.toStandardSchemaV1(EnvironmentPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateEnvironments: t.procedure
    .input(Schema.toStandardSchemaV1(EnvironmentWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateEnvironmentsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateEnvironmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(EnvironmentPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateEnvironmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9_-]+$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ),
          color: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 20, {
                expected: 'a string of at most 20 characters',
              }),
            ),
          ),
          position: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateExperimentsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(ExperimentBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateExperimentsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(IdsHolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          datasetId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by name (partial match, case insensitive)',
            }),
          ),
          dataset_deleted: Schema.optionalKey(Schema.Boolean),
          prompt_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_deleted: Schema.optionalKey(Schema.Boolean),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          experiment_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by a list of experiment IDs',
            }),
          ),
          force_sorting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperiments: t.procedure
    .input(Schema.toStandardSchemaV1(ExperimentWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsItems: t.procedure
    .input(Schema.toStandardSchemaV1(ExperimentItemsBatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsItemsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(ExperimentItemsDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIdsHolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsExecute: t.procedure
    .input(Schema.toStandardSchemaV1(ExperimentExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(ExperimentExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateExperimentsItemsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsFeedbackScoresNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment_ids: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groups: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_deleted: Schema.optionalKey(Schema.Boolean),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsGroupsAggregations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groups: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_deleted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Filter experiments by deleted projects' }),
          ),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentGroupAggregationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsFinish: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIdsHolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ExperimentPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateExperimentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/)),
          ),
          metadata: Schema.optionalKey(JsonNodeSchema),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags' }),
          ),
          tags_to_add: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags to add' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags to add' }),
          ),
          tags_to_remove: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags to remove' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags to remove' }),
          ),
          type: Schema.optionalKey(Schema.Literals(['regular', 'trial', 'mini-batch', 'mutation'])),
          status: Schema.optionalKey(
            Schema.Literals(['running', 'completed', 'cancelled', 'failed']).annotate({
              description: 'The status of the experiment',
            }),
          ),
          experiment_scores: Schema.optionalKey(Schema.Array(ExperimentScoreSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsItemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ExperimentItemPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsItemsStream: t.procedure
    .input(Schema.toStandardSchemaV1(ExperimentItemStreamRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsStream: t.procedure
    .input(Schema.toStandardSchemaV1(ExperimentStreamRequestPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateFeedbackDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter feedback definitions by name (partial match, case insensitive)',
            }),
          ),
          type: Schema.optionalKey(Schema.Literals(['numerical', 'categorical', 'boolean'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedbackDefinitionPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateFeedbackDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(FeedbackCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateFeedbackDefinitionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(FeedbackPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateFeedbackDefinitionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Optional description for the feedback definition',
              jsonSchemaExamples: ['This feedback definition is used to rate response quality'],
            }),
          ),
          type: Schema.Literals(['numerical', 'categorical', 'boolean']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateFeedbackDefinitionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateFeedbackDefinitionsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsModelsIdRunsRunIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          runId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter models by name (partial match, case insensitive)',
            }),
          ),
          usable_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Only the models with a serving run, the ones a rule can use',
          }),
          latest_run_status: Schema.optionalKey(
            Schema.Literals(['queued', 'running', 'completed', 'failed', 'cancelled']).annotate({
              description: "Filter models by their latest run's status",
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuardrailModelPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsModels: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateGuardrailsModelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GuardrailModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateGuardrailsModelsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateGuardrailsModelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModelsIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuardrailTrainingRunPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsModelsIdRuns: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModelsIdRunsRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          runId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuardrailTrainingRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter policies by name (partial match, case insensitive)',
            }),
          ),
          names: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter policies by exact names, ignoring case, as a JSON array of names',
            }),
          ),
          execution_scope: Schema.optionalKey(
            Schema.Literals(['on_request', 'global']).annotate({
              description: 'Filter policies by execution scope',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuardrailPolicyPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(GuardrailPolicyWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsPoliciesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(GuardrailPolicyPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateGuardrailsPoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'The SDK names policies by name, so it is unique in the workspace, ignoring case',
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          execution_scope: Schema.Literals(['on_request', 'global'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('on_request')))
            .annotate({
              description:
                'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
            }),
          rules: Schema.Array(GuardrailPolicyRuleWriteSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'At most one rule per type' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateGuardrailsPoliciesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrails: t.procedure
    .input(Schema.toStandardSchemaV1(GuardrailBatchWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsValidations: t.procedure
    .input(Schema.toStandardSchemaV1(GuardrailsValidationRequestSchema))
    .output(Schema.toStandardSchemaV1(GuardrailsValidationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateInsightsViews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter insights views by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateInsightsViews: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardWriteSchema))
    .output(Schema.toStandardSchemaV1(DashboardPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ insightsViewId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightsViewId: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 120, {
                expected: 'a string of at most 120 characters',
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.Literals(['multi_project', 'experiments'])),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          config: Schema.optionalKey(JsonNodePublicSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateInsightsViewsDeleteBatch: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          insightsViewId: Schema.String.check(Schema.isUUID()),
          widgetId: Schema.String,
          interval_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
            }),
          ),
          interval_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyticsQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLlmModels: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateLlmModelsProfiles: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, ModelParamsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLlmProviderKeyDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLlmProviderKey: t.procedure
    .output(Schema.toStandardSchemaV1(ProviderApiKeyPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLlmProviderKey: t.procedure
    .input(Schema.toStandardSchemaV1(ProviderApiKeyWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLlmProviderKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ProviderApiKeyPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateLlmProviderKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          api_key: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
          provider_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({
              description:
                'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
              jsonSchemaExamples: ['ollama'],
            }),
          ),
          headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          configuration: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          base_url: Schema.optionalKey(Schema.String),
          auth_config: Schema.optionalKey(ProviderAuthConfigSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLlmProviderKeyOpenrouterRegion: t.procedure
    .output(Schema.toStandardSchemaV1(OpenRouterRegionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLlmProviderKeyAuthConfigTest: t.procedure
    .input(Schema.toStandardSchemaV1(ProviderAuthCheckSchema))
    .output(Schema.toStandardSchemaV1(ResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersJobsJobIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isUUID()),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LocalRunnerLogEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isUUID()),
          body: Schema.Array(LocalRunnerLogEntrySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommands: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          type: Schema.Literals([
            'ReadFile',
            'WriteFile',
            'EditFile',
            'ListFiles',
            'SearchFiles',
            'Exec',
          ]),
          args: JsonNodeSchema,
          timeout_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BridgeCommandSubmitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocalRunnerJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(LocalRunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateLocalRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          commandId: Schema.String.check(Schema.isUUID()),
          wait: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BridgeCommandSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(LocalRunnerJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdHeartbeats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          capabilities: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocalRunnerHeartbeatResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerIdJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocalRunnerJobPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isUUID()),
          status: Schema.optionalKey(Schema.Literals(['pairing', 'connected', 'disconnected'])),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocalRunnerPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsNext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          max_commands: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BridgeCommandBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdJobsNext: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(LocalRunnerJobSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateLocalRunnersRunnerIdChecklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()), body: Schema.Struct({}) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateLocalRunnersRunnerIdAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ runnerId: Schema.String.check(Schema.isUUID()), body: Schema.Struct({}) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runnerId: Schema.String.check(Schema.isUUID()),
          commandId: Schema.String.check(Schema.isUUID()),
          status: Schema.Literals(['pending', 'picked_up', 'completed', 'failed', 'timed_out']),
          result: Schema.optionalKey(JsonNodeSchema),
          error: Schema.optionalKey(JsonNodeSchema),
          duration_ms: Schema.optionalKey(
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
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isUUID()),
          status: Schema.Literals(['pending', 'running', 'completed', 'failed', 'cancelled']),
          result: Schema.optionalKey(JsonNodeSchema),
          error: Schema.optionalKey(Schema.String),
          trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationSpans: t.procedure
    .input(Schema.toStandardSchemaV1(ManualEvaluationRequestSchema))
    .output(Schema.toStandardSchemaV1(ManualEvaluationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationThreads: t.procedure
    .input(Schema.toStandardSchemaV1(ManualEvaluationRequestSchema))
    .output(Schema.toStandardSchemaV1(ManualEvaluationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationTraces: t.procedure
    .input(Schema.toStandardSchemaV1(ManualEvaluationRequestSchema))
    .output(Schema.toStandardSchemaV1(ManualEvaluationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateOllamaModels: t.procedure
    .input(Schema.toStandardSchemaV1(OllamaInstanceBaseUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(OllamaModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateOllamaTestConnection: t.procedure
    .input(Schema.toStandardSchemaV1(OllamaInstanceBaseUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(OllamaConnectionTestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateOllieState: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateOllieState: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1PrivateOllieState: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateOtelV1Traces: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateOptimizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter optimizations by name (partial match, case insensitive)',
            }),
          ),
          dataset_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter optimizations by dataset name (partial match)',
            }),
          ),
          dataset_deleted: Schema.optionalKey(Schema.Boolean),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OptimizationPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateOptimizations: t.procedure
    .input(Schema.toStandardSchemaV1(OptimizationWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateOptimizations: t.procedure
    .input(Schema.toStandardSchemaV1(OptimizationWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateOptimizationsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIdsHolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateOptimizationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OptimizationPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateOptimizationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals(['running', 'completed', 'cancelled', 'initialized', 'error']),
          ),
          error_info: Schema.optionalKey(ErrorInfoSchema),
          metadata: Schema.optionalKey(JsonListStringSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateOptimizationsStudioIdLogs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OptimizationStudioLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePairingSessionsSessionIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.check(Schema.isUUID()),
          runner_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          hmac: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 43, {
              expected: 'a string of at least 43 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 44, {
              expected: 'a string of at most 44 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePairingSessions: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AlertPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter dashboards by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdDatasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          with_experiments_only: Schema.optionalKey(Schema.Boolean),
          with_optimizations_only: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter datasets by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          datasetId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          optimization_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          types: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by name (partial match, case insensitive)',
            }),
          ),
          dataset_deleted: Schema.optionalKey(Schema.Boolean),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          experiment_ids: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter experiments by a list of experiment IDs',
            }),
          ),
          force_sorting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExperimentPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdOptimizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          dataset_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          dataset_name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter optimizations by name (partial match, case insensitive)',
            }),
          ),
          dataset_deleted: Schema.optionalKey(Schema.Boolean),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OptimizationPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdPrompts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter prompts by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter projects by name (partial match, case insensitive)',
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjects: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ProjectPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateProjectsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          visibility: Schema.optionalKey(Schema.Literals(['private', 'public'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsFeedbackScoresNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ project_ids: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(FeedbackScoreNamesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsIdTokenUsageNames: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(TokenUsageNamesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsIdKpiCards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          entity_type: Schema.Literals(['traces', 'spans', 'threads']),
          filters: Schema.optionalKey(Schema.String),
          interval_start: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          interval_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KpiCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsIdMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          metric_type: Schema.optionalKey(
            Schema.Literals([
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
          interval: Schema.optionalKey(Schema.Literals(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL'])),
          interval_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          interval_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          span_filters: Schema.optionalKey(Schema.Array(SpanFilterPublicSchema)),
          trace_filters: Schema.optionalKey(Schema.Array(TraceFilterPublicSchema)),
          thread_filters: Schema.optionalKey(Schema.Array(TraceThreadFilterPublicSchema)),
          breakdown: Schema.optionalKey(BreakdownConfigPublicSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectMetricResponsePublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter projects by name (partial match, case insensitive)',
            }),
          ),
          filters: Schema.optionalKey(Schema.String),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
            }),
          ),
          sorting: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStatsSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsRetrieve: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectRetrieveDetailedSchema))
    .output(Schema.toStandardSchemaV1(ProjectDetailedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePrompts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter prompts by name (partial match, case insensitive)',
            }),
          ),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePrompts: t.procedure
    .input(Schema.toStandardSchemaV1(PromptWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsVersions: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePromptVersionDetailSchema))
    .output(Schema.toStandardSchemaV1(PromptVersionDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivatePromptsVersions: t.procedure
    .input(Schema.toStandardSchemaV1(PromptVersionBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          mask_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          environment: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9_-]+$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivatePromptsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivatePromptsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsByCommitCommit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ commit: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{8}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(PromptVersionDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsPromptIdVersionsByNumberVersionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promptId: Schema.String.check(Schema.isUUID()),
          versionNumber: Schema.String.check(
            Schema.isPattern(/v\d+/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptVersionDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          search: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptVersionPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsRetrieveByCommits: t.procedure
    .input(Schema.toStandardSchemaV1(PromptVersionCommitsRequestPublicSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(PromptVersionLinkPublicSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsPromptIdVersionsVersionIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promptId: Schema.String.check(Schema.isUUID()),
          versionId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PromptVersionDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsVersionsRetrieve: t.procedure
    .input(Schema.toStandardSchemaV1(PromptVersionRetrieveDetailSchema))
    .output(Schema.toStandardSchemaV1(PromptVersionDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsVersionsRetrieveByIds: t.procedure
    .input(Schema.toStandardSchemaV1(PromptVersionIdsRequestDetailSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(PromptVersionDetailSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivatePromptsVersionsVersionIdEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.String.check(Schema.isUUID()),
          environments: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9_-]+$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ).check(Schema.isMinLength(0), Schema.isMaxLength(100), Schema.isUnique()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RecentActivityPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateReportFailures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('agent_insights'),
          project_id: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportFailurePageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateReportFailures: t.procedure
    .input(Schema.toStandardSchemaV1(ReportFailureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsProjectIdReportsReportIdComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          reportId: Schema.String.check(Schema.isUUID()),
          content: Schema.optionalKey(Schema.String),
          status: Schema.Literals(['pending', 'completed', 'failed']),
          session_id: Schema.optionalKey(Schema.String),
          recommended_actions: Schema.optionalKey(JsonNodeSchema),
          failure_reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsProjectIdReportsGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(GenerateReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdReportsPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ReportPreferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateProjectsProjectIdReportsPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          enabled: Schema.optionalKey(Schema.Boolean),
          schedule_time: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/\d{2}:\d{2}:\d{2}/)),
          ),
          custom_prompt: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 5000, {
                expected: 'a string of at most 5000 characters',
              }),
            ),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportPreferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OllieReportPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateRetentionRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          include_inactive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RetentionRulePagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateRetentionRules: t.procedure
    .input(Schema.toStandardSchemaV1(RetentionRuleWriteSchema))
    .output(Schema.toStandardSchemaV1(RetentionRulePublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateRetentionRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(RetentionRulePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateRetentionRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateToggles: t.procedure
    .output(Schema.toStandardSchemaV1(ServiceTogglesConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateSpansIdFeedbackScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          category_name: Schema.optionalKey(Schema.String),
          value: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-1000000000),
            Schema.isLessThanOrEqualTo(1000000000),
          ),
          reason: Schema.optionalKey(Schema.String),
          source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          value_by_author: Schema.optionalKey(
            Schema.Record(Schema.String, ValueEntrySchema).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansBatch: t.procedure
    .input(Schema.toStandardSchemaV1(SpanBatchWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateSpansBatch: t.procedure
    .input(Schema.toStandardSchemaV1(SpanBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          project_name: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
          filters: Schema.optionalKey(Schema.String),
          truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Truncate input, output and metadata to slim payloads' },
          ),
          strip_attachments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          }),
          sorting: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across span fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Filter spans created from this time (ISO-8601 format).' }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpanPagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpans: t.procedure.input(Schema.toStandardSchemaV1(SpanWriteSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateSpansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          strip_attachments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpanPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateSpansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateSpansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({
              description: 'If null and project_id not specified, Default Project is assumed',
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'If null and project_name not specified, Default Project is assumed',
            }),
          ),
          trace_id: Schema.String.check(Schema.isUUID()),
          parent_span_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          input: Schema.optionalKey(JsonListStringSchema),
          output: Schema.optionalKey(JsonListStringSchema),
          metadata: Schema.optionalKey(JsonListStringSchema),
          model: Schema.optionalKey(Schema.String),
          provider: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags' }),
          ),
          tags_to_add: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags to add' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags to add' }),
          ),
          tags_to_remove: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags to remove' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags to remove' }),
          ),
          usage: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Number.check(Schema.isInt32())),
          ),
          total_estimated_cost: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          ),
          error_info: Schema.optionalKey(ErrorInfoSchema),
          ttft: Schema.optionalKey(Schema.Number),
          source: Schema.optionalKey(
            Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
          ),
          environment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansCommentsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansIdFeedbackScoresDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          author: Schema.optionalKey(Schema.String),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansFeedbackScoresNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansSpanIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          spanId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          trace_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          type: Schema.optionalKey(Schema.Literals(['general', 'tool', 'llm', 'guardrail'])),
          filters: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across span fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Filter spans created from this time (ISO-8601 format).' }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStatsPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateSpansFeedbackScores: t.procedure
    .input(Schema.toStandardSchemaV1(FeedbackScoreBatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SpanSearchStreamRequestPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExistenceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateSpansCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectTopicsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesIdFeedbackScores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          category_name: Schema.optionalKey(Schema.String),
          value: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-1000000000),
            Schema.isLessThanOrEqualTo(1000000000),
          ),
          reason: Schema.optionalKey(Schema.String),
          source: Schema.Literals(['ui', 'sdk', 'online_scoring']),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          value_by_author: Schema.optionalKey(
            Schema.Record(Schema.String, ValueEntrySchema).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesBatch: t.procedure
    .input(Schema.toStandardSchemaV1(TraceBatchWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesBatch: t.procedure
    .input(Schema.toStandardSchemaV1(TraceBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesThreadsBatch: t.procedure
    .input(Schema.toStandardSchemaV1(TraceThreadBatchUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesThreadsClose: t.procedure
    .input(Schema.toStandardSchemaV1(TraceThreadBatchIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTraces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          project_name: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          filters: Schema.optionalKey(Schema.String),
          truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Truncate input, output and metadata to slim payloads' },
          ),
          strip_attachments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          }),
          sorting: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across trace fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Filter traces created from this time (ISO-8601 format).' }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
          annotation_queue_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TracePagePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTraces: t.procedure
    .input(Schema.toStandardSchemaV1(TraceWriteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          strip_attachments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TracePublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateTracesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          project_name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({
              description: 'If null and project_id not specified, Default Project is assumed',
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'If null and project_name not specified, Default Project is assumed',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          input: Schema.optionalKey(JsonListStringSchema),
          output: Schema.optionalKey(JsonListStringSchema),
          metadata: Schema.optionalKey(JsonListStringSchema),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags' }),
          ),
          tags_to_add: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags to add' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags to add' }),
          ),
          tags_to_remove: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ).annotate({ description: 'Tags to remove' }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique())
              .annotate({ description: 'Tags to remove' }),
          ),
          error_info: Schema.optionalKey(ErrorInfoSchema),
          thread_id: Schema.optionalKey(Schema.String),
          ttft: Schema.optionalKey(Schema.Number),
          source: Schema.optionalKey(
            Schema.Literals(['sdk', 'experiment', 'playground', 'optimization', 'evaluator']),
          ),
          environment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsCommentsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsFeedbackScoresDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteThreadFeedbackScoresSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesCommentsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesIdFeedbackScoresDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          author: Schema.optionalKey(Schema.String),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTraceThreadsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDeleteByProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesFeedbackScoresNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsFeedbackScoresNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FeedbackScoreNamesPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across trace fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Filter traces created from this time (ISO-8601 format).' }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
          annotation_queue_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStatsPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsThreadIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          threadId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across thread fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter trace threads created from this time (ISO-8601 format).',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStatsPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesTraceIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          traceId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsRetrieve: t.procedure
    .input(Schema.toStandardSchemaV1(TraceThreadIdentifierSchema))
    .output(Schema.toStandardSchemaV1(TraceThreadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          project_name: Schema.optionalKey(Schema.String),
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          truncate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Truncate input, output and metadata to slim payloads' },
          ),
          strip_attachments: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          }),
          filters: Schema.optionalKey(Schema.String),
          sorting: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
            }),
          ),
          search: Schema.optionalKey(
            Schema.String.annotate({ description: 'Full-text search across thread fields' }),
          ),
          from_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Filter trace threads created from this time (ISO-8601 format).',
            }),
          ),
          to_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
            }),
          ),
          annotation_queue_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TraceThreadPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesThreadsOpen: t.procedure
    .input(Schema.toStandardSchemaV1(TraceThreadIdentifierSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesThreadsFeedbackScores: t.procedure
    .input(Schema.toStandardSchemaV1(FeedbackScoreBatchThreadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesFeedbackScores: t.procedure
    .input(Schema.toStandardSchemaV1(FeedbackScoreBatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(TraceThreadSearchStreamRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(TraceSearchStreamRequestPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          project_name: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
            }),
          ),
          thread_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExistenceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesThreadsThreadModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threadModelId: Schema.String.check(Schema.isUUID()),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
          ),
          tags_to_add: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
          ),
          tags_to_remove: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesThreadsCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commentId: Schema.String.check(Schema.isUUID()),
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ readOnly: true })),
          text: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          source_queue_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          last_updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          last_updated_by: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateViews: t.procedure
    .input(Schema.toStandardSchemaV1(ViewCreateSchema))
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          page: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewVersionPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateViewsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          summary: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'What changed, one line' }),
          ),
          author: Schema.optionalKey(
            Schema.Literals(['user', 'ollie', 'agent']).annotate({
              description:
                'Who produced the version: user (default), ollie or agent. Informational only',
            }),
          ),
          type: Schema.Literal('html').annotate({ description: 'View type' }),
          engine_version: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ description: 'HTML contract version the view was written against' }),
          libraries: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-z][a-z0-9-]*$/),
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'Libraries the host loads before the view runs; none when omitted',
              }),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(10), Schema.isUnique())
              .annotate({
                description: 'Libraries the host loads before the view runs; none when omitted',
              }),
          ),
          inputs: Schema.Record(Schema.String, ViewInputSchema).annotate({
            description:
              'Input name to data source, one or several; the view receives one data object with a key per input',
          }),
          html: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000000, {
              expected: 'a string of at most 1000000 characters',
            }),
          ).annotate({
            description: 'The view: HTML, CSS and script rendered in a sandboxed iframe',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateViewsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateViewsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(?s)^\s*(\S.*\S|\S)\s*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description: 'Omit to keep the description; an empty or blank string clears it',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          version: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateViewsIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          version: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateViewsIdCurrent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          version: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).annotate(
            { description: 'An existing version number of the view, starting at 1' },
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateWelcomeWizard: t.procedure
    .output(Schema.toStandardSchemaV1(WelcomeWizardTrackingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWelcomeWizard: t.procedure
    .input(Schema.toStandardSchemaV1(WelcomeWizardSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateWorkspacePermissions: t.procedure
    .output(Schema.toStandardSchemaV1(WorkspaceUserPermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesCostsSummaries: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema))
    .output(Schema.toStandardSchemaV1(ResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateWorkspacesConfigurations: t.procedure
    .output(Schema.toStandardSchemaV1(WorkspaceConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateWorkspacesConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceConfigurationSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateWorkspacesConfigurations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateWorkspacesCosts: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetricsSpans: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceSpanMetricRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceMetricResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesTokenUsageNames: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceTokenUsageNamesRequestSchema))
    .output(Schema.toStandardSchemaV1(TokenUsageNamesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetricsSummaries: t.procedure
    .input(Schema.toStandardSchemaV1(WorkspaceMetricsSummaryRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceMetricsSummaryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectDatasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.check(Schema.isUUID()),
          workspace_name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectExperiments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.check(Schema.isUUID()),
          experiment_id: Schema.String.check(Schema.isUUID()),
          workspace_name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectOptimizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.check(Schema.isUUID()),
          optimization_id: Schema.String.check(Schema.isUUID()),
          workspace_name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trace_id: Schema.String.check(Schema.isUUID()),
          workspace_name: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
