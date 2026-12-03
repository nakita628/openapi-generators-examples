import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
    .input(Schema.toStandardSchemaV1(SpeechRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            audio_data: Schema.String.annotate({ description: 'Base64 encoded audio data' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['audio_data'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          model: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to retrieve.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = BaseModelCardSchema
            const M1 = Schema.Struct({ type: Schema.Literal('base') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = FTModelCardSchema
            const M1 = Schema.Struct({ type: Schema.Literal('fine-tuned') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to delete.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Responses: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResponseRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateResponseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResponsesInputTokens: t.procedure
    .input(Schema.toStandardSchemaV1(CountResponseInputTokensRequestSchema))
    .output(Schema.toStandardSchemaV1(CountResponseInputTokensResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ClientSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = CreateRealtimeSessionRequestSchema
            const M1 = Schema.Struct({ purpose: Schema.Literal('realtime') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRealtimeSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]),
          ),
          include_deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          q: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          order: SortOrderSchema.pipe(Schema.withDecodingDefault(Effect.succeed('asc'))),
          offset: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(500),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListServiceAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServiceAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(ServiceAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsAssignableRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAssignableServiceAccountRolesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServiceAccountsServiceAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ServiceAccountsServiceAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_account_id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListServiceAccountRolesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ServiceAccountsServiceAccountIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_account_id: Schema.String.check(Schema.isUUID()),
          role_ids: Schema.Array(Schema.String.check(Schema.isUUID()))
            .check(Schema.isMinLength(1), Schema.isMaxLength(16))
            .annotate({
              description:
                'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
              jsonSchemaExamples: [['7e69e493-caf6-4671-af60-84951754d9fc']],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListServiceAccountRolesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Conversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Union([ModelConversationSchema, AgentConversationSchema])),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Conversations: t.procedure
    .input(Schema.toStandardSchemaV1(ConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(ConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation from which we are fetching metadata.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([ModelConversationSchema, AgentConversationSchema])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation to which we append entries.',
          }),
          body: ConversationAppendRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation from which we are fetching metadata.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation from which we are fetching entries.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConversationsConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation from which we are fetching messages.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationMessagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the original conversation which is being restarted.',
          }),
          body: ConversationRestartRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Agents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Page number (0-indexed)' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Number of agents per page' }),
          deployment_chat: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          sources: Schema.optionalKey(
            Schema.Union([Schema.Array(RequestSourceSchema), Schema.Null]),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by agent name',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search agents by name or ID',
            }),
          ),
          id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Agents: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAgentRequestSchema))
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Number of agents per page' }),
          deployment_chat: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          sources: Schema.optionalKey(
            Schema.Union([Schema.Array(RequestSourceSchema), Schema.Null]),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by agent name',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search agents by name or ID',
            }),
          ),
          id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentListPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          agent_version: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsAgentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          instructions: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Instruction prompt the model will follow during the conversation.',
            }),
          ),
          tools: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                (() => {
                  const M0 = FunctionToolSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('function') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
                (() => {
                  const M0 = WebSearchToolSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('web_search') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
                (() => {
                  const M0 = WebSearchPremiumToolSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('web_search_premium') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
                (() => {
                  const M0 = CodeInterpreterToolSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('code_interpreter') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
                (() => {
                  const M0 = ImageGenerationToolSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('image_generation') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
                (() => {
                  const M0 = DocumentLibraryToolSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('document_library') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
                (() => {
                  const M0 = CustomConnectorSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('connector') })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ]),
            ).annotate({
              description:
                'List of tools which are available to the model during the conversation.',
            }),
          ),
          completion_args: Schema.optionalKey(
            CompletionArgsSchema.annotate({
              description:
                'Completion arguments that will be used to generate assistant responses. Can be overridden at each message request.',
            }),
          ),
          guardrails: Schema.optionalKey(
            Schema.Union([Schema.Array(GuardrailConfigSchema), Schema.Null]),
          ),
          model: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          handoffs: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String).check(Schema.isMinLength(1)), Schema.Null]),
          ),
          deployment_chat: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          metadata: Schema.optionalKey(Schema.Union([MetadataDictSchema, Schema.Null])),
          version_message: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AgentsAgentIdVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ agent_id: Schema.String, version: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Page number (0-indexed)' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Number of versions per page' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String, version: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsAgentIdAliases: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentAliasResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AgentsAgentIdAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          alias: Schema.String.check(
            Schema.isPattern(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          version: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentAliasResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsAgentIdAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          alias: Schema.String.check(
            Schema.isPattern(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsStream: t.procedure
    .input(Schema.toStandardSchemaV1(ConversationStreamRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the conversation to which we append entries.',
          }),
          body: ConversationAppendStreamRequestSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConversationsConversationIdRestartStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'ID of the original conversation which is being restarted.',
          }),
          body: ConversationRestartStreamRequestSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Files: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          include_total: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sample_type: Schema.optionalKey(
            Schema.Union([Schema.Array(SampleTypeSchema), Schema.Null]),
          ),
          source: Schema.optionalKey(Schema.Union([Schema.Array(SourceSchema), Schema.Null])),
          search: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          purpose: Schema.optionalKey(Schema.Union([FilePurposeSchema, Schema.Null])),
          mimetypes: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Files: t.procedure
    .output(Schema.toStandardSchemaV1(CreateFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(GetFileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(DeleteFileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileIdUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String.check(Schema.isUUID()),
          expiry: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(24)))
            .annotate({
              description:
                'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSignedUrlResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1FineTuningModelsModelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to update.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
          name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = CompletionFineTunedModelSchema
            const M1 = Schema.Struct({ model_type: Schema.Literal('completion') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ClassifierFineTunedModelSchema
            const M1 = Schema.Struct({ model_type: Schema.Literal('classifier') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FineTuningModelsModelIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to archive.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArchiveModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FineTuningModelsModelIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model_id: Schema.String.annotate({
            description: 'The ID of the model to unarchive.',
            jsonSchemaExamples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnarchiveModelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          model: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          agent_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          metadata: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
          created_after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          created_by_me: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          status: Schema.optionalKey(
            Schema.Union([Schema.Array(BatchJobStatusSchema), Schema.Null]),
          ),
          order_by: Schema.Literals(['created', '-created']).pipe(
            Schema.withDecodingDefault(Effect.succeed('-created')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListBatchJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchJobs: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchJobRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.check(Schema.isUUID()),
          inline: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(DeleteBatchJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchJobsJobIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(BatchJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatCompletions: t.procedure
    .input(Schema.toStandardSchemaV1(ChatCompletionRequestSchema))
    .output(Schema.toStandardSchemaV1(ChatCompletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FimCompletions: t.procedure
    .input(Schema.toStandardSchemaV1(FIMCompletionRequestSchema))
    .output(Schema.toStandardSchemaV1(FIMCompletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsCompletions: t.procedure
    .input(Schema.toStandardSchemaV1(AgentsCompletionRequestSchema))
    .output(Schema.toStandardSchemaV1(ChatCompletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Embeddings: t.procedure
    .input(Schema.toStandardSchemaV1(EmbeddingRequestSchema))
    .output(Schema.toStandardSchemaV1(EmbeddingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Moderations: t.procedure
    .input(Schema.toStandardSchemaV1(ModerationRequestSchema))
    .output(Schema.toStandardSchemaV1(ModerationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatModerations: t.procedure
    .input(Schema.toStandardSchemaV1(ChatModerationRequestSchema))
    .output(Schema.toStandardSchemaV1(ModerationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Ocr: t.procedure
    .input(Schema.toStandardSchemaV1(OCRRequestSchema))
    .output(Schema.toStandardSchemaV1(OCRResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Classifications: t.procedure
    .input(Schema.toStandardSchemaV1(ClassificationRequestSchema))
    .output(Schema.toStandardSchemaV1(ClassificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChatClassifications: t.procedure
    .input(Schema.toStandardSchemaV1(ChatClassificationRequestSchema))
    .output(Schema.toStandardSchemaV1(ClassificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioTranscriptions: t.procedure
    .output(Schema.toStandardSchemaV1(TranscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioTranscriptionsStream: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Libraries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Continuation token from a previous response's next_page_token. Preferred over `page`.",
            }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
              jsonSchemaDeprecated: true,
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Case-insensitive search on the library name.',
            }),
          ),
          filter_owned_by_me: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Deprecated: this parameter will be removed in a future version.',
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLibrariesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Libraries: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLibraryRequestSchema))
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LibrariesLibraryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LibrarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          search: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          filters_attributes: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Deprecated: this parameter will be removed in a future version.',
              jsonSchemaDeprecated: true,
            }),
          ),
          sort_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('created_at'))),
          sort_order: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('desc'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDocumentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LibrariesLibraryIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Boolean,
                  Schema.String,
                  Schema.Number.check(Schema.isInt()),
                  Schema.Number,
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  Schema.Array(Schema.String),
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                  Schema.Array(Schema.Number),
                  Schema.Array(Schema.Boolean),
                ]),
              ),
              Schema.Null,
            ]),
          ),
          expires_at: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description: 'If set, the document will be automatically deleted after this date.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1LibrariesLibraryIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(Schema.String),
          attributes: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Boolean,
                  Schema.String,
                  Schema.Number.check(Schema.isInt()),
                  Schema.Number,
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  Schema.Array(Schema.String),
                  Schema.Array(Schema.Number.check(Schema.isInt())),
                  Schema.Array(Schema.Number),
                  Schema.Array(Schema.Boolean),
                ]),
              ),
              Schema.Null,
            ]),
          ),
          expires_at: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description: 'If set, the document will be automatically deleted after this date.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdTextContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
          page_start: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          page_end: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentTextContentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcessingStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LibrariesLibraryIdDocumentsDocumentIdReprocess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          document_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LibrariesLibraryIdShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ library_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSharingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LibrariesLibraryIdShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          library_id: Schema.String.check(Schema.isUUID()),
          org_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              jsonSchemaDeprecated: true,
            }),
          ),
          level: ShareEnumSchema,
          share_with_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The id of the user or workspace to share with',
          }),
          share_with_type: EntityTypeSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1LibrariesLibraryIdShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            library_id: Schema.String.check(Schema.isUUID()),
            org_id: Schema.optionalKey(
              Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
                jsonSchemaDeprecated: true,
              }),
            ),
            share_with_uuid: Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The id of the entity to stop sharing with, as returned by the list endpoint',
            }),
            share_with_type: EntityTypeSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['level'].every((key) => key in input))),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          q: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasets: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatasetRequestSchema))
    .output(Schema.toStandardSchemaV1(DatasetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ObservabilityDatasetsDatasetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 5, {
                  expected: 'a string of at least 5 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, JsonValueSchema), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetPreviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          split: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Only the records of this split: those whose label at `split_path` equals it, as text.',
            }),
          ),
          split_path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('properties.split')))
            .annotate({
              description:
                'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
            }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetRecordsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          payload: DatasetRecordPayloadSchema,
          properties: Schema.optionalKey(Schema.Unknown),
          source: Schema.Literals(['DIRECT_INPUT', 'TELEMETRY_SPAN'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('DIRECT_INPUT')))
            .annotate({
              description:
                'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdRecordsBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          records: Schema.Array(CreateDatasetRecordsItemSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description:
                'Records to add. They are created together: if one is invalid, none is created.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateDatasetRecordsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          file_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetImportTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromSpans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          span_references: Schema.Array(TelemetrySpanReferenceSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(500))
            .annotate({
              description:
                'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
            }),
          mapping_contract: SpanDatasetMappingContractSchema.annotate({
            description:
              'Versioned rules for mapping span or resource attributes into top-level payload keys.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetImportTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetsDatasetIdImportsFromDataset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          dataset_record_ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(10000),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetImportTaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdExportsToJsonl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportDatasetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          task_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetImportTaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetsDatasetIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDatasetImportTasksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityDatasetRecordsDatasetRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_record_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatasetRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityDatasetRecordsDatasetRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataset_record_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityDatasetRecordsBulkDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDatasetRecordsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityDatasetRecordsDatasetRecordIdPayload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_record_id: Schema.String.check(Schema.isUUID()),
          payload: DatasetRecordPayloadSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityDatasetRecordsDatasetRecordIdProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_record_id: Schema.String.check(Schema.isUUID()),
          properties: Schema.Unknown,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          q: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelinesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityPipelines: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePipelineRequestSchema))
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelinesPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObservabilityPipelinesPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pipeline_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          selectors: Schema.optionalKey(
            Schema.Array(PipelineConfigSelectorSchema).check(Schema.isMinLength(1)),
          ),
          definitions: Schema.optionalKey(
            Schema.Array(LlmJudgeReferenceSchema).check(Schema.isMinLength(1)),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PipelineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObservabilityPipelinesPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityLogsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          search_expression: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLogsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityTracesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          search_expression: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTracesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityTracesAggregate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          metric: MetricDefinitionSchema,
          dimensions: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          time_dimension: Schema.optionalKey(Schema.Union([TimeDimensionSchema, Schema.Null])),
          search_expression: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          order_by: Schema.optionalKey(
            Schema.Union([Schema.Array(OrderByClauseSchema), Schema.Null]),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AggregationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          search_expression: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpansSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansAggregate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          metric: MetricDefinitionSchema,
          dimensions: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          time_dimension: Schema.optionalKey(Schema.Union([TimeDimensionSchema, Schema.Null])),
          search_expression: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          order_by: Schema.optionalKey(
            Schema.Union([Schema.Array(OrderByClauseSchema), Schema.Null]),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AggregationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsAggregate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          metric: MetricDefinitionSchema,
          dimensions: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ),
          time_dimension: Schema.optionalKey(Schema.Union([TimeDimensionSchema, Schema.Null])),
          search_expression: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          order_by: Schema.optionalKey(
            Schema.Union([Schema.Array(OrderByClauseSchema), Schema.Null]),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AggregationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          search_expression: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpanEvaluationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilitySpansEvaluationsSearchLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          search_expression: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpanEvaluationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityPipelineResultsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          pipeline_config_slugs: Schema.Array(Schema.String).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
          search_expression: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPipelineResultsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityPipelinesPipelineIdResultsFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPipelineResultFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesFields: t.procedure
    .output(Schema.toStandardSchemaV1(GetTraceFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ trace_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTraceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceIdSpans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trace_id: Schema.String,
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityLogsFields: t.procedure
    .output(Schema.toStandardSchemaV1(GetLogFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansFields: t.procedure
    .output(Schema.toStandardSchemaV1(GetSpanFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansEvaluationsFields: t.procedure
    .output(Schema.toStandardSchemaV1(GetSpanEvaluationFieldsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesFieldsFieldNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_name: Schema.String,
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTraceFieldOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityLogsFieldsFieldNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_name: Schema.String,
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLogFieldOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansFieldsFieldNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_name: Schema.String,
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpanFieldOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilitySpansEvaluationsFieldsFieldNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_name: Schema.String,
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpanEvaluationFieldOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityTracesTraceIdSpansSpanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trace_id: Schema.String,
          span_id: Schema.String,
          from: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
          to: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Case-insensitive filter on project name/slug.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjectsProjectSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityProjectsProjectSlugEvaluationsV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_slug: Schema.String,
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluationsV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationsV2EvaluationSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ evaluation_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(EvaluationV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          evaluation_slug: Schema.String,
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          body: Schema.Union([EvaluationRunFilterInputSchema, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEvaluationRunsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2Search: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          body: Schema.Union([EvaluationRunFilterInputSchema, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchAllEvaluationRunsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(EvaluationRunV2ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunIdStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(RunStatisticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.String.check(Schema.isUUID()),
          body: Schema.Union([EvaluationRunRecordFilterInputSchema, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunStatisticsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.String.check(Schema.isUUID()),
          record_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EvaluationRunRecordV2ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityEvaluationRunsV2RunIdRecordsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.String.check(Schema.isUUID()),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          body: Schema.Union([EvaluationRunRecordFilterInputSchema, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEvaluationRunRecordsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by project slug',
            }),
          ),
          evaluation: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by evaluation slug',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by lifecycle status',
            }),
          ),
          algorithm: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by algorithm',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by tags',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOptimizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizationsOptimizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ optimization_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OptimizationDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityOptimizationsOptimizationIdTrials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          optimization_id: Schema.String.check(Schema.isUUID()),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOptimizationTrialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityScorers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_by_me: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Only return scorers created by the current user' }),
          ootb: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Only return out-of-the-box scorers',
          }),
          q: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Case-insensitive filter on scorer slug, name, or description',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListScorersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObservabilityScorers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateScorerRequestSchema))
    .output(Schema.toStandardSchemaV1(ScorerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObservabilityScorersScorerSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scorer_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScorerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ObservabilityScorersScorerSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scorer_slug: Schema.String,
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2000, {
                  expected: 'a string of at most 2000 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          config: Schema.optionalKey(Schema.Union([LlmJudgeConfigSchema, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScorerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Connectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query_filters: ConnectorsQueryFiltersSchema.pipe(
            Schema.withDecodingDefault(
              Effect.succeed({ fetch_user_data: false, check_credentials_status: false }),
            ),
          ),
          cursor: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedConnectorsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = CreateConnectorRequestSchema
            const M1 = Schema.Struct({ protocol: Schema.Literal('mcp') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = CreateHTTPConnectorRequestSchema
            const M1 = Schema.Struct({ protocol: Schema.Literal('http') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameAuthUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          app_return_url: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          method_type: AuthenticationTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('oauth2')),
          ).annotate({
            description:
              "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
          }),
          credentials_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,64}$/)),
              Schema.Null,
            ]),
          ),
          credentials_title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          github_installation_link: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthUrlResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectorsConnectorIdShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConnectorsConnectorIdOrganizationShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrganizationShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdConsumerScopeActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: Schema.String.check(Schema.isUUID()),
          consumer_scope: Schema.Literals(['user', 'workspace', 'organization']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdConsumerScopeDeactivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: Schema.String.check(Schema.isUUID()),
          consumer_scope: Schema.Literals(['user', 'workspace', 'organization']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdOrNameToolsToolNameCall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tool_name: Schema.String,
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          credentials_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,64}$/)),
              Schema.Null,
            ]),
          ),
          arguments: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorToolCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameTools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          refresh: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          pretty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
          }),
          credentials_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,64}$/)),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([Schema.Array(MCPToolSchema), Schema.Array(Schema.Unknown)]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameAuthenticationMethods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PublicAuthenticationMethodSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameOrganizationCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          auth_type: Schema.optionalKey(Schema.Union([AuthenticationTypeSchema, Schema.Null])),
          fetch_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameWorkspaceCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          auth_type: Schema.optionalKey(Schema.Union([AuthenticationTypeSchema, Schema.Null])),
          fetch_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameUserCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          auth_type: Schema.optionalKey(Schema.Union([AuthenticationTypeSchema, Schema.Null])),
          fetch_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrNameUserCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          consumer_scope: Schema.Literals(['user', 'workspace']),
          name: Schema.String.annotate({
            description:
              'Name of the credentials. Use this name to access or modify your credentials.',
          }),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Human-readable title for the credentials.' }),
          ),
          is_default: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
            }),
          ),
          credentials: Schema.optionalKey(
            Schema.Union([ConnectionCredentialsInputSchema, Schema.Null]).annotate({
              description:
                'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          consumer_scope: Schema.Literals(['user', 'workspace', 'organization']),
          name: Schema.String.annotate({
            description:
              'Name of the credentials. Use this name to access or modify your credentials.',
          }),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Human-readable title for the credentials.' }),
          ),
          is_default: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
            }),
          ),
          credentials: Schema.optionalKey(
            Schema.Union([ConnectionCredentialsInputSchema, Schema.Null]).annotate({
              description:
                'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          credentials_name: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9_-]{1,64}$/)),
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          consumer_scope: Schema.Literals(['user', 'workspace', 'organization']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConnectorsConnectorIdOrNameIdOrName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id_or_name: Schema.Union([Schema.String.check(Schema.isUUID()), Schema.String]),
          fetch_user_data: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Fetch the user-level data associated with the connector (e.g. connection credentials).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConnectorsConnectorIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connector_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConnectorsConnectorIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connector_id: Schema.String.check(Schema.isUUID()),
          body: Schema.Union([
            (() => {
              const M0 = ConnectorMCPPublicUpdateSchema
              const M1 = Schema.Struct({ protocol: Schema.Literal('mcp') })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
            (() => {
              const M0 = UpdateHTTPConnectorRequestSchema
              const M1 = Schema.Struct({ protocol: Schema.Literal('http') })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of voices to return' }),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Offset for pagination' }),
          type: Schema.Literals(['all', 'custom', 'preset'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({ description: 'Filter the voices between customs and presets' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioVoices: t.procedure
    .input(Schema.toStandardSchemaV1(VoiceCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(VoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoicesVoiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ voice_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VoiceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioVoicesVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ voice_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(VoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AudioVoicesVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          languages: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String).check(Schema.isMaxLength(16)), Schema.Null]),
          ),
          gender: Schema.optionalKey(Schema.Union([VoiceGenderSchema, Schema.Null])),
          age: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(120),
              ),
              Schema.Null,
            ]),
          ),
          tags: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 32, {
                    expected: 'a string of at most 32 characters',
                  }),
                ),
              ).check(Schema.isMaxLength(16)),
              Schema.Null,
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          retention_notice: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(365),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioVoicesVoiceIdSample: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ voice_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioSessions: t.procedure
    .input(Schema.toStandardSchemaV1(AudioSessionCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AudioSessionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioSessionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AudioSessionsSessionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          session_id: Schema.String.check(Schema.isUUID()),
          instructions: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 32000, {
                  expected: 'a string of at most 32000 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          tools: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Union([
                  (() => {
                    const M0 = VoiceAgentWebSearchToolSchema
                    const M1 = Schema.Struct({ type: Schema.Literal('web_search') })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  (() => {
                    const M0 = VoiceAgentDocumentLibraryToolSchema
                    const M1 = Schema.Struct({ type: Schema.Literal('document_library') })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  (() => {
                    const M0 = VoiceAgentCustomConnectorSchema
                    const M1 = Schema.Struct({ type: Schema.Literal('connector') })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  (() => {
                    const M0 = VoiceAgentFunctionToolRequestSchema
                    const M1 = Schema.Struct({ type: Schema.Literal('function') })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  (() => {
                    const M0 = TransferCallToolSchema
                    const M1 = Schema.Struct({ type: Schema.Literal('transfer_call') })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                  (() => {
                    const M0 = HangUpToolSchema
                    const M1 = Schema.Struct({ type: Schema.Literal('hang_up') })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ]),
              ).check(Schema.isMaxLength(32)),
              Schema.Null,
            ]),
          ),
          turn: Schema.optionalKey(Schema.Union([AudioSessionTurnUpdateSchema, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioSessionUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of agents to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor returned as next_page_token by the previous page',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Substring match on the agent name',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioAgentListPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioAgents: t.procedure
    .input(Schema.toStandardSchemaV1(AudioAgentCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AudioAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.check(Schema.isUUID()),
          version: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
              Schema.Null,
            ]).annotate({ description: 'Version to return. Defaults to the latest version.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioAgentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AudioAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.check(Schema.isUUID()),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          configuration: AudioAgentConfigurationRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.check(Schema.isUUID()),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of versions to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor returned as next_page_token by the previous page',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioAgentListPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioAgentsAgentIdSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.check(Schema.isUUID()),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of sessions to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor returned as next_page_token by the previous page',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioAgentSessionListPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          include_search_keys: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: "Include the execution's search keys (metadata) in the response.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          decode_payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdSignals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the signal to send' }),
          input: Schema.optionalKey(
            Schema.Union([NetworkEncodedInputSchema, Schema.Unknown, Schema.Null]).annotate({
              description: 'Input data for the signal, matching its schema',
            }),
          ),
          call_context: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Boolean,
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(-9007199254740991),
                    Schema.isLessThanOrEqualTo(9007199254740991),
                  ),
                  Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
                ]),
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignalWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdQueries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the query to request' }),
          input: Schema.optionalKey(
            Schema.Union([NetworkEncodedInputSchema, Schema.Unknown, Schema.Null]).annotate({
              description: 'Input data for the query, matching its schema',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QueryWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdTerminate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsTerminate: t.procedure
    .input(Schema.toStandardSchemaV1(BatchExecutionBodySchema))
    .output(Schema.toStandardSchemaV1(BatchExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(BatchExecutionBodySchema))
    .output(Schema.toStandardSchemaV1(BatchExecutionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          event_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The event ID to reset the workflow execution to',
          }),
          reason: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Reason for resetting the workflow execution',
            }),
          ),
          exclude_signals: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to exclude signals that happened after the reset point',
          }),
          exclude_updates: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to exclude updates that happened after the reset point',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsExecutionsExecutionIdUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the update to request' }),
          input: Schema.optionalKey(
            Schema.Union([NetworkEncodedInputSchema, Schema.Unknown, Schema.Null]).annotate({
              description: 'Input data for the update, matching its schema',
            }),
          ),
          call_context: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Boolean,
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(-9007199254740991),
                    Schema.isLessThanOrEqualTo(9007199254740991),
                  ),
                  Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
                ]),
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ExecutionTraceInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceOtel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowExecutionTraceOTelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ execution_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowExecutionTraceSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdTraceEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          merge_same_id_events: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          include_internal_events: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionTraceEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          event_source: Schema.optionalKey(Schema.Union([EventSourceSchema, Schema.Null])),
          last_event_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          run_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description: 'Filter logs by workflow run ID',
            }),
          ),
          activity_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isPattern(/^\d+$/)), Schema.Null]).annotate({
              description: 'Filter logs by activity ID',
            }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Only return logs at or after this timestamp' }),
          ),
          before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Only return logs before this timestamp' }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({
              description:
                "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Maximum number of logs to return' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecutionLogSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsExecutionsExecutionIdLogsStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_id: Schema.String,
          run_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description: 'Filter logs by workflow run ID',
            }),
          ),
          activity_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isPattern(/^\d+$/)), Schema.Null]).annotate({
              description: 'Filter logs by activity ID',
            }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
            }),
          ),
          last_event_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Resume from this cursor (a prior response's SSE id)",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowNameMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_name: Schema.String,
          start_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Filter workflows started after this time (ISO 8601)' }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Filter workflows started before this time (ISO 8601)' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_identifier: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by workflow name or id',
            }),
          ),
          root_execution_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search by workflow name, display name, or ID',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([
              WorkflowExecutionStatusSchema,
              Schema.Array(WorkflowExecutionStatusSchema),
              Schema.Null,
            ]).annotate({ description: 'Filter by workflow status' }),
          ),
          deployment_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by deployment name',
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Union([Schema.Literals(['start_time', 'end_time']), Schema.Null]).annotate({
              description: 'Field to sort by',
            }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ description: 'Sort direction' }),
          start_time_after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Include runs with start_time >= value' }),
          ),
          start_time_before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Include runs with start_time &lt;= value' }),
          ),
          end_time_after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
            }),
          ),
          end_time_before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Filter by user id. Use 'current' to filter by the authenticated user",
            }),
          ),
          workflow_tags: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(20)),
              Schema.Null,
            ]).annotate({
              description: 'Filter to runs of workflows tagged with all listed tags (AND).',
            }),
          ),
          exclude_workflow_tags: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(20)),
              Schema.Null,
            ]).annotate({
              description: 'Exclude runs of workflows tagged with any of the listed tags.',
            }),
          ),
          include_internal: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Include runs of internal/technical workflows (e.g. parallel-execution)',
          }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Number of items per page' }),
          next_page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Token for the next page of results',
            }),
          ),
          search_key: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(Schema.isPattern(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/)),
              ).check(Schema.isMaxLength(3)),
              Schema.Null,
            ]).annotate({
              description:
                "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRunsRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRunsRunIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.String.check(Schema.isUUID()),
          decode_payloads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by exact workflow name',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([Schema.Literals(['active', 'paused']), Schema.Null]).annotate({
              description: "Filter by schedule status: 'active' or 'paused'",
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Fuzzy search query for workflow name, display name, description, or ID',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
            }),
          ),
          next_page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Token for the next page of results',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowScheduleListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedules: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowScheduleRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsSchedulesScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScheduleDefinitionOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsSchedulesScheduleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ schedule_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkflowsSchedulesScheduleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule_id: Schema.String,
          schedule: PartialScheduleDefinitionSchema.annotate({
            description:
              'Partial schedule definition to update. Unset fields preserve existing values.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowScheduleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule_id: Schema.String,
          body: Schema.Union([WorkflowSchedulePauseRequestSchema, Schema.Null]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule_id: Schema.String,
          body: Schema.Union([WorkflowSchedulePauseRequestSchema, Schema.Null]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsSchedulesScheduleIdTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule_id: Schema.String,
          body: Schema.Union([WorkflowScheduleTriggerRequestSchema, Schema.Null]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsEventsStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['activity', 'workflow', '*']).pipe(
            Schema.withDecodingDefault(Effect.succeed('*')),
          ),
          activity_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          activity_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          workflow_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          workflow_exec_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          root_workflow_exec_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('*')),
          ),
          parent_workflow_exec_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('*')),
          ),
          stream: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('*'))),
          start_seq: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          metadata_filters: Schema.optionalKey(Schema.Union([Schema.Unknown, Schema.Null])),
          workflow_event_types: Schema.optionalKey(
            Schema.Union([Schema.Array(WorkflowEventTypeSchema), Schema.Null]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsEventsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          root_workflow_exec_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Execution ID of the root workflow that initiated this execution chain.',
            }),
          ),
          workflow_exec_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Execution ID of the workflow that emitted this event.',
            }),
          ),
          workflow_run_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Run ID of the workflow that emitted this event.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of events to return.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for pagination.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkflowEventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsDeploymentIdUnharden: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deployment_id: Schema.String.check(Schema.isUUID()),
          workspace_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description:
                "Workspace ID to scope the request to. Defaults to the caller's context.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          active_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          is_hardened: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Filter deployments by hardened status',
            }),
          ),
          workflow_name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          created_by: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Filter deployments by creator's user id",
            }),
          ),
          owner: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Filter deployments by owner's user id",
            }),
          ),
          location_types: Schema.optionalKey(
            Schema.Union([Schema.Array(LocationTypeSchema), Schema.Null]).annotate({
              description:
                'Filter deployments with at least one worker on any of these location types (OR)',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter deployments by name or ID prefix',
            }),
          ),
          order_by: Schema.optionalKey(
            Schema.Union([Schema.Literals(['updated_at', 'created_at']), Schema.Null]).annotate({
              description:
                'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
            }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({
              description:
                'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
            }),
          limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of deployments to return' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor from a previous response for pagination',
            }),
          ),
          workspace_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description:
                "Workspace ID to scope the request to. Defaults to the caller's context.",
            }),
          ),
          repository_url: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter managed deployments by source repository URL (exact match)',
            }),
          ),
          dockerfile_path: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter managed deployments by Dockerfile path (exact match)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeployments: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeploymentRequestSchema))
    .output(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          workflow_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Scope serving status to this workflow',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkflowsDeploymentsName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkflowsDeploymentsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          spec: Schema.optionalKey(Schema.Union([WorkflowsWorkerSpecUpdateSchema, Schema.Null])),
          resources: Schema.optionalKey(
            Schema.Union([DeploymentResourceConfigUpdateSchema, Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsNameRestart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagedDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameWorkers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          worker_status: Schema.optionalKey(
            Schema.Union([Schema.Literals(['active', 'inactive']), Schema.Null]).annotate({
              description:
                'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Maximum number of workers to return' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentWorkerListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeploymentArchiveResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsDeploymentsArchives: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDeploymentArchiveRequestSchema))
    .output(Schema.toStandardSchemaV1(DeploymentArchiveUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          log_type: DeploymentLogTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('runtime')),
          ).annotate({
            description:
              "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
          }),
          worker_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter logs by worker name',
            }),
          ),
          workflow_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter logs by workflow name',
            }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Only return logs at or after this timestamp' }),
          ),
          before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Only return logs before this timestamp' }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({
              description:
                "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Maximum number of logs to return' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentLogSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsDeploymentsNameLogsStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          worker_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter logs by worker name',
            }),
          ),
          workflow_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter logs by workflow name',
            }),
          ),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
            }),
          ),
          last_event_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Resume from this cursor (a prior response's SSE id)",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Workflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Union([
              WorkflowExecutionStatusSchema,
              Schema.Array(WorkflowExecutionStatusSchema),
              Schema.Null,
            ]).annotate({ description: 'Filter by workflow status' }),
          ),
          include_shared: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to include shared workflows' }),
          available_in_chat_assistant: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Whether to only return workflows available in chat assistant',
            }),
          ),
          deployment_name: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by deployment name(s)',
            }),
          ),
          deployment_status: Schema.optionalKey(
            Schema.Union([Schema.Literals(['active', 'inactive']), Schema.Null]).annotate({
              description:
                'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter to workflows tagged with all listed tags (AND).',
            }),
          ),
          exclude_tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Exclude workflows tagged with any of the listed tags.',
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Union([Schema.Literal('display_name'), Schema.Null]).annotate({
              description: 'Field to sort by',
            }),
          ),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ description: 'Sort direction' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The cursor for pagination',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'The maximum number of workflows to return' }),
          active_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Deprecated: use deployment_status instead',
            jsonSchemaDeprecated: true,
          }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Fuzzy search query for workflow name, display name, description, or ID',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRegistrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description: 'The workflow ID to filter by',
            }),
          ),
          task_queue: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The task queue to filter by',
            }),
          ),
          active_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to only return active workflows versions' }),
          include_shared: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to include shared workflow versions' }),
          workflow_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Exact workflow name to filter by',
            }),
          ),
          workflow_search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The workflow name to filter by',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            }),
          ),
          with_workflow: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to include the workflow definition' }),
          available_in_chat_assistant: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Whether to only return workflows available in chat assistant',
            }),
          ),
          exclude_tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Exclude registrations of workflows tagged with any of the listed tags.',
            }),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'The maximum number of workflows versions to return' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The cursor for pagination',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowRegistrationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowIdentifierExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_identifier: Schema.String,
          execution_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
            }),
          ),
          input: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Struct({}), Schema.Null]).annotate({
              description:
                "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
            }),
          ),
          wait_for_result: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, wait for the workflow to complete and return the result directly.',
          }),
          timeout_seconds: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description: 'Maximum time to wait for completion when wait_for_result is true.',
            }),
          ),
          custom_tracing_attributes: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
          ),
          force_new_trace: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
          }),
          traceparent: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
            }),
          ),
          extensions: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description:
                'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
            }),
          ),
          call_context: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Boolean,
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(-9007199254740991),
                    Schema.isLessThanOrEqualTo(9007199254740991),
                  ),
                  Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
                ]),
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
            }),
          ),
          task_queue: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Deprecated. Use deployment_name instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          deployment_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Name of the deployment to route this execution to',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsRegistrationsWorkflowRegistrationIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_registration_id: Schema.String.check(Schema.isUUID()),
          execution_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
            }),
          ),
          input: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Struct({}), Schema.Null]).annotate({
              description:
                "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
            }),
          ),
          wait_for_result: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, wait for the workflow to complete and return the result directly.',
          }),
          timeout_seconds: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description: 'Maximum time to wait for completion when wait_for_result is true.',
            }),
          ),
          custom_tracing_attributes: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
          ),
          force_new_trace: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
          }),
          traceparent: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
            }),
          ),
          extensions: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description:
                'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
            }),
          ),
          call_context: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Boolean,
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(-9007199254740991),
                    Schema.isLessThanOrEqualTo(9007199254740991),
                  ),
                  Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
                ]),
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
                ),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
            }),
          ),
          task_queue: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Deprecated. Use deployment_name instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          deployment_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Name of the deployment to route this execution to',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsWorkflowIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_identifier: Schema.String,
          display_name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'New display name value' }),
          ),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New description value',
            }),
          ),
          available_in_chat_assistant: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Whether to make the workflow available in the chat assistant',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'New tags. Replaces the existing tag list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkflowsRegistrationsWorkflowRegistrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_registration_id: Schema.String.check(Schema.isUUID()),
          with_workflow: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to include the workflow definition' }),
          include_shared: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to include shared workflow versions' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowRegistrationGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsArchive: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowBulkArchiveRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowBulkArchiveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsUnarchive: t.procedure
    .input(Schema.toStandardSchemaV1(WorkflowBulkUnarchiveRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowBulkUnarchiveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkflowsWorkflowIdentifierTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_identifier: Schema.String,
          tags: Schema.Array(Schema.String).annotate({
            description: 'Tags to add to the workflow. Existing tags are kept.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifierArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowArchiveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkflowsWorkflowIdentifierUnarchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow_identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowUnarchiveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RagIngestionPipelineConfigurations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(IngestionPipelineConfigurationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RagIngestionPipelineConfigurations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIngestionPipelineConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(IngestionPipelineConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RagIngestionPipelineConfigurationsIdRunInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          execution_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          chunks_count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IngestionPipelineConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Maximum number of indexes to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor returned as next_page_token by the previous page',
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Case-insensitive substring to match against index names',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([ManagedIndexStatusSchema, Schema.Null]).annotate({
              description: 'Status to match',
            }),
          ),
          creator_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Creator ID to match',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListManagedIndexesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateManagedIndexRequestSchema))
    .output(Schema.toStandardSchemaV1(ManagedIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(ManagedIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContextSearchIndexesIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ index_name: Schema.String, schema: ManagedIndexFieldsSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagedIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ContextSearchIndexesIndexName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ index_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeleteManagedIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          documents: Schema.Array(Schema.Unknown).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IngestDocumentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ContextSearchIndexesIndexNameDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          document_ids: Schema.Array(Schema.String).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDocumentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          retriever: Schema.Union([
            (() => {
              const M0 = KeywordRetrieverSchema
              const M1 = Schema.Struct({ type: Schema.Literal('keyword') })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
            (() => {
              const M0 = NearestNeighbourRetrieverSchema
              const M1 = Schema.Struct({ type: Schema.Literal('nearest_neighbour') })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
            (() => {
              const M0 = RRFRetrieverSchema
              const M1 = Schema.Struct({ type: Schema.Literal('rrf') })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameNavigate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          source_id: Schema.String,
          start_offset: Schema.Number.check(Schema.isInt()),
          end_offset: Schema.Number.check(Schema.isInt()),
          direction: NavigationDirectionSchema,
          top_k: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          content_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('content'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NavigationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          source_id: Schema.String,
          start_offset: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          end_offset: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          top_k: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          content_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('content'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NavigationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameGrep: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index_name: Schema.String,
          source_id: Schema.String,
          pattern: Schema.String,
          mode: GrepModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('phrase'))),
          top_k: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(5)),
          ),
          content_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('content'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NavigationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexNameChunksChunkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ index_name: Schema.String, chunk_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NavigationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.Literals(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
          index_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSummaryResponseSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.Literals(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
          index_name: Schema.String,
          content: Schema.String,
          status: Schema.Literals(['handwritten', 'generated_confirmed']),
          translated: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContextSearchIndexesIndexNameSummaryFieldLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.Literals(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
          index_name: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Regenerate the summary even if one already exists for this language',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Triggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          handler: Schema.optionalKey(
            Schema.Union([TriggerHandlerSchema, Schema.Null]).annotate({
              description: 'Filter by handler type',
            }),
          ),
          primitive_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by primitive ID (workflow, agent, or app)',
            }),
          ),
          event_source_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description: 'Filter by event source ID (webhook id)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Triggers: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTriggerSchema))
    .output(Schema.toStandardSchemaV1(TriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ trigger_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TriggersTriggerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ trigger_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TriggersTriggerIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trigger_id: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of events to return' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerEventListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WebhookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Webhooks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhooksWebhookIdSigningSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSigningSecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMe: t.procedure.output(Schema.toStandardSchemaV1(UserIdentitySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersMeOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'Number of organizations to skip before returning results.',
              jsonSchemaExamples: [0],
            }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description: 'Maximum number of organizations to return.',
              jsonSchemaExamples: [100],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrganizationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersMeWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description: 'Return only workspaces belonging to this organization.',
              jsonSchemaExamples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
            }),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description: 'Number of workspaces to skip before returning results.',
              jsonSchemaExamples: [0],
            }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description: 'Maximum number of workspaces to return.',
              jsonSchemaExamples: [100],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkspacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Whoami: t.procedure.output(Schema.toStandardSchemaV1(WhoamiResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BillingBudget: t.procedure
    .output(Schema.toStandardSchemaV1(GetBudgetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingSubscription: t.procedure
    .output(Schema.toStandardSchemaV1(GetSubscriptionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsageQuery: t.procedure
    .input(Schema.toStandardSchemaV1(UsageQueryINSchema))
    .output(Schema.toStandardSchemaV1(UsageQueryOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(
            Schema.Union([LimitScopeSchema, Schema.Null]).annotate({
              description:
                'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
            }),
          ),
          subject_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({ description: 'Needs a scope.' }),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page to return.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'The most results on a page.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminLimitsOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminSpendingLimits: t.procedure
    .input(Schema.toStandardSchemaV1(AdminLimitInSchema))
    .output(Schema.toStandardSchemaV1(AdminLimitOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsApplied: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The user.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppliedLimitsOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ limit_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AdminLimitOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminSpendingLimitsLimitId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ limit_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminSpendingLimitsLimitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit_id: Schema.String,
          amount: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
              jsonSchemaExamples: [200],
            }),
          ),
          email_admins: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Left out: unchanged.',
              jsonSchemaExamples: [true],
            }),
          ),
          email_user: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Left out: unchanged.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminLimitOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitIdApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit_id: Schema.String,
          api_key_id: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(100)),
              Schema.Null,
            ]).annotate({ description: 'Only these API keys.' }),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page to return.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'The most results on a page.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminApiKeysUsageOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendingLimitsLimitIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit_id: Schema.String,
          user_id: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(100)),
              Schema.Null,
            ]).annotate({ description: 'Only these users.' }),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page to return.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'The most results on a page.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminUsersUsageOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
          email: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Email address to filter users and invitations.',
              jsonSchemaExamples: ['alice.martin@example.com'],
            }),
          ),
          include_inactive: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Also return deactivated and blocked members.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAdminUsersOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(OrganizationMemberCreateSchema)))
    .output(Schema.toStandardSchemaV1(OrganizationUsersCreateOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersInvite: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationUserInviteOUTSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersInvite: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationInviteINSchema))
    .output(Schema.toStandardSchemaV1(OrganizationInvitesCreateOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUsersInviteInviteUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Organization invitation ID.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminUserOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
          role_names: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals(['member', 'billing_manager', 'organization_admin']),
              ).check(Schema.isMinLength(1)),
              Schema.Null,
            ]).annotate({
              description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Union([
              Schema.Array(UserRoleSchema).check(Schema.isMinLength(1)),
              Schema.Array(StaticOrganizationRolesSchema).check(Schema.isMinLength(1)),
              Schema.Null,
            ]).annotate({
              description: "Role values to assign. Mutually exclusive with 'role_names'.",
            }),
          ),
          role_name: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['member', 'billing_manager', 'organization_admin']),
              Schema.Null,
            ]).annotate({
              description:
                "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
              jsonSchemaDeprecated: true,
            }),
          ),
          role: Schema.optionalKey(
            Schema.Union([UserRoleSchema, StaticOrganizationRolesSchema, Schema.Null]).annotate({
              description:
                "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
              jsonSchemaDeprecated: true,
            }),
          ),
          subscription_types: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Literals(['CHAT', 'MISTRAL_CODE'])),
              Schema.Null,
            ]).annotate({ description: 'Product seats to assign to the member.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminOrganizationMemberOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersUserIdDeactivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeactivateUserOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUsersUserIdReactivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReactivateUserOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsersUserIdWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'User ID.' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminUserWorkspacesOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminRoles: t.procedure.output(Schema.toStandardSchemaV1(RolesOutSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AdminWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
          is_archived: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to include archived Workspaces.' }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search term to filter Workspaces by name.',
              jsonSchemaExamples: ['Product'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspacesOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(AdminWorkspaceInSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceEnrichedOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminWorkspacesWorkspaceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminWorkspacesWorkspaceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Updated Workspace name.',
              jsonSchemaExamples: ['Product Team'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Updated Workspace description.',
              jsonSchemaExamples: ['Workspace for product and design teams'],
            }),
          ),
          icon: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2, {
                  expected: 'a string of at most 2 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Updated Workspace icon.', jsonSchemaExamples: ['★'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminWorkspacesWorkspaceUuidUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
          include_inactive: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to include deactivated and blocked members.',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminWorkspaceUsersOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminWorkspacesWorkspaceUuidUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
          members: Schema.optionalKey(
            Schema.Union([
              Schema.Array(AdminWorkspaceMemberUpsertSingleINSchema),
              Schema.Null,
            ]).annotate({
              description:
                "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddOrUpdateUsersToWorkspaceOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminWorkspacesWorkspaceUuidAddUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
          members: Schema.optionalKey(
            Schema.Union([Schema.Array(AdminWorkspaceMemberSingleINSchema), Schema.Null]).annotate({
              description: 'Workspace members to add or update.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddUsersToWorkspaceOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminWorkspacesWorkspaceUuidRemoveUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
          members: Schema.Array(BaseWorkspaceMemberINSchema).annotate({
            description: 'Workspace members to remove.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveWorkspaceMembersOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminRateLimit: t.procedure
    .output(Schema.toStandardSchemaV1(RateLimitsOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminSpendLimit: t.procedure.output(Schema.toStandardSchemaV1(LimitsOUTSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AdminSpendLimit: t.procedure
    .input(Schema.toStandardSchemaV1(NewUsageLimitINSchema))
    .output(Schema.toStandardSchemaV1(LimitsOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Month to return usage for.',
            }),
          ),
          year: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Year to return usage for.',
            }),
          ),
          workspace_id: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description: 'Workspace ID to filter results.',
            }),
          ),
          api_zone: Schema.optionalKey(
            Schema.Union([ApiZoneSchema, Schema.Null]).annotate({
              description: 'Regional inference zone to filter results.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageOUTJSONSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          actor_type: Schema.optionalKey(
            Schema.Union([Schema.Array(ActorTypeSchema), Schema.Null]).annotate({
              description: 'Actor types to include in the audit log results.',
            }),
          ),
          event_type: Schema.optionalKey(
            Schema.Union([Schema.Array(AuditLogEventTypeSchema), Schema.Null]).annotate({
              description: 'Event types to include in the audit log results.',
            }),
          ),
          target_type: Schema.optionalKey(
            Schema.Union([Schema.Array(TargetTypeSchema), Schema.Null]).annotate({
              description: 'Target resource types to include in the audit log results.',
            }),
          ),
          actor_user_uuid: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter logs by the UUID of the user who performed the action.',
            }),
          ),
          sort: Schema.Literals(['ascending', 'descending'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('descending')))
            .annotate({ description: 'Sort order for audit log entries.' }),
          after: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Return audit log entries after this time.' }),
          ),
          before: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Return audit log entries before this time.' }),
          ),
          limit: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Maximum number of results to return.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AuditLogOutSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search term used to filter user groups by name.',
              jsonSchemaExamples: ['Engineering'],
            }),
          ),
          workspace_uuid: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isUUID()), Schema.Null]).annotate({
              description:
                'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
              jsonSchemaExamples: ['a1b2c3d4-e5f6-7890-abcd-ef1234567890'],
            }),
          ),
          role: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'user',
                'dev',
                'mistral_code_user',
                'cloud_user',
                'workspace_contributor',
                'workspace_admin',
              ]),
              Schema.Null,
            ]).annotate({
              description:
                'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
              jsonSchemaExamples: ['workspace_admin'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminUserGroupsOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroups: t.procedure
    .input(Schema.toStandardSchemaV1(AdminUserGroupInSchema))
    .output(Schema.toStandardSchemaV1(AdminUserGroupOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsProvisionWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(AdminProvisionGroupToWorkspaceInSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminUserGroupOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Updated name of the user group.',
              jsonSchemaExamples: ['Engineering Team'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
              jsonSchemaExamples: ['Members of the platform engineering team'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminUserGroupOutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.', jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({
              description: 'Maximum number of results per page.',
              jsonSchemaExamples: [25],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminUserGroupMembersOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()),
          user_uuids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'User IDs to add to the group.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuidMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()),
          user_uuids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'User IDs to add to the group.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminUserGroupsGroupUuidWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Page number to return.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'Maximum number of results per page.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupWorkspaceAssignmentsOutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminUserGroupsGroupUuidWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
          role_names: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ).check(Schema.isMinLength(1)),
              Schema.Null,
            ]).annotate({
              description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])).check(
                Schema.isMinLength(1),
              ),
              Schema.Null,
            ]).annotate({
              description: "Role values to assign. Mutually exclusive with 'role_names'.",
            }),
          ),
          role: Schema.optionalKey(
            Schema.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, Schema.Null]).annotate({
              description: "Deprecated single role value. Use 'role_names' instead.",
              jsonSchemaDeprecated: true,
            }),
          ),
          workspace_uuid: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
          workspace_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Workspace ID.',
          }),
          add_roles: Schema.optionalKey(
            Schema.Union([
              Schema.Array(StaticWorkspaceRolesSchema).check(Schema.isMinLength(1)),
              Schema.Null,
            ]).annotate({
              description:
                "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
              jsonSchemaExamples: [['48436751-ee56-44bd-8a2d-712233977821']],
            }),
          ),
          add_role_names: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ).check(Schema.isMinLength(1)),
              Schema.Null,
            ]).annotate({
              description:
                "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
              jsonSchemaExamples: [['user']],
            }),
          ),
          remove_roles: Schema.optionalKey(
            Schema.Union([
              Schema.Array(StaticWorkspaceRolesSchema).check(Schema.isMinLength(1)),
              Schema.Null,
            ]).annotate({
              description:
                "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
              jsonSchemaExamples: [['578584f1-4319-4c88-9948-38a5184483b6']],
            }),
          ),
          remove_role_names: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ).check(Schema.isMinLength(1)),
              Schema.Null,
            ]).annotate({
              description:
                "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
              jsonSchemaExamples: [['dev']],
            }),
          ),
          role_names: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals([
                  'user',
                  'dev',
                  'mistral_code_user',
                  'cloud_user',
                  'workspace_contributor',
                  'workspace_admin',
                ]),
              ).check(Schema.isMinLength(1)),
              Schema.Null,
            ]).annotate({
              description: "Simplified role names to assign. Mutually exclusive with 'roles'.",
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema])).check(
                Schema.isMinLength(1),
              ),
              Schema.Null,
            ]).annotate({
              description: "Role values to assign. Mutually exclusive with 'role_names'.",
            }),
          ),
          role: Schema.optionalKey(
            Schema.Union([WorkspaceRoleSchema, StaticWorkspaceRolesSchema, Schema.Null]).annotate({
              description: "Deprecated single role value. Use 'role_names' instead.",
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1AdminUserGroupsGroupUuidOrganizationRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_uuid: Schema.String.check(Schema.isUUID()).annotate({
            description: 'User group ID.',
          }),
          organization_role: Schema.Union([
            Schema.Literals(['member', 'billing_manager', 'organization_admin']),
            UserRoleSchema,
            StaticOrganizationRolesSchema,
          ]).annotate({
            description:
              'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Maximum number of results to return.' }),
          offset: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Number of results to skip before returning results.' }),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(APIKeysExtendedOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(AdminCreateAPIKeyINSchema))
    .output(Schema.toStandardSchemaV1(APIKeyOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AdminApiKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String.check(Schema.isUUID()).annotate({ description: 'API key ID.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAPIKeyOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AdminScimSync: t.procedure
    .input(Schema.toStandardSchemaV1(AdminScimSyncTriggerINSchema))
    .output(Schema.toStandardSchemaV1(AdminScimSyncTriggerOUTSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminScimSyncRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier of the SCIM synchronization run.',
            jsonSchemaExamples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminScimSyncRunOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByUserStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1764547200],
          }),
          end_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1767225600],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VibeWorkByUserStatsOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByAgentStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1764547200],
          }),
          end_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1767225600],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VibeWorkByAgentStatsOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeWorkUsageByTimeStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1764547200],
          }),
          end_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1767225600],
          }),
          granularity: Schema.optionalKey(
            Schema.Union([Schema.Literals(['hour', 'day', 'week', 'month']), Schema.Null]).annotate(
              {
                description: 'Time interval used to group usage results.',
                jsonSchemaExamples: ['day'],
              },
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VibeWorkByTimeStatsOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeCodeUsageByWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1764547200],
          }),
          end_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1767225600],
          }),
          workspace_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Workspace ID to filter results.',
              jsonSchemaExamples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VibeWorkspaceStatsOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AdminAnalyticsVibeCodeUsageByOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1764547200],
          }),
          end_time: Schema.Number.check(Schema.isInt()).annotate({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            jsonSchemaExamples: [1767225600],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VibeOrganizationStatsOUTSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
