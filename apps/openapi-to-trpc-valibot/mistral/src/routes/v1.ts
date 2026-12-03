import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.strictObject({
        audio_data: v.pipe(v.string(), v.description('Base64 encoded audio data')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(
      v.partial(
        v.object({
          provider: v.union([v.string(), v.null()]),
          model: v.union([v.string(), v.null()]),
        }),
      ),
    )
    .output(ModelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.pipe(
          v.string(),
          v.description('The ID of the model to retrieve.'),
          v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([BaseModelCardSchema, v.object({ type: v.literal('base') })]),
        v.intersect([FTModelCardSchema, v.object({ type: v.literal('fine-tuned') })]),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.pipe(
          v.string(),
          v.description('The ID of the model to delete.'),
          v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
        ),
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
      v.union([
        v.intersect([
          CreateRealtimeSessionRequestSchema,
          v.object({ purpose: v.literal('realtime') }),
        ]),
      ]),
    )
    .output(CreateRealtimeSessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccounts: t.procedure
    .input(
      v.object({
        workspace_id: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.null(),
          ]),
        ),
        include_deleted: v.optional(v.boolean(), false),
        q: v.optional(v.union([v.string(), v.null()])),
        order: v.optional(SortOrderSchema, 'asc'),
        offset: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
        limit: v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(500)),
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
    .input(
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ListAssignableServiceAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountId: t.procedure
    .input(
      v.object({
        service_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServiceAccountsServiceAccountId: t.procedure
    .input(
      v.object({
        service_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ServiceAccountsServiceAccountId: t.procedure
    .input(
      v.object({
        service_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(4096)), v.null()])),
      }),
    )
    .output(ServiceAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountIdRoles: t.procedure
    .input(
      v.object({
        service_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ListServiceAccountRolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ServiceAccountsServiceAccountIdRoles: t.procedure
    .input(
      v.object({
        service_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        role_ids: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.minLength(1),
            v.maxLength(16),
          ),
          v.description(
            'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
          ),
          v.metadata({ examples: [['7e69e493-caf6-4671-af60-84951754d9fc']] }),
        ),
      }),
    )
    .output(ListServiceAccountRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Conversations: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .output(v.array(v.union([ModelConversationSchema, AgentConversationSchema])))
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation from which we are fetching metadata.'),
        ),
      }),
    )
    .output(v.union([ModelConversationSchema, AgentConversationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation to which we append entries.'),
        ),
        body: ConversationAppendRequestSchema,
      }),
    )
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConversationsConversationId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation from which we are fetching metadata.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationIdHistory: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation from which we are fetching entries.'),
        ),
      }),
    )
    .output(ConversationHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationIdMessages: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation from which we are fetching messages.'),
        ),
      }),
    )
    .output(ConversationMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdRestart: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the original conversation which is being restarted.'),
        ),
        body: ConversationRestartRequestSchema,
      }),
    )
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Agents: t.procedure
    .input(
      v.object({
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Page number (0-indexed)'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 20),
          v.description('Number of agents per page'),
        ),
        deployment_chat: v.optional(v.union([v.boolean(), v.null()])),
        sources: v.optional(v.union([v.array(RequestSourceSchema), v.null()])),
        name: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by agent name')),
        ),
        search: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Search agents by name or ID')),
        ),
        id: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(v.array(AgentSchema))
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
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 20),
          v.description('Number of agents per page'),
        ),
        deployment_chat: v.optional(v.union([v.boolean(), v.null()])),
        sources: v.optional(v.union([v.array(RequestSourceSchema), v.null()])),
        name: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by agent name')),
        ),
        search: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Search agents by name or ID')),
        ),
        id: v.optional(v.union([v.string(), v.null()])),
        page_token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
            ),
          ),
        ),
      }),
    )
    .output(AgentListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        agent_version: v.optional(v.union([v.pipe(v.number(), v.integer()), v.string(), v.null()])),
      }),
    )
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsAgentId: t.procedure.input(v.object({ agent_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1AgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        instructions: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Instruction prompt the model will follow during the conversation.'),
          ),
        ),
        tools: v.optional(
          v.pipe(
            v.array(
              v.union([
                v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
                v.intersect([WebSearchToolSchema, v.object({ type: v.literal('web_search') })]),
                v.intersect([
                  WebSearchPremiumToolSchema,
                  v.object({ type: v.literal('web_search_premium') }),
                ]),
                v.intersect([
                  CodeInterpreterToolSchema,
                  v.object({ type: v.literal('code_interpreter') }),
                ]),
                v.intersect([
                  ImageGenerationToolSchema,
                  v.object({ type: v.literal('image_generation') }),
                ]),
                v.intersect([
                  DocumentLibraryToolSchema,
                  v.object({ type: v.literal('document_library') }),
                ]),
                v.intersect([CustomConnectorSchema, v.object({ type: v.literal('connector') })]),
              ]),
            ),
            v.description(
              'List of tools which are available to the model during the conversation.',
            ),
          ),
        ),
        completion_args: v.optional(
          v.pipe(
            CompletionArgsSchema,
            v.description(
              'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
            ),
          ),
        ),
        guardrails: v.optional(v.union([v.array(GuardrailConfigSchema), v.null()])),
        model: v.optional(v.union([v.string(), v.null()])),
        name: v.optional(v.union([v.string(), v.null()])),
        description: v.optional(v.union([v.string(), v.null()])),
        handoffs: v.optional(v.union([v.pipe(v.array(v.string()), v.minLength(1)), v.null()])),
        deployment_chat: v.optional(v.union([v.boolean(), v.null()])),
        metadata: v.optional(v.union([MetadataDictSchema, v.null()])),
        version_message: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AgentsAgentIdVersion: t.procedure
    .input(v.object({ agent_id: v.string(), version: v.pipe(v.number(), v.integer()) }))
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdVersions: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Page number (0-indexed)'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Number of versions per page'),
        ),
      }),
    )
    .output(v.array(AgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdVersionsVersion: t.procedure
    .input(v.object({ agent_id: v.string(), version: v.string() }))
    .output(AgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdAliases: t.procedure
    .input(v.object({ agent_id: v.string() }))
    .output(v.array(AgentAliasResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AgentsAgentIdAliases: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        alias: v.pipe(
          v.string(),
          v.regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        version: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(AgentAliasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsAgentIdAliases: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        alias: v.pipe(
          v.string(),
          v.regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation to which we append entries.'),
        ),
        body: ConversationAppendStreamRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdRestartStream: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the original conversation which is being restarted.'),
        ),
        body: ConversationRestartStreamRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Files: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 100),
        include_total: v.optional(v.boolean(), true),
        sample_type: v.optional(v.union([v.array(SampleTypeSchema), v.null()])),
        source: v.optional(v.union([v.array(SourceSchema), v.null()])),
        search: v.optional(v.union([v.string(), v.null()])),
        purpose: v.optional(v.union([FilePurposeSchema, v.null()])),
        mimetypes: v.optional(v.union([v.array(v.string()), v.null()])),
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
    .input(
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetFileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileId: t.procedure
    .input(
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DeleteFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileIdContent: t.procedure
    .input(
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileIdUrl: t.procedure
    .input(
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        expiry: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 24),
          v.description(
            'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
          ),
        ),
      }),
    )
    .output(GetSignedUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FineTuningModelsModelId: t.procedure
    .input(
      v.object({
        model_id: v.pipe(
          v.string(),
          v.description('The ID of the model to update.'),
          v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
        ),
        name: v.optional(v.union([v.string(), v.null()])),
        description: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(
      v.union([
        v.intersect([
          CompletionFineTunedModelSchema,
          v.object({ model_type: v.literal('completion') }),
        ]),
        v.intersect([
          ClassifierFineTunedModelSchema,
          v.object({ model_type: v.literal('classifier') }),
        ]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FineTuningModelsModelIdArchive: t.procedure
    .input(
      v.object({
        model_id: v.pipe(
          v.string(),
          v.description('The ID of the model to archive.'),
          v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
        ),
      }),
    )
    .output(ArchiveModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FineTuningModelsModelIdArchive: t.procedure
    .input(
      v.object({
        model_id: v.pipe(
          v.string(),
          v.description('The ID of the model to unarchive.'),
          v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
        ),
      }),
    )
    .output(UnarchiveModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchJobs: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 100),
        model: v.optional(v.union([v.string(), v.null()])),
        agent_id: v.optional(v.union([v.string(), v.null()])),
        metadata: v.optional(v.union([v.any(), v.null()])),
        created_after: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        created_by_me: v.optional(v.boolean(), false),
        status: v.optional(v.union([v.array(BatchJobStatusSchema), v.null()])),
        order_by: v.optional(v.picklist(['created', '-created']), '-created'),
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
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        inline: v.optional(v.union([v.boolean(), v.null()])),
      }),
    )
    .output(BatchJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchJobsJobId: t.procedure
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DeleteBatchJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchJobsJobIdCancel: t.procedure
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page_token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Continuation token from a previous response's next_page_token. Preferred over `page`.",
            ),
          ),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description(
            'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
          ),
          v.metadata({ deprecated: true }),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Case-insensitive search on the library name.'),
          ),
        ),
        filter_owned_by_me: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Deprecated: this parameter will be removed in a future version.'),
            v.metadata({ deprecated: true }),
          ),
        ),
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
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LibrarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryId: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.string()),
        description: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryId: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LibrariesLibraryId: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.string()),
        description: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(LibrarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocuments: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        search: v.optional(v.union([v.string(), v.null()])),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filters_attributes: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Deprecated: this parameter will be removed in a future version.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        sort_by: v.optional(v.string(), 'created_at'),
        sort_order: v.optional(v.string(), 'desc'),
      }),
    )
    .output(ListDocumentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LibrariesLibraryIdDocuments: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.string()),
        attributes: v.optional(
          v.union([
            v.record(
              v.string(),
              v.union([
                v.boolean(),
                v.string(),
                v.pipe(v.number(), v.integer()),
                v.number(),
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.array(v.string()),
                v.array(v.pipe(v.number(), v.integer())),
                v.array(v.number()),
                v.array(v.boolean()),
              ]),
            ),
            v.null(),
          ]),
        ),
        expires_at: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('If set, the document will be automatically deleted after this date.'),
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.string()),
        attributes: v.optional(
          v.union([
            v.record(
              v.string(),
              v.union([
                v.boolean(),
                v.string(),
                v.pipe(v.number(), v.integer()),
                v.number(),
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.array(v.string()),
                v.array(v.pipe(v.number(), v.integer())),
                v.array(v.number()),
                v.array(v.boolean()),
              ]),
            ),
            v.null(),
          ]),
        ),
        expires_at: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('If set, the document will be automatically deleted after this date.'),
          ),
        ),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdTextContent: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_start: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        page_end: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
      }),
    )
    .output(DocumentTextContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdStatus: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ProcessingStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LibrariesLibraryIdDocumentsDocumentIdReprocess: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        document_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdShare: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ListSharingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryIdShare: t.procedure
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        org_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.metadata({ deprecated: true }),
          ),
        ),
        level: ShareEnumSchema,
        share_with_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The id of the user or workspace to share with'),
        ),
        share_with_type: EntityTypeSchema,
      }),
    )
    .output(SharingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryIdShare: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          library_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          org_id: v.optional(
            v.pipe(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.null(),
              ]),
              v.metadata({ deprecated: true }),
            ),
          ),
          share_with_uuid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The id of the entity to stop sharing with, as returned by the list endpoint',
            ),
          ),
          share_with_type: EntityTypeSchema,
        }),
        v.check((input) => ['level'].every((key) => key in input)),
      ),
    )
    .output(SharingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasets: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        q: v.optional(v.union([v.string(), v.null()])),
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
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
      }),
    )
    .output(DatasetPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        name: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)), v.null()]),
        ),
        description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()])),
        metadata: v.optional(v.union([v.record(v.string(), JsonValueSchema), v.null()])),
      }),
    )
    .output(DatasetPreviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdRecords: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        split: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)), v.null()]),
            v.description(
              'Only the records of this split: those whose label at `split_path` equals it, as text.',
            ),
          ),
        ),
        split_path: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(512)), 'properties.split'),
          v.description(
            'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(ListDatasetRecordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdRecords: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        payload: DatasetRecordPayloadSchema,
        properties: v.optional(v.any()),
        source: v.pipe(
          v.optional(v.picklist(['DIRECT_INPUT', 'TELEMETRY_SPAN']), 'DIRECT_INPUT'),
          v.description(
            'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
          ),
        ),
      }),
    )
    .output(DatasetRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdRecordsBulk: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        records: v.pipe(
          v.pipe(v.array(CreateDatasetRecordsItemSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'Records to add. They are created together: if one is invalid, none is created.',
          ),
        ),
      }),
    )
    .output(CreateDatasetRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromFile: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        file_id: v.string(),
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromSpans: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        span_references: v.pipe(
          v.pipe(v.array(TelemetrySpanReferenceSchema), v.minLength(1), v.maxLength(500)),
          v.description(
            'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
          ),
        ),
        mapping_contract: v.pipe(
          SpanDatasetMappingContractSchema,
          v.description(
            'Versioned rules for mapping span or resource attributes into top-level payload keys.',
          ),
        ),
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromDataset: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        dataset_record_ids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.minLength(1),
          v.maxLength(10000),
        ),
      }),
    )
    .output(DatasetImportTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdExportsToJsonl: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
      }),
    )
    .output(ExportDatasetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdTasksTaskId: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        task_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetImportTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdTasks: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(ListDatasetImportTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetRecordsDatasetRecordId: t.procedure
    .input(
      v.object({
        dataset_record_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(DatasetRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityDatasetRecordsDatasetRecordId: t.procedure
    .input(
      v.object({
        dataset_record_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetRecordsBulkDelete: t.procedure
    .input(DeleteDatasetRecordsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityDatasetRecordsDatasetRecordIdPayload: t.procedure
    .input(
      v.object({
        dataset_record_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payload: DatasetRecordPayloadSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityDatasetRecordsDatasetRecordIdProperties: t.procedure
    .input(
      v.object({
        dataset_record_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        properties: v.any(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelines: t.procedure
    .input(
      v.object({
        enabled: v.optional(v.union([v.boolean(), v.null()])),
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        q: v.optional(v.union([v.string(), v.null()])),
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
    .input(
      v.object({
        pipeline_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PipelineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityPipelinesPipelineId: t.procedure
    .input(
      v.object({
        pipeline_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))),
        description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()])),
        selectors: v.optional(v.pipe(v.array(PipelineConfigSelectorSchema), v.minLength(1))),
        definitions: v.optional(v.pipe(v.array(LlmJudgeReferenceSchema), v.minLength(1))),
        enabled: v.optional(v.boolean()),
      }),
    )
    .output(PipelineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityPipelinesPipelineId: t.procedure
    .input(
      v.object({
        pipeline_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityLogsSearch: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        cursor: v.optional(v.union([v.string(), v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(GetLogsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityTracesSearch: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        cursor: v.optional(v.union([v.string(), v.null()])),
        search_expression: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
            ),
          ),
        ),
      }),
    )
    .output(GetTracesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityTracesAggregate: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        metric: MetricDefinitionSchema,
        dimensions: v.optional(v.array(v.string()), []),
        time_dimension: v.optional(v.union([TimeDimensionSchema, v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
        order_by: v.optional(v.union([v.array(OrderByClauseSchema), v.null()])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansSearch: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        cursor: v.optional(v.union([v.string(), v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GetSpansSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansAggregate: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        metric: MetricDefinitionSchema,
        dimensions: v.optional(v.array(v.string()), []),
        time_dimension: v.optional(v.union([TimeDimensionSchema, v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
        order_by: v.optional(v.union([v.array(OrderByClauseSchema), v.null()])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsAggregate: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        metric: MetricDefinitionSchema,
        dimensions: v.optional(v.array(v.string()), []),
        time_dimension: v.optional(v.union([TimeDimensionSchema, v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
        order_by: v.optional(v.union([v.array(OrderByClauseSchema), v.null()])),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
      }),
    )
    .output(AggregationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsSearch: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        cursor: v.optional(v.union([v.string(), v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GetSpanEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsSearchLatest: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        cursor: v.optional(v.union([v.string(), v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GetSpanEvaluationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityPipelineResultsSearch: t.procedure
    .input(
      v.object({
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        cursor: v.optional(v.union([v.string(), v.null()])),
        pipeline_config_slugs: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
        search_expression: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GetPipelineResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelinesPipelineIdResultsFields: t.procedure
    .input(
      v.object({
        pipeline_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(GetPipelineResultFieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesFields: t.procedure.output(GetTraceFieldsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObservabilityTracesTraceId: t.procedure
    .input(v.object({ trace_id: v.string() }))
    .output(GetTraceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceIdSpans: t.procedure
    .input(
      v.object({
        trace_id: v.string(),
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        cursor: v.optional(v.union([v.string(), v.null()])),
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
      v.object({
        field_name: v.string(),
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
      }),
    )
    .output(GetTraceFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityLogsFieldsFieldNameOptions: t.procedure
    .input(
      v.object({
        field_name: v.string(),
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
      }),
    )
    .output(GetLogFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansFieldsFieldNameOptions: t.procedure
    .input(
      v.object({
        field_name: v.string(),
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
      }),
    )
    .output(GetSpanFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansEvaluationsFieldsFieldNameOptions: t.procedure
    .input(
      v.object({
        field_name: v.string(),
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
      }),
    )
    .output(GetSpanEvaluationFieldOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceIdSpansSpanId: t.procedure
    .input(
      v.object({
        trace_id: v.string(),
        span_id: v.string(),
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
        to: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.null(),
          ]),
        ),
      }),
    )
    .output(GetSpanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjects: t.procedure
    .input(
      v.object({
        q: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Case-insensitive filter on project name/slug.'),
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(ProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjectsProjectSlug: t.procedure
    .input(v.object({ project_slug: v.string() }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjectsProjectSlugEvaluationsV2: t.procedure
    .input(
      v.object({
        project_slug: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(EvaluationsV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationsV2EvaluationSlug: t.procedure
    .input(v.object({ evaluation_slug: v.string() }))
    .output(EvaluationV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch: t.procedure
    .input(
      v.object({
        evaluation_slug: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        body: v.union([EvaluationRunFilterInputSchema, v.null()]),
      }),
    )
    .output(ListEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2Search: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        body: v.union([EvaluationRunFilterInputSchema, v.null()]),
      }),
    )
    .output(SearchAllEvaluationRunsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunId: t.procedure
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EvaluationRunV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunIdStatistics: t.procedure
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(RunStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute: t.procedure
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.union([EvaluationRunRecordFilterInputSchema, v.null()]),
      }),
    )
    .output(RunStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId: t.procedure
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        record_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EvaluationRunRecordV2ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2RunIdRecordsSearch: t.procedure
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        body: v.union([EvaluationRunRecordFilterInputSchema, v.null()]),
      }),
    )
    .output(ListEvaluationRunRecordsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizations: t.procedure
    .input(
      v.object({
        project: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by project slug')),
        ),
        evaluation: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by evaluation slug')),
        ),
        status: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by lifecycle status')),
        ),
        algorithm: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by algorithm')),
        ),
        tags: v.optional(
          v.pipe(v.union([v.array(v.string()), v.null()]), v.description('Filter by tags')),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(ListOptimizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizationsOptimizationId: t.procedure
    .input(
      v.object({
        optimization_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OptimizationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizationsOptimizationIdTrials: t.procedure
    .input(
      v.object({
        optimization_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
      }),
    )
    .output(ListOptimizationTrialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityScorers: t.procedure
    .input(
      v.object({
        created_by_me: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Only return scorers created by the current user'),
        ),
        ootb: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Only return out-of-the-box scorers'),
        ),
        q: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Case-insensitive filter on scorer slug, name, or description'),
          ),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 50),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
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
    .input(v.object({ scorer_slug: v.string() }))
    .output(ScorerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ObservabilityScorersScorerSlug: t.procedure
    .input(
      v.object({
        scorer_slug: v.string(),
        name: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)), v.null()]),
        ),
        description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(2000)), v.null()])),
        config: v.optional(v.union([LlmJudgeConfigSchema, v.null()])),
      }),
    )
    .output(ScorerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Connectors: t.procedure
    .input(
      v.object({
        query_filters: v.optional(ConnectorsQueryFiltersSchema, {
          fetch_user_data: false,
          check_credentials_status: false,
        }),
        cursor: v.optional(v.union([v.string(), v.null()])),
        page_size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          100,
        ),
      }),
    )
    .output(PaginatedConnectorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(
      v.union([
        v.intersect([CreateConnectorRequestSchema, v.object({ protocol: v.literal('mcp') })]),
        v.intersect([CreateHTTPConnectorRequestSchema, v.object({ protocol: v.literal('http') })]),
      ]),
    )
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameAuthUrl: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        app_return_url: v.optional(v.union([v.string(), v.null()])),
        method_type: v.pipe(
          v.optional(AuthenticationTypeSchema, 'oauth2'),
          v.description(
            "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
          ),
        ),
        credentials_name: v.optional(
          v.union([v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)), v.null()]),
        ),
        credentials_title: v.optional(
          v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
        ),
        github_installation_link: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
          ),
        ),
      }),
    )
    .output(AuthUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectorsConnectorIdShare: t.procedure
    .input(
      v.object({
        connector_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdShare: t.procedure
    .input(
      v.object({
        connector_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectorsConnectorIdOrganizationShare: t.procedure
    .input(
      v.object({
        connector_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrganizationShare: t.procedure
    .input(
      v.object({
        connector_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdConsumerScopeActivate: t.procedure
    .input(
      v.object({
        connector_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        consumer_scope: v.picklist(['user', 'workspace', 'organization']),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdConsumerScopeDeactivate: t.procedure
    .input(
      v.object({
        connector_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        consumer_scope: v.picklist(['user', 'workspace', 'organization']),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdOrNameToolsToolNameCall: t.procedure
    .input(
      v.object({
        tool_name: v.string(),
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        credentials_name: v.optional(
          v.union([v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)), v.null()]),
        ),
        arguments: v.optional(v.any()),
      }),
    )
    .output(ConnectorToolCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameTools: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        page_size: v.optional(v.pipe(v.number(), v.integer()), 100),
        refresh: v.optional(v.boolean(), false),
        pretty: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
          ),
        ),
        credentials_name: v.optional(
          v.union([v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)), v.null()]),
        ),
      }),
    )
    .output(v.union([v.array(MCPToolSchema), v.array(v.any())]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameAuthenticationMethods: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
      }),
    )
    .output(v.array(PublicAuthenticationMethodSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameOrganizationCredentials: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        auth_type: v.optional(v.union([AuthenticationTypeSchema, v.null()])),
        fetch_default: v.optional(v.boolean(), false),
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameWorkspaceCredentials: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        auth_type: v.optional(v.union([AuthenticationTypeSchema, v.null()])),
        fetch_default: v.optional(v.boolean(), false),
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameUserCredentials: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        auth_type: v.optional(v.union([AuthenticationTypeSchema, v.null()])),
        fetch_default: v.optional(v.boolean(), false),
      }),
    )
    .output(CredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrNameUserCredentials: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        consumer_scope: v.picklist(['user', 'workspace']),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the credentials. Use this name to access or modify your credentials.',
          ),
        ),
        title: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
            v.description('Human-readable title for the credentials.'),
          ),
        ),
        is_default: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
            ),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            v.union([ConnectionCredentialsInputSchema, v.null()]),
            v.description(
              'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
            ),
          ),
        ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        consumer_scope: v.picklist(['user', 'workspace', 'organization']),
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the credentials. Use this name to access or modify your credentials.',
          ),
        ),
        title: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
            v.description('Human-readable title for the credentials.'),
          ),
        ),
        is_default: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
            ),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            v.union([ConnectionCredentialsInputSchema, v.null()]),
            v.description(
              'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
            ),
          ),
        ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName: t.procedure
    .input(
      v.object({
        credentials_name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)),
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        consumer_scope: v.picklist(['user', 'workspace', 'organization']),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameIdOrName: t.procedure
    .input(
      v.object({
        connector_id_or_name: v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.string(),
        ]),
        fetch_user_data: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Fetch the user-level data associated with the connector (e.g. connection credentials).',
          ),
        ),
      }),
    )
    .output(ConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdId: t.procedure
    .input(
      v.object({
        connector_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsConnectorIdId: t.procedure
    .input(
      v.object({
        connector_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.union([
          v.intersect([ConnectorMCPPublicUpdateSchema, v.object({ protocol: v.literal('mcp') })]),
          v.intersect([
            UpdateHTTPConnectorRequestSchema,
            v.object({ protocol: v.literal('http') }),
          ]),
        ]),
      }),
    )
    .output(ConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoices: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('Maximum number of voices to return'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Offset for pagination'),
        ),
        type: v.pipe(
          v.optional(v.picklist(['all', 'custom', 'preset']), 'all'),
          v.description('Filter the voices between customs and presets'),
        ),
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
    .input(v.object({ voice_id: v.string() }))
    .output(VoiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioVoicesVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(VoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AudioVoicesVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)), v.null()]),
        ),
        languages: v.optional(v.union([v.pipe(v.array(v.string()), v.maxLength(16)), v.null()])),
        gender: v.optional(v.union([VoiceGenderSchema, v.null()])),
        age: v.optional(
          v.union([v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(120)), v.null()]),
        ),
        tags: v.optional(
          v.union([
            v.pipe(
              v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
              v.maxLength(16),
            ),
            v.null(),
          ]),
        ),
        description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
        retention_notice: v.optional(
          v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)), v.null()]),
        ),
      }),
    )
    .output(VoiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoicesVoiceIdSample: t.procedure.input(v.object({ voice_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AudioSessions: t.procedure
    .input(AudioSessionCreateRequestSchema)
    .output(AudioSessionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioSessionsSessionId: t.procedure
    .input(
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AudioSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioSessionsSessionId: t.procedure
    .input(
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AudioSessionsSessionId: t.procedure
    .input(
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        instructions: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(32000)), v.null()])),
        tools: v.optional(
          v.union([
            v.pipe(
              v.array(
                v.union([
                  v.intersect([
                    VoiceAgentWebSearchToolSchema,
                    v.object({ type: v.literal('web_search') }),
                  ]),
                  v.intersect([
                    VoiceAgentDocumentLibraryToolSchema,
                    v.object({ type: v.literal('document_library') }),
                  ]),
                  v.intersect([
                    VoiceAgentCustomConnectorSchema,
                    v.object({ type: v.literal('connector') }),
                  ]),
                  v.intersect([
                    VoiceAgentFunctionToolRequestSchema,
                    v.object({ type: v.literal('function') }),
                  ]),
                  v.intersect([
                    TransferCallToolSchema,
                    v.object({ type: v.literal('transfer_call') }),
                  ]),
                  v.intersect([HangUpToolSchema, v.object({ type: v.literal('hang_up') })]),
                ]),
              ),
              v.maxLength(32),
            ),
            v.null(),
          ]),
        ),
        turn: v.optional(v.union([AudioSessionTurnUpdateSchema, v.null()])),
      }),
    )
    .output(AudioSessionUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgents: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('Maximum number of agents to return'),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Substring match on the agent name'),
          ),
        ),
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
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        version: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
            v.description('Version to return. Defaults to the latest version.'),
          ),
        ),
      }),
    )
    .output(AudioAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudioAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(255)),
        description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()])),
        configuration: AudioAgentConfigurationRequestSchema,
      }),
    )
    .output(AudioAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentIdVersions: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('Maximum number of versions to return'),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
      }),
    )
    .output(AudioAgentListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentIdSessions: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
          v.description('Maximum number of sessions to return'),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
      }),
    )
    .output(AudioAgentSessionListPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionId: t.procedure
    .input(
      v.object({
        execution_id: v.string(),
        include_search_keys: v.pipe(
          v.optional(v.boolean(), false),
          v.description("Include the execution's search keys (metadata) in the response."),
        ),
      }),
    )
    .output(WorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdHistory: t.procedure
    .input(v.object({ execution_id: v.string(), decode_payloads: v.optional(v.boolean(), false) }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdSignals: t.procedure
    .input(
      v.object({
        execution_id: v.string(),
        name: v.pipe(v.string(), v.description('The name of the signal to send')),
        input: v.optional(
          v.pipe(
            v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
            v.description('Input data for the signal, matching its schema'),
          ),
        ),
        call_context: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.record(
                  v.string(),
                  v.union([
                    v.boolean(),
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-9007199254740991),
                      v.maxValue(9007199254740991),
                    ),
                    v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
                  ]),
                ),
                v.check((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
            ),
          ),
        ),
      }),
    )
    .output(SignalWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdQueries: t.procedure
    .input(
      v.object({
        execution_id: v.string(),
        name: v.pipe(v.string(), v.description('The name of the query to request')),
        input: v.optional(
          v.pipe(
            v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
            v.description('Input data for the query, matching its schema'),
          ),
        ),
      }),
    )
    .output(QueryWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdTerminate: t.procedure
    .input(v.object({ execution_id: v.string() }))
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
    .input(v.object({ execution_id: v.string() }))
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
      v.object({
        execution_id: v.string(),
        event_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The event ID to reset the workflow execution to'),
        ),
        reason: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Reason for resetting the workflow execution'),
          ),
        ),
        exclude_signals: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to exclude signals that happened after the reset point'),
        ),
        exclude_updates: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to exclude updates that happened after the reset point'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdUpdates: t.procedure
    .input(
      v.object({
        execution_id: v.string(),
        name: v.pipe(v.string(), v.description('The name of the update to request')),
        input: v.optional(
          v.pipe(
            v.union([NetworkEncodedInputSchema, v.any(), v.null()]),
            v.description('Input data for the update, matching its schema'),
          ),
        ),
        call_context: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.record(
                  v.string(),
                  v.union([
                    v.boolean(),
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-9007199254740991),
                      v.maxValue(9007199254740991),
                    ),
                    v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
                  ]),
                ),
                v.check((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceInfo: t.procedure
    .input(v.object({ execution_id: v.string() }))
    .output(ExecutionTraceInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceOtel: t.procedure
    .input(v.object({ execution_id: v.string() }))
    .output(WorkflowExecutionTraceOTelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceSummary: t.procedure
    .input(v.object({ execution_id: v.string() }))
    .output(WorkflowExecutionTraceSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceEvents: t.procedure
    .input(
      v.object({
        execution_id: v.string(),
        merge_same_id_events: v.optional(v.boolean(), false),
        include_internal_events: v.optional(v.boolean(), false),
      }),
    )
    .output(WorkflowExecutionTraceEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdStream: t.procedure
    .input(
      v.object({
        execution_id: v.string(),
        event_source: v.optional(v.union([EventSourceSchema, v.null()])),
        last_event_id: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdLogs: t.procedure
    .input(
      v.object({
        execution_id: v.string(),
        run_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Filter logs by workflow run ID'),
          ),
        ),
        activity_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.regex(/^\d+$/)), v.null()]),
            v.description('Filter logs by activity ID'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Only return logs at or after this timestamp'),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Only return logs before this timestamp'),
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.description(
            "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
          v.description('Maximum number of logs to return'),
        ),
      }),
    )
    .output(ExecutionLogSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdLogsStream: t.procedure
    .input(
      v.object({
        execution_id: v.string(),
        run_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Filter logs by workflow run ID'),
          ),
        ),
        activity_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.regex(/^\d+$/)), v.null()]),
            v.description('Filter logs by activity ID'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
            ),
          ),
        ),
        last_event_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description("Resume from this cursor (a prior response's SSE id)"),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowNameMetrics: t.procedure
    .input(
      v.object({
        workflow_name: v.string(),
        start_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Filter workflows started after this time (ISO 8601)'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Filter workflows started before this time (ISO 8601)'),
          ),
        ),
      }),
    )
    .output(WorkflowMetricsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRuns: t.procedure
    .input(
      v.object({
        workflow_identifier: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by workflow name or id')),
        ),
        root_execution_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
            ),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Search by workflow name, display name, or ID'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              WorkflowExecutionStatusSchema,
              v.array(WorkflowExecutionStatusSchema),
              v.null(),
            ]),
            v.description('Filter by workflow status'),
          ),
        ),
        deployment_name: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by deployment name')),
        ),
        sort_by: v.optional(
          v.pipe(
            v.union([v.picklist(['start_time', 'end_time']), v.null()]),
            v.description('Field to sort by'),
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction'),
        ),
        start_time_after: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Include runs with start_time >= value'),
          ),
        ),
        start_time_before: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Include runs with start_time &lt;= value'),
          ),
        ),
        end_time_after: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
            ),
          ),
        ),
        end_time_before: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
            ),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description("Filter by user id. Use 'current' to filter by the authenticated user"),
          ),
        ),
        workflow_tags: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(20)), v.null()]),
            v.description('Filter to runs of workflows tagged with all listed tags (AND).'),
          ),
        ),
        exclude_workflow_tags: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(20)), v.null()]),
            v.description('Exclude runs of workflows tagged with any of the listed tags.'),
          ),
        ),
        include_internal: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Include runs of internal/technical workflows (e.g. parallel-execution)'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 50),
          v.description('Number of items per page'),
        ),
        next_page_token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Token for the next page of results'),
          ),
        ),
        search_key: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.array(v.pipe(v.string(), v.regex(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/))),
                v.maxLength(3),
              ),
              v.null(),
            ]),
            v.description(
              "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
            ),
          ),
        ),
      }),
    )
    .output(WorkflowExecutionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRunsRunId: t.procedure
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRunsRunIdHistory: t.procedure
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        decode_payloads: v.optional(v.boolean(), false),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsSchedules: t.procedure
    .input(
      v.partial(
        v.object({
          workflow_name: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by exact workflow name'),
          ),
          user_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
            ),
          ),
          status: v.pipe(
            v.union([v.picklist(['active', 'paused']), v.null()]),
            v.description("Filter by schedule status: 'active' or 'paused'"),
          ),
          search: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Fuzzy search query for workflow name, display name, description, or ID'),
          ),
          page_size: v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), v.null()]),
            v.description(
              'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
            ),
          ),
          next_page_token: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Token for the next page of results'),
          ),
        }),
      ),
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
    .input(v.object({ schedule_id: v.string() }))
    .output(ScheduleDefinitionOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsSchedulesScheduleId: t.procedure
    .input(v.object({ schedule_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkflowsSchedulesScheduleId: t.procedure
    .input(
      v.object({
        schedule_id: v.string(),
        schedule: v.pipe(
          PartialScheduleDefinitionSchema,
          v.description(
            'Partial schedule definition to update. Unset fields preserve existing values.',
          ),
        ),
      }),
    )
    .output(WorkflowScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdPause: t.procedure
    .input(
      v.object({
        schedule_id: v.string(),
        body: v.union([WorkflowSchedulePauseRequestSchema, v.null()]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdResume: t.procedure
    .input(
      v.object({
        schedule_id: v.string(),
        body: v.union([WorkflowSchedulePauseRequestSchema, v.null()]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdTrigger: t.procedure
    .input(
      v.object({
        schedule_id: v.string(),
        body: v.union([WorkflowScheduleTriggerRequestSchema, v.null()]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsEventsStream: t.procedure
    .input(
      v.object({
        scope: v.optional(v.picklist(['activity', 'workflow', '*']), '*'),
        activity_name: v.optional(v.string(), '*'),
        activity_id: v.optional(v.string(), '*'),
        workflow_name: v.optional(v.string(), '*'),
        workflow_exec_id: v.optional(v.string(), '*'),
        root_workflow_exec_id: v.optional(v.string(), '*'),
        parent_workflow_exec_id: v.optional(v.string(), '*'),
        stream: v.optional(v.string(), '*'),
        start_seq: v.optional(v.pipe(v.number(), v.integer()), 0),
        metadata_filters: v.optional(v.union([v.any(), v.null()])),
        workflow_event_types: v.optional(v.union([v.array(WorkflowEventTypeSchema), v.null()])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsEventsList: t.procedure
    .input(
      v.object({
        root_workflow_exec_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Execution ID of the root workflow that initiated this execution chain.'),
          ),
        ),
        workflow_exec_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Execution ID of the workflow that emitted this event.'),
          ),
        ),
        workflow_run_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Run ID of the workflow that emitted this event.'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
          v.description('Maximum number of events to return.'),
        ),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Cursor for pagination.')),
        ),
      }),
    )
    .output(ListWorkflowEventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsDeploymentIdUnharden: t.procedure
    .input(
      v.object({
        deployment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        workspace_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              "Workspace ID to scope the request to. Defaults to the caller's context.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeployments: t.procedure
    .input(
      v.object({
        active_only: v.optional(v.boolean(), true),
        is_hardened: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Filter deployments by hardened status'),
          ),
        ),
        workflow_name: v.optional(v.union([v.string(), v.null()])),
        created_by: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description("Filter deployments by creator's user id"),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description("Filter deployments by owner's user id"),
          ),
        ),
        location_types: v.optional(
          v.pipe(
            v.union([v.array(LocationTypeSchema), v.null()]),
            v.description(
              'Filter deployments with at least one worker on any of these location types (OR)',
            ),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter deployments by name or ID prefix'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([v.picklist(['updated_at', 'created_at']), v.null()]),
            v.description(
              'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
            ),
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description(
            'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 100),
          v.description('Maximum number of deployments to return'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor from a previous response for pagination'),
          ),
        ),
        workspace_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              "Workspace ID to scope the request to. Defaults to the caller's context.",
            ),
          ),
        ),
        repository_url: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter managed deployments by source repository URL (exact match)'),
          ),
        ),
        dockerfile_path: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter managed deployments by Dockerfile path (exact match)'),
          ),
        ),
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
      v.object({
        name: v.string(),
        workflow_name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Scope serving status to this workflow'),
          ),
        ),
      }),
    )
    .output(DeploymentDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsDeploymentsName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkflowsDeploymentsName: t.procedure
    .input(
      v.object({
        name: v.string(),
        spec: v.optional(v.union([WorkflowsWorkerSpecUpdateSchema, v.null()])),
        resources: v.optional(v.union([DeploymentResourceConfigUpdateSchema, v.null()])),
      }),
    )
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameStop: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameStart: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameRestart: t.procedure
    .input(v.object({ name: v.string() }))
    .output(ManagedDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameWorkers: t.procedure
    .input(
      v.object({
        name: v.string(),
        worker_status: v.optional(
          v.pipe(
            v.union([v.picklist(['active', 'inactive']), v.null()]),
            v.description(
              'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
          v.description('Maximum number of workers to return'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
            ),
          ),
        ),
      }),
    )
    .output(DeploymentWorkerListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameArchive: t.procedure
    .input(v.object({ name: v.string() }))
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
      v.object({
        name: v.string(),
        log_type: v.pipe(
          v.optional(DeploymentLogTypeSchema, 'runtime'),
          v.description(
            "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
          ),
        ),
        worker_name: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter logs by worker name')),
        ),
        workflow_name: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter logs by workflow name')),
        ),
        after: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Only return logs at or after this timestamp'),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Only return logs before this timestamp'),
          ),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.description(
            "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
          v.description('Maximum number of logs to return'),
        ),
      }),
    )
    .output(DeploymentLogSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameLogsStream: t.procedure
    .input(
      v.object({
        name: v.string(),
        worker_name: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter logs by worker name')),
        ),
        workflow_name: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter logs by workflow name')),
        ),
        after: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
            ),
          ),
        ),
        last_event_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description("Resume from this cursor (a prior response's SSE id)"),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Workflows: t.procedure
    .input(
      v.object({
        status: v.optional(
          v.pipe(
            v.union([
              WorkflowExecutionStatusSchema,
              v.array(WorkflowExecutionStatusSchema),
              v.null(),
            ]),
            v.description('Filter by workflow status'),
          ),
        ),
        include_shared: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include shared workflows'),
        ),
        available_in_chat_assistant: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Whether to only return workflows available in chat assistant'),
          ),
        ),
        deployment_name: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter by deployment name(s)'),
          ),
        ),
        deployment_status: v.optional(
          v.pipe(
            v.union([v.picklist(['active', 'inactive']), v.null()]),
            v.description(
              'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter to workflows tagged with all listed tags (AND).'),
          ),
        ),
        exclude_tags: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Exclude workflows tagged with any of the listed tags.'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(v.union([v.literal('display_name'), v.null()]), v.description('Field to sort by')),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.description('Sort direction'),
        ),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The cursor for pagination')),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 50),
          v.description('The maximum number of workflows to return'),
        ),
        active_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Deprecated: use deployment_status instead'),
          v.metadata({ deprecated: true }),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Fuzzy search query for workflow name, display name, description, or ID'),
          ),
        ),
      }),
    )
    .output(WorkflowListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRegistrations: t.procedure
    .input(
      v.object({
        workflow_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description('The workflow ID to filter by'),
          ),
        ),
        task_queue: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The task queue to filter by')),
        ),
        active_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to only return active workflows versions'),
        ),
        include_shared: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include shared workflow versions'),
        ),
        workflow_name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Exact workflow name to filter by'),
          ),
        ),
        workflow_search: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The workflow name to filter by')),
        ),
        archived: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            ),
          ),
        ),
        with_workflow: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include the workflow definition'),
        ),
        available_in_chat_assistant: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Whether to only return workflows available in chat assistant'),
          ),
        ),
        exclude_tags: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Exclude registrations of workflows tagged with any of the listed tags.'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 50),
          v.description('The maximum number of workflows versions to return'),
        ),
        cursor: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The cursor for pagination')),
        ),
      }),
    )
    .output(WorkflowRegistrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowIdentifierExecute: t.procedure
    .input(
      v.object({
        workflow_identifier: v.string(),
        execution_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()]),
            v.description(
              'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
            ),
          ),
        ),
        input: v.optional(
          v.pipe(
            v.union([v.any(), v.partial(v.object({})), v.null()]),
            v.description(
              "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
            ),
          ),
        ),
        wait_for_result: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, wait for the workflow to complete and return the result directly.',
          ),
        ),
        timeout_seconds: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description('Maximum time to wait for completion when wait_for_result is true.'),
          ),
        ),
        custom_tracing_attributes: v.optional(
          v.union([v.record(v.string(), v.string()), v.null()]),
        ),
        force_new_trace: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
          ),
        ),
        traceparent: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
            ),
          ),
        ),
        extensions: v.optional(
          v.pipe(
            v.union([v.any(), v.null()]),
            v.description(
              'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
            ),
          ),
        ),
        call_context: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.record(
                  v.string(),
                  v.union([
                    v.boolean(),
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-9007199254740991),
                      v.maxValue(9007199254740991),
                    ),
                    v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
                  ]),
                ),
                v.check((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
            ),
          ),
        ),
        task_queue: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Deprecated. Use deployment_name instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        deployment_name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Name of the deployment to route this execution to'),
          ),
        ),
      }),
    )
    .output(v.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsRegistrationsWorkflowRegistrationIdExecute: t.procedure
    .input(
      v.object({
        workflow_registration_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        execution_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()]),
            v.description(
              'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
            ),
          ),
        ),
        input: v.optional(
          v.pipe(
            v.union([v.any(), v.partial(v.object({})), v.null()]),
            v.description(
              "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
            ),
          ),
        ),
        wait_for_result: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, wait for the workflow to complete and return the result directly.',
          ),
        ),
        timeout_seconds: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description('Maximum time to wait for completion when wait_for_result is true.'),
          ),
        ),
        custom_tracing_attributes: v.optional(
          v.union([v.record(v.string(), v.string()), v.null()]),
        ),
        force_new_trace: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
          ),
        ),
        traceparent: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
            ),
          ),
        ),
        extensions: v.optional(
          v.pipe(
            v.union([v.any(), v.null()]),
            v.description(
              'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
            ),
          ),
        ),
        call_context: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.record(
                  v.string(),
                  v.union([
                    v.boolean(),
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-9007199254740991),
                      v.maxValue(9007199254740991),
                    ),
                    v.pipe(v.string(), v.regex(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
                  ]),
                ),
                v.check((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
            ),
          ),
        ),
        task_queue: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Deprecated. Use deployment_name instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        deployment_name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Name of the deployment to route this execution to'),
          ),
        ),
      }),
    )
    .output(v.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowIdentifier: t.procedure
    .input(v.object({ workflow_identifier: v.string() }))
    .output(WorkflowGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifier: t.procedure
    .input(
      v.object({
        workflow_identifier: v.string(),
        display_name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(128)), v.null()]),
            v.description('New display name value'),
          ),
        ),
        description: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('New description value')),
        ),
        available_in_chat_assistant: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Whether to make the workflow available in the chat assistant'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('New tags. Replaces the existing tag list.'),
          ),
        ),
      }),
    )
    .output(WorkflowUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRegistrationsWorkflowRegistrationId: t.procedure
    .input(
      v.object({
        workflow_registration_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        with_workflow: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include the workflow definition'),
        ),
        include_shared: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include shared workflow versions'),
        ),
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
      v.object({
        workflow_identifier: v.string(),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags to add to the workflow. Existing tags are kept.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifierArchive: t.procedure
    .input(v.object({ workflow_identifier: v.string() }))
    .output(WorkflowArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifierUnarchive: t.procedure
    .input(v.object({ workflow_identifier: v.string() }))
    .output(WorkflowUnarchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RagIngestionPipelineConfigurations: t.procedure
    .output(v.array(IngestionPipelineConfigurationSchema))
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        execution_time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        chunks_count: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      }),
    )
    .output(IngestionPipelineConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexes: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('Maximum number of indexes to return'),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Case-insensitive substring to match against index names'),
          ),
        ),
        status: v.optional(
          v.pipe(v.union([ManagedIndexStatusSchema, v.null()]), v.description('Status to match')),
        ),
        creator_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Creator ID to match')),
        ),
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
    .input(v.object({ index_name: v.string() }))
    .output(ManagedIndexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContextSearchIndexesIndexName: t.procedure
    .input(v.object({ index_name: v.string(), schema: ManagedIndexFieldsSchema }))
    .output(ManagedIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ContextSearchIndexesIndexName: t.procedure
    .input(v.object({ index_name: v.string() }))
    .output(DeleteManagedIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameDocuments: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        documents: v.pipe(v.array(v.any()), v.minLength(1), v.maxLength(100)),
      }),
    )
    .output(IngestDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ContextSearchIndexesIndexNameDocuments: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        document_ids: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
      }),
    )
    .output(DeleteDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameSearch: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        retriever: v.union([
          v.intersect([KeywordRetrieverSchema, v.object({ type: v.literal('keyword') })]),
          v.intersect([
            NearestNeighbourRetrieverSchema,
            v.object({ type: v.literal('nearest_neighbour') }),
          ]),
          v.intersect([RRFRetrieverSchema, v.object({ type: v.literal('rrf') })]),
        ]),
      }),
    )
    .output(SearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameNavigate: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        source_id: v.string(),
        start_offset: v.pipe(v.number(), v.integer()),
        end_offset: v.pipe(v.number(), v.integer()),
        direction: NavigationDirectionSchema,
        top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        content_type: v.optional(v.string(), 'content'),
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameRead: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        source_id: v.string(),
        start_offset: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        end_offset: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 20),
        content_type: v.optional(v.string(), 'content'),
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameGrep: t.procedure
    .input(
      v.object({
        index_name: v.string(),
        source_id: v.string(),
        pattern: v.string(),
        mode: v.optional(GrepModeSchema, 'phrase'),
        top_k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 5),
        content_type: v.optional(v.string(), 'content'),
      }),
    )
    .output(NavigationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexNameChunksChunkId: t.procedure
    .input(v.object({ index_name: v.string(), chunk_id: v.string() }))
    .output(NavigationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      v.object({
        language: v.picklist(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: v.string(),
      }),
    )
    .output(GetSummaryResponseSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      v.object({
        language: v.picklist(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: v.string(),
        content: v.string(),
        status: v.picklist(['handwritten', 'generated_confirmed']),
        translated: v.boolean(),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      v.object({
        language: v.picklist(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: v.string(),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Regenerate the summary even if one already exists for this language'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Triggers: t.procedure
    .input(
      v.partial(
        v.object({
          handler: v.pipe(
            v.union([TriggerHandlerSchema, v.null()]),
            v.description('Filter by handler type'),
          ),
          primitive_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by primitive ID (workflow, agent, or app)'),
          ),
          event_source_id: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Filter by event source ID (webhook id)'),
          ),
        }),
      ),
    )
    .output(v.array(TriggerSchema))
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
    .input(
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TriggerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TriggersTriggerId: t.procedure
    .input(
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TriggersTriggerIdEvents: t.procedure
    .input(
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 10),
          v.description('Maximum number of events to return'),
        ),
      }),
    )
    .output(TriggerEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure.output(v.array(WebhookSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Webhooks: t.procedure
    .input(CreateWebhookSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksWebhookIdSigningSecret: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WebhookSigningSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMe: t.procedure.output(UserIdentitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeOrganizations: t.procedure
    .input(
      v.object({
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Number of organizations to skip before returning results.'),
          v.metadata({ examples: [0] }),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('Maximum number of organizations to return.'),
          v.metadata({ examples: [100] }),
        ),
      }),
    )
    .output(ListOrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMeWorkspaces: t.procedure
    .input(
      v.object({
        organization_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Return only workspaces belonging to this organization.'),
            v.metadata({ examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'] }),
          ),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Number of workspaces to skip before returning results.'),
          v.metadata({ examples: [0] }),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('Maximum number of workspaces to return.'),
          v.metadata({ examples: [100] }),
        ),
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
      v.object({
        scope: v.optional(
          v.pipe(
            v.union([LimitScopeSchema, v.null()]),
            v.description(
              'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
            ),
          ),
        ),
        subject_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Needs a scope.')),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description('The page to return.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
          v.description('The most results on a page.'),
        ),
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
    .input(
      v.object({
        user_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The user.')),
      }),
    )
    .output(AppliedLimitsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitId: t.procedure
    .input(v.object({ limit_id: v.string() }))
    .output(AdminLimitOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminSpendingLimitsLimitId: t.procedure
    .input(v.object({ limit_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminSpendingLimitsLimitId: t.procedure
    .input(
      v.object({
        limit_id: v.string(),
        amount: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
            ),
            v.metadata({ examples: [200] }),
          ),
        ),
        email_admins: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Left out: unchanged.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        email_user: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Left out: unchanged.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(AdminLimitOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitIdApiKeys: t.procedure
    .input(
      v.object({
        limit_id: v.string(),
        api_key_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(100)), v.null()]),
            v.description('Only these API keys.'),
          ),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description('The page to return.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
          v.description('The most results on a page.'),
        ),
      }),
    )
    .output(AdminApiKeysUsageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitIdUsers: t.procedure
    .input(
      v.object({
        limit_id: v.string(),
        user_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(100)), v.null()]),
            v.description('Only these users.'),
          ),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description('The page to return.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
          v.description('The most results on a page.'),
        ),
      }),
    )
    .output(AdminUsersUsageOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsers: t.procedure
    .input(
      v.object({
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000000)), 1),
          v.description('Page number to return.'),
          v.metadata({ examples: [1] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 25),
          v.description('Maximum number of results per page.'),
          v.metadata({ examples: [25] }),
        ),
        email: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Email address to filter users and invitations.'),
            v.metadata({ examples: ['alice.martin@example.com'] }),
          ),
        ),
        include_inactive: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Also return deactivated and blocked members.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(OrganizationAdminUsersOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsers: t.procedure
    .input(v.array(OrganizationMemberCreateSchema))
    .output(OrganizationUsersCreateOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersInvite: t.procedure.output(v.array(OrganizationUserInviteOUTSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AdminUsersInvite: t.procedure
    .input(OrganizationInviteINSchema)
    .output(OrganizationInvitesCreateOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUsersInviteInviteUuid: t.procedure
    .input(
      v.object({
        invite_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Organization invitation ID.'),
        ),
      }),
    )
    .output(DeleteOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User ID.'),
        ),
      }),
    )
    .output(AdminUserOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User ID.'),
        ),
      }),
    )
    .output(DeleteOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUsersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User ID.'),
        ),
        role_names: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.array(v.picklist(['member', 'billing_manager', 'organization_admin'])),
                v.minLength(1),
              ),
              v.null(),
            ]),
            v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.array(UserRoleSchema), v.minLength(1)),
              v.pipe(v.array(StaticOrganizationRolesSchema), v.minLength(1)),
              v.null(),
            ]),
            v.description("Role values to assign. Mutually exclusive with 'role_names'."),
          ),
        ),
        role_name: v.optional(
          v.pipe(
            v.union([v.picklist(['member', 'billing_manager', 'organization_admin']), v.null()]),
            v.description(
              "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.union([UserRoleSchema, StaticOrganizationRolesSchema, v.null()]),
            v.description(
              "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        subscription_types: v.optional(
          v.pipe(
            v.union([v.array(v.picklist(['CHAT', 'MISTRAL_CODE'])), v.null()]),
            v.description('Product seats to assign to the member.'),
          ),
        ),
      }),
    )
    .output(AdminOrganizationMemberOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersUserIdDeactivate: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User ID.'),
        ),
      }),
    )
    .output(DeactivateUserOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersUserIdReactivate: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User ID.'),
        ),
      }),
    )
    .output(ReactivateUserOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersUserIdWorkspaces: t.procedure
    .input(
      v.object({
        user_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User ID.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000000)), 1),
          v.description('Page number to return.'),
          v.metadata({ examples: [1] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 25),
          v.description('Maximum number of results per page.'),
          v.metadata({ examples: [25] }),
        ),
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
      v.object({
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000000)), 1),
          v.description('Page number to return.'),
          v.metadata({ examples: [1] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 25),
          v.description('Maximum number of results per page.'),
          v.metadata({ examples: [25] }),
        ),
        is_archived: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include archived Workspaces.'),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Search term to filter Workspaces by name.'),
            v.metadata({ examples: ['Product'] }),
          ),
        ),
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
    .input(
      v.object({
        workspace_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Workspace ID.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminWorkspacesWorkspaceUuid: t.procedure
    .input(
      v.object({
        workspace_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Workspace ID.'),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
            v.description('Updated Workspace name.'),
            v.metadata({ examples: ['Product Team'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
            v.description('Updated Workspace description.'),
            v.metadata({ examples: ['Workspace for product and design teams'] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(2)), v.null()]),
            v.description('Updated Workspace icon.'),
            v.metadata({ examples: ['★'] }),
          ),
        ),
      }),
    )
    .output(WorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminWorkspacesWorkspaceUuidUsers: t.procedure
    .input(
      v.object({
        workspace_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Workspace ID.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000000)), 1),
          v.description('Page number to return.'),
          v.metadata({ examples: [1] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 25),
          v.description('Maximum number of results per page.'),
          v.metadata({ examples: [25] }),
        ),
        include_inactive: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include deactivated and blocked members.'),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(AdminWorkspaceUsersOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminWorkspacesWorkspaceUuidUsers: t.procedure
    .input(
      v.object({
        workspace_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Workspace ID.'),
        ),
        members: v.optional(
          v.pipe(
            v.union([v.array(AdminWorkspaceMemberUpsertSingleINSchema), v.null()]),
            v.description(
              "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
            ),
          ),
        ),
      }),
    )
    .output(AddOrUpdateUsersToWorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminWorkspacesWorkspaceUuidAddUsers: t.procedure
    .input(
      v.object({
        workspace_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Workspace ID.'),
        ),
        members: v.optional(
          v.pipe(
            v.union([v.array(AdminWorkspaceMemberSingleINSchema), v.null()]),
            v.description('Workspace members to add or update.'),
          ),
        ),
      }),
    )
    .output(AddUsersToWorkspaceOUTSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminWorkspacesWorkspaceUuidRemoveUsers: t.procedure
    .input(
      v.object({
        workspace_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Workspace ID.'),
        ),
        members: v.pipe(
          v.array(BaseWorkspaceMemberINSchema),
          v.description('Workspace members to remove.'),
        ),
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
      v.partial(
        v.object({
          month: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Month to return usage for.'),
          ),
          year: v.pipe(v.union([v.string(), v.null()]), v.description('Year to return usage for.')),
          workspace_id: v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Workspace ID to filter results.'),
          ),
          api_zone: v.pipe(
            v.union([ApiZoneSchema, v.null()]),
            v.description('Regional inference zone to filter results.'),
          ),
        }),
      ),
    )
    .output(UsageOUTJSONSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAuditLogs: t.procedure
    .input(
      v.object({
        actor_type: v.optional(
          v.pipe(
            v.union([v.array(ActorTypeSchema), v.null()]),
            v.description('Actor types to include in the audit log results.'),
          ),
        ),
        event_type: v.optional(
          v.pipe(
            v.union([v.array(AuditLogEventTypeSchema), v.null()]),
            v.description('Event types to include in the audit log results.'),
          ),
        ),
        target_type: v.optional(
          v.pipe(
            v.union([v.array(TargetTypeSchema), v.null()]),
            v.description('Target resource types to include in the audit log results.'),
          ),
        ),
        actor_user_uuid: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter logs by the UUID of the user who performed the action.'),
          ),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['ascending', 'descending']), 'descending'),
          v.description('Sort order for audit log entries.'),
        ),
        after: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Return audit log entries after this time.'),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.null(),
            ]),
            v.description('Return audit log entries before this time.'),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.description('Maximum number of results to return.'),
        ),
      }),
    )
    .output(v.array(AuditLogOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroups: t.procedure
    .input(
      v.object({
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000000)), 1),
          v.description('Page number to return.'),
          v.metadata({ examples: [1] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 25),
          v.description('Maximum number of results per page.'),
          v.metadata({ examples: [25] }),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Search term used to filter user groups by name.'),
            v.metadata({ examples: ['Engineering'] }),
          ),
        ),
        workspace_uuid: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
            ),
            v.metadata({ examples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.union([
              v.picklist([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
              v.null(),
            ]),
            v.description(
              'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
            ),
            v.metadata({ examples: ['workspace_admin'] }),
          ),
        ),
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
    .input(
      v.object({
        group_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User group ID.'),
        ),
      }),
    )
    .output(AdminUserGroupOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuid: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User group ID.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuid: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
            v.description('Updated name of the user group.'),
            v.metadata({ examples: ['Engineering Team'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
            v.description(
              'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
            ),
            v.metadata({ examples: ['Members of the platform engineering team'] }),
          ),
        ),
      }),
    )
    .output(AdminUserGroupOutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User group ID.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(1000000)), 1),
          v.description('Page number to return.'),
          v.metadata({ examples: [1] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 25),
          v.description('Maximum number of results per page.'),
          v.metadata({ examples: [25] }),
        ),
      }),
    )
    .output(AdminUserGroupMembersOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        user_uuids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('User IDs to add to the group.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        user_uuids: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('User IDs to add to the group.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuidWorkspaces: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User group ID.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0)), 1),
          v.description('Page number to return.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(100)), 25),
          v.description('Maximum number of results per page.'),
        ),
      }),
    )
    .output(GroupWorkspaceAssignmentsOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsGroupUuidWorkspaces: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User group ID.'),
        ),
        role_names: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.array(
                  v.picklist([
                    'user',
                    'dev',
                    'mistral_code_user',
                    'cloud_user',
                    'workspace_contributor',
                    'workspace_admin',
                  ]),
                ),
                v.minLength(1),
              ),
              v.null(),
            ]),
            v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.array(v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])),
                v.minLength(1),
              ),
              v.null(),
            ]),
            v.description("Role values to assign. Mutually exclusive with 'role_names'."),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
            v.description("Deprecated single role value. Use 'role_names' instead."),
            v.metadata({ deprecated: true }),
          ),
        ),
        workspace_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User group ID.'),
        ),
        workspace_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Workspace ID.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User group ID.'),
        ),
        workspace_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Workspace ID.'),
        ),
        add_roles: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
            v.description(
              "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
            ),
            v.metadata({ examples: [['48436751-ee56-44bd-8a2d-712233977821']] }),
          ),
        ),
        add_role_names: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.array(
                  v.picklist([
                    'user',
                    'dev',
                    'mistral_code_user',
                    'cloud_user',
                    'workspace_contributor',
                    'workspace_admin',
                  ]),
                ),
                v.minLength(1),
              ),
              v.null(),
            ]),
            v.description(
              "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
            ),
            v.metadata({ examples: [['user']] }),
          ),
        ),
        remove_roles: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(StaticWorkspaceRolesSchema), v.minLength(1)), v.null()]),
            v.description(
              "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
            ),
            v.metadata({ examples: [['578584f1-4319-4c88-9948-38a5184483b6']] }),
          ),
        ),
        remove_role_names: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.array(
                  v.picklist([
                    'user',
                    'dev',
                    'mistral_code_user',
                    'cloud_user',
                    'workspace_contributor',
                    'workspace_admin',
                  ]),
                ),
                v.minLength(1),
              ),
              v.null(),
            ]),
            v.description(
              "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
            ),
            v.metadata({ examples: [['dev']] }),
          ),
        ),
        role_names: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.array(
                  v.picklist([
                    'user',
                    'dev',
                    'mistral_code_user',
                    'cloud_user',
                    'workspace_contributor',
                    'workspace_admin',
                  ]),
                ),
                v.minLength(1),
              ),
              v.null(),
            ]),
            v.description("Simplified role names to assign. Mutually exclusive with 'roles'."),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.array(v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])),
                v.minLength(1),
              ),
              v.null(),
            ]),
            v.description("Role values to assign. Mutually exclusive with 'role_names'."),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, v.null()]),
            v.description("Deprecated single role value. Use 'role_names' instead."),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuidOrganizationRole: t.procedure
    .input(
      v.object({
        group_uuid: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('User group ID.'),
        ),
        organization_role: v.pipe(
          v.union([
            v.picklist(['member', 'billing_manager', 'organization_admin']),
            UserRoleSchema,
            StaticOrganizationRolesSchema,
          ]),
          v.description(
            'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminApiKeys: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 100),
          v.description('Maximum number of results to return.'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('Number of results to skip before returning results.'),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
            ),
          ),
        ),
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
    .input(
      v.object({
        key_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('API key ID.'),
        ),
      }),
    )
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
      v.object({
        run_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier of the SCIM synchronization run.'),
          v.metadata({ examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'] }),
        ),
      }),
    )
    .output(AdminScimSyncRunOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByUserStats: t.procedure
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
      }),
    )
    .output(VibeWorkByUserStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByAgentStats: t.procedure
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
      }),
    )
    .output(VibeWorkByAgentStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByTimeStats: t.procedure
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
        granularity: v.optional(
          v.pipe(
            v.union([v.picklist(['hour', 'day', 'week', 'month']), v.null()]),
            v.description('Time interval used to group usage results.'),
            v.metadata({ examples: ['day'] }),
          ),
        ),
      }),
    )
    .output(VibeWorkByTimeStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeCodeUsageByWorkspace: t.procedure
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
        workspace_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Workspace ID to filter results.'),
            v.metadata({ examples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'] }),
          ),
        ),
      }),
    )
    .output(VibeWorkspaceStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeCodeUsageByOrganization: t.procedure
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
      }),
    )
    .output(VibeOrganizationStatsOUTSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
