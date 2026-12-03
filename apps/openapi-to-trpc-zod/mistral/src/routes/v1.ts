import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  APIKeyOUTSchema,
  APIKeysExtendedOUTSchema,
  ActorTypeSchema,
  AddOrUpdateUsersToWorkspaceOUTSchema,
  AddUsersToWorkspaceOUTSchema,
  AdminApiKeysUsageOutSchema,
  AdminCreateAPIKeyINSchema,
  AdminLimitInSchema,
  AdminLimitOutSchema,
  AdminLimitsOutSchema,
  AdminOrganizationMemberOUTSchema,
  AdminProvisionGroupToWorkspaceInSchema,
  AdminScimSyncRunOUTSchema,
  AdminScimSyncTriggerINSchema,
  AdminScimSyncTriggerOUTSchema,
  AdminUserGroupInSchema,
  AdminUserGroupMembersOutSchema,
  AdminUserGroupOutSchema,
  AdminUserGroupsOutSchema,
  AdminUserOUTSchema,
  AdminUserWorkspacesOUTSchema,
  AdminUsersUsageOutSchema,
  AdminWorkspaceInSchema,
  AdminWorkspaceMemberSingleINSchema,
  AdminWorkspaceMemberUpsertSingleINSchema,
  AdminWorkspaceUsersOUTSchema,
  AgentAliasResponseSchema,
  AgentConversationSchema,
  AgentListPageSchema,
  AgentSchema,
  AgentsCompletionRequestSchema,
  AggregationSchema,
  ApiZoneSchema,
  AppliedLimitsOutSchema,
  ArchiveModelResponseSchema,
  AudioAgentConfigurationRequestSchema,
  AudioAgentCreateRequestSchema,
  AudioAgentListPageSchema,
  AudioAgentResponseSchema,
  AudioAgentSessionListPageSchema,
  AudioSessionCreateRequestSchema,
  AudioSessionCreateResponseSchema,
  AudioSessionResponseSchema,
  AudioSessionTurnUpdateSchema,
  AudioSessionUpdateResponseSchema,
  AuditLogEventTypeSchema,
  AuditLogOutSchema,
  AuthUrlResponseSchema,
  AuthenticationTypeSchema,
  BaseModelCardSchema,
  BaseWorkspaceMemberINSchema,
  BatchExecutionBodySchema,
  BatchExecutionResponseSchema,
  BatchJobSchema,
  BatchJobStatusSchema,
  ChatClassificationRequestSchema,
  ChatCompletionRequestSchema,
  ChatCompletionResponseSchema,
  ChatModerationRequestSchema,
  ClassificationRequestSchema,
  ClassificationResponseSchema,
  ClassifierFineTunedModelSchema,
  CodeInterpreterToolSchema,
  CompletionArgsSchema,
  CompletionFineTunedModelSchema,
  ConnectionCredentialsInputSchema,
  ConnectorMCPPublicUpdateSchema,
  ConnectorSchema,
  ConnectorToolCallResponseSchema,
  ConnectorsQueryFiltersSchema,
  ConversationAppendRequestSchema,
  ConversationAppendStreamRequestSchema,
  ConversationHistorySchema,
  ConversationMessagesSchema,
  ConversationRequestSchema,
  ConversationResponseSchema,
  ConversationRestartRequestSchema,
  ConversationRestartStreamRequestSchema,
  ConversationStreamRequestSchema,
  CountResponseInputTokensRequestSchema,
  CountResponseInputTokensResponseSchema,
  CreateAgentRequestSchema,
  CreateBatchJobRequestSchema,
  CreateConnectorRequestSchema,
  CreateDatasetRecordsItemSchema,
  CreateDatasetRecordsResponseSchema,
  CreateDatasetRequestSchema,
  CreateDeploymentArchiveRequestSchema,
  CreateDeploymentRequestSchema,
  CreateFileResponseSchema,
  CreateHTTPConnectorRequestSchema,
  CreateIngestionPipelineConfigurationRequestSchema,
  CreateLibraryRequestSchema,
  CreateManagedIndexRequestSchema,
  CreatePipelineRequestSchema,
  CreateRealtimeSessionRequestSchema,
  CreateRealtimeSessionResponseSchema,
  CreateResponseRequestSchema,
  CreateResponseResponseSchema,
  CreateScorerRequestSchema,
  CreateServiceAccountRequestSchema,
  CreateTriggerSchema,
  CreateWebhookSchema,
  CredentialsResponseSchema,
  CustomConnectorSchema,
  DatasetImportTaskSchema,
  DatasetPreviewSchema,
  DatasetRecordPayloadSchema,
  DatasetRecordSchema,
  DatasetSchema,
  DeactivateUserOUTSchema,
  DeleteAPIKeyOUTSchema,
  DeleteBatchJobResponseSchema,
  DeleteDatasetRecordsRequestSchema,
  DeleteDocumentsResponseSchema,
  DeleteFileResponseSchema,
  DeleteManagedIndexResponseSchema,
  DeleteModelResponseSchema,
  DeleteOUTSchema,
  DeploymentArchiveResponseSchema,
  DeploymentArchiveUploadResponseSchema,
  DeploymentDetailResponseSchema,
  DeploymentListResponseSchema,
  DeploymentLogSearchResponseSchema,
  DeploymentLogTypeSchema,
  DeploymentResourceConfigUpdateSchema,
  DeploymentWorkerListResponseSchema,
  DocumentLibraryToolSchema,
  DocumentSchema,
  DocumentTextContentSchema,
  EmbeddingRequestSchema,
  EmbeddingResponseSchema,
  EntityTypeSchema,
  EvaluationRunFilterInputSchema,
  EvaluationRunRecordFilterInputSchema,
  EvaluationRunRecordV2ResponseSchema,
  EvaluationRunV2ResponseSchema,
  EvaluationV2Schema,
  EvaluationsV2Schema,
  EventSourceSchema,
  ExecutionLogSearchResponseSchema,
  ExecutionTraceInfoResponseSchema,
  ExportDatasetResponseSchema,
  FIMCompletionRequestSchema,
  FIMCompletionResponseSchema,
  FTModelCardSchema,
  FilePurposeSchema,
  FunctionToolSchema,
  GetBudgetResponseSchema,
  GetFileResponseSchema,
  GetLogFieldOptionsSchema,
  GetLogFieldsSchema,
  GetLogsSchema,
  GetPipelineResultFieldsSchema,
  GetPipelineResultsSchema,
  GetSignedUrlResponseSchema,
  GetSpanEvaluationFieldOptionsSchema,
  GetSpanEvaluationFieldsSchema,
  GetSpanEvaluationsSchema,
  GetSpanFieldOptionsSchema,
  GetSpanFieldsSchema,
  GetSpanSchema,
  GetSpansSchema,
  GetSubscriptionResponseSchema,
  GetSummaryResponseSummarySchema,
  GetTraceFieldOptionsSchema,
  GetTraceFieldsSchema,
  GetTraceSchema,
  GetTracesSchema,
  GrepModeSchema,
  GroupWorkspaceAssignmentsOutSchema,
  GuardrailConfigSchema,
  HangUpToolSchema,
  ImageGenerationToolSchema,
  IngestDocumentsResponseSchema,
  IngestionPipelineConfigurationSchema,
  JsonValueSchema,
  KeywordRetrieverSchema,
  LibrarySchema,
  LimitScopeSchema,
  LimitsOUTSchema,
  ListAssignableServiceAccountRolesResponseSchema,
  ListBatchJobsResponseSchema,
  ListDatasetImportTasksResponseSchema,
  ListDatasetRecordsResponseSchema,
  ListDatasetsResponseSchema,
  ListDocumentsResponseSchema,
  ListEvaluationRunRecordsResponseSchema,
  ListEvaluationRunsResponseSchema,
  ListFilesResponseSchema,
  ListLibrariesResponseSchema,
  ListManagedIndexesResponseSchema,
  ListOptimizationTrialsResponseSchema,
  ListOptimizationsResponseSchema,
  ListOrganizationsResponseSchema,
  ListScorersResponseSchema,
  ListServiceAccountRolesResponseSchema,
  ListServiceAccountsResponseSchema,
  ListSharingResponseSchema,
  ListWorkflowEventResponseSchema,
  ListWorkspacesResponseSchema,
  LlmJudgeConfigSchema,
  LlmJudgeReferenceSchema,
  LocationTypeSchema,
  MCPToolSchema,
  ManagedDeploymentResponseSchema,
  ManagedIndexFieldsSchema,
  ManagedIndexResponseSchema,
  ManagedIndexStatusSchema,
  MessageResponseSchema,
  MetadataDictSchema,
  MetricDefinitionSchema,
  ModelConversationSchema,
  ModelListSchema,
  ModerationRequestSchema,
  ModerationResponseSchema,
  NavigationDirectionSchema,
  NavigationResponseSchema,
  NearestNeighbourRetrieverSchema,
  NetworkEncodedInputSchema,
  NewUsageLimitINSchema,
  OCRRequestSchema,
  OCRResponseSchema,
  OptimizationDetailSchema,
  OrderByClauseSchema,
  OrganizationAdminUsersOUTSchema,
  OrganizationInviteINSchema,
  OrganizationInvitesCreateOUTSchema,
  OrganizationMemberCreateSchema,
  OrganizationUserInviteOUTSchema,
  OrganizationUsersCreateOUTSchema,
  PaginatedConnectorsSchema,
  PartialScheduleDefinitionSchema,
  PipelineConfigSelectorSchema,
  PipelineSchema,
  PipelinesResponseSchema,
  ProcessingStatusSchema,
  ProjectSchema,
  ProjectsSchema,
  PublicAuthenticationMethodSchema,
  QueryWorkflowResponseSchema,
  RRFRetrieverSchema,
  RateLimitsOUTSchema,
  ReactivateUserOUTSchema,
  RemoveWorkspaceMembersOUTSchema,
  RequestSourceSchema,
  RolesOutSchema,
  RunStatisticsResponseSchema,
  SampleTypeSchema,
  ScheduleDefinitionOutputSchema,
  ScorerSchema,
  SearchAllEvaluationRunsResponseSchema,
  SearchResponseSchema,
  ServiceAccountSchema,
  ShareEnumSchema,
  SharingSchema,
  SignalWorkflowResponseSchema,
  SortOrderSchema,
  SourceSchema,
  SpanDatasetMappingContractSchema,
  SpeechRequestSchema,
  StaticOrganizationRolesSchema,
  StaticWorkspaceRolesSchema,
  TargetTypeSchema,
  TelemetrySpanReferenceSchema,
  TimeDimensionSchema,
  TranscriptionResponseSchema,
  TransferCallToolSchema,
  TriggerEventListSchema,
  TriggerHandlerSchema,
  TriggerSchema,
  UnarchiveModelResponseSchema,
  UpdateHTTPConnectorRequestSchema,
  UpdateWorkflowResponseSchema,
  UsageOUTJSONSchema,
  UsageQueryINSchema,
  UsageQueryOUTSchema,
  UserIdentitySchema,
  UserRoleSchema,
  VibeOrganizationStatsOUTSchema,
  VibeWorkByAgentStatsOUTSchema,
  VibeWorkByTimeStatsOUTSchema,
  VibeWorkByUserStatsOUTSchema,
  VibeWorkspaceStatsOUTSchema,
  VoiceAgentCustomConnectorSchema,
  VoiceAgentDocumentLibraryToolSchema,
  VoiceAgentFunctionToolRequestSchema,
  VoiceAgentWebSearchToolSchema,
  VoiceCreateRequestSchema,
  VoiceGenderSchema,
  VoiceListResponseSchema,
  VoiceResponseSchema,
  WebSearchPremiumToolSchema,
  WebSearchToolSchema,
  WebhookSchema,
  WebhookSigningSecretSchema,
  WhoamiResponseSchema,
  WorkflowArchiveResponseSchema,
  WorkflowBulkArchiveRequestSchema,
  WorkflowBulkArchiveResponseSchema,
  WorkflowBulkUnarchiveRequestSchema,
  WorkflowBulkUnarchiveResponseSchema,
  WorkflowEventTypeSchema,
  WorkflowExecutionListResponseSchema,
  WorkflowExecutionResponseSchema,
  WorkflowExecutionStatusSchema,
  WorkflowExecutionSyncResponseSchema,
  WorkflowExecutionTraceEventsResponseSchema,
  WorkflowExecutionTraceOTelResponseSchema,
  WorkflowExecutionTraceSummaryResponseSchema,
  WorkflowGetResponseSchema,
  WorkflowListResponseSchema,
  WorkflowMetricsSchema,
  WorkflowRegistrationGetResponseSchema,
  WorkflowRegistrationListResponseSchema,
  WorkflowScheduleListResponseSchema,
  WorkflowSchedulePauseRequestSchema,
  WorkflowScheduleRequestSchema,
  WorkflowScheduleResponseSchema,
  WorkflowScheduleTriggerRequestSchema,
  WorkflowUnarchiveResponseSchema,
  WorkflowUpdateResponseSchema,
  WorkflowsWorkerSpecUpdateSchema,
  WorkspaceEnrichedOUTSchema,
  WorkspaceOUTSchema,
  WorkspaceRoleSchema,
  WorkspacesOutSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AudioSpeech: t.procedure
    .input(SpeechRequestSchema)
    .output(
      z.strictObject({ audio_data: z.string().meta({ description: 'Base64 encoded audio data' }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(
      z.object({
        provider: z.union([z.string(), z.null()]).exactOptional(),
        model: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(ModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to retrieve.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    )
    .output(
      z.xor([
        z.intersection(BaseModelCardSchema, z.object({ type: z.literal('base') })),
        z.intersection(FTModelCardSchema, z.object({ type: z.literal('fine-tuned') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to delete.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    )
    .output(DeleteModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Responses: t.procedure
    .input(CreateResponseRequestSchema)
    .output(CreateResponseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResponsesInputTokens: t.procedure
    .input(CountResponseInputTokensRequestSchema)
    .output(CountResponseInputTokensResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClientSessions: t.procedure
    .input(
      z.xor([
        z.intersection(
          CreateRealtimeSessionRequestSchema,
          z.object({ purpose: z.literal('realtime') }),
        ),
      ]),
    )
    .output(CreateRealtimeSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccounts: t.procedure
    .input(
      z.object({
        workspace_id: z.union([z.uuid(), z.null()]).exactOptional(),
        include_deleted: z.boolean().default(false).exactOptional(),
        q: z.union([z.string(), z.null()]).exactOptional(),
        order: SortOrderSchema.default('asc').exactOptional(),
        offset: z.int().min(0).max(9223372036854776000),
        limit: z.int().gt(0).max(500),
      }),
    )
    .output(ListServiceAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccounts: t.procedure
    .input(CreateServiceAccountRequestSchema)
    .output(ServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsAssignableRoles: t.procedure
    .input(z.object({ workspace_id: z.uuid() }))
    .output(ListAssignableServiceAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountId: t.procedure
    .input(z.object({ service_account_id: z.uuid() }))
    .output(ServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServiceAccountsServiceAccountId: t.procedure
    .input(z.object({ service_account_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ServiceAccountsServiceAccountId: t.procedure
    .input(
      z.object({
        service_account_id: z.uuid(),
        description: z.union([z.string().max(4096), z.null()]).exactOptional(),
      }),
    )
    .output(ServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountIdRoles: t.procedure
    .input(z.object({ service_account_id: z.uuid() }))
    .output(ListServiceAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ServiceAccountsServiceAccountIdRoles: t.procedure
    .input(
      z.object({
        service_account_id: z.uuid(),
        role_ids: z
          .array(z.uuid())
          .min(1)
          .max(16)
          .meta({
            description:
              'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
            examples: [['7e69e493-caf6-4671-af60-84951754d9fc']],
          }),
      }),
    )
    .output(ListServiceAccountRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Conversations: t.procedure
    .input(
      z.object({
        page: z.int().default(0).exactOptional(),
        page_size: z.int().default(100).exactOptional(),
      }),
    )
    .output(z.array(z.union([ModelConversationSchema, AgentConversationSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Conversations: t.procedure
    .input(ConversationRequestSchema)
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationId: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching metadata.' }),
      }),
    )
    .output(z.union([ModelConversationSchema, AgentConversationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationId: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation to which we append entries.' }),
        body: ConversationAppendRequestSchema,
      }),
    )
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConversationsConversationId: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching metadata.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationIdHistory: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching entries.' }),
      }),
    )
    .output(ConversationHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationIdMessages: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching messages.' }),
      }),
    )
    .output(ConversationMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdRestart: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the original conversation which is being restarted.' }),
        body: ConversationRestartRequestSchema,
      }),
    )
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Agents: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'Page number (0-indexed)' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(1000)
          .default(20)
          .meta({ description: 'Number of agents per page' })
          .exactOptional(),
        deployment_chat: z.union([z.boolean(), z.null()]).exactOptional(),
        sources: z.union([z.array(RequestSourceSchema), z.null()]).exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by agent name' })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search agents by name or ID' })
          .exactOptional(),
        id: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(z.array(AgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Agents: t.procedure
    .input(CreateAgentRequestSchema)
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsPages: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(1000)
          .default(20)
          .meta({ description: 'Number of agents per page' })
          .exactOptional(),
        deployment_chat: z.union([z.boolean(), z.null()]).exactOptional(),
        sources: z.union([z.array(RequestSourceSchema), z.null()]).exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by agent name' })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search agents by name or ID' })
          .exactOptional(),
        id: z.union([z.string(), z.null()]).exactOptional(),
        page_token: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
          })
          .exactOptional(),
      }),
    )
    .output(AgentListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        agent_version: z.union([z.int(), z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsAgentId: t.procedure.input(z.object({ agent_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        instructions: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Instruction prompt the model will follow during the conversation.',
          })
          .exactOptional(),
        tools: z
          .array(
            z.xor([
              z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
              z.intersection(WebSearchToolSchema, z.object({ type: z.literal('web_search') })),
              z.intersection(
                WebSearchPremiumToolSchema,
                z.object({ type: z.literal('web_search_premium') }),
              ),
              z.intersection(
                CodeInterpreterToolSchema,
                z.object({ type: z.literal('code_interpreter') }),
              ),
              z.intersection(
                ImageGenerationToolSchema,
                z.object({ type: z.literal('image_generation') }),
              ),
              z.intersection(
                DocumentLibraryToolSchema,
                z.object({ type: z.literal('document_library') }),
              ),
              z.intersection(CustomConnectorSchema, z.object({ type: z.literal('connector') })),
            ]),
          )
          .meta({
            description: 'List of tools which are available to the model during the conversation.',
          })
          .exactOptional(),
        completion_args: CompletionArgsSchema.meta({
          description:
            'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
        }).exactOptional(),
        guardrails: z.union([z.array(GuardrailConfigSchema), z.null()]).exactOptional(),
        model: z.union([z.string(), z.null()]).exactOptional(),
        name: z.union([z.string(), z.null()]).exactOptional(),
        description: z.union([z.string(), z.null()]).exactOptional(),
        handoffs: z.union([z.array(z.string()).min(1), z.null()]).exactOptional(),
        deployment_chat: z.union([z.boolean(), z.null()]).exactOptional(),
        metadata: z.union([MetadataDictSchema, z.null()]).exactOptional(),
        version_message: z.union([z.string().max(500), z.null()]).exactOptional(),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AgentsAgentIdVersion: t.procedure
    .input(z.object({ agent_id: z.string(), version: z.int() }))
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdVersions: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        page: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'Page number (0-indexed)' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Number of versions per page' })
          .exactOptional(),
      }),
    )
    .output(z.array(AgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdVersionsVersion: t.procedure
    .input(z.object({ agent_id: z.string(), version: z.string() }))
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdAliases: t.procedure
    .input(z.object({ agent_id: z.string() }))
    .output(z.array(AgentAliasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AgentsAgentIdAliases: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        alias: z
          .string()
          .regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
          .min(1)
          .max(64),
        version: z.int(),
      }),
    )
    .output(AgentAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsAgentIdAliases: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        alias: z
          .string()
          .regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
          .min(1)
          .max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsStream: t.procedure.input(ConversationStreamRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConversationsConversationIdStream: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation to which we append entries.' }),
        body: ConversationAppendStreamRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdRestartStream: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the original conversation which is being restarted.' }),
        body: ConversationRestartStreamRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Files: t.procedure
    .input(
      z.object({
        page: z.int().default(0).exactOptional(),
        page_size: z.int().default(100).exactOptional(),
        include_total: z.boolean().default(true).exactOptional(),
        sample_type: z.union([z.array(SampleTypeSchema), z.null()]).exactOptional(),
        source: z.union([z.array(SourceSchema), z.null()]).exactOptional(),
        search: z.union([z.string(), z.null()]).exactOptional(),
        purpose: z.union([FilePurposeSchema, z.null()]).exactOptional(),
        mimetypes: z.union([z.array(z.string()), z.null()]).exactOptional(),
      }),
    )
    .output(ListFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Files: t.procedure.output(CreateFileResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1FilesFileId: t.procedure
    .input(z.object({ file_id: z.uuid() }))
    .output(GetFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileId: t.procedure
    .input(z.object({ file_id: z.uuid() }))
    .output(DeleteFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileIdContent: t.procedure.input(z.object({ file_id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1FilesFileIdUrl: t.procedure
    .input(
      z.object({
        file_id: z.uuid(),
        expiry: z
          .int()
          .default(24)
          .meta({
            description:
              'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
          })
          .exactOptional(),
      }),
    )
    .output(GetSignedUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FineTuningModelsModelId: t.procedure
    .input(
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to update.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        name: z.union([z.string(), z.null()]).exactOptional(),
        description: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          CompletionFineTunedModelSchema,
          z.object({ model_type: z.literal('completion') }),
        ),
        z.intersection(
          ClassifierFineTunedModelSchema,
          z.object({ model_type: z.literal('classifier') }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FineTuningModelsModelIdArchive: t.procedure
    .input(
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to archive.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    )
    .output(ArchiveModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FineTuningModelsModelIdArchive: t.procedure
    .input(
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to unarchive.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
      }),
    )
    .output(UnarchiveModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchJobs: t.procedure
    .input(
      z.object({
        page: z.int().default(0).exactOptional(),
        page_size: z.int().default(100).exactOptional(),
        model: z.union([z.string(), z.null()]).exactOptional(),
        agent_id: z.union([z.string(), z.null()]).exactOptional(),
        metadata: z.union([z.any(), z.null()]).exactOptional(),
        created_after: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        created_by_me: z.boolean().default(false).exactOptional(),
        status: z.union([z.array(BatchJobStatusSchema), z.null()]).exactOptional(),
        order_by: z.enum(['created', '-created']).default('-created').exactOptional(),
      }),
    )
    .output(ListBatchJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchJobs: t.procedure
    .input(CreateBatchJobRequestSchema)
    .output(BatchJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchJobsJobId: t.procedure
    .input(z.object({ job_id: z.uuid(), inline: z.union([z.boolean(), z.null()]).exactOptional() }))
    .output(BatchJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchJobsJobId: t.procedure
    .input(z.object({ job_id: z.uuid() }))
    .output(DeleteBatchJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchJobsJobIdCancel: t.procedure
    .input(z.object({ job_id: z.uuid() }))
    .output(BatchJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatCompletions: t.procedure
    .input(ChatCompletionRequestSchema)
    .output(ChatCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FimCompletions: t.procedure
    .input(FIMCompletionRequestSchema)
    .output(FIMCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsCompletions: t.procedure
    .input(AgentsCompletionRequestSchema)
    .output(ChatCompletionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Embeddings: t.procedure
    .input(EmbeddingRequestSchema)
    .output(EmbeddingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Moderations: t.procedure
    .input(ModerationRequestSchema)
    .output(ModerationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatModerations: t.procedure
    .input(ChatModerationRequestSchema)
    .output(ModerationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Ocr: t.procedure
    .input(OCRRequestSchema)
    .output(OCRResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Classifications: t.procedure
    .input(ClassificationRequestSchema)
    .output(ClassificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatClassifications: t.procedure
    .input(ChatClassificationRequestSchema)
    .output(ClassificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioTranscriptions: t.procedure.output(TranscriptionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AudioTranscriptionsStream: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Libraries: t.procedure
    .input(
      z.object({
        page_size: z.int().min(1).max(100).default(100).exactOptional(),
        page_token: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Continuation token from a previous response's next_page_token. Preferred over `page`.",
          })
          .exactOptional(),
        page: z
          .int()
          .default(0)
          .meta({
            description:
              'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
            deprecated: true,
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Case-insensitive search on the library name.' })
          .exactOptional(),
        filter_owned_by_me: z
          .union([z.boolean(), z.null()])
          .meta({
            description: 'Deprecated: this parameter will be removed in a future version.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .output(ListLibrariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Libraries: t.procedure
    .input(CreateLibraryRequestSchema)
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryId: t.procedure
    .input(z.object({ library_id: z.uuid() }))
    .output(LibrarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryId: t.procedure
    .input(
      z.object({
        library_id: z.uuid(),
        name: z.string().exactOptional(),
        description: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryId: t.procedure
    .input(z.object({ library_id: z.uuid() }))
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LibrariesLibraryId: t.procedure
    .input(
      z.object({
        library_id: z.uuid(),
        name: z.string().exactOptional(),
        description: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocuments: t.procedure
    .input(
      z.object({
        library_id: z.uuid(),
        search: z.union([z.string(), z.null()]).exactOptional(),
        page_size: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        filters_attributes: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Deprecated: this parameter will be removed in a future version.',
            deprecated: true,
          })
          .exactOptional(),
        sort_by: z.string().default('created_at').exactOptional(),
        sort_order: z.string().default('desc').exactOptional(),
      }),
    )
    .output(ListDocumentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LibrariesLibraryIdDocuments: t.procedure
    .input(z.object({ library_id: z.uuid() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        library_id: z.uuid(),
        document_id: z.uuid(),
        name: z.string().exactOptional(),
        attributes: z
          .union([
            z.record(
              z.string(),
              z.union([
                z.boolean(),
                z.string(),
                z.int(),
                z.number(),
                z.iso.datetime({ offset: true }),
                z.array(z.string()),
                z.array(z.int()),
                z.array(z.number()),
                z.array(z.boolean()),
              ]),
            ),
            z.null(),
          ])
          .exactOptional(),
        expires_at: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description: 'If set, the document will be automatically deleted after this date.',
          })
          .exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      z.object({
        library_id: z.uuid(),
        document_id: z.uuid(),
        name: z.string().exactOptional(),
        attributes: z
          .union([
            z.record(
              z.string(),
              z.union([
                z.boolean(),
                z.string(),
                z.int(),
                z.number(),
                z.iso.datetime({ offset: true }),
                z.array(z.string()),
                z.array(z.int()),
                z.array(z.number()),
                z.array(z.boolean()),
              ]),
            ),
            z.null(),
          ])
          .exactOptional(),
        expires_at: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description: 'If set, the document will be automatically deleted after this date.',
          })
          .exactOptional(),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdTextContent: t.procedure
    .input(
      z.object({
        library_id: z.uuid(),
        document_id: z.uuid(),
        page_start: z.union([z.int(), z.null()]).exactOptional(),
        page_end: z.union([z.int(), z.null()]).exactOptional(),
      }),
    )
    .output(DocumentTextContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdStatus: t.procedure
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
    .output(ProcessingStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl: t.procedure
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl: t.procedure
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LibrariesLibraryIdDocumentsDocumentIdReprocess: t.procedure
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdShare: t.procedure
    .input(z.object({ library_id: z.uuid() }))
    .output(ListSharingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryIdShare: t.procedure
    .input(
      z.object({
        library_id: z.uuid(),
        org_id: z.union([z.uuid(), z.null()]).meta({ deprecated: true }).exactOptional(),
        level: ShareEnumSchema,
        share_with_uuid: z
          .uuid()
          .meta({ description: 'The id of the user or workspace to share with' }),
        share_with_type: EntityTypeSchema,
      }),
    )
    .output(SharingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryIdShare: t.procedure
    .input(
      z
        .looseObject({
          library_id: z.uuid(),
          org_id: z.union([z.uuid(), z.null()]).meta({ deprecated: true }).exactOptional(),
          share_with_uuid: z
            .uuid()
            .meta({
              description:
                'The id of the entity to stop sharing with, as returned by the list endpoint',
            }),
          share_with_type: EntityTypeSchema,
        })
        .refine((val) => ['level'].every((key) => key in val)),
    )
    .output(SharingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasets: t.procedure
    .input(
      z.object({
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        q: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasets: t.procedure
    .input(CreateDatasetRequestSchema)
    .output(DatasetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    )
    .output(DatasetPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        name: z.union([z.string().min(5).max(50), z.null()]).exactOptional(),
        description: z.union([z.string().max(2000), z.null()]).exactOptional(),
        metadata: z.union([z.record(z.string(), JsonValueSchema), z.null()]).exactOptional(),
      }),
    )
    .output(DatasetPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdRecords: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        split: z
          .union([z.string().min(1).max(256), z.null()])
          .meta({
            description:
              'Only the records of this split: those whose label at `split_path` equals it, as text.',
          })
          .exactOptional(),
        split_path: z
          .string()
          .max(512)
          .default('properties.split')
          .meta({
            description:
              'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
          })
          .exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(ListDatasetRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdRecords: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        payload: DatasetRecordPayloadSchema,
        properties: z.any().exactOptional(),
        source: z
          .enum(['DIRECT_INPUT', 'TELEMETRY_SPAN'])
          .default('DIRECT_INPUT')
          .meta({
            description:
              'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
          })
          .exactOptional(),
      }),
    )
    .output(DatasetRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdRecordsBulk: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        records: z
          .array(CreateDatasetRecordsItemSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'Records to add. They are created together: if one is invalid, none is created.',
          }),
      }),
    )
    .output(CreateDatasetRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromFile: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        file_id: z.string(),
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromSpans: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        span_references: z
          .array(TelemetrySpanReferenceSchema)
          .min(1)
          .max(500)
          .meta({
            description:
              'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
          }),
        mapping_contract: SpanDatasetMappingContractSchema.meta({
          description:
            'Versioned rules for mapping span or resource attributes into top-level payload keys.',
        }),
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromDataset: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        dataset_record_ids: z.array(z.uuid()).min(1).max(10000),
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdExportsToJsonl: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
      }),
    )
    .output(ExportDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdTasksTaskId: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        task_id: z.uuid(),
      }),
    )
    .output(DatasetImportTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdTasks: t.procedure
    .input(
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(ListDatasetImportTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetRecordsDatasetRecordId: t.procedure
    .input(z.object({ dataset_record_id: z.uuid() }))
    .output(DatasetRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityDatasetRecordsDatasetRecordId: t.procedure
    .input(z.object({ dataset_record_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetRecordsBulkDelete: t.procedure
    .input(DeleteDatasetRecordsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityDatasetRecordsDatasetRecordIdPayload: t.procedure
    .input(z.object({ dataset_record_id: z.uuid(), payload: DatasetRecordPayloadSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityDatasetRecordsDatasetRecordIdProperties: t.procedure
    .input(z.object({ dataset_record_id: z.uuid(), properties: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelines: t.procedure
    .input(
      z.object({
        enabled: z.union([z.boolean(), z.null()]).exactOptional(),
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        q: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(PipelinesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityPipelines: t.procedure
    .input(CreatePipelineRequestSchema)
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelinesPipelineId: t.procedure
    .input(z.object({ pipeline_id: z.uuid() }))
    .output(PipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityPipelinesPipelineId: t.procedure
    .input(
      z.object({
        pipeline_id: z.uuid(),
        name: z.string().min(1).max(200).exactOptional(),
        description: z.union([z.string().max(2000), z.null()]).exactOptional(),
        selectors: z.array(PipelineConfigSelectorSchema).min(1).exactOptional(),
        definitions: z.array(LlmJudgeReferenceSchema).min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    )
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityPipelinesPipelineId: t.procedure
    .input(z.object({ pipeline_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityLogsSearch: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        cursor: z.union([z.string(), z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(GetLogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityTracesSearch: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        cursor: z.union([z.string(), z.null()]).exactOptional(),
        search_expression: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
          })
          .exactOptional(),
      }),
    )
    .output(GetTracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityTracesAggregate: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        metric: MetricDefinitionSchema,
        dimensions: z.array(z.string()).default([]).exactOptional(),
        time_dimension: z.union([TimeDimensionSchema, z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
        order_by: z.union([z.array(OrderByClauseSchema), z.null()]).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansSearch: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        cursor: z.union([z.string(), z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(GetSpansSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansAggregate: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        metric: MetricDefinitionSchema,
        dimensions: z.array(z.string()).default([]).exactOptional(),
        time_dimension: z.union([TimeDimensionSchema, z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
        order_by: z.union([z.array(OrderByClauseSchema), z.null()]).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsAggregate: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        metric: MetricDefinitionSchema,
        dimensions: z.array(z.string()).default([]).exactOptional(),
        time_dimension: z.union([TimeDimensionSchema, z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
        order_by: z.union([z.array(OrderByClauseSchema), z.null()]).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsSearch: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        cursor: z.union([z.string(), z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(GetSpanEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsSearchLatest: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        cursor: z.union([z.string(), z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(GetSpanEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityPipelineResultsSearch: t.procedure
    .input(
      z.object({
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        cursor: z.union([z.string(), z.null()]).exactOptional(),
        pipeline_config_slugs: z.array(z.string()).min(1).max(100),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(GetPipelineResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelinesPipelineIdResultsFields: t.procedure
    .input(z.object({ pipeline_id: z.uuid() }))
    .output(GetPipelineResultFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesFields: t.procedure.output(GetTraceFieldsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObservabilityTracesTraceId: t.procedure
    .input(z.object({ trace_id: z.string() }))
    .output(GetTraceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceIdSpans: t.procedure
    .input(
      z.object({
        trace_id: z.string(),
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        cursor: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(GetSpansSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityLogsFields: t.procedure.output(GetLogFieldsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObservabilitySpansFields: t.procedure.output(GetSpanFieldsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObservabilitySpansEvaluationsFields: t.procedure
    .output(GetSpanEvaluationFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesFieldsFieldNameOptions: t.procedure
    .input(
      z.object({
        field_name: z.string(),
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
      }),
    )
    .output(GetTraceFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityLogsFieldsFieldNameOptions: t.procedure
    .input(
      z.object({
        field_name: z.string(),
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
      }),
    )
    .output(GetLogFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansFieldsFieldNameOptions: t.procedure
    .input(
      z.object({
        field_name: z.string(),
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
      }),
    )
    .output(GetSpanFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansEvaluationsFieldsFieldNameOptions: t.procedure
    .input(
      z.object({
        field_name: z.string(),
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
      }),
    )
    .output(GetSpanEvaluationFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceIdSpansSpanId: t.procedure
    .input(
      z.object({
        trace_id: z.string(),
        span_id: z.string(),
        from: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
        to: z.union([z.iso.datetime({ offset: true }), z.null()]).exactOptional(),
      }),
    )
    .output(GetSpanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjects: t.procedure
    .input(
      z.object({
        q: z
          .union([z.string(), z.null()])
          .meta({ description: 'Case-insensitive filter on project name/slug.' })
          .exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(ProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjectsProjectSlug: t.procedure
    .input(z.object({ project_slug: z.string() }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjectsProjectSlugEvaluationsV2: t.procedure
    .input(
      z.object({
        project_slug: z.string(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(EvaluationsV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationsV2EvaluationSlug: t.procedure
    .input(z.object({ evaluation_slug: z.string() }))
    .output(EvaluationV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch: t.procedure
    .input(
      z.object({
        evaluation_slug: z.string(),
        page_size: z.int().min(0).max(1000).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        body: z.union([EvaluationRunFilterInputSchema, z.null()]),
      }),
    )
    .output(ListEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2Search: t.procedure
    .input(
      z.object({
        page_size: z.int().min(0).max(1000).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        body: z.union([EvaluationRunFilterInputSchema, z.null()]),
      }),
    )
    .output(SearchAllEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunId: t.procedure
    .input(z.object({ run_id: z.uuid() }))
    .output(EvaluationRunV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunIdStatistics: t.procedure
    .input(z.object({ run_id: z.uuid() }))
    .output(RunStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute: t.procedure
    .input(
      z.object({
        run_id: z.uuid(),
        body: z.union([EvaluationRunRecordFilterInputSchema, z.null()]),
      }),
    )
    .output(RunStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId: t.procedure
    .input(z.object({ run_id: z.uuid(), record_id: z.uuid() }))
    .output(EvaluationRunRecordV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2RunIdRecordsSearch: t.procedure
    .input(
      z.object({
        run_id: z.uuid(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        body: z.union([EvaluationRunRecordFilterInputSchema, z.null()]),
      }),
    )
    .output(ListEvaluationRunRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizations: t.procedure
    .input(
      z.object({
        project: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by project slug' })
          .exactOptional(),
        evaluation: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by evaluation slug' })
          .exactOptional(),
        status: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by lifecycle status' })
          .exactOptional(),
        algorithm: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by algorithm' })
          .exactOptional(),
        tags: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by tags' })
          .exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(ListOptimizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizationsOptimizationId: t.procedure
    .input(z.object({ optimization_id: z.uuid() }))
    .output(OptimizationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizationsOptimizationIdTrials: t.procedure
    .input(
      z.object({
        optimization_id: z.uuid(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(ListOptimizationTrialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityScorers: t.procedure
    .input(
      z.object({
        created_by_me: z
          .boolean()
          .default(false)
          .meta({ description: 'Only return scorers created by the current user' })
          .exactOptional(),
        ootb: z
          .boolean()
          .default(false)
          .meta({ description: 'Only return out-of-the-box scorers' })
          .exactOptional(),
        q: z
          .union([z.string(), z.null()])
          .meta({ description: 'Case-insensitive filter on scorer slug, name, or description' })
          .exactOptional(),
        page_size: z.int().min(0).max(100).default(50).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(ListScorersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityScorers: t.procedure
    .input(CreateScorerRequestSchema)
    .output(ScorerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityScorersScorerSlug: t.procedure
    .input(z.object({ scorer_slug: z.string() }))
    .output(ScorerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ObservabilityScorersScorerSlug: t.procedure
    .input(
      z.object({
        scorer_slug: z.string(),
        name: z.union([z.string().min(1).max(200), z.null()]).exactOptional(),
        description: z.union([z.string().max(2000), z.null()]).exactOptional(),
        config: z.union([LlmJudgeConfigSchema, z.null()]).exactOptional(),
      }),
    )
    .output(ScorerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Connectors: t.procedure
    .input(
      z.object({
        query_filters: ConnectorsQueryFiltersSchema.default({
          fetch_user_data: false,
          check_credentials_status: false,
        }).exactOptional(),
        cursor: z.union([z.string(), z.null()]).exactOptional(),
        page_size: z.int().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(PaginatedConnectorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(
      z.xor([
        z.intersection(CreateConnectorRequestSchema, z.object({ protocol: z.literal('mcp') })),
        z.intersection(CreateHTTPConnectorRequestSchema, z.object({ protocol: z.literal('http') })),
      ]),
    )
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameAuthUrl: t.procedure
    .input(
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        app_return_url: z.union([z.string(), z.null()]).exactOptional(),
        method_type: AuthenticationTypeSchema.default('oauth2')
          .meta({
            description:
              "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
          })
          .exactOptional(),
        credentials_name: z
          .union([z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/), z.null()])
          .exactOptional(),
        credentials_title: z.union([z.string().max(255), z.null()]).exactOptional(),
        github_installation_link: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
          })
          .exactOptional(),
      }),
    )
    .output(AuthUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectorsConnectorIdShare: t.procedure
    .input(z.object({ connector_id: z.uuid() }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdShare: t.procedure
    .input(z.object({ connector_id: z.uuid() }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectorsConnectorIdOrganizationShare: t.procedure
    .input(z.object({ connector_id: z.uuid() }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrganizationShare: t.procedure
    .input(z.object({ connector_id: z.uuid() }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdConsumerScopeActivate: t.procedure
    .input(
      z.object({
        connector_id: z.uuid(),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdConsumerScopeDeactivate: t.procedure
    .input(
      z.object({
        connector_id: z.uuid(),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdOrNameToolsToolNameCall: t.procedure
    .input(
      z.object({
        tool_name: z.string(),
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        credentials_name: z
          .union([z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/), z.null()])
          .exactOptional(),
        arguments: z.any().exactOptional(),
      }),
    )
    .output(ConnectorToolCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameTools: t.procedure
    .input(
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        page_size: z.int().default(100).exactOptional(),
        refresh: z.boolean().default(false).exactOptional(),
        pretty: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
          })
          .exactOptional(),
        credentials_name: z
          .union([z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/), z.null()])
          .exactOptional(),
      }),
    )
    .output(z.union([z.array(MCPToolSchema), z.array(z.any())]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameAuthenticationMethods: t.procedure
    .input(z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }))
    .output(z.array(PublicAuthenticationMethodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameOrganizationCredentials: t.procedure
    .input(
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        auth_type: z.union([AuthenticationTypeSchema, z.null()]).exactOptional(),
        fetch_default: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameWorkspaceCredentials: t.procedure
    .input(
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        auth_type: z.union([AuthenticationTypeSchema, z.null()]).exactOptional(),
        fetch_default: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameUserCredentials: t.procedure
    .input(
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        auth_type: z.union([AuthenticationTypeSchema, z.null()]).exactOptional(),
        fetch_default: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrNameUserCredentials: t.procedure
    .input(z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: t.procedure
    .input(
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        consumer_scope: z.enum(['user', 'workspace']),
        name: z
          .string()
          .meta({
            description:
              'Name of the credentials. Use this name to access or modify your credentials.',
          }),
        title: z
          .union([z.string().max(255), z.null()])
          .meta({ description: 'Human-readable title for the credentials.' })
          .exactOptional(),
        is_default: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
          })
          .exactOptional(),
        credentials: z
          .union([ConnectionCredentialsInputSchema, z.null()])
          .meta({
            description:
              'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
          })
          .exactOptional(),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: t.procedure
    .input(
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
        name: z
          .string()
          .meta({
            description:
              'Name of the credentials. Use this name to access or modify your credentials.',
          }),
        title: z
          .union([z.string().max(255), z.null()])
          .meta({ description: 'Human-readable title for the credentials.' })
          .exactOptional(),
        is_default: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
          })
          .exactOptional(),
        credentials: z
          .union([ConnectionCredentialsInputSchema, z.null()])
          .meta({
            description:
              'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
          })
          .exactOptional(),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName: t.procedure
    .input(
      z.object({
        credentials_name: z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameIdOrName: t.procedure
    .input(
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        fetch_user_data: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Fetch the user-level data associated with the connector (e.g. connection credentials).',
          })
          .exactOptional(),
      }),
    )
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdId: t.procedure
    .input(z.object({ connector_id: z.uuid() }))
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsConnectorIdId: t.procedure
    .input(
      z.object({
        connector_id: z.uuid(),
        body: z.xor([
          z.intersection(ConnectorMCPPublicUpdateSchema, z.object({ protocol: z.literal('mcp') })),
          z.intersection(
            UpdateHTTPConnectorRequestSchema,
            z.object({ protocol: z.literal('http') }),
          ),
        ]),
      }),
    )
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoices: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ description: 'Maximum number of voices to return' })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'Offset for pagination' })
          .exactOptional(),
        type: z
          .enum(['all', 'custom', 'preset'])
          .default('all')
          .meta({ description: 'Filter the voices between customs and presets' })
          .exactOptional(),
      }),
    )
    .output(VoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioVoices: t.procedure
    .input(VoiceCreateRequestSchema)
    .output(VoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoicesVoiceId: t.procedure
    .input(z.object({ voice_id: z.string() }))
    .output(VoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioVoicesVoiceId: t.procedure
    .input(z.object({ voice_id: z.uuid() }))
    .output(VoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AudioVoicesVoiceId: t.procedure
    .input(
      z.object({
        voice_id: z.uuid(),
        name: z.union([z.string().min(1).max(128), z.null()]).exactOptional(),
        languages: z.union([z.array(z.string()).max(16), z.null()]).exactOptional(),
        gender: z.union([VoiceGenderSchema, z.null()]).exactOptional(),
        age: z.union([z.int().min(0).max(120), z.null()]).exactOptional(),
        tags: z.union([z.array(z.string().min(1).max(32)).max(16), z.null()]).exactOptional(),
        description: z.union([z.string().max(500), z.null()]).exactOptional(),
        retention_notice: z.union([z.int().min(1).max(365), z.null()]).exactOptional(),
      }),
    )
    .output(VoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoicesVoiceIdSample: t.procedure.input(z.object({ voice_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AudioSessions: t.procedure
    .input(AudioSessionCreateRequestSchema)
    .output(AudioSessionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioSessionsSessionId: t.procedure
    .input(z.object({ session_id: z.uuid() }))
    .output(AudioSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioSessionsSessionId: t.procedure
    .input(z.object({ session_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AudioSessionsSessionId: t.procedure
    .input(
      z.object({
        session_id: z.uuid(),
        instructions: z.union([z.string().max(32000), z.null()]).exactOptional(),
        tools: z
          .union([
            z
              .array(
                z.xor([
                  z.intersection(
                    VoiceAgentWebSearchToolSchema,
                    z.object({ type: z.literal('web_search') }),
                  ),
                  z.intersection(
                    VoiceAgentDocumentLibraryToolSchema,
                    z.object({ type: z.literal('document_library') }),
                  ),
                  z.intersection(
                    VoiceAgentCustomConnectorSchema,
                    z.object({ type: z.literal('connector') }),
                  ),
                  z.intersection(
                    VoiceAgentFunctionToolRequestSchema,
                    z.object({ type: z.literal('function') }),
                  ),
                  z.intersection(
                    TransferCallToolSchema,
                    z.object({ type: z.literal('transfer_call') }),
                  ),
                  z.intersection(HangUpToolSchema, z.object({ type: z.literal('hang_up') })),
                ]),
              )
              .max(32),
            z.null(),
          ])
          .exactOptional(),
        turn: z.union([AudioSessionTurnUpdateSchema, z.null()]).exactOptional(),
      }),
    )
    .output(AudioSessionUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgents: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ description: 'Maximum number of agents to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Substring match on the agent name' })
          .exactOptional(),
      }),
    )
    .output(AudioAgentListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioAgents: t.procedure
    .input(AudioAgentCreateRequestSchema)
    .output(AudioAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z.uuid(),
        version: z
          .union([z.int().min(1), z.null()])
          .meta({ description: 'Version to return. Defaults to the latest version.' })
          .exactOptional(),
      }),
    )
    .output(AudioAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudioAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z.uuid(),
        name: z.string().max(255),
        description: z.union([z.string().max(500), z.null()]).exactOptional(),
        configuration: AudioAgentConfigurationRequestSchema,
      }),
    )
    .output(AudioAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioAgentsAgentId: t.procedure.input(z.object({ agent_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudioAgentsAgentIdVersions: t.procedure
    .input(
      z.object({
        agent_id: z.uuid(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ description: 'Maximum number of versions to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
      }),
    )
    .output(AudioAgentListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentIdSessions: t.procedure
    .input(
      z.object({
        agent_id: z.uuid(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(10)
          .meta({ description: 'Maximum number of sessions to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
      }),
    )
    .output(AudioAgentSessionListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionId: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        include_search_keys: z
          .boolean()
          .default(false)
          .meta({ description: "Include the execution's search keys (metadata) in the response." })
          .exactOptional(),
      }),
    )
    .output(WorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdHistory: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        decode_payloads: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdSignals: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        name: z.string().meta({ description: 'The name of the signal to send' }),
        input: z
          .union([NetworkEncodedInputSchema, z.any(), z.null()])
          .meta({ description: 'Input data for the signal, matching its schema' })
          .exactOptional(),
        call_context: z
          .union([
            z
              .record(
                z.string(),
                z.union([
                  z.boolean(),
                  z.int().min(-9007199254740991).max(9007199254740991),
                  z.string().regex(/^[A-Za-z0-9._:@\/-]{1,256}$/),
                ]),
              )
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
              ),
            z.null(),
          ])
          .meta({
            description:
              'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
          })
          .exactOptional(),
      }),
    )
    .output(SignalWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdQueries: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        name: z.string().meta({ description: 'The name of the query to request' }),
        input: z
          .union([NetworkEncodedInputSchema, z.any(), z.null()])
          .meta({ description: 'Input data for the query, matching its schema' })
          .exactOptional(),
      }),
    )
    .output(QueryWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdTerminate: t.procedure
    .input(z.object({ execution_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsTerminate: t.procedure
    .input(BatchExecutionBodySchema)
    .output(BatchExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdCancel: t.procedure
    .input(z.object({ execution_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsCancel: t.procedure
    .input(BatchExecutionBodySchema)
    .output(BatchExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdReset: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        event_id: z.int().meta({ description: 'The event ID to reset the workflow execution to' }),
        reason: z
          .union([z.string(), z.null()])
          .meta({ description: 'Reason for resetting the workflow execution' })
          .exactOptional(),
        exclude_signals: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to exclude signals that happened after the reset point' })
          .exactOptional(),
        exclude_updates: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to exclude updates that happened after the reset point' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdUpdates: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        name: z.string().meta({ description: 'The name of the update to request' }),
        input: z
          .union([NetworkEncodedInputSchema, z.any(), z.null()])
          .meta({ description: 'Input data for the update, matching its schema' })
          .exactOptional(),
        call_context: z
          .union([
            z
              .record(
                z.string(),
                z.union([
                  z.boolean(),
                  z.int().min(-9007199254740991).max(9007199254740991),
                  z.string().regex(/^[A-Za-z0-9._:@\/-]{1,256}$/),
                ]),
              )
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
              ),
            z.null(),
          ])
          .meta({
            description:
              'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceInfo: t.procedure
    .input(z.object({ execution_id: z.string() }))
    .output(ExecutionTraceInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceOtel: t.procedure
    .input(z.object({ execution_id: z.string() }))
    .output(WorkflowExecutionTraceOTelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceSummary: t.procedure
    .input(z.object({ execution_id: z.string() }))
    .output(WorkflowExecutionTraceSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceEvents: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        merge_same_id_events: z.boolean().default(false).exactOptional(),
        include_internal_events: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(WorkflowExecutionTraceEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdStream: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        event_source: z.union([EventSourceSchema, z.null()]).exactOptional(),
        last_event_id: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdLogs: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        run_id: z
          .union([z.uuid(), z.null()])
          .meta({ description: 'Filter logs by workflow run ID' })
          .exactOptional(),
        activity_id: z
          .union([z.string().regex(/^\d+$/), z.null()])
          .meta({ description: 'Filter logs by activity ID' })
          .exactOptional(),
        after: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Only return logs at or after this timestamp' })
          .exactOptional(),
        before: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Only return logs before this timestamp' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({
            description:
              "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
          })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'Maximum number of logs to return' })
          .exactOptional(),
      }),
    )
    .output(ExecutionLogSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdLogsStream: t.procedure
    .input(
      z.object({
        execution_id: z.string(),
        run_id: z
          .union([z.uuid(), z.null()])
          .meta({ description: 'Filter logs by workflow run ID' })
          .exactOptional(),
        activity_id: z
          .union([z.string().regex(/^\d+$/), z.null()])
          .meta({ description: 'Filter logs by activity ID' })
          .exactOptional(),
        after: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          })
          .exactOptional(),
        last_event_id: z
          .union([z.string(), z.null()])
          .meta({ description: "Resume from this cursor (a prior response's SSE id)" })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowNameMetrics: t.procedure
    .input(
      z.object({
        workflow_name: z.string(),
        start_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Filter workflows started after this time (ISO 8601)' })
          .exactOptional(),
        end_time: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Filter workflows started before this time (ISO 8601)' })
          .exactOptional(),
      }),
    )
    .output(WorkflowMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRuns: t.procedure
    .input(
      z.object({
        workflow_identifier: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by workflow name or id' })
          .exactOptional(),
        root_execution_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search by workflow name, display name, or ID' })
          .exactOptional(),
        status: z
          .union([WorkflowExecutionStatusSchema, z.array(WorkflowExecutionStatusSchema), z.null()])
          .meta({ description: 'Filter by workflow status' })
          .exactOptional(),
        deployment_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by deployment name' })
          .exactOptional(),
        sort_by: z
          .union([z.enum(['start_time', 'end_time']), z.null()])
          .meta({ description: 'Field to sort by' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        start_time_after: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Include runs with start_time >= value' })
          .exactOptional(),
        start_time_before: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Include runs with start_time &lt;= value' })
          .exactOptional(),
        end_time_after: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          })
          .exactOptional(),
        end_time_before: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          })
          .exactOptional(),
        user_id: z
          .union([z.string(), z.null()])
          .meta({
            description: "Filter by user id. Use 'current' to filter by the authenticated user",
          })
          .exactOptional(),
        workflow_tags: z
          .union([z.array(z.string()).max(20), z.null()])
          .meta({ description: 'Filter to runs of workflows tagged with all listed tags (AND).' })
          .exactOptional(),
        exclude_workflow_tags: z
          .union([z.array(z.string()).max(20), z.null()])
          .meta({ description: 'Exclude runs of workflows tagged with any of the listed tags.' })
          .exactOptional(),
        include_internal: z
          .boolean()
          .default(false)
          .meta({
            description: 'Include runs of internal/technical workflows (e.g. parallel-execution)',
          })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(1000)
          .default(50)
          .meta({ description: 'Number of items per page' })
          .exactOptional(),
        next_page_token: z
          .union([z.string(), z.null()])
          .meta({ description: 'Token for the next page of results' })
          .exactOptional(),
        search_key: z
          .union([
            z.array(z.string().regex(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/)).max(3),
            z.null(),
          ])
          .meta({
            description:
              "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
          })
          .exactOptional(),
      }),
    )
    .output(WorkflowExecutionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRunsRunId: t.procedure
    .input(z.object({ run_id: z.uuid() }))
    .output(WorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRunsRunIdHistory: t.procedure
    .input(
      z.object({ run_id: z.uuid(), decode_payloads: z.boolean().default(false).exactOptional() }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsSchedules: t.procedure
    .input(
      z.object({
        workflow_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by exact workflow name' })
          .exactOptional(),
        user_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
          })
          .exactOptional(),
        status: z
          .union([z.enum(['active', 'paused']), z.null()])
          .meta({ description: "Filter by schedule status: 'active' or 'paused'" })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Fuzzy search query for workflow name, display name, description, or ID',
          })
          .exactOptional(),
        page_size: z
          .union([z.int().min(1).max(1000), z.null()])
          .meta({
            description:
              'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
          })
          .exactOptional(),
        next_page_token: z
          .union([z.string(), z.null()])
          .meta({ description: 'Token for the next page of results' })
          .exactOptional(),
      }),
    )
    .output(WorkflowScheduleListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedules: t.procedure
    .input(WorkflowScheduleRequestSchema)
    .output(WorkflowScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsSchedulesScheduleId: t.procedure
    .input(z.object({ schedule_id: z.string() }))
    .output(ScheduleDefinitionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsSchedulesScheduleId: t.procedure
    .input(z.object({ schedule_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkflowsSchedulesScheduleId: t.procedure
    .input(
      z.object({
        schedule_id: z.string(),
        schedule: PartialScheduleDefinitionSchema.meta({
          description:
            'Partial schedule definition to update. Unset fields preserve existing values.',
        }),
      }),
    )
    .output(WorkflowScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdPause: t.procedure
    .input(
      z.object({
        schedule_id: z.string(),
        body: z.union([WorkflowSchedulePauseRequestSchema, z.null()]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdResume: t.procedure
    .input(
      z.object({
        schedule_id: z.string(),
        body: z.union([WorkflowSchedulePauseRequestSchema, z.null()]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdTrigger: t.procedure
    .input(
      z.object({
        schedule_id: z.string(),
        body: z.union([WorkflowScheduleTriggerRequestSchema, z.null()]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsEventsStream: t.procedure
    .input(
      z.object({
        scope: z.enum(['activity', 'workflow', '*']).default('*').exactOptional(),
        activity_name: z.string().default('*').exactOptional(),
        activity_id: z.string().default('*').exactOptional(),
        workflow_name: z.string().default('*').exactOptional(),
        workflow_exec_id: z.string().default('*').exactOptional(),
        root_workflow_exec_id: z.string().default('*').exactOptional(),
        parent_workflow_exec_id: z.string().default('*').exactOptional(),
        stream: z.string().default('*').exactOptional(),
        start_seq: z.int().default(0).exactOptional(),
        metadata_filters: z.union([z.any(), z.null()]).exactOptional(),
        workflow_event_types: z.union([z.array(WorkflowEventTypeSchema), z.null()]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsEventsList: t.procedure
    .input(
      z.object({
        root_workflow_exec_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Execution ID of the root workflow that initiated this execution chain.',
          })
          .exactOptional(),
        workflow_exec_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Execution ID of the workflow that emitted this event.' })
          .exactOptional(),
        workflow_run_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Run ID of the workflow that emitted this event.' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(1000)
          .default(100)
          .meta({ description: 'Maximum number of events to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for pagination.' })
          .exactOptional(),
      }),
    )
    .output(ListWorkflowEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsDeploymentIdUnharden: t.procedure
    .input(
      z.object({
        deployment_id: z.uuid(),
        workspace_id: z
          .union([z.uuid(), z.null()])
          .meta({
            description: "Workspace ID to scope the request to. Defaults to the caller's context.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeployments: t.procedure
    .input(
      z.object({
        active_only: z.boolean().default(true).exactOptional(),
        is_hardened: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Filter deployments by hardened status' })
          .exactOptional(),
        workflow_name: z.union([z.string(), z.null()]).exactOptional(),
        created_by: z
          .union([z.string(), z.null()])
          .meta({ description: "Filter deployments by creator's user id" })
          .exactOptional(),
        owner: z
          .union([z.string(), z.null()])
          .meta({ description: "Filter deployments by owner's user id" })
          .exactOptional(),
        location_types: z
          .union([z.array(LocationTypeSchema), z.null()])
          .meta({
            description:
              'Filter deployments with at least one worker on any of these location types (OR)',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter deployments by name or ID prefix' })
          .exactOptional(),
        order_by: z
          .union([z.enum(['updated_at', 'created_at']), z.null()])
          .meta({
            description:
              'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
          })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({
            description:
              'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
          })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .default(100)
          .meta({ description: 'Maximum number of deployments to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor from a previous response for pagination' })
          .exactOptional(),
        workspace_id: z
          .union([z.uuid(), z.null()])
          .meta({
            description: "Workspace ID to scope the request to. Defaults to the caller's context.",
          })
          .exactOptional(),
        repository_url: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Filter managed deployments by source repository URL (exact match)',
          })
          .exactOptional(),
        dockerfile_path: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter managed deployments by Dockerfile path (exact match)' })
          .exactOptional(),
      }),
    )
    .output(DeploymentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeployments: t.procedure
    .input(CreateDeploymentRequestSchema)
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        workflow_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Scope serving status to this workflow' })
          .exactOptional(),
      }),
    )
    .output(DeploymentDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsDeploymentsName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkflowsDeploymentsName: t.procedure
    .input(
      z.object({
        name: z.string(),
        spec: z.union([WorkflowsWorkerSpecUpdateSchema, z.null()]).exactOptional(),
        resources: z.union([DeploymentResourceConfigUpdateSchema, z.null()]).exactOptional(),
      }),
    )
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameStop: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameStart: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameRestart: t.procedure
    .input(z.object({ name: z.string() }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameWorkers: t.procedure
    .input(
      z.object({
        name: z.string(),
        worker_status: z
          .union([z.enum(['active', 'inactive']), z.null()])
          .meta({
            description:
              'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
          })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'Maximum number of workers to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
          })
          .exactOptional(),
      }),
    )
    .output(DeploymentWorkerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameArchive: t.procedure
    .input(z.object({ name: z.string() }))
    .output(DeploymentArchiveResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsArchives: t.procedure
    .input(CreateDeploymentArchiveRequestSchema)
    .output(DeploymentArchiveUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameLogs: t.procedure
    .input(
      z.object({
        name: z.string(),
        log_type: DeploymentLogTypeSchema.default('runtime')
          .meta({
            description:
              "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
          })
          .exactOptional(),
        worker_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter logs by worker name' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter logs by workflow name' })
          .exactOptional(),
        after: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Only return logs at or after this timestamp' })
          .exactOptional(),
        before: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Only return logs before this timestamp' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({
            description:
              "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
          })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'Maximum number of logs to return' })
          .exactOptional(),
      }),
    )
    .output(DeploymentLogSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameLogsStream: t.procedure
    .input(
      z.object({
        name: z.string(),
        worker_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter logs by worker name' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter logs by workflow name' })
          .exactOptional(),
        after: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({
            description:
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          })
          .exactOptional(),
        last_event_id: z
          .union([z.string(), z.null()])
          .meta({ description: "Resume from this cursor (a prior response's SSE id)" })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Workflows: t.procedure
    .input(
      z.object({
        status: z
          .union([WorkflowExecutionStatusSchema, z.array(WorkflowExecutionStatusSchema), z.null()])
          .meta({ description: 'Filter by workflow status' })
          .exactOptional(),
        include_shared: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include shared workflows' })
          .exactOptional(),
        available_in_chat_assistant: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Whether to only return workflows available in chat assistant' })
          .exactOptional(),
        deployment_name: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by deployment name(s)' })
          .exactOptional(),
        deployment_status: z
          .union([z.enum(['active', 'inactive']), z.null()])
          .meta({
            description:
              'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
          })
          .exactOptional(),
        archived: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
          })
          .exactOptional(),
        tags: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter to workflows tagged with all listed tags (AND).' })
          .exactOptional(),
        exclude_tags: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Exclude workflows tagged with any of the listed tags.' })
          .exactOptional(),
        sort_by: z
          .union([z.literal('display_name'), z.null()])
          .meta({ description: 'Field to sort by' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'The cursor for pagination' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(1000)
          .default(50)
          .meta({ description: 'The maximum number of workflows to return' })
          .exactOptional(),
        active_only: z
          .boolean()
          .default(false)
          .meta({ description: 'Deprecated: use deployment_status instead', deprecated: true })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Fuzzy search query for workflow name, display name, description, or ID',
          })
          .exactOptional(),
      }),
    )
    .output(WorkflowListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRegistrations: t.procedure
    .input(
      z.object({
        workflow_id: z
          .union([z.uuid(), z.null()])
          .meta({ description: 'The workflow ID to filter by' })
          .exactOptional(),
        task_queue: z
          .union([z.string(), z.null()])
          .meta({ description: 'The task queue to filter by' })
          .exactOptional(),
        active_only: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to only return active workflows versions' })
          .exactOptional(),
        include_shared: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include shared workflow versions' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Exact workflow name to filter by' })
          .exactOptional(),
        workflow_search: z
          .union([z.string(), z.null()])
          .meta({ description: 'The workflow name to filter by' })
          .exactOptional(),
        archived: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
          })
          .exactOptional(),
        with_workflow: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to include the workflow definition' })
          .exactOptional(),
        available_in_chat_assistant: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Whether to only return workflows available in chat assistant' })
          .exactOptional(),
        exclude_tags: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'Exclude registrations of workflows tagged with any of the listed tags.',
          })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(1000)
          .default(50)
          .meta({ description: 'The maximum number of workflows versions to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'The cursor for pagination' })
          .exactOptional(),
      }),
    )
    .output(WorkflowRegistrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowIdentifierExecute: t.procedure
    .input(
      z.object({
        workflow_identifier: z.string(),
        execution_id: z
          .union([z.string().max(256), z.null()])
          .meta({
            description:
              'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
          })
          .exactOptional(),
        input: z
          .union([z.any(), z.object({}), z.null()])
          .meta({
            description:
              "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
          })
          .exactOptional(),
        wait_for_result: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, wait for the workflow to complete and return the result directly.',
          })
          .exactOptional(),
        timeout_seconds: z
          .union([z.number(), z.null()])
          .meta({
            description: 'Maximum time to wait for completion when wait_for_result is true.',
          })
          .exactOptional(),
        custom_tracing_attributes: z
          .union([z.record(z.string(), z.string()), z.null()])
          .exactOptional(),
        force_new_trace: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
          })
          .exactOptional(),
        traceparent: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
          })
          .exactOptional(),
        extensions: z
          .union([z.any(), z.null()])
          .meta({
            description:
              'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
          })
          .exactOptional(),
        call_context: z
          .union([
            z
              .record(
                z.string(),
                z.union([
                  z.boolean(),
                  z.int().min(-9007199254740991).max(9007199254740991),
                  z.string().regex(/^[A-Za-z0-9._:@\/-]{1,256}$/),
                ]),
              )
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
              ),
            z.null(),
          ])
          .meta({
            description:
              'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
          })
          .exactOptional(),
        task_queue: z
          .union([z.string(), z.null()])
          .meta({ description: 'Deprecated. Use deployment_name instead.', deprecated: true })
          .exactOptional(),
        deployment_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Name of the deployment to route this execution to' })
          .exactOptional(),
      }),
    )
    .output(z.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsRegistrationsWorkflowRegistrationIdExecute: t.procedure
    .input(
      z.object({
        workflow_registration_id: z.uuid(),
        execution_id: z
          .union([z.string().max(256), z.null()])
          .meta({
            description:
              'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
          })
          .exactOptional(),
        input: z
          .union([z.any(), z.object({}), z.null()])
          .meta({
            description:
              "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
          })
          .exactOptional(),
        wait_for_result: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, wait for the workflow to complete and return the result directly.',
          })
          .exactOptional(),
        timeout_seconds: z
          .union([z.number(), z.null()])
          .meta({
            description: 'Maximum time to wait for completion when wait_for_result is true.',
          })
          .exactOptional(),
        custom_tracing_attributes: z
          .union([z.record(z.string(), z.string()), z.null()])
          .exactOptional(),
        force_new_trace: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
          })
          .exactOptional(),
        traceparent: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
          })
          .exactOptional(),
        extensions: z
          .union([z.any(), z.null()])
          .meta({
            description:
              'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
          })
          .exactOptional(),
        call_context: z
          .union([
            z
              .record(
                z.string(),
                z.union([
                  z.boolean(),
                  z.int().min(-9007199254740991).max(9007199254740991),
                  z.string().regex(/^[A-Za-z0-9._:@\/-]{1,256}$/),
                ]),
              )
              .refine((val) =>
                Object.keys(val).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
              ),
            z.null(),
          ])
          .meta({
            description:
              'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
          })
          .exactOptional(),
        task_queue: z
          .union([z.string(), z.null()])
          .meta({ description: 'Deprecated. Use deployment_name instead.', deprecated: true })
          .exactOptional(),
        deployment_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Name of the deployment to route this execution to' })
          .exactOptional(),
      }),
    )
    .output(z.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowIdentifier: t.procedure
    .input(z.object({ workflow_identifier: z.string() }))
    .output(WorkflowGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifier: t.procedure
    .input(
      z.object({
        workflow_identifier: z.string(),
        display_name: z
          .union([z.string().max(128), z.null()])
          .meta({ description: 'New display name value' })
          .exactOptional(),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'New description value' })
          .exactOptional(),
        available_in_chat_assistant: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Whether to make the workflow available in the chat assistant' })
          .exactOptional(),
        tags: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'New tags. Replaces the existing tag list.' })
          .exactOptional(),
      }),
    )
    .output(WorkflowUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRegistrationsWorkflowRegistrationId: t.procedure
    .input(
      z.object({
        workflow_registration_id: z.uuid(),
        with_workflow: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to include the workflow definition' })
          .exactOptional(),
        include_shared: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include shared workflow versions' })
          .exactOptional(),
      }),
    )
    .output(WorkflowRegistrationGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsArchive: t.procedure
    .input(WorkflowBulkArchiveRequestSchema)
    .output(WorkflowBulkArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsUnarchive: t.procedure
    .input(WorkflowBulkUnarchiveRequestSchema)
    .output(WorkflowBulkUnarchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowIdentifierTags: t.procedure
    .input(
      z.object({
        workflow_identifier: z.string(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags to add to the workflow. Existing tags are kept.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifierArchive: t.procedure
    .input(z.object({ workflow_identifier: z.string() }))
    .output(WorkflowArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifierUnarchive: t.procedure
    .input(z.object({ workflow_identifier: z.string() }))
    .output(WorkflowUnarchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RagIngestionPipelineConfigurations: t.procedure
    .output(z.array(IngestionPipelineConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RagIngestionPipelineConfigurations: t.procedure
    .input(CreateIngestionPipelineConfigurationRequestSchema)
    .output(IngestionPipelineConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RagIngestionPipelineConfigurationsIdRunInfo: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        execution_time: z.iso.datetime({ offset: true }),
        chunks_count: z.int().min(0).max(2147483647),
      }),
    )
    .output(IngestionPipelineConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexes: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Maximum number of indexes to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Case-insensitive substring to match against index names' })
          .exactOptional(),
        status: z
          .union([ManagedIndexStatusSchema, z.null()])
          .meta({ description: 'Status to match' })
          .exactOptional(),
        creator_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Creator ID to match' })
          .exactOptional(),
      }),
    )
    .output(ListManagedIndexesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexes: t.procedure
    .input(CreateManagedIndexRequestSchema)
    .output(ManagedIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexName: t.procedure
    .input(z.object({ index_name: z.string() }))
    .output(ManagedIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContextSearchIndexesIndexName: t.procedure
    .input(z.object({ index_name: z.string(), schema: ManagedIndexFieldsSchema }))
    .output(ManagedIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ContextSearchIndexesIndexName: t.procedure
    .input(z.object({ index_name: z.string() }))
    .output(DeleteManagedIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameDocuments: t.procedure
    .input(z.object({ index_name: z.string(), documents: z.array(z.any()).min(1).max(100) }))
    .output(IngestDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ContextSearchIndexesIndexNameDocuments: t.procedure
    .input(z.object({ index_name: z.string(), document_ids: z.array(z.string()).min(1).max(100) }))
    .output(DeleteDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameSearch: t.procedure
    .input(
      z.object({
        index_name: z.string(),
        retriever: z.xor([
          z.intersection(KeywordRetrieverSchema, z.object({ type: z.literal('keyword') })),
          z.intersection(
            NearestNeighbourRetrieverSchema,
            z.object({ type: z.literal('nearest_neighbour') }),
          ),
          z.intersection(RRFRetrieverSchema, z.object({ type: z.literal('rrf') })),
        ]),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameNavigate: t.procedure
    .input(
      z.object({
        index_name: z.string(),
        source_id: z.string(),
        start_offset: z.int(),
        end_offset: z.int(),
        direction: NavigationDirectionSchema,
        top_k: z.int().min(1).default(1).exactOptional(),
        content_type: z.string().default('content').exactOptional(),
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameRead: t.procedure
    .input(
      z.object({
        index_name: z.string(),
        source_id: z.string(),
        start_offset: z.union([z.int(), z.null()]).exactOptional(),
        end_offset: z.union([z.int(), z.null()]).exactOptional(),
        top_k: z.int().min(1).default(20).exactOptional(),
        content_type: z.string().default('content').exactOptional(),
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameGrep: t.procedure
    .input(
      z.object({
        index_name: z.string(),
        source_id: z.string(),
        pattern: z.string(),
        mode: GrepModeSchema.default('phrase').exactOptional(),
        top_k: z.int().min(1).default(5).exactOptional(),
        content_type: z.string().default('content').exactOptional(),
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexNameChunksChunkId: t.procedure
    .input(z.object({ index_name: z.string(), chunk_id: z.string() }))
    .output(NavigationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
      }),
    )
    .output(GetSummaryResponseSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
        content: z.string(),
        status: z.enum(['handwritten', 'generated_confirmed']),
        translated: z.boolean(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description: 'Regenerate the summary even if one already exists for this language',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Triggers: t.procedure
    .input(
      z.object({
        handler: z
          .union([TriggerHandlerSchema, z.null()])
          .meta({ description: 'Filter by handler type' })
          .exactOptional(),
        primitive_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by primitive ID (workflow, agent, or app)' })
          .exactOptional(),
        event_source_id: z
          .union([z.uuid(), z.null()])
          .meta({ description: 'Filter by event source ID (webhook id)' })
          .exactOptional(),
      }),
    )
    .output(z.array(TriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Triggers: t.procedure
    .input(CreateTriggerSchema)
    .output(TriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TriggersTriggerId: t.procedure
    .input(z.object({ trigger_id: z.uuid() }))
    .output(TriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TriggersTriggerId: t.procedure.input(z.object({ trigger_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TriggersTriggerIdEvents: t.procedure
    .input(
      z.object({
        trigger_id: z.uuid(),
        limit: z
          .int()
          .min(1)
          .max(1000)
          .default(10)
          .meta({ description: 'Maximum number of events to return' })
          .exactOptional(),
      }),
    )
    .output(TriggerEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure.output(z.array(WebhookSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Webhooks: t.procedure
    .input(CreateWebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.uuid() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksWebhookId: t.procedure.input(z.object({ webhook_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WebhooksWebhookIdSigningSecret: t.procedure
    .input(z.object({ webhook_id: z.uuid() }))
    .output(WebhookSigningSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMe: t.procedure.output(UserIdentitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeOrganizations: t.procedure
    .input(
      z.object({
        offset: z
          .int()
          .min(0)
          .default(0)
          .meta({
            description: 'Number of organizations to skip before returning results.',
            examples: [0],
          })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'Maximum number of organizations to return.', examples: [100] })
          .exactOptional(),
      }),
    )
    .output(ListOrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMeWorkspaces: t.procedure
    .input(
      z.object({
        organization_id: z
          .union([z.uuid(), z.null()])
          .meta({
            description: 'Return only workspaces belonging to this organization.',
            examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
          })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .default(0)
          .meta({
            description: 'Number of workspaces to skip before returning results.',
            examples: [0],
          })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'Maximum number of workspaces to return.', examples: [100] })
          .exactOptional(),
      }),
    )
    .output(ListWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Whoami: t.procedure.output(WhoamiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BillingBudget: t.procedure.output(GetBudgetResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BillingSubscription: t.procedure.output(GetSubscriptionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AdminUsageQuery: t.procedure
    .input(UsageQueryINSchema)
    .output(UsageQueryOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimits: t.procedure
    .input(
      z.object({
        scope: z
          .union([LimitScopeSchema, z.null()])
          .meta({
            description:
              'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
          })
          .exactOptional(),
        subject_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Needs a scope.' })
          .exactOptional(),
        page: z
          .int()
          .min(1)
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
      }),
    )
    .output(AdminLimitsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminSpendingLimits: t.procedure
    .input(AdminLimitInSchema)
    .output(AdminLimitOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsApplied: t.procedure
    .input(z.object({ user_id: z.string().min(1).meta({ description: 'The user.' }) }))
    .output(AppliedLimitsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitId: t.procedure
    .input(z.object({ limit_id: z.string() }))
    .output(AdminLimitOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminSpendingLimitsLimitId: t.procedure
    .input(z.object({ limit_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminSpendingLimitsLimitId: t.procedure
    .input(
      z.object({
        limit_id: z.string(),
        amount: z
          .union([z.int(), z.null()])
          .meta({
            description:
              "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
            examples: [200],
          })
          .exactOptional(),
        email_admins: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Left out: unchanged.', examples: [true] })
          .exactOptional(),
        email_user: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Left out: unchanged.', examples: [false] })
          .exactOptional(),
      }),
    )
    .output(AdminLimitOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitIdApiKeys: t.procedure
    .input(
      z.object({
        limit_id: z.string(),
        api_key_id: z
          .union([z.array(z.string()).max(100), z.null()])
          .meta({ description: 'Only these API keys.' })
          .exactOptional(),
        page: z
          .int()
          .min(1)
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
      }),
    )
    .output(AdminApiKeysUsageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitIdUsers: t.procedure
    .input(
      z.object({
        limit_id: z.string(),
        user_id: z
          .union([z.array(z.string()).max(100), z.null()])
          .meta({ description: 'Only these users.' })
          .exactOptional(),
        page: z
          .int()
          .min(1)
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
      }),
    )
    .output(AdminUsersUsageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsers: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .gt(0)
          .max(1000000)
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .gt(0)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        email: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Email address to filter users and invitations.',
            examples: ['alice.martin@example.com'],
          })
          .exactOptional(),
        include_inactive: z
          .boolean()
          .default(false)
          .meta({ description: 'Also return deactivated and blocked members.', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(OrganizationAdminUsersOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsers: t.procedure
    .input(z.array(OrganizationMemberCreateSchema))
    .output(OrganizationUsersCreateOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersInvite: t.procedure.output(z.array(OrganizationUserInviteOUTSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AdminUsersInvite: t.procedure
    .input(OrganizationInviteINSchema)
    .output(OrganizationInvitesCreateOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUsersInviteInviteUuid: t.procedure
    .input(z.object({ invite_uuid: z.uuid().meta({ description: 'Organization invitation ID.' }) }))
    .output(DeleteOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersUserId: t.procedure
    .input(z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }))
    .output(AdminUserOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUsersUserId: t.procedure
    .input(z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }))
    .output(DeleteOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUsersUserId: t.procedure
    .input(
      z.object({
        user_id: z.uuid().meta({ description: 'User ID.' }),
        role_names: z
          .union([
            z.array(z.enum(['member', 'billing_manager', 'organization_admin'])).min(1),
            z.null(),
          ])
          .meta({
            description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
          })
          .exactOptional(),
        roles: z
          .union([
            z.array(UserRoleSchema).min(1),
            z.array(StaticOrganizationRolesSchema).min(1),
            z.null(),
          ])
          .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
          .exactOptional(),
        role_name: z
          .union([z.enum(['member', 'billing_manager', 'organization_admin']), z.null()])
          .meta({
            description:
              "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
            deprecated: true,
          })
          .exactOptional(),
        role: z
          .union([UserRoleSchema, StaticOrganizationRolesSchema, z.null()])
          .meta({
            description:
              "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
            deprecated: true,
          })
          .exactOptional(),
        subscription_types: z
          .union([z.array(z.enum(['CHAT', 'MISTRAL_CODE'])), z.null()])
          .meta({ description: 'Product seats to assign to the member.' })
          .exactOptional(),
      }),
    )
    .output(AdminOrganizationMemberOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersUserIdDeactivate: t.procedure
    .input(z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }))
    .output(DeactivateUserOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersUserIdReactivate: t.procedure
    .input(z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }))
    .output(ReactivateUserOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersUserIdWorkspaces: t.procedure
    .input(
      z.object({
        user_id: z.uuid().meta({ description: 'User ID.' }),
        page: z
          .int()
          .gt(0)
          .max(1000000)
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .gt(0)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
      }),
    )
    .output(AdminUserWorkspacesOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminRoles: t.procedure.output(RolesOutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AdminWorkspaces: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .gt(0)
          .max(1000000)
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .gt(0)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        is_archived: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to include archived Workspaces.' })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search term to filter Workspaces by name.', examples: ['Product'] })
          .exactOptional(),
      }),
    )
    .output(WorkspacesOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminWorkspaces: t.procedure
    .input(AdminWorkspaceInSchema)
    .output(WorkspaceEnrichedOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminWorkspacesWorkspaceUuid: t.procedure
    .input(z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminWorkspacesWorkspaceUuid: t.procedure
    .input(
      z.object({
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        name: z
          .union([z.string().max(255), z.null()])
          .meta({ description: 'Updated Workspace name.', examples: ['Product Team'] })
          .exactOptional(),
        description: z
          .union([z.string().max(255), z.null()])
          .meta({
            description: 'Updated Workspace description.',
            examples: ['Workspace for product and design teams'],
          })
          .exactOptional(),
        icon: z
          .union([z.string().max(2), z.null()])
          .meta({ description: 'Updated Workspace icon.', examples: ['★'] })
          .exactOptional(),
      }),
    )
    .output(WorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminWorkspacesWorkspaceUuidUsers: t.procedure
    .input(
      z.object({
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        page: z
          .int()
          .gt(0)
          .max(1000000)
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .gt(0)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        include_inactive: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to include deactivated and blocked members.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(AdminWorkspaceUsersOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminWorkspacesWorkspaceUuidUsers: t.procedure
    .input(
      z.object({
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        members: z
          .union([z.array(AdminWorkspaceMemberUpsertSingleINSchema), z.null()])
          .meta({
            description:
              "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
          })
          .exactOptional(),
      }),
    )
    .output(AddOrUpdateUsersToWorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminWorkspacesWorkspaceUuidAddUsers: t.procedure
    .input(
      z.object({
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        members: z
          .union([z.array(AdminWorkspaceMemberSingleINSchema), z.null()])
          .meta({ description: 'Workspace members to add or update.' })
          .exactOptional(),
      }),
    )
    .output(AddUsersToWorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminWorkspacesWorkspaceUuidRemoveUsers: t.procedure
    .input(
      z.object({
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        members: z
          .array(BaseWorkspaceMemberINSchema)
          .meta({ description: 'Workspace members to remove.' }),
      }),
    )
    .output(RemoveWorkspaceMembersOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminRateLimit: t.procedure.output(RateLimitsOUTSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AdminSpendLimit: t.procedure.output(LimitsOUTSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AdminSpendLimit: t.procedure
    .input(NewUsageLimitINSchema)
    .output(LimitsOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsage: t.procedure
    .input(
      z.object({
        month: z
          .union([z.string(), z.null()])
          .meta({ description: 'Month to return usage for.' })
          .exactOptional(),
        year: z
          .union([z.string(), z.null()])
          .meta({ description: 'Year to return usage for.' })
          .exactOptional(),
        workspace_id: z
          .union([z.uuid(), z.null()])
          .meta({ description: 'Workspace ID to filter results.' })
          .exactOptional(),
        api_zone: z
          .union([ApiZoneSchema, z.null()])
          .meta({ description: 'Regional inference zone to filter results.' })
          .exactOptional(),
      }),
    )
    .output(UsageOUTJSONSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAuditLogs: t.procedure
    .input(
      z.object({
        actor_type: z
          .union([z.array(ActorTypeSchema), z.null()])
          .meta({ description: 'Actor types to include in the audit log results.' })
          .exactOptional(),
        event_type: z
          .union([z.array(AuditLogEventTypeSchema), z.null()])
          .meta({ description: 'Event types to include in the audit log results.' })
          .exactOptional(),
        target_type: z
          .union([z.array(TargetTypeSchema), z.null()])
          .meta({ description: 'Target resource types to include in the audit log results.' })
          .exactOptional(),
        actor_user_uuid: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter logs by the UUID of the user who performed the action.' })
          .exactOptional(),
        sort: z
          .enum(['ascending', 'descending'])
          .default('descending')
          .meta({ description: 'Sort order for audit log entries.' })
          .exactOptional(),
        after: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Return audit log entries after this time.' })
          .exactOptional(),
        before: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Return audit log entries before this time.' })
          .exactOptional(),
        limit: z
          .int()
          .default(20)
          .meta({ description: 'Maximum number of results to return.' })
          .exactOptional(),
      }),
    )
    .output(z.array(AuditLogOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroups: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .gt(0)
          .max(1000000)
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .gt(0)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Search term used to filter user groups by name.',
            examples: ['Engineering'],
          })
          .exactOptional(),
        workspace_uuid: z
          .union([z.uuid(), z.null()])
          .meta({
            description:
              'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
            examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
          })
          .exactOptional(),
        role: z
          .union([
            z.enum([
              'user',
              'dev',
              'mistral_code_user',
              'cloud_user',
              'workspace_contributor',
              'workspace_admin',
            ]),
            z.null(),
          ])
          .meta({
            description:
              'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
            examples: ['workspace_admin'],
          })
          .exactOptional(),
      }),
    )
    .output(AdminUserGroupsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroups: t.procedure
    .input(AdminUserGroupInSchema)
    .output(AdminUserGroupOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsProvisionWorkspace: t.procedure
    .input(AdminProvisionGroupToWorkspaceInSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuid: t.procedure
    .input(z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }))
    .output(AdminUserGroupOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuid: t.procedure
    .input(z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuid: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid(),
        name: z
          .union([z.string().max(255), z.null()])
          .meta({ description: 'Updated name of the user group.', examples: ['Engineering Team'] })
          .exactOptional(),
        description: z
          .union([z.string().max(255), z.null()])
          .meta({
            description:
              'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
            examples: ['Members of the platform engineering team'],
          })
          .exactOptional(),
      }),
    )
    .output(AdminUserGroupOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        page: z
          .int()
          .gt(0)
          .max(1000000)
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .gt(0)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
      }),
    )
    .output(AdminUserGroupMembersOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid(),
        user_uuids: z.array(z.uuid()).meta({ description: 'User IDs to add to the group.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid(),
        user_uuids: z.array(z.uuid()).meta({ description: 'User IDs to add to the group.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuidWorkspaces: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        page: z
          .int()
          .gt(0)
          .default(1)
          .meta({ description: 'Page number to return.' })
          .exactOptional(),
        page_size: z
          .int()
          .gt(0)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of results per page.' })
          .exactOptional(),
      }),
    )
    .output(GroupWorkspaceAssignmentsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsGroupUuidWorkspaces: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        role_names: z
          .union([
            z
              .array(
                z.enum([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              )
              .min(1),
            z.null(),
          ])
          .meta({
            description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
          })
          .exactOptional(),
        roles: z
          .union([
            z.array(z.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])).min(1),
            z.null(),
          ])
          .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
          .exactOptional(),
        role: z
          .union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, z.null()])
          .meta({
            description: "Deprecated single role value. Use 'role_names' instead.",
            deprecated: true,
          })
          .exactOptional(),
        workspace_uuid: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        add_roles: z
          .union([z.array(StaticWorkspaceRolesSchema).min(1), z.null()])
          .meta({
            description:
              "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
            examples: [['48436751-ee56-44bd-8a2d-712233977821']],
          })
          .exactOptional(),
        add_role_names: z
          .union([
            z
              .array(
                z.enum([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              )
              .min(1),
            z.null(),
          ])
          .meta({
            description:
              "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
            examples: [['user']],
          })
          .exactOptional(),
        remove_roles: z
          .union([z.array(StaticWorkspaceRolesSchema).min(1), z.null()])
          .meta({
            description:
              "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
            examples: [['578584f1-4319-4c88-9948-38a5184483b6']],
          })
          .exactOptional(),
        remove_role_names: z
          .union([
            z
              .array(
                z.enum([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              )
              .min(1),
            z.null(),
          ])
          .meta({
            description:
              "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
            examples: [['dev']],
          })
          .exactOptional(),
        role_names: z
          .union([
            z
              .array(
                z.enum([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              )
              .min(1),
            z.null(),
          ])
          .meta({
            description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
          })
          .exactOptional(),
        roles: z
          .union([
            z.array(z.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])).min(1),
            z.null(),
          ])
          .meta({ description: "Role values to assign. Mutually exclusive with 'role_names'." })
          .exactOptional(),
        role: z
          .union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, z.null()])
          .meta({
            description: "Deprecated single role value. Use 'role_names' instead.",
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuidOrganizationRole: t.procedure
    .input(
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        organization_role: z
          .union([
            z.enum(['member', 'billing_manager', 'organization_admin']),
            UserRoleSchema,
            StaticOrganizationRolesSchema,
          ])
          .meta({
            description:
              'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminApiKeys: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .default(100)
          .meta({ description: 'Maximum number of results to return.' })
          .exactOptional(),
        offset: z
          .int()
          .default(0)
          .meta({ description: 'Number of results to skip before returning results.' })
          .exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
          })
          .exactOptional(),
      }),
    )
    .output(APIKeysExtendedOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminApiKeys: t.procedure
    .input(AdminCreateAPIKeyINSchema)
    .output(APIKeyOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminApiKeysKeyId: t.procedure
    .input(z.object({ key_id: z.uuid().meta({ description: 'API key ID.' }) }))
    .output(DeleteAPIKeyOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminScimSync: t.procedure
    .input(AdminScimSyncTriggerINSchema)
    .output(AdminScimSyncTriggerOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminScimSyncRunId: t.procedure
    .input(
      z.object({
        run_id: z
          .uuid()
          .meta({
            description: 'Identifier of the SCIM synchronization run.',
            examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
          }),
      }),
    )
    .output(AdminScimSyncRunOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByUserStats: t.procedure
    .input(
      z.object({
        start_time: z
          .int()
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .int()
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
      }),
    )
    .output(VibeWorkByUserStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByAgentStats: t.procedure
    .input(
      z.object({
        start_time: z
          .int()
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .int()
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
      }),
    )
    .output(VibeWorkByAgentStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByTimeStats: t.procedure
    .input(
      z.object({
        start_time: z
          .int()
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .int()
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
        granularity: z
          .union([z.enum(['hour', 'day', 'week', 'month']), z.null()])
          .meta({ description: 'Time interval used to group usage results.', examples: ['day'] })
          .exactOptional(),
      }),
    )
    .output(VibeWorkByTimeStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeCodeUsageByWorkspace: t.procedure
    .input(
      z.object({
        start_time: z
          .int()
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .int()
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
        workspace_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Workspace ID to filter results.',
            examples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'],
          })
          .exactOptional(),
      }),
    )
    .output(VibeWorkspaceStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeCodeUsageByOrganization: t.procedure
    .input(
      z.object({
        start_time: z
          .int()
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .int()
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
      }),
    )
    .output(VibeOrganizationStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
