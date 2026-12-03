import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(RequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalAnalyticsQueriesProjectsProjectId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        query: z
          .string()
          .min(1)
          .meta({
            description:
              'Read-only ClickHouse SQL. Must return exactly one column named `result` produced via toJSONString(...)',
          }),
      }),
    )
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalAnalyticsQueries: t.procedure
    .input(ScopedAnalyticsQueryRequestSchema)
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalDashboardSavedQueries: t.procedure
    .input(DashboardSavedQuerySchema)
    .output(DashboardSavedQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalDashboardSavedQueriesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DashboardSavedQuerySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdReset: t.procedure
    .input(z.object({ projectId: z.uuid(), workspace_id: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsReset: t.procedure
    .input(z.object({ workspace_id: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdRun: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        workspace_id: z.string().min(1),
        night: z.string().exactOptional(),
        ignore_backfill: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalTopicsProjectsProjectIdNight: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        workspace_id: z.string().min(1),
        night: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InternalUsageProjects: t.procedure
    .input(UsageProjectsRequestSchema)
    .output(UsageProjectsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageBiDatasets: t.procedure.output(BiInformationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageBiExperiments: t.procedure.output(BiInformationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageBiSpans: t.procedure.output(BiInformationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageWorkspaceSpanCountsBreakdown: t.procedure
    .output(UsageByWorkspaceProjectUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InternalUsageWorkspaceSpanCounts: t.procedure.output(SpansCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageBiTraces: t.procedure.output(BiInformationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InternalUsageWorkspaceTraceCounts: t.procedure.output(TraceCountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateAgentConfigsBlueprints: t.procedure
    .input(AgentConfigCreateWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentConfigsBlueprints: t.procedure
    .input(AgentConfigCreateWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsProjectsProjectIdMasksMaskId: t.procedure
    .input(z.object({ project_id: z.uuid(), mask_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsEnvironments: t.procedure
    .input(AgentConfigEnvUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(
      z.object({ env_name: z.string(), project_id: z.uuid(), mask_id: z.uuid().exactOptional() }),
    )
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(z.object({ env_name: z.string(), project_id: z.uuid(), blueprint_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateAgentConfigsBlueprintsEnvironmentsEnvNameProjectsProjectId: t.procedure
    .input(z.object({ env_name: z.string(), project_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsBlueprintId: t.procedure
    .input(z.object({ blueprint_id: z.uuid(), mask_id: z.uuid().exactOptional() }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsProjectsProjectIdNamesName: t.procedure
    .input(z.object({ name: z.string(), project_id: z.uuid(), mask_id: z.uuid().exactOptional() }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsHistoryProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
      }),
    )
    .output(BlueprintPageHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsBlueprintIdDeltas: t.procedure
    .input(z.object({ blueprint_id: z.uuid() }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentConfigsBlueprintsLatestProjectsProjectId: t.procedure
    .input(z.object({ project_id: z.uuid(), mask_id: z.uuid().exactOptional() }))
    .output(AgentBlueprintPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentConfigsBlueprintsRemoveKeys: t.procedure
    .input(AgentConfigRemoveValuesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .output(AgentInsightsJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .output(AgentInsightsJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentInsightsJobsProjectId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        status: z.enum(['enabled', 'disabled']).meta({ description: 'New status for the job' }),
      }),
    )
    .output(AgentInsightsJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsJobsProjectIdTrigger: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAgentInsightsJobsProjectIdGuidance: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        guidance: z
          .string()
          .min(0)
          .max(5000)
          .meta({
            description:
              'Project guidance for Agent Insights runs. Empty or whitespace-only clears it',
          }),
      }),
    )
    .output(AgentInsightsJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAgentInsightsIssues: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        from_date: z.iso.date().exactOptional(),
        to_date: z.iso.date().exactOptional(),
        status: z.enum(['open', 'resolved', 'closed']).exactOptional(),
        severity: z.enum(['critical', 'high', 'medium', 'low']).exactOptional(),
        sorting: z.string().exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).max(100).default(10).exactOptional(),
      }),
    )
    .output(AgentInsightsIssuePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAgentInsightsIssues: t.procedure.input(AgentInsightsReportSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAgentInsightsIssuesIssueId: t.procedure
    .input(
      z.object({
        issue_id: z.uuid(),
        project_id: z.uuid(),
        from_date: z.iso.date().exactOptional(),
        to_date: z.iso.date().exactOptional(),
      }),
    )
    .output(AgentInsightsIssueWithDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAgentInsightsIssuesIssueId: t.procedure
    .input(
      z.object({
        issue_id: z.uuid(),
        project_id: z.uuid(),
        status: z.enum(['open', 'resolved', 'closed']),
        close_note: z
          .string()
          .min(0)
          .max(500)
          .meta({
            description:
              'Why the issue is closed as not useful. Stored only with status closed; any other status clears it',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAlerts: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(AlertPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAlerts: t.procedure.input(AlertWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateAlertsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAlertsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(AlertPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAlertsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(0).max(255).exactOptional(),
        enabled: z.boolean().exactOptional(),
        alert_type: z.enum(['general', 'slack', 'pagerduty']).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        custom_fields: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
              }),
          )
          .meta({
            description:
              "Optional user-defined key/value pairs, added as top-level keys of the alert's EventBridge event detail. Keys must not collide with the event's own keys.",
          })
          .exactOptional(),
        webhook: WebhookWriteSchema,
        triggers: z.array(AlertTriggerWriteSchema).exactOptional(),
        project_id: z
          .uuid()
          .meta({
            description:
              "Optional project scope for this alert. When set, the alert is scoped to the specified project. Do NOT also provide a 'scope:project' trigger config — the system will create it automatically from this field. Sending both project_id and a scope:project trigger config will result in an error.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAlertsWebhooksExamples: t.procedure
    .input(z.object({ alert_type: z.enum(['general', 'slack', 'pagerduty']).exactOptional() }))
    .output(WebhookExamplesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAlertsWebhooksTests: t.procedure
    .input(AlertWriteSchema)
    .output(WebhookTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnalyticsQueries: t.procedure
    .input(ScopedAnalyticsQueryRequestSchema)
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsAdd: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        ids: z
          .array(z.uuid())
          .min(1)
          .max(1000)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAnnotationQueues: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Filter annotation queues by name (partial match, case insensitive)',
          })
          .exactOptional(),
        filters: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    )
    .output(AnnotationQueuePagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueues: t.procedure.input(AnnotationQueueWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateAnnotationQueuesBatch: t.procedure
    .input(AnnotationQueueBatchWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAnnotationQueuesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(AnnotationQueuePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAnnotationQueuesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .exactOptional(),
        description: z.string().exactOptional(),
        instructions: z.string().exactOptional(),
        comments_enabled: z.boolean().exactOptional(),
        feedback_definition_names: z.array(z.string().min(1)).exactOptional(),
        annotators_per_item: z.int32().min(1).max(1000).exactOptional(),
        lock_timeout_seconds: z.int32().min(1).max(3600).exactOptional(),
        automation: AnnotationQueueAutomationSchema.exactOptional(),
        annotator_view: AnnotationQueueAnnotatorViewSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAnnotationQueuesQueueIdLocks: t.procedure
    .input(z.object({ queueId: z.uuid() }))
    .output(LocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAnnotationQueuesQueueIdItemsItemIdLock: t.procedure
    .input(z.object({ queueId: z.uuid(), itemId: z.uuid() }))
    .output(LockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsDelete: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        ids: z
          .array(z.uuid())
          .min(1)
          .max(1000)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAnnotationQueuesIdItemsSearch: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        ids: z
          .array(z.uuid())
          .min(1)
          .max(1000)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(AnnotationQueueItemsPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAssertionResults: t.procedure.input(AssertionResultBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAttachmentList: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(100).exactOptional(),
        project_id: z.uuid(),
        entity_type: z.enum(['trace', 'span']),
        entity_id: z.uuid(),
        path: z.string().min(1),
      }),
    )
    .output(AttachmentPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentUploadComplete: t.procedure
    .input(CompleteMultipartUploadRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentDelete: t.procedure
    .input(CompleteMultipartUploadRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAttachmentDownload: t.procedure
    .input(
      z.object({
        workspace_name: z.string().exactOptional(),
        container_id: z.uuid(),
        entity_type: z.enum(['trace', 'span']),
        entity_id: z.uuid(),
        file_name: z.string().min(1),
        mime_type: z.string().min(1),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAttachmentUploadStart: t.procedure
    .input(StartMultipartUploadRequestSchema)
    .output(StartMultipartUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateAttachmentUpload: t.procedure
    .input(
      z.object({
        file_name: z.string(),
        project_name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(0)
          .max(150)
          .meta({ description: 'If null, the default project is used' })
          .exactOptional(),
        mime_type: z.string().exactOptional(),
        entity_type: z.enum(['trace', 'span']),
        entity_id: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAuth: t.procedure.input(AuthDetailsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAuthWorkspace: t.procedure.output(WorkspaceNameHolderSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateAutomationsEvaluators: t.procedure
    .input(
      z.object({
        project_id: z.uuid().exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Filter automation rules with rule ID containing this value (partial match, like %id%)',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Filter automation rule evaluators by name (partial match, case insensitive)',
          })
          .exactOptional(),
        filters: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
      }),
    )
    .output(AutomationRuleEvaluatorPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAutomationsEvaluators: t.procedure
    .input(AutomationRuleEvaluatorWriteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateAutomationsEvaluatorsDelete: t.procedure
    .input(
      z.object({
        project_id: z.uuid().exactOptional(),
        ids: z
          .array(z.uuid())
          .min(1)
          .max(1000)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsId: t.procedure
    .input(z.object({ project_id: z.uuid().exactOptional(), id: z.uuid() }))
    .output(AutomationRuleEvaluatorPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateAutomationsEvaluatorsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(0).max(150),
        sampling_rate: z
          .float32()
          .nonnegative()
          .max(1)
          .meta({
            description:
              'Fraction of production (SDK-logged) items this rule scores, from 0 to 1. Trace rules ignore this value for experiment, playground and optimization traces and score them in full; span and thread rules only ever evaluate SDK-logged data.',
          })
          .exactOptional(),
        enabled: z.boolean().exactOptional(),
        trigger_scope: z.enum(['production', 'experiment', 'both']).exactOptional(),
        project_id: z
          .uuid()
          .meta({
            description:
              'Primary project ID (legacy field, maintained for backwards compatibility)',
          })
          .exactOptional(),
        project_ids: z
          .array(
            z
              .uuid()
              .meta({ description: 'Multiple project IDs (new field for multi-project support)' }),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Multiple project IDs (new field for multi-project support)' })
          .exactOptional(),
        type: z
          .enum([
            'llm_as_judge',
            'user_defined_metric_python',
            'trace_thread_llm_as_judge',
            'trace_thread_user_defined_metric_python',
            'span_llm_as_judge',
            'span_user_defined_metric_python',
          ])
          .exactOptional(),
        action: z.enum(['evaluator', 'annotation_queue_router']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsIdLogs: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        size: z.int32().min(1).default(1000).exactOptional(),
        trace_id: z.uuid().meta({ description: 'Only the logs about this trace' }).exactOptional(),
      }),
    )
    .output(LogPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateAutomationsEvaluatorsTracesTraceIdScoringStatuses: t.procedure
    .input(z.object({ trace_id: z.uuid() }))
    .output(OnlineScoringStatusListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateChatCompletions: t.procedure
    .input(ChatCompletionRequestSchema)
    .output(ChatCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDashboards: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter dashboards by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(DashboardPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDashboards: t.procedure
    .input(DashboardWriteSchema)
    .output(DashboardPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDashboardsDashboardId: t.procedure
    .input(z.object({ dashboardId: z.uuid() }))
    .output(DashboardPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDashboardsDashboardId: t.procedure
    .input(z.object({ dashboardId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDashboardsDashboardId: t.procedure
    .input(
      z.object({
        dashboardId: z.uuid(),
        name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(1)
          .max(120)
          .exactOptional(),
        type: z.enum(['multi_project', 'experiments']).exactOptional(),
        description: z.string().min(0).max(1000).exactOptional(),
        config: JsonNodePublicSchema.exactOptional(),
      }),
    )
    .output(DashboardPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDashboardsDeleteBatch: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDashboardsDashboardIdWidgetsWidgetIdQuery: t.procedure
    .input(
      z.object({
        dashboardId: z.uuid(),
        widgetId: z.string(),
        interval_start: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
          })
          .exactOptional(),
        interval_end: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
          })
          .exactOptional(),
      }),
    )
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdItemsChanges: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        override: z.boolean().default(false).exactOptional(),
        body: DatasetItemChangesPublicSchema,
      }),
    )
    .output(DatasetVersionPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsItemsBatch: t.procedure.input(DatasetItemBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateDatasets: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        with_experiments_only: z.boolean().exactOptional(),
        with_optimizations_only: z.boolean().exactOptional(),
        prompt_id: z.uuid().exactOptional(),
        project_id: z.uuid().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter datasets by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(DatasetPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasets: t.procedure.input(DatasetWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateDatasetsItems: t.procedure.input(DatasetItemBatchWriteSchema).mutation(() => {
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
      z.object({
        dataset_id: z.uuid(),
        span_ids: z
          .array(z.uuid().meta({ description: 'Set of span IDs to add to the dataset' }))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Set of span IDs to add to the dataset' }),
        enrichment_options: SpanEnrichmentOptionsSchema,
        evaluators: z
          .array(EvaluatorItemSchema)
          .meta({ description: 'Optional evaluators to apply to the created items' })
          .exactOptional(),
        execution_policy: ExecutionPolicySchema.exactOptional(),
        field_mappings: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
              }),
          )
          .meta({
            description:
              "Optional mapping of dataset item field name to a path into the span, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsDatasetIdItemsFromTraces: t.procedure
    .input(
      z.object({
        dataset_id: z.uuid(),
        trace_ids: z
          .array(z.uuid().meta({ description: 'Set of trace IDs to add to the dataset' }))
          .min(1)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Set of trace IDs to add to the dataset' }),
        enrichment_options: TraceEnrichmentOptionsSchema,
        evaluators: z
          .array(EvaluatorItemSchema)
          .meta({ description: 'Optional evaluators to apply to the created items' })
          .exactOptional(),
        execution_policy: ExecutionPolicySchema.exactOptional(),
        field_mappings: z
          .record(
            z.string(),
            z
              .string()
              .meta({
                description:
                  "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
              }),
          )
          .meta({
            description:
              "Optional mapping of dataset item field name to a path into the trace, e.g. 'input.input_text'. Takes precedence over the fields produced by enrichment_options. Ignored for test suite datasets.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DatasetPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateDatasetsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        description: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(0)
          .max(255)
          .exactOptional(),
        visibility: z.enum(['private', 'public']).exactOptional(),
        tags: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDatasetsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsDelete: t.procedure.input(DatasetIdentifierSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsItemsDelete: t.procedure.input(DatasetItemsDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateDatasetsDeleteBatch: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateDatasetsExportJobsJobIdDownload: t.procedure
    .input(z.object({ jobId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdExpansions: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        model: z
          .string()
          .min(1)
          .meta({
            description: 'The model to use for synthetic data generation',
            examples: ['gpt-4'],
          }),
        sample_count: z
          .int32()
          .min(1)
          .max(200)
          .meta({ description: 'Number of synthetic samples to generate', examples: [10] })
          .exactOptional(),
        preserve_fields: z
          .array(
            z
              .string()
              .meta({
                description: 'Fields to preserve patterns from original data',
                examples: ['["input","expected_output"]'],
              }),
          )
          .meta({
            description: 'Fields to preserve patterns from original data',
            examples: [['input', 'expected_output']],
          })
          .exactOptional(),
        variation_instructions: z
          .string()
          .meta({
            description: 'Additional instructions for data variation',
            examples: ['Create variations that test edge cases'],
          })
          .exactOptional(),
        custom_prompt: z
          .string()
          .meta({
            description: 'Custom prompt to use for generation instead of auto-generated one',
          })
          .exactOptional(),
        max_completion_tokens: z
          .int32()
          .min(100)
          .meta({
            description:
              'Maximum number of tokens for the LLM response. Required by Anthropic, used as maxOutputTokens for Gemini. If not provided, defaults to 4000 for Anthropic models only.',
          })
          .exactOptional(),
      }),
    )
    .output(DatasetExpansionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItems: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z
          .int32()
          .min(1)
          .default(10)
          .meta({
            description:
              'Page size. At most 100 when experiment_ids is omitted, since each item then carries a result per experiment',
          })
          .exactOptional(),
        experiment_ids: z
          .string()
          .meta({
            description:
              'JSON array of experiment IDs. Omit to include every regular experiment on the dataset (optimizer trial, mini-batch and mutation experiments are excluded); item filters are then evaluated against the newest version of each item that those experiments reference',
          })
          .exactOptional(),
        dataset_versions: z
          .string()
          .meta({
            description:
              "JSON array of dataset version hashes or tags, such as 'latest'. Only experiments run against one of these versions are included; omit for every version. Requires experiment_ids to be omitted. Returns 404 if any version does not exist",
          })
          .exactOptional(),
        filters: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
        search: z.string().exactOptional(),
        truncate: z
          .boolean()
          .meta({ description: 'Truncate image included in either input, output or metadata' })
          .exactOptional(),
      }),
    )
    .output(DatasetItemPageCompareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsRetrieve: t.procedure
    .input(DatasetIdentifierPublicSchema)
    .output(DatasetPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItemsStats: t.procedure
    .input(
      z.object({ id: z.uuid(), experiment_ids: z.string(), filters: z.string().exactOptional() }),
    )
    .output(ProjectStatsPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsExportJobsJobId: t.procedure
    .input(z.object({ jobId: z.uuid() }))
    .output(DatasetExportJobPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsExportJobs: t.procedure
    .output(z.array(DatasetExportJobPublicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsItemsItemId: t.procedure
    .input(z.object({ itemId: z.uuid() }))
    .output(DatasetItemPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsItemsItemId: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        id: z
          .uuid()
          .meta({
            description:
              'Stable item identifier.\nOn write, used as the upsert key.\nIf omitted, a new ID is generated.\nRemains the same across dataset versions\n',
          })
          .exactOptional(),
        trace_id: z.uuid().exactOptional(),
        span_id: z.uuid().exactOptional(),
        source: z.enum(['manual', 'trace', 'span', 'sdk']),
        data: JsonNodeSchema,
        description: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .exactOptional(),
        tags: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        evaluators: z.array(EvaluatorItemWriteSchema).exactOptional(),
        execution_policy: ExecutionPolicyWriteSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItems: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        version: z
          .string()
          .meta({ description: 'Version hash or tag to fetch specific dataset version' })
          .exactOptional(),
        filters: z.string().exactOptional(),
        truncate: z
          .boolean()
          .meta({ description: 'Truncate image included in either input, output or metadata' })
          .exactOptional(),
      }),
    )
    .output(DatasetItemPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdItemsExperimentsItemsOutputColumns: t.procedure
    .input(z.object({ id: z.uuid(), experiment_ids: z.string().exactOptional() }))
    .output(PageColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateDatasetsExportJobsJobIdMarkViewed: t.procedure
    .input(z.object({ jobId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdExport: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DatasetExportJobPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsItemsExperimentsItemsStream: t.procedure
    .input(DatasetExperimentItemStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsItemsStream: t.procedure
    .input(DatasetItemStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersionsDiff: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(DatasetVersionDiffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsHashVersionHashTags: t.procedure
    .input(z.object({ versionHash: z.string(), id: z.uuid(), tag: z.string().min(0).max(100) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateDatasetsIdVersionsVersionHashTagsTag: t.procedure
    .input(z.object({ versionHash: z.string(), tag: z.string(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersionsHashVersionHash: t.procedure
    .input(z.object({ versionHash: z.string(), id: z.uuid() }))
    .output(DatasetVersionPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateDatasetsIdVersionsHashVersionHash: t.procedure
    .input(
      z.object({
        versionHash: z.string(),
        id: z.uuid(),
        change_description: z
          .string()
          .meta({
            description: 'Optional description of changes in this version',
            examples: ['Updated baseline version'],
          })
          .exactOptional(),
        tags_to_add: z
          .array(
            z
              .string()
              .min(0)
              .max(100)
              .meta({
                description: 'Optional list of tags to add to this version',
                examples: ['["production","reviewed"]'],
              }),
          )
          .min(0)
          .max(100)
          .meta({
            description: 'Optional list of tags to add to this version',
            examples: [['production', 'reviewed']],
          })
          .exactOptional(),
      }),
    )
    .output(DatasetVersionPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateDatasetsIdVersions: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        id: z.uuid(),
      }),
    )
    .output(DatasetVersionPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsRestore: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        version_ref: z.string().min(1).meta({ description: 'Version hash or tag to restore from' }),
      }),
    )
    .output(DatasetVersionPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateDatasetsIdVersionsRetrieve: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        version_name: z
          .string()
          .regex(/^v\d+$/)
          .min(1)
          .meta({
            description: "Version name in format 'vN' (e.g., 'v1', 'v373')",
            examples: ['v1'],
          }),
      }),
    )
    .output(DatasetVersionPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateEnvironments: t.procedure.output(EnvironmentPagePublicSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateEnvironments: t.procedure.input(EnvironmentWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateEnvironmentsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateEnvironmentsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EnvironmentPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateEnvironmentsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .min(0)
          .max(150)
          .exactOptional(),
        description: z.string().min(0).max(500).exactOptional(),
        color: z.string().min(0).max(20).exactOptional(),
        position: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateExperimentsBatch: t.procedure.input(ExperimentBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateExperimentsCancel: t.procedure.input(IdsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateExperiments: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        datasetId: z.uuid().exactOptional(),
        optimization_id: z.uuid().exactOptional(),
        types: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter experiments by name (partial match, case insensitive)' })
          .exactOptional(),
        dataset_deleted: z.boolean().exactOptional(),
        prompt_id: z.uuid().exactOptional(),
        project_id: z.uuid().exactOptional(),
        project_deleted: z.boolean().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        experiment_ids: z
          .string()
          .meta({ description: 'Filter experiments by a list of experiment IDs' })
          .exactOptional(),
        force_sorting: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
          })
          .exactOptional(),
      }),
    )
    .output(ExperimentPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperiments: t.procedure.input(ExperimentWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateExperimentsItems: t.procedure.input(ExperimentItemsBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateExperimentsItemsDelete: t.procedure
    .input(ExperimentItemsDeleteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsDelete: t.procedure.input(DeleteIdsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateExperimentsExecute: t.procedure
    .input(ExperimentExecutionRequestSchema)
    .output(ExperimentExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateExperimentsItemsBulk: t.procedure
    .input(ExperimentItemBulkUploadExperimentItemBulkWriteViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsFeedbackScoresNames: t.procedure
    .input(
      z.object({
        experiment_ids: z.string().exactOptional(),
        project_id: z.uuid().exactOptional(),
      }),
    )
    .output(FeedbackScoreNamesPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsGroups: t.procedure
    .input(
      z.object({
        groups: z.string().exactOptional(),
        types: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter experiments by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        project_deleted: z.boolean().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(ExperimentGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsGroupsAggregations: t.procedure
    .input(
      z.object({
        groups: z.string().exactOptional(),
        types: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter experiments by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        project_deleted: z
          .boolean()
          .meta({ description: 'Filter experiments by deleted projects' })
          .exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(ExperimentGroupAggregationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsFinish: t.procedure.input(DeleteIdsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateExperimentsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ExperimentPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateExperimentsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .exactOptional(),
        metadata: JsonNodeSchema.exactOptional(),
        tags: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags' })
          .exactOptional(),
        tags_to_add: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags to add' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags to add' })
          .exactOptional(),
        tags_to_remove: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags to remove' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags to remove' })
          .exactOptional(),
        type: z.enum(['regular', 'trial', 'mini-batch', 'mutation']).exactOptional(),
        status: z
          .enum(['running', 'completed', 'cancelled', 'failed'])
          .meta({ description: 'The status of the experiment' })
          .exactOptional(),
        experiment_scores: z.array(ExperimentScoreSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateExperimentsItemsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ExperimentItemPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsItemsStream: t.procedure
    .input(ExperimentItemStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateExperimentsStream: t.procedure
    .input(ExperimentStreamRequestPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateFeedbackDefinitions: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Filter feedback definitions by name (partial match, case insensitive)',
          })
          .exactOptional(),
        type: z.enum(['numerical', 'categorical', 'boolean']).exactOptional(),
      }),
    )
    .output(FeedbackDefinitionPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateFeedbackDefinitions: t.procedure.input(FeedbackCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateFeedbackDefinitionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(FeedbackPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateFeedbackDefinitionsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        description: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description: 'Optional description for the feedback definition',
            examples: ['This feedback definition is used to rate response quality'],
          })
          .exactOptional(),
        type: z.enum(['numerical', 'categorical', 'boolean']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateFeedbackDefinitionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateFeedbackDefinitionsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateGuardrailsModelsIdRunsRunIdCancel: t.procedure
    .input(z.object({ id: z.uuid(), runId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModels: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter models by name (partial match, case insensitive)' })
          .exactOptional(),
        usable_only: z
          .boolean()
          .default(false)
          .meta({ description: 'Only the models with a serving run, the ones a rule can use' })
          .exactOptional(),
        latest_run_status: z
          .enum(['queued', 'running', 'completed', 'failed', 'cancelled'])
          .meta({ description: "Filter models by their latest run's status" })
          .exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    )
    .output(GuardrailModelPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsModels: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateGuardrailsModelsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GuardrailModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateGuardrailsModelsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateGuardrailsModelsId: t.procedure
    .input(z.object({ id: z.uuid(), description: z.string().min(0).max(1000) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModelsIdRuns: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
      }),
    )
    .output(GuardrailTrainingRunPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsModelsIdRuns: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsModelsIdRunsRunId: t.procedure
    .input(z.object({ id: z.uuid(), runId: z.uuid() }))
    .output(GuardrailTrainingRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateGuardrailsPolicies: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter policies by name (partial match, case insensitive)' })
          .exactOptional(),
        names: z
          .string()
          .meta({
            description: 'Filter policies by exact names, ignoring case, as a JSON array of names',
          })
          .exactOptional(),
        execution_scope: z
          .enum(['on_request', 'global'])
          .meta({ description: 'Filter policies by execution scope' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    )
    .output(GuardrailPolicyPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrailsPolicies: t.procedure.input(GuardrailPolicyWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateGuardrailsPoliciesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(GuardrailPolicyPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateGuardrailsPoliciesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .min(0)
          .max(255)
          .meta({
            description:
              'The SDK names policies by name, so it is unique in the workspace, ignoring case',
          }),
        description: z.string().min(0).max(1000).exactOptional(),
        execution_scope: z
          .enum(['on_request', 'global'])
          .default('on_request')
          .meta({
            description:
              'on_request applies the policy when the SDK names it, global applies it to every guardrail built from stored policies in the workspace. Missing or null means on_request',
          })
          .exactOptional(),
        rules: z
          .array(GuardrailPolicyRuleWriteSchema)
          .min(1)
          .meta({ description: 'At most one rule per type' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateGuardrailsPoliciesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateGuardrails: t.procedure.input(GuardrailBatchWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateGuardrailsValidations: t.procedure
    .input(GuardrailsValidationRequestSchema)
    .output(GuardrailsValidationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateInsightsViews: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter insights views by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(DashboardPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateInsightsViews: t.procedure
    .input(DashboardWriteSchema)
    .output(DashboardPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(z.object({ insightsViewId: z.uuid() }))
    .output(DashboardPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(z.object({ insightsViewId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateInsightsViewsInsightsViewId: t.procedure
    .input(
      z.object({
        insightsViewId: z.uuid(),
        name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(1)
          .max(120)
          .exactOptional(),
        type: z.enum(['multi_project', 'experiments']).exactOptional(),
        description: z.string().min(0).max(1000).exactOptional(),
        config: JsonNodePublicSchema.exactOptional(),
      }),
    )
    .output(DashboardPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateInsightsViewsDeleteBatch: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateInsightsViewsInsightsViewIdWidgetsWidgetIdQuery: t.procedure
    .input(
      z.object({
        insightsViewId: z.uuid(),
        widgetId: z.string(),
        interval_start: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Start of the date range, bound to {{window_start}} in the dashboard saved query. Omit for all time.',
          })
          .exactOptional(),
        interval_end: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'End of the date range, bound to {{window_end}} in the dashboard saved query. Omit for now.',
          })
          .exactOptional(),
      }),
    )
    .output(AnalyticsQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLlmModels: t.procedure.output(z.string()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateLlmModelsProfiles: t.procedure
    .output(z.record(z.string(), ModelParamsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLlmProviderKeyDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateLlmProviderKey: t.procedure.output(ProviderApiKeyPagePublicSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateLlmProviderKey: t.procedure.input(ProviderApiKeyWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateLlmProviderKeyId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ProviderApiKeyPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateLlmProviderKeyId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        api_key: z.string().exactOptional(),
        name: z.string().min(0).max(150).exactOptional(),
        provider_name: z
          .string()
          .min(0)
          .max(150)
          .meta({
            description:
              'Provider name - can be set to migrate legacy custom LLM or Bedrock providers to the new multi-provider format. Once set, it cannot be changed. Should only be set for custom LLM and Bedrock providers.',
            examples: ['ollama'],
          })
          .exactOptional(),
        headers: z.record(z.string(), z.string()).exactOptional(),
        configuration: z.record(z.string(), z.string()).exactOptional(),
        base_url: z.string().exactOptional(),
        auth_config: ProviderAuthConfigSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLlmProviderKeyOpenrouterRegion: t.procedure
    .output(OpenRouterRegionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLlmProviderKeyAuthConfigTest: t.procedure
    .input(ProviderAuthCheckSchema)
    .output(ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersJobsJobIdLogs: t.procedure
    .input(z.object({ jobId: z.uuid(), offset: z.int32().min(0).default(0).exactOptional() }))
    .output(z.array(LocalRunnerLogEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdLogs: t.procedure
    .input(z.object({ jobId: z.uuid(), body: z.array(LocalRunnerLogEntrySchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdCancel: t.procedure
    .input(z.object({ jobId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommands: t.procedure
    .input(
      z.object({
        runnerId: z.uuid(),
        type: z.enum(['ReadFile', 'WriteFile', 'EditFile', 'ListFiles', 'SearchFiles', 'Exec']),
        args: JsonNodeSchema,
        timeout_seconds: z.int32().exactOptional(),
      }),
    )
    .output(BridgeCommandSubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobs: t.procedure
    .input(CreateLocalRunnerJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerId: t.procedure
    .input(z.object({ runnerId: z.uuid() }))
    .output(LocalRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateLocalRunnersRunnerId: t.procedure
    .input(z.object({ runnerId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandId: t.procedure
    .input(
      z.object({
        runnerId: z.uuid(),
        commandId: z.uuid(),
        wait: z.boolean().default(false).exactOptional(),
        timeout: z.int32().default(30).exactOptional(),
      }),
    )
    .output(BridgeCommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersJobsJobId: t.procedure
    .input(z.object({ jobId: z.uuid() }))
    .output(LocalRunnerJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdHeartbeats: t.procedure
    .input(z.object({ runnerId: z.uuid(), capabilities: z.array(z.string()).exactOptional() }))
    .output(LocalRunnerHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunnersRunnerIdJobs: t.procedure
    .input(
      z.object({
        runnerId: z.uuid(),
        project_id: z.uuid().exactOptional(),
        page: z.int32().min(0).default(0).exactOptional(),
        size: z.int32().min(1).default(25).exactOptional(),
      }),
    )
    .output(LocalRunnerJobPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateLocalRunners: t.procedure
    .input(
      z.object({
        project_id: z.uuid(),
        status: z.enum(['pairing', 'connected', 'disconnected']).exactOptional(),
        page: z.int32().min(0).default(0).exactOptional(),
        size: z.int32().min(1).default(25).exactOptional(),
      }),
    )
    .output(LocalRunnerPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsNext: t.procedure
    .input(z.object({ runnerId: z.uuid(), max_commands: z.int32().exactOptional() }))
    .output(BridgeCommandBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdJobsNext: t.procedure
    .input(z.object({ runnerId: z.uuid() }))
    .output(LocalRunnerJobSchema.nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateLocalRunnersRunnerIdChecklist: t.procedure
    .input(z.object({ runnerId: z.uuid(), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateLocalRunnersRunnerIdAgents: t.procedure
    .input(z.object({ runnerId: z.uuid(), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersRunnerIdBridgeCommandsCommandIdResults: t.procedure
    .input(
      z.object({
        runnerId: z.uuid(),
        commandId: z.uuid(),
        status: z.enum(['pending', 'picked_up', 'completed', 'failed', 'timed_out']),
        result: JsonNodeSchema.exactOptional(),
        error: JsonNodeSchema.exactOptional(),
        duration_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateLocalRunnersJobsJobIdResults: t.procedure
    .input(
      z.object({
        jobId: z.uuid(),
        status: z.enum(['pending', 'running', 'completed', 'failed', 'cancelled']),
        result: JsonNodeSchema.exactOptional(),
        error: z.string().exactOptional(),
        trace_id: z.uuid().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationSpans: t.procedure
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationThreads: t.procedure
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateManualEvaluationTraces: t.procedure
    .input(ManualEvaluationRequestSchema)
    .output(ManualEvaluationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateOllamaModels: t.procedure
    .input(OllamaInstanceBaseUrlRequestSchema)
    .output(z.array(OllamaModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateOllamaTestConnection: t.procedure
    .input(OllamaInstanceBaseUrlRequestSchema)
    .output(OllamaConnectionTestResponseSchema)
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
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        dataset_id: z.uuid().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter optimizations by name (partial match, case insensitive)' })
          .exactOptional(),
        dataset_name: z
          .string()
          .meta({ description: 'Filter optimizations by dataset name (partial match)' })
          .exactOptional(),
        dataset_deleted: z.boolean().exactOptional(),
        project_id: z.uuid().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(OptimizationPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateOptimizations: t.procedure.input(OptimizationWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateOptimizations: t.procedure.input(OptimizationWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateOptimizationsDelete: t.procedure.input(DeleteIdsHolderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateOptimizationsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OptimizationPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateOptimizationsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().exactOptional(),
        status: z
          .enum(['running', 'completed', 'cancelled', 'initialized', 'error'])
          .exactOptional(),
        error_info: ErrorInfoSchema.exactOptional(),
        metadata: JsonListStringSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateOptimizationsStudioIdLogs: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OptimizationStudioLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePairingSessionsSessionIdActivate: t.procedure
    .input(
      z.object({
        sessionId: z.uuid(),
        runner_name: z.string().min(0).max(128),
        hmac: z.string().min(43).max(44),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePairingSessions: t.procedure
    .input(CreateSessionRequestSchema)
    .output(CreateSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdAlerts: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(AlertPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdDashboards: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter dashboards by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(DashboardPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdDatasets: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        with_experiments_only: z.boolean().exactOptional(),
        with_optimizations_only: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter datasets by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(DatasetPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdExperiments: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        datasetId: z.uuid().exactOptional(),
        optimization_id: z.uuid().exactOptional(),
        types: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter experiments by name (partial match, case insensitive)' })
          .exactOptional(),
        dataset_deleted: z.boolean().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        experiment_ids: z
          .string()
          .meta({ description: 'Filter experiments by a list of experiment IDs' })
          .exactOptional(),
        force_sorting: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Force sorting even when exceeding the endpoint result set limit. May result in slower queries',
          })
          .exactOptional(),
      }),
    )
    .output(ExperimentPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdOptimizations: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        dataset_id: z.uuid().exactOptional(),
        dataset_name: z.string().exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter optimizations by name (partial match, case insensitive)' })
          .exactOptional(),
        dataset_deleted: z.boolean().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(OptimizationPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdPrompts: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter prompts by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(PromptPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjects: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter projects by name (partial match, case insensitive)' })
          .exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    )
    .output(ProjectPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjects: t.procedure.input(ProjectWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateProjectsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ProjectPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateProjectsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateProjectsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(0)
          .max(150)
          .exactOptional(),
        description: z.string().min(0).max(255).exactOptional(),
        visibility: z.enum(['private', 'public']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateProjectsFeedbackScoresNames: t.procedure
    .input(z.object({ project_ids: z.string().exactOptional() }))
    .output(FeedbackScoreNamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsIdTokenUsageNames: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(TokenUsageNamesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsIdKpiCards: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        entity_type: z.enum(['traces', 'spans', 'threads']),
        filters: z.string().exactOptional(),
        interval_start: z.iso.datetime({ offset: true }),
        interval_end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(KpiCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsIdMetrics: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        metric_type: z
          .enum([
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
          ])
          .exactOptional(),
        interval: z.enum(['HOURLY', 'DAILY', 'WEEKLY', 'TOTAL']).exactOptional(),
        interval_start: z.iso.datetime({ offset: true }).exactOptional(),
        interval_end: z.iso.datetime({ offset: true }).exactOptional(),
        span_filters: z.array(SpanFilterPublicSchema).exactOptional(),
        trace_filters: z.array(TraceFilterPublicSchema).exactOptional(),
        thread_filters: z.array(TraceThreadFilterPublicSchema).exactOptional(),
        breakdown: BreakdownConfigPublicSchema.exactOptional(),
      }),
    )
    .output(ProjectMetricResponsePublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsStats: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter projects by name (partial match, case insensitive)' })
          .exactOptional(),
        filters: z.string().exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When set, scope the project metrics from this time (ISO-8601 format); omitted keeps the all-time aggregates',
          })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Scope the project metrics up to this time (ISO-8601 format). Must be after 'from_time'.",
          })
          .exactOptional(),
        sorting: z.string().exactOptional(),
      }),
    )
    .output(ProjectStatsSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsRetrieve: t.procedure
    .input(ProjectRetrieveDetailedSchema)
    .output(ProjectDetailedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePrompts: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        name: z
          .string()
          .meta({ description: 'Filter prompts by name (partial match, case insensitive)' })
          .exactOptional(),
        project_id: z.uuid().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(PromptPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePrompts: t.procedure.input(PromptWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivatePromptsVersions: t.procedure
    .input(CreatePromptVersionDetailSchema)
    .output(PromptVersionDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivatePromptsVersions: t.procedure.input(PromptVersionBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivatePromptsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        mask_id: z.uuid().exactOptional(),
        environment: z
          .string()
          .regex(/^[A-Za-z0-9_-]+$/)
          .min(0)
          .max(150)
          .exactOptional(),
      }),
    )
    .output(PromptDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivatePromptsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        description: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(0)
          .max(255)
          .exactOptional(),
        tags: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivatePromptsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivatePromptsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivatePromptsByCommitCommit: t.procedure
    .input(z.object({ commit: z.string().regex(/^[a-zA-Z0-9]{8}$/) }))
    .output(PromptDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsVersionsVersionId: t.procedure
    .input(z.object({ versionId: z.uuid() }))
    .output(PromptVersionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsPromptIdVersionsByNumberVersionNumber: t.procedure
    .input(z.object({ promptId: z.uuid(), versionNumber: z.string().regex(/v\d+/).min(0).max(10) }))
    .output(PromptVersionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivatePromptsIdVersions: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        search: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(PromptVersionPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsRetrieveByCommits: t.procedure
    .input(PromptVersionCommitsRequestPublicSchema)
    .output(z.array(PromptVersionLinkPublicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsPromptIdVersionsVersionIdRestore: t.procedure
    .input(z.object({ promptId: z.uuid(), versionId: z.uuid() }))
    .output(PromptVersionDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsVersionsRetrieve: t.procedure
    .input(PromptVersionRetrieveDetailSchema)
    .output(PromptVersionDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivatePromptsVersionsRetrieveByIds: t.procedure
    .input(PromptVersionIdsRequestDetailSchema)
    .output(z.array(PromptVersionDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivatePromptsVersionsVersionIdEnvironments: t.procedure
    .input(
      z.object({
        versionId: z.uuid(),
        environments: z
          .array(
            z
              .string()
              .regex(/^[A-Za-z0-9_-]+$/)
              .min(0)
              .max(150),
          )
          .min(0)
          .max(100)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdActivities: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).max(100).default(10).exactOptional(),
      }),
    )
    .output(RecentActivityPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateReportFailures: t.procedure
    .input(
      z.object({
        type: z.literal('agent_insights'),
        project_id: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).max(100).default(10).exactOptional(),
      }),
    )
    .output(ReportFailurePageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateReportFailures: t.procedure.input(ReportFailureSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateProjectsProjectIdReportsReportIdComplete: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        reportId: z.uuid(),
        content: z.string().exactOptional(),
        status: z.enum(['pending', 'completed', 'failed']),
        session_id: z.string().exactOptional(),
        recommended_actions: JsonNodeSchema.exactOptional(),
        failure_reason: z
          .string()
          .min(0)
          .max(64)
          .meta({
            description:
              "Why the report failed. Only 'out_of_credits' is acted on; any other value is recorded but renders as a generic failure.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateProjectsProjectIdReportsGenerate: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .output(GenerateReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdReportsPreferences: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .output(ReportPreferenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateProjectsProjectIdReportsPreferences: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        project_id: z.uuid().exactOptional(),
        enabled: z.boolean().exactOptional(),
        schedule_time: z
          .string()
          .regex(/\d{2}:\d{2}:\d{2}/)
          .exactOptional(),
        custom_prompt: z.string().min(0).max(5000).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ReportPreferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateProjectsProjectIdReports: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).max(100).default(10).exactOptional(),
      }),
    )
    .output(OllieReportPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateRetentionRules: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        include_inactive: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RetentionRulePagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateRetentionRules: t.procedure
    .input(RetentionRuleWriteSchema)
    .output(RetentionRulePublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateRetentionRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.uuid() }))
    .output(RetentionRulePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateRetentionRulesRuleId: t.procedure
    .input(z.object({ ruleId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateToggles: t.procedure.output(ServiceTogglesConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateSpansIdComments: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        text: z.string().min(1),
        source_queue_id: z.uuid().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateSpansIdFeedbackScores: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        category_name: z.string().exactOptional(),
        value: z.number().min(-1000000000).max(1000000000),
        reason: z.string().exactOptional(),
        source: z.enum(['ui', 'sdk', 'online_scoring']),
        source_queue_id: z.uuid().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
        value_by_author: z
          .record(z.string(), ValueEntrySchema)
          .meta({ readOnly: true })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansBatch: t.procedure.input(SpanBatchWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateSpansBatch: t.procedure.input(SpanBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateSpans: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        project_name: z.string().exactOptional(),
        project_id: z.uuid().exactOptional(),
        trace_id: z.uuid().exactOptional(),
        type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
        filters: z.string().exactOptional(),
        truncate: z
          .boolean()
          .default(false)
          .meta({ description: 'Truncate input, output and metadata to slim payloads' })
          .exactOptional(),
        strip_attachments: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across span fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter spans created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
      }),
    )
    .output(SpanPagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpans: t.procedure.input(SpanWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateSpansId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        strip_attachments: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
          })
          .exactOptional(),
      }),
    )
    .output(SpanPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateSpansId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateSpansId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        project_name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(0)
          .max(150)
          .meta({ description: 'If null and project_id not specified, Default Project is assumed' })
          .exactOptional(),
        project_id: z
          .uuid()
          .meta({
            description: 'If null and project_name not specified, Default Project is assumed',
          })
          .exactOptional(),
        trace_id: z.uuid(),
        parent_span_id: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        input: JsonListStringSchema.exactOptional(),
        output: JsonListStringSchema.exactOptional(),
        metadata: JsonListStringSchema.exactOptional(),
        model: z.string().exactOptional(),
        provider: z.string().exactOptional(),
        tags: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags' })
          .exactOptional(),
        tags_to_add: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags to add' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags to add' })
          .exactOptional(),
        tags_to_remove: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags to remove' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags to remove' })
          .exactOptional(),
        usage: z.record(z.string(), z.int32()).exactOptional(),
        total_estimated_cost: z.number().nonnegative().exactOptional(),
        error_info: ErrorInfoSchema.exactOptional(),
        ttft: z.number().exactOptional(),
        source: z
          .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
          .exactOptional(),
        environment: z.string().min(0).max(150).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateSpansCommentsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateSpansIdFeedbackScoresDelete: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        author: z.string().exactOptional(),
        source_queue_id: z.uuid().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansFeedbackScoresNames: t.procedure
    .input(
      z.object({
        project_id: z.uuid().exactOptional(),
        type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
      }),
    )
    .output(FeedbackScoreNamesPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansSpanIdCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.uuid(), spanId: z.uuid() }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateSpansStats: t.procedure
    .input(
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        trace_id: z.uuid().exactOptional(),
        type: z.enum(['general', 'tool', 'llm', 'guardrail']).exactOptional(),
        filters: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across span fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter spans created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter spans created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
      }),
    )
    .output(ProjectStatsPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateSpansFeedbackScores: t.procedure.input(FeedbackScoreBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateSpansSearch: t.procedure.input(SpanSearchStreamRequestPublicSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateSpansExists: t.procedure
    .input(
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        source: z
          .string()
          .meta({
            description:
              "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
          })
          .exactOptional(),
      }),
    )
    .output(ExistenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateSpansCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.uuid(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        text: z.string().min(1),
        source_queue_id: z.uuid().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTopics: t.procedure
    .input(z.object({ project_id: z.uuid() }))
    .output(ProjectTopicsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsIdComments: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        text: z.string().min(1),
        source_queue_id: z.uuid().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesIdComments: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        text: z.string().min(1),
        source_queue_id: z.uuid().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesIdFeedbackScores: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        category_name: z.string().exactOptional(),
        value: z.number().min(-1000000000).max(1000000000),
        reason: z.string().exactOptional(),
        source: z.enum(['ui', 'sdk', 'online_scoring']),
        source_queue_id: z.uuid().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
        value_by_author: z
          .record(z.string(), ValueEntrySchema)
          .meta({ readOnly: true })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesBatch: t.procedure.input(TraceBatchWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateTracesBatch: t.procedure.input(TraceBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateTracesThreadsBatch: t.procedure.input(TraceThreadBatchUpdateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateTracesThreadsClose: t.procedure
    .input(TraceThreadBatchIdentifierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTraces: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        project_name: z.string().exactOptional(),
        project_id: z.uuid().exactOptional(),
        filters: z.string().exactOptional(),
        truncate: z
          .boolean()
          .default(false)
          .meta({ description: 'Truncate input, output and metadata to slim payloads' })
          .exactOptional(),
        strip_attachments: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          })
          .exactOptional(),
        sorting: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across trace fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter traces created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
        annotation_queue_id: z
          .uuid()
          .meta({
            description:
              'Filter traces belonging to this annotation queue and scope feedback scores/comments to it',
          })
          .exactOptional(),
      }),
    )
    .output(TracePagePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTraces: t.procedure.input(TraceWriteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateTracesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        strip_attachments: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects attachment content from S3 (default: false for backward compatibility)',
          })
          .exactOptional(),
      }),
    )
    .output(TracePublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateTracesId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateTracesId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        project_name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(0)
          .max(150)
          .meta({ description: 'If null and project_id not specified, Default Project is assumed' })
          .exactOptional(),
        project_id: z
          .uuid()
          .meta({
            description: 'If null and project_name not specified, Default Project is assumed',
          })
          .exactOptional(),
        name: z.string().exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        input: JsonListStringSchema.exactOptional(),
        output: JsonListStringSchema.exactOptional(),
        metadata: JsonListStringSchema.exactOptional(),
        tags: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags' })
          .exactOptional(),
        tags_to_add: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags to add' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags to add' })
          .exactOptional(),
        tags_to_remove: z
          .array(z.string().min(0).max(100).meta({ description: 'Tags to remove' }))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Tags to remove' })
          .exactOptional(),
        error_info: ErrorInfoSchema.exactOptional(),
        thread_id: z.string().exactOptional(),
        ttft: z.number().exactOptional(),
        source: z
          .enum(['sdk', 'experiment', 'playground', 'optimization', 'evaluator'])
          .exactOptional(),
        environment: z.string().min(0).max(150).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsCommentsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateTracesThreadsFeedbackScoresDelete: t.procedure
    .input(DeleteThreadFeedbackScoresSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesCommentsDelete: t.procedure.input(BatchDeleteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateTracesIdFeedbackScoresDelete: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1),
        author: z.string().exactOptional(),
        source_queue_id: z.uuid().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsDelete: t.procedure.input(DeleteTraceThreadsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateTracesDelete: t.procedure.input(BatchDeleteByProjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateTracesFeedbackScoresNames: t.procedure
    .input(z.object({ project_id: z.uuid().exactOptional() }))
    .output(FeedbackScoreNamesPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsFeedbackScoresNames: t.procedure
    .input(z.object({ project_id: z.uuid().exactOptional() }))
    .output(FeedbackScoreNamesPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesStats: t.procedure
    .input(
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across trace fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter traces created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter traces created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
        annotation_queue_id: z
          .uuid()
          .meta({
            description:
              'Compute stats over the traces belonging to this annotation queue and scope feedback scores to it',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectStatsPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsThreadIdCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.uuid(), threadId: z.uuid() }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreadsStats: t.procedure
    .input(
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across thread fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter trace threads created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
      }),
    )
    .output(ProjectStatsPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesTraceIdCommentsCommentId: t.procedure
    .input(z.object({ commentId: z.uuid(), traceId: z.uuid() }))
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesThreadsRetrieve: t.procedure
    .input(TraceThreadIdentifierSchema)
    .output(TraceThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesThreads: t.procedure
    .input(
      z.object({
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).default(10).exactOptional(),
        project_name: z.string().exactOptional(),
        project_id: z.uuid().exactOptional(),
        truncate: z
          .boolean()
          .default(false)
          .meta({ description: 'Truncate input, output and metadata to slim payloads' })
          .exactOptional(),
        strip_attachments: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, returns attachment references like [file.png]; if false, downloads and reinjects stripped attachments',
          })
          .exactOptional(),
        filters: z.string().exactOptional(),
        sorting: z.string().exactOptional(),
        exclude: z
          .string()
          .meta({
            description:
              'Enrichment fields to leave out of each thread, e.g. ["annotation_queues"]',
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'Full-text search across thread fields' })
          .exactOptional(),
        from_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Filter trace threads created from this time (ISO-8601 format).' })
          .exactOptional(),
        to_time: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Filter trace threads created up to this time (ISO-8601 format). If not provided, defaults to current time. Must be after 'from_time'.",
          })
          .exactOptional(),
        annotation_queue_id: z
          .uuid()
          .meta({
            description:
              'Filter threads belonging to this annotation queue and scope feedback scores/comments to it',
          })
          .exactOptional(),
      }),
    )
    .output(TraceThreadPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesThreadsOpen: t.procedure.input(TraceThreadIdentifierSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PrivateTracesThreadsFeedbackScores: t.procedure
    .input(FeedbackScoreBatchThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateTracesFeedbackScores: t.procedure.input(FeedbackScoreBatchSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateTracesThreadsSearch: t.procedure
    .input(TraceThreadSearchStreamRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateTracesSearch: t.procedure
    .input(TraceSearchStreamRequestPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateTracesExists: t.procedure
    .input(
      z.object({
        project_id: z.uuid().exactOptional(),
        project_name: z.string().exactOptional(),
        source: z
          .string()
          .meta({
            description:
              "Restrict the probe to a single ingestion source (e.g. 'sdk' for the Logs empty state), matching the rendered list's logs-source scope. Omit to probe any source.",
          })
          .exactOptional(),
        thread_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, only considers traces that belong to a thread (thread_id is set) — used by the Threads empty state.',
          })
          .exactOptional(),
      }),
    )
    .output(ExistenceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesThreadsThreadModelId: t.procedure
    .input(
      z.object({
        threadModelId: z.uuid(),
        tags: z
          .array(z.string().min(0).max(100))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags_to_add: z
          .array(z.string().min(0).max(100))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        tags_to_remove: z
          .array(z.string().min(0).max(100))
          .min(0)
          .max(50)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesThreadsCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.uuid(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        text: z.string().min(1),
        source_queue_id: z.uuid().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PrivateTracesCommentsCommentId: t.procedure
    .input(
      z.object({
        commentId: z.uuid(),
        id: z.uuid().meta({ readOnly: true }).exactOptional(),
        text: z.string().min(1),
        source_queue_id: z.uuid().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        last_updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_by: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated_by: z.string().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateViews: t.procedure
    .input(ViewCreateSchema)
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsIdVersions: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        page: z.int32().min(1).default(1).exactOptional(),
        size: z.int32().min(1).max(100).default(10).exactOptional(),
      }),
    )
    .output(ViewVersionPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateViewsIdVersions: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        summary: z
          .string()
          .min(0)
          .max(500)
          .meta({ description: 'What changed, one line' })
          .exactOptional(),
        author: z
          .enum(['user', 'ollie', 'agent'])
          .meta({
            description:
              'Who produced the version: user (default), ollie or agent. Informational only',
          })
          .exactOptional(),
        type: z.literal('html').meta({ description: 'View type' }),
        engine_version: z
          .int32()
          .min(1)
          .meta({ description: 'HTML contract version the view was written against' }),
        libraries: z
          .array(
            z
              .string()
              .regex(/^[a-z][a-z0-9-]*$/)
              .min(0)
              .max(50)
              .meta({
                description: 'Libraries the host loads before the view runs; none when omitted',
              }),
          )
          .min(0)
          .max(10)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Libraries the host loads before the view runs; none when omitted' })
          .exactOptional(),
        inputs: z
          .record(z.string(), ViewInputSchema)
          .meta({
            description:
              'Input name to data source, one or several; the view receives one data object with a key per input',
          }),
        html: z
          .string()
          .min(0)
          .max(1000000)
          .meta({ description: 'The view: HTML, CSS and script rendered in a sandboxed iframe' }),
      }),
    )
    .output(ViewVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateViewsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1PrivateViewsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z
          .string()
          .regex(/(?s)^\s*(\S.*\S|\S)\s*$/)
          .min(0)
          .max(150)
          .exactOptional(),
        description: z
          .string()
          .min(0)
          .max(1000)
          .meta({ description: 'Omit to keep the description; an empty or blank string clears it' })
          .exactOptional(),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateViewsIdVersionsVersion: t.procedure
    .input(z.object({ id: z.uuid(), version: z.int32().min(1) }))
    .output(ViewVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateViewsIdVersionsVersion: t.procedure
    .input(z.object({ id: z.uuid(), version: z.int32().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateViewsIdCurrent: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        version: z
          .int32()
          .min(1)
          .meta({ description: 'An existing version number of the view, starting at 1' }),
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateWelcomeWizard: t.procedure.output(WelcomeWizardTrackingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateWelcomeWizard: t.procedure.input(WelcomeWizardSubmissionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PrivateWorkspacePermissions: t.procedure.output(WorkspaceUserPermissionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateWorkspacesCostsSummaries: t.procedure
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(ResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PrivateWorkspacesConfigurations: t.procedure
    .output(WorkspaceConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PrivateWorkspacesConfigurations: t.procedure
    .input(WorkspaceConfigurationSchema)
    .output(WorkspaceConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PrivateWorkspacesConfigurations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PrivateWorkspacesCosts: t.procedure
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetrics: t.procedure
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetricsSpans: t.procedure
    .input(WorkspaceSpanMetricRequestSchema)
    .output(WorkspaceMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesTokenUsageNames: t.procedure
    .input(WorkspaceTokenUsageNamesRequestSchema)
    .output(TokenUsageNamesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PrivateWorkspacesMetricsSummaries: t.procedure
    .input(WorkspaceMetricsSummaryRequestSchema)
    .output(WorkspaceMetricsSummaryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectDatasets: t.procedure
    .input(
      z.object({
        dataset_id: z.uuid(),
        workspace_name: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectExperiments: t.procedure
    .input(
      z.object({
        dataset_id: z.uuid(),
        experiment_id: z.uuid(),
        workspace_name: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectOptimizations: t.procedure
    .input(
      z.object({
        dataset_id: z.uuid(),
        optimization_id: z.uuid(),
        workspace_name: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SessionRedirectProjects: t.procedure
    .input(
      z.object({
        trace_id: z.uuid(),
        workspace_name: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
