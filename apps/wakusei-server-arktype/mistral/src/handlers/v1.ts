import { os } from '@orpc/server'
import { type } from 'arktype'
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
  ConnectorSchema,
  ConnectorToolCallResponseSchema,
  ConnectorsQueryFiltersSchema,
  ConversationHistorySchema,
  ConversationMessagesSchema,
  ConversationRequestSchema,
  ConversationResponseSchema,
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
  WorkflowScheduleRequestSchema,
  WorkflowScheduleResponseSchema,
  WorkflowUnarchiveResponseSchema,
  WorkflowUpdateResponseSchema,
  WorkflowsWorkerSpecUpdateSchema,
  WorkspaceEnrichedOUTSchema,
  WorkspaceOUTSchema,
  WorkspaceRoleSchema,
  WorkspacesOutSchema,
} from '../components'

export const postV1AudioSpeech = os
  .route({
    method: 'POST',
    path: '/v1/audio/speech',
    tags: ['audio.speech'],
    summary: 'Speech',
    description: 'Speech',
    successDescription: 'Speech audio data.',
  })
  .input(SpeechRequestSchema)
  .output(type({ audio_data: type('string').describe('Base64 encoded audio data'), '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Models = os
  .route({
    method: 'GET',
    path: '/v1/models',
    tags: ['models'],
    summary: 'List Models',
    description: 'List all models available to the user.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'provider?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'model?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(ModelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ModelsModelId = os
  .route({
    method: 'GET',
    path: '/v1/models/{model_id}',
    tags: ['models'],
    summary: 'Retrieve Model',
    description: 'Retrieve information about a model.',
    successDescription: 'Successful Response',
  })
  .input(type({ model_id: type('string').describe('The ID of the model to retrieve.') }))
  .output(
    type(type(BaseModelCardSchema).and({ type: "'base'" })).or(
      type(FTModelCardSchema).and({ type: "'fine-tuned'" }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ModelsModelId = os
  .route({
    method: 'DELETE',
    path: '/v1/models/{model_id}',
    tags: ['models'],
    summary: 'Delete Model',
    description: 'Delete a fine-tuned model.',
    successDescription: 'Successful Response',
  })
  .input(type({ model_id: type('string').describe('The ID of the model to delete.') }))
  .output(DeleteModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Responses = os
  .route({
    method: 'POST',
    path: '/v1/responses',
    tags: ['responses'],
    summary: 'Create Response',
    description:
      'Create a response.\n\nGenerate a model response from text, image, or file inputs. The response can\ninclude text, reasoning, and function calls. Set stream to true to\nreceive Server-Sent Events.\n\nFor multi-turn conversations, send the full history in input, including\nprior output items and function results. Responses are not stored. Only\nclient-executed function tools are supported.',
    successDescription: 'Successful Response',
  })
  .input(CreateResponseRequestSchema)
  .output(CreateResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ResponsesInputTokens = os
  .route({
    method: 'POST',
    path: '/v1/responses/input_tokens',
    tags: ['responses'],
    summary: 'Count Input Tokens',
    description:
      'Count response input tokens.\n\nCount the input tokens for a Responses request without generating a\nresponse. The count includes the supplied conversation, instructions,\nand tool definitions.\n\nUse the same input, instructions, and tools that you plan to send when\ncreating a response. For multi-turn conversations, include prior output\nitems and function results in input.',
    successDescription: 'Successful Response',
  })
  .input(CountResponseInputTokensRequestSchema)
  .output(CountResponseInputTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ClientSessions = os
  .route({
    method: 'POST',
    path: '/v1/client/sessions',
    tags: ['realtime.sessions'],
    summary: 'Create Client Session',
    description: 'Create a client session. Requires the `create_client_session` permission.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(type(CreateRealtimeSessionRequestSchema).and({ purpose: "'realtime'" }))
  .output(CreateRealtimeSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServiceAccounts = os
  .route({
    method: 'GET',
    path: '/v1/service-accounts',
    tags: ['beta.service_accounts'],
    summary: 'List Service Accounts',
    description:
      'List the service accounts in a workspace, or across the organization.\n\nScoped to a workspace, this requires the Workspace admin (`workspace_admin`) role on\nit. Omitting the workspace lists the whole organization and requires the Organization\nadmin (`organization_admin`) role instead.\n\n``q`` narrows the list to accounts whose name or description contains it. ``order``\nsorts by creation time (ascending by default).',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'workspace_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string.uuid'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'order?': SortOrderSchema,
      offset: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 9223372036854776000'),
      limit: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 500'),
    }),
  )
  .output(ListServiceAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ServiceAccounts = os
  .route({
    method: 'POST',
    path: '/v1/service-accounts',
    tags: ['beta.service_accounts'],
    summary: 'Create Service Account',
    description:
      'Create a service account in a workspace. Requires the Workspace admin (`workspace_admin`) role.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreateServiceAccountRequestSchema)
  .output(ServiceAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServiceAccountsAssignableRoles = os
  .route({
    method: 'GET',
    path: '/v1/service-accounts/assignable-roles',
    tags: ['beta.service_accounts'],
    summary: 'List Assignable Service Account Roles',
    description:
      'List the workspace roles that can be assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
    successDescription: 'Successful Response',
  })
  .input(type({ workspace_id: type('string.uuid') }))
  .output(ListAssignableServiceAccountRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServiceAccountsServiceAccountId = os
  .route({
    method: 'GET',
    path: '/v1/service-accounts/{service_account_id}',
    tags: ['beta.service_accounts'],
    summary: 'Get Service Account',
    description:
      'Retrieve a service account.\n\nRequires the `see_all_workspace_service_accounts` or `read_workspace_service_account` permission.',
    successDescription: 'Successful Response',
  })
  .input(type({ service_account_id: type('string.uuid') }))
  .output(ServiceAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ServiceAccountsServiceAccountId = os
  .route({
    method: 'DELETE',
    path: '/v1/service-accounts/{service_account_id}',
    tags: ['beta.service_accounts'],
    summary: 'Delete Service Account',
    description:
      'Delete a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ service_account_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ServiceAccountsServiceAccountId = os
  .route({
    method: 'PATCH',
    path: '/v1/service-accounts/{service_account_id}',
    tags: ['beta.service_accounts'],
    summary: 'Update Service Account',
    description:
      'Update a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      service_account_id: type('string.uuid'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(ServiceAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ServiceAccountsServiceAccountIdRoles = os
  .route({
    method: 'GET',
    path: '/v1/service-accounts/{service_account_id}/roles',
    tags: ['beta.service_accounts'],
    summary: 'List Service Account Roles',
    description:
      'List the workspace roles assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
    successDescription: 'Successful Response',
  })
  .input(type({ service_account_id: type('string.uuid') }))
  .output(ListServiceAccountRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ServiceAccountsServiceAccountIdRoles = os
  .route({
    method: 'PUT',
    path: '/v1/service-accounts/{service_account_id}/roles',
    tags: ['beta.service_accounts'],
    summary: 'Set Service Account Roles',
    description:
      'Replace the workspace roles assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      service_account_id: type('string.uuid'),
      role_ids: type('string.uuid[]')
        .and(type('1 <= unknown[] <= 16'))
        .describe(
          'Workspace role UUIDs to assign. Required and non-empty; omitted or empty lists return 422. Select member explicitly for no role-granted permissions; workspace-wide sharing may still grant access.',
        ),
    }),
  )
  .output(ListServiceAccountRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Conversations = os
  .route({
    method: 'GET',
    path: '/v1/conversations',
    tags: ['beta.conversations'],
    summary: 'List all created conversations.',
    description: 'Retrieve a list of conversation entities sorted by creation time.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'metadata?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(type(type(ModelConversationSchema).or(AgentConversationSchema)).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Conversations = os
  .route({
    method: 'POST',
    path: '/v1/conversations',
    tags: ['beta.conversations'],
    summary: 'Create a conversation and append entries to it.',
    description:
      'Create a new conversation, using a base model or an agent and append entries. Completion and tool executions are run and the response is appended to the conversation.Use the returned conversation_id to continue the conversation.',
    successDescription: 'Successful Response',
  })
  .input(ConversationRequestSchema)
  .output(ConversationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConversationsConversationId = os
  .route({
    method: 'GET',
    path: '/v1/conversations/{conversation_id}',
    tags: ['beta.conversations'],
    summary: 'Retrieve a conversation information.',
    description: 'Given a conversation_id retrieve a conversation entity with its attributes.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      conversation_id: type('string').describe(
        'ID of the conversation from which we are fetching metadata.',
      ),
    }),
  )
  .output(type(ModelConversationSchema).or(AgentConversationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConversationsConversationId = os
  .route({
    method: 'POST',
    path: '/v1/conversations/{conversation_id}',
    tags: ['beta.conversations'],
    summary: 'Append new entries to an existing conversation.',
    description:
      'Run completion on the history of the conversation and the user entries. Return the new created entries.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      conversation_id: type('string').describe(
        'ID of the conversation to which we append entries.',
      ),
    }),
  )
  .output(ConversationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConversationsConversationId = os
  .route({
    method: 'DELETE',
    path: '/v1/conversations/{conversation_id}',
    tags: ['beta.conversations'],
    summary: 'Delete a conversation.',
    description: 'Delete a conversation given a conversation_id.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      conversation_id: type('string').describe(
        'ID of the conversation from which we are fetching metadata.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConversationsConversationIdHistory = os
  .route({
    method: 'GET',
    path: '/v1/conversations/{conversation_id}/history',
    tags: ['beta.conversations'],
    summary: 'Retrieve all entries in a conversation.',
    description:
      'Given a conversation_id retrieve all the entries belonging to that conversation. The entries are sorted in the order they were appended, those can be messages, connectors or function_call.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      conversation_id: type('string').describe(
        'ID of the conversation from which we are fetching entries.',
      ),
    }),
  )
  .output(ConversationHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConversationsConversationIdMessages = os
  .route({
    method: 'GET',
    path: '/v1/conversations/{conversation_id}/messages',
    tags: ['beta.conversations'],
    summary: 'Retrieve all messages in a conversation.',
    description:
      'Given a conversation_id retrieve all the messages belonging to that conversation. This is similar to retrieving all entries except we filter the messages only.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      conversation_id: type('string').describe(
        'ID of the conversation from which we are fetching messages.',
      ),
    }),
  )
  .output(ConversationMessagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConversationsConversationIdRestart = os
  .route({
    method: 'POST',
    path: '/v1/conversations/{conversation_id}/restart',
    tags: ['beta.conversations'],
    summary: 'Restart a conversation starting from a given entry.',
    description:
      'Given a conversation_id and an id, recreate a conversation from this point and run completion. A new conversation is returned with the new entries returned.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      conversation_id: type('string').describe(
        'ID of the original conversation which is being restarted.',
      ),
    }),
  )
  .output(ConversationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Agents = os
  .route({
    method: 'GET',
    path: '/v1/agents',
    tags: ['beta.agents'],
    summary: 'List agent entities.',
    description:
      'Retrieve a list of agent entities sorted by creation time. Deprecated: some features such as agent sharing are not supported by this endpoint. Use the cursor-paginated `GET /v1/agents/pages` instead.',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('Page number (0-indexed)'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Number of agents per page'),
      'deployment_chat?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'sources?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(RequestSourceSchema).array(),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by agent name'),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Search agents by name or ID'),
      'id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'metadata?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(type(AgentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Agents = os
  .route({
    method: 'POST',
    path: '/v1/agents',
    tags: ['beta.agents'],
    summary: 'Create a agent that can be used within a conversation.',
    description:
      'Create a new agent giving it instructions, tools, description. The agent is then available to be used as a regular assistant in a conversation or as part of an agent pool from which it can be used.',
    successDescription: 'Successful Response',
  })
  .input(CreateAgentRequestSchema)
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsPages = os
  .route({
    method: 'GET',
    path: '/v1/agents/pages',
    tags: ['beta.agents'],
    summary: 'List agent entities, cursor-paginated.',
    description:
      'Retrieve a page of agent entities. Unlike the deprecated `GET /v1/agents`, this endpoint paginates by opaque cursor and honors per-agent sharing, returning only agents the caller is authorized to see.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Number of agents per page'),
      'deployment_chat?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'sources?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(RequestSourceSchema).array(),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by agent name'),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Search agents by name or ID'),
      'id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'metadata?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
        ),
    }),
  )
  .output(AgentListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsAgentId = os
  .route({
    method: 'GET',
    path: '/v1/agents/{agent_id}',
    tags: ['beta.agents'],
    summary: 'Retrieve an agent entity.',
    description:
      'Given an agent, retrieve an agent entity with its attributes. The agent_version parameter can be an integer version number or a string alias.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string'),
      'agent_version?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AgentsAgentId = os
  .route({
    method: 'DELETE',
    path: '/v1/agents/{agent_id}',
    tags: ['beta.agents'],
    summary: 'Delete an agent entity.',
    description: 'Delete an agent entity.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ agent_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AgentsAgentId = os
  .route({
    method: 'PATCH',
    path: '/v1/agents/{agent_id}',
    tags: ['beta.agents'],
    summary: 'Update an agent entity.',
    description: 'Update an agent attributes and create a new version.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string'),
      'instructions?': type('string | null').describe(
        'Instruction prompt the model will follow during the conversation.',
      ),
      'tools?': type(
        type(
          type(
            type(
              type(
                type(
                  type(type(FunctionToolSchema).and({ type: "'function'" })).or(
                    type(WebSearchToolSchema).and({ type: "'web_search'" }),
                  ),
                ).or(type(WebSearchPremiumToolSchema).and({ type: "'web_search_premium'" })),
              ).or(type(CodeInterpreterToolSchema).and({ type: "'code_interpreter'" })),
            ).or(type(ImageGenerationToolSchema).and({ type: "'image_generation'" })),
          ).or(type(DocumentLibraryToolSchema).and({ type: "'document_library'" })),
        ).or(type(CustomConnectorSchema).and({ type: "'connector'" })),
      )
        .array()
        .describe('List of tools which are available to the model during the conversation.'),
      'completion_args?': CompletionArgsSchema,
      'guardrails?': type(type(GuardrailConfigSchema).array()).or('null'),
      'model?': type('string | null'),
      'name?': type('string | null'),
      'description?': type('string | null'),
      'handoffs?': type(type('string[]').and(type('unknown[] >= 1'))).or('null'),
      'deployment_chat?': type('boolean | null'),
      'metadata?': type(MetadataDictSchema).or('null'),
      'version_message?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AgentsAgentIdVersion = os
  .route({
    method: 'PATCH',
    path: '/v1/agents/{agent_id}/version',
    tags: ['beta.agents'],
    summary: 'Update an agent version.',
    description: 'Switch the version of an agent.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string'),
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsAgentIdVersions = os
  .route({
    method: 'GET',
    path: '/v1/agents/{agent_id}/versions',
    tags: ['beta.agents'],
    summary: 'List all versions of an agent.',
    description:
      'Retrieve all versions for a specific agent with full agent context. Supports pagination.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('Page number (0-indexed)'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Number of versions per page'),
    }),
  )
  .output(type(AgentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsAgentIdVersionsVersion = os
  .route({
    method: 'GET',
    path: '/v1/agents/{agent_id}/versions/{version}',
    tags: ['beta.agents'],
    summary: 'Retrieve a specific version of an agent.',
    description: 'Get a specific agent version by version number.',
    successDescription: 'Successful Response',
  })
  .input(type({ agent_id: type('string'), version: type('string') }))
  .output(AgentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AgentsAgentIdAliases = os
  .route({
    method: 'GET',
    path: '/v1/agents/{agent_id}/aliases',
    tags: ['beta.agents'],
    summary: 'List all aliases for an agent.',
    description: 'Retrieve all version aliases for a specific agent.',
    successDescription: 'Successful Response',
  })
  .input(type({ agent_id: type('string') }))
  .output(type(AgentAliasResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AgentsAgentIdAliases = os
  .route({
    method: 'PUT',
    path: '/v1/agents/{agent_id}/aliases',
    tags: ['beta.agents'],
    summary: 'Create or update an agent version alias.',
    description:
      'Create a new alias or update an existing alias to point to a specific version. Aliases are unique per agent and can be reassigned to different versions.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string'),
      alias: type('string')
        .and(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      version: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(AgentAliasResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AgentsAgentIdAliases = os
  .route({
    method: 'DELETE',
    path: '/v1/agents/{agent_id}/aliases',
    tags: ['beta.agents'],
    summary: 'Delete an agent version alias.',
    description: 'Delete an existing alias for an agent.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string'),
      alias: type('string')
        .and(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConversationsStream = os
  .route({
    method: 'POST',
    path: '/v1/conversations#stream',
    tags: ['beta.conversations'],
    summary: 'Create a conversation and append entries to it.',
    description:
      'Create a new conversation, using a base model or an agent and append entries. Completion and tool executions are run and the response is appended to the conversation.Use the returned conversation_id to continue the conversation.',
    successDescription: 'Successful Response',
  })
  .input(ConversationStreamRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConversationsConversationIdStream = os
  .route({
    method: 'POST',
    path: '/v1/conversations/{conversation_id}#stream',
    tags: ['beta.conversations'],
    summary: 'Append new entries to an existing conversation.',
    description:
      'Run completion on the history of the conversation and the user entries. Return the new created entries.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      conversation_id: type('string').describe(
        'ID of the conversation to which we append entries.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConversationsConversationIdRestartStream = os
  .route({
    method: 'POST',
    path: '/v1/conversations/{conversation_id}/restart#stream',
    tags: ['beta.conversations'],
    summary: 'Restart a conversation starting from a given entry.',
    description:
      'Given a conversation_id and an id, recreate a conversation from this point and run completion. A new conversation is returned with the new entries returned.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      conversation_id: type('string').describe(
        'ID of the original conversation which is being restarted.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Files = os
  .route({
    method: 'GET',
    path: '/v1/files',
    tags: ['files'],
    summary: 'List Files',
    description: "Returns a list of files that belong to the user's organization.",
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include_total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sample_type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(SampleTypeSchema).array(),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'source?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(SourceSchema).array(),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'search?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'purpose?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              FilePurposeSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'mimetypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(ListFilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Files = os
  .route({
    method: 'POST',
    path: '/v1/files',
    tags: ['files'],
    summary: 'Upload File',
    description:
      'Upload a file that can be used across various endpoints.\n\nThe size of individual files can be a maximum of 512 MB.\n\nPlease contact us if you need to increase these storage limits.',
  })
  .output(CreateFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileId = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_id}',
    tags: ['files'],
    summary: 'Retrieve File',
    description: 'Returns information about a specific file.',
  })
  .input(type({ file_id: type('string.uuid') }))
  .output(GetFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FilesFileId = os
  .route({
    method: 'DELETE',
    path: '/v1/files/{file_id}',
    tags: ['files'],
    summary: 'Delete File',
    description: 'Delete a file.',
  })
  .input(type({ file_id: type('string.uuid') }))
  .output(DeleteFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileIdContent = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_id}/content',
    tags: ['files'],
    summary: 'Download File',
    description: 'Download a file',
  })
  .input(type({ file_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileIdUrl = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_id}/url',
    tags: ['files'],
    summary: 'Get Signed Url',
    description: 'Get Signed Url',
  })
  .input(
    type({
      file_id: type('string.uuid'),
      'expiry?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
        ),
    }),
  )
  .output(GetSignedUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1FineTuningModelsModelId = os
  .route({
    method: 'PATCH',
    path: '/v1/fine_tuning/models/{model_id}',
    tags: ['models'],
    summary: 'Update Fine Tuned Model',
    description: 'Update a model name or description.',
  })
  .input(
    type({
      model_id: type('string').describe('The ID of the model to update.'),
      'name?': type('string | null'),
      'description?': type('string | null'),
    }),
  )
  .output(
    type(type(CompletionFineTunedModelSchema).and({ model_type: "'completion'" })).or(
      type(ClassifierFineTunedModelSchema).and({ model_type: "'classifier'" }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FineTuningModelsModelIdArchive = os
  .route({
    method: 'POST',
    path: '/v1/fine_tuning/models/{model_id}/archive',
    tags: ['models'],
    summary: 'Archive Fine Tuned Model',
    description: 'Archive a fine-tuned model.',
  })
  .input(type({ model_id: type('string').describe('The ID of the model to archive.') }))
  .output(ArchiveModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FineTuningModelsModelIdArchive = os
  .route({
    method: 'DELETE',
    path: '/v1/fine_tuning/models/{model_id}/archive',
    tags: ['models'],
    summary: 'Unarchive Fine Tuned Model',
    description: 'Un-archive a fine-tuned model.',
  })
  .input(type({ model_id: type('string').describe('The ID of the model to unarchive.') }))
  .output(UnarchiveModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BatchJobs = os
  .route({
    method: 'GET',
    path: '/v1/batch/jobs',
    tags: ['batch'],
    summary: 'Get Batch Jobs',
    description: 'Get a list of batch jobs for your organization and user.',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'model?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'agent_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'metadata?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'created_after?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'created_by_me?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(BatchJobStatusSchema).array(),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'order_by?': type("'created' | '-created'"),
    }),
  )
  .output(ListBatchJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BatchJobs = os
  .route({
    method: 'POST',
    path: '/v1/batch/jobs',
    tags: ['batch'],
    summary: 'Create Batch Job',
    description: 'Create a new batch job, it will be queued for processing.',
  })
  .input(CreateBatchJobRequestSchema)
  .output(BatchJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BatchJobsJobId = os
  .route({
    method: 'GET',
    path: '/v1/batch/jobs/{job_id}',
    tags: ['batch'],
    summary: 'Get Batch Job',
    description:
      'Get a batch job details by its UUID.\n\nArgs:\n    inline: If True, return results inline in the response.',
  })
  .input(
    type({
      job_id: type('string.uuid'),
      'inline?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(BatchJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1BatchJobsJobId = os
  .route({
    method: 'DELETE',
    path: '/v1/batch/jobs/{job_id}',
    tags: ['batch'],
    summary: 'Delete Batch Job',
    description: 'Request the deletion of a batch job.',
  })
  .input(type({ job_id: type('string.uuid') }))
  .output(DeleteBatchJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1BatchJobsJobIdCancel = os
  .route({
    method: 'POST',
    path: '/v1/batch/jobs/{job_id}/cancel',
    tags: ['batch'],
    summary: 'Cancel Batch Job',
    description: 'Request the cancellation of a batch job.',
  })
  .input(type({ job_id: type('string.uuid') }))
  .output(BatchJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChatCompletions = os
  .route({
    method: 'POST',
    path: '/v1/chat/completions',
    tags: ['chat'],
    summary: 'Chat Completion',
    description: 'Chat Completion',
    successDescription: 'Successful Response',
  })
  .input(ChatCompletionRequestSchema)
  .output(ChatCompletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FimCompletions = os
  .route({
    method: 'POST',
    path: '/v1/fim/completions',
    tags: ['fim'],
    summary: 'Fim Completion',
    description: 'FIM completion.',
    successDescription: 'Successful Response',
  })
  .input(FIMCompletionRequestSchema)
  .output(FIMCompletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AgentsCompletions = os
  .route({
    method: 'POST',
    path: '/v1/agents/completions',
    tags: ['agents'],
    summary: 'Agents Completion',
    description: 'Agents Completion',
    successDescription: 'Successful Response',
  })
  .input(AgentsCompletionRequestSchema)
  .output(ChatCompletionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Embeddings = os
  .route({
    method: 'POST',
    path: '/v1/embeddings',
    tags: ['embeddings'],
    summary: 'Embeddings',
    description: 'Embeddings',
    successDescription: 'Successful Response',
  })
  .input(EmbeddingRequestSchema)
  .output(EmbeddingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Moderations = os
  .route({
    method: 'POST',
    path: '/v1/moderations',
    tags: ['classifiers'],
    summary: 'Moderations',
    description: 'Moderations',
    successDescription: 'Successful Response',
  })
  .input(ModerationRequestSchema)
  .output(ModerationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChatModerations = os
  .route({
    method: 'POST',
    path: '/v1/chat/moderations',
    tags: ['classifiers'],
    summary: 'Chat Moderations',
    description: 'Chat Moderations',
    successDescription: 'Successful Response',
  })
  .input(ChatModerationRequestSchema)
  .output(ModerationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Ocr = os
  .route({
    method: 'POST',
    path: '/v1/ocr',
    tags: ['ocr'],
    summary: 'OCR',
    description: 'OCR',
    successDescription: 'Successful Response',
  })
  .input(OCRRequestSchema)
  .output(OCRResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Classifications = os
  .route({
    method: 'POST',
    path: '/v1/classifications',
    tags: ['classifiers'],
    summary: 'Classifications',
    description: 'Classifications',
    successDescription: 'Successful Response',
  })
  .input(ClassificationRequestSchema)
  .output(ClassificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ChatClassifications = os
  .route({
    method: 'POST',
    path: '/v1/chat/classifications',
    tags: ['classifiers'],
    summary: 'Chat Classifications',
    description: 'Chat Classifications',
    successDescription: 'Successful Response',
  })
  .input(ChatClassificationRequestSchema)
  .output(ClassificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AudioTranscriptions = os
  .route({
    method: 'POST',
    path: '/v1/audio/transcriptions',
    tags: ['audio.transcriptions'],
    summary: 'Create Transcription',
    description: 'Create Transcription',
    successDescription: 'Successful Response',
  })
  .output(TranscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AudioTranscriptionsStream = os
  .route({
    method: 'POST',
    path: '/v1/audio/transcriptions#stream',
    tags: ['audio.transcriptions'],
    summary: 'Create Streaming Transcription (SSE)',
    description: 'Create Streaming Transcription (SSE)',
    successDescription: 'Stream of transcription events',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Libraries = os
  .route({
    method: 'GET',
    path: '/v1/libraries',
    tags: ['beta.libraries'],
    summary: 'List all libraries you have access to.',
    description: 'List all libraries that you have created or have been shared with you.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          "Continuation token from a previous response's next_page_token. Preferred over `page`.",
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(
          'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
        ),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Case-insensitive search on the library name.'),
      'filter_owned_by_me?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Deprecated: this parameter will be removed in a future version.'),
        ).or('null'),
      ),
    }),
  )
  .output(ListLibrariesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Libraries = os
  .route({
    method: 'POST',
    path: '/v1/libraries',
    tags: ['beta.libraries'],
    summary: 'Create a new Library.',
    description:
      'Create a new Library, you will be marked as the owner and only you will have the possibility to share it with others. When first created this will only be accessible by you.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreateLibraryRequestSchema)
  .output(LibrarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LibrariesLibraryId = os
  .route({
    method: 'GET',
    path: '/v1/libraries/{library_id}',
    tags: ['beta.libraries'],
    summary: 'Detailed information about a specific Library.',
    description: 'Given a library id, details information about that Library.',
    successDescription: 'Successful Response',
  })
  .input(type({ library_id: type('string.uuid') }))
  .output(LibrarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1LibrariesLibraryId = os
  .route({
    method: 'PUT',
    path: '/v1/libraries/{library_id}',
    tags: ['beta.libraries'],
    summary: 'Update a library.',
    description: 'Given a library id, you can update the name and description.',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      library_id: type('string.uuid'),
      'name?': type('string'),
      'description?': type('string | null'),
    }),
  )
  .output(LibrarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1LibrariesLibraryId = os
  .route({
    method: 'DELETE',
    path: '/v1/libraries/{library_id}',
    tags: ['beta.libraries'],
    summary: "Delete a library and all of it's document.",
    description:
      'Given a library id, deletes it together with all documents that have been uploaded to that library. Warning: the response will change from 200 (returning the deleted library) to 204 No Content in a future version.',
    successDescription: 'Library deleted (deprecated, will be removed in favor of 204).',
  })
  .input(type({ library_id: type('string.uuid') }))
  .output(LibrarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1LibrariesLibraryId = os
  .route({
    method: 'PATCH',
    path: '/v1/libraries/{library_id}',
    tags: ['beta.libraries'],
    summary: 'Update a library.',
    description: 'Given a library id, you can update the name and description.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      library_id: type('string.uuid'),
      'name?': type('string'),
      'description?': type('string | null'),
    }),
  )
  .output(LibrarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LibrariesLibraryIdDocuments = os
  .route({
    method: 'GET',
    path: '/v1/libraries/{library_id}/documents',
    tags: ['beta.libraries.documents'],
    summary: 'List documents in a given library.',
    description: 'Given a library, lists the document that have been uploaded to that library.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      library_id: type('string.uuid'),
      'search?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filters_attributes?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Deprecated: this parameter will be removed in a future version.'),
      'sort_by?': type('string'),
      'sort_order?': type('string'),
    }),
  )
  .output(ListDocumentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LibrariesLibraryIdDocuments = os
  .route({
    method: 'POST',
    path: '/v1/libraries/{library_id}/documents',
    tags: ['beta.libraries.documents'],
    summary: 'Upload a new document.',
    description:
      'Given a library, upload a new document to that library. It is queued for processing, it status will change it has been processed. The processing has to be completed in order be discoverable for the library search',
    successDescription:
      'A document with the same hash was found in this library. Returns the existing document.',
  })
  .input(type({ library_id: type('string.uuid') }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LibrariesLibraryIdDocumentsDocumentId = os
  .route({
    method: 'GET',
    path: '/v1/libraries/{library_id}/documents/{document_id}',
    tags: ['beta.libraries.documents'],
    summary: 'Retrieve the metadata of a specific document.',
    description:
      'Given a library and a document in this library, you can retrieve the metadata of that document.',
    successDescription: 'Successful Response',
  })
  .input(type({ library_id: type('string.uuid'), document_id: type('string.uuid') }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1LibrariesLibraryIdDocumentsDocumentId = os
  .route({
    method: 'PUT',
    path: '/v1/libraries/{library_id}/documents/{document_id}',
    tags: ['beta.libraries.documents'],
    summary: 'Update the metadata of a specific document.',
    description:
      'Given a library and a document in that library, update the name of that document.',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      library_id: type('string.uuid'),
      document_id: type('string.uuid'),
      'name?': type('string'),
      'attributes?': type(
        type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(type(type('boolean').or('string')).or('number.integer')).or('number'),
                  ).or(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).or('string[]'),
              ).or('number.integer[]'),
            ).or('number[]'),
          ).or('boolean[]'),
        }),
      ).or('null'),
      'expires_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('If set, the document will be automatically deleted after this date.'),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1LibrariesLibraryIdDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/v1/libraries/{library_id}/documents/{document_id}',
    tags: ['beta.libraries.documents'],
    summary: 'Delete a document.',
    description:
      'Given a library and a document in that library, delete that document. The document will be deleted from the library and the search index.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ library_id: type('string.uuid'), document_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1LibrariesLibraryIdDocumentsDocumentId = os
  .route({
    method: 'PATCH',
    path: '/v1/libraries/{library_id}/documents/{document_id}',
    tags: ['beta.libraries.documents'],
    summary: 'Update the metadata of a specific document.',
    description:
      'Given a library and a document in that library, update the name and/or attributes of that document.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      library_id: type('string.uuid'),
      document_id: type('string.uuid'),
      'name?': type('string'),
      'attributes?': type(
        type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(type(type('boolean').or('string')).or('number.integer')).or('number'),
                  ).or(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).or('string[]'),
              ).or('number.integer[]'),
            ).or('number[]'),
          ).or('boolean[]'),
        }),
      ).or('null'),
      'expires_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('If set, the document will be automatically deleted after this date.'),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LibrariesLibraryIdDocumentsDocumentIdTextContent = os
  .route({
    method: 'GET',
    path: '/v1/libraries/{library_id}/documents/{document_id}/text_content',
    tags: ['beta.libraries.documents'],
    summary: 'Retrieve the text content of a specific document.',
    description:
      'Given a library and a document in that library, you can retrieve the text content of that document if it exists. For documents like pdf, docx and pptx the text content results from our processing using Mistral OCR.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      library_id: type('string.uuid'),
      document_id: type('string.uuid'),
      'page_start?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'page_end?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(DocumentTextContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LibrariesLibraryIdDocumentsDocumentIdStatus = os
  .route({
    method: 'GET',
    path: '/v1/libraries/{library_id}/documents/{document_id}/status',
    tags: ['beta.libraries.documents'],
    summary: 'Retrieve the processing status of a specific document.',
    description:
      'Given a library and a document in that library, retrieve the processing status of that document.',
    successDescription: 'Successful Response',
  })
  .input(type({ library_id: type('string.uuid'), document_id: type('string.uuid') }))
  .output(ProcessingStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl = os
  .route({
    method: 'GET',
    path: '/v1/libraries/{library_id}/documents/{document_id}/signed-url',
    tags: ['beta.libraries.documents'],
    summary: 'Retrieve the signed URL of a specific document.',
    description:
      'Given a library and a document in that library, retrieve the signed URL of a specific document.The url will expire after 30 minutes and can be accessed by anyone with the link.',
    successDescription: 'Successful Response',
  })
  .input(type({ library_id: type('string.uuid'), document_id: type('string.uuid') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl = os
  .route({
    method: 'GET',
    path: '/v1/libraries/{library_id}/documents/{document_id}/extracted-text-signed-url',
    tags: ['beta.libraries.documents'],
    summary: 'Retrieve the signed URL of text extracted from a given document.',
    description:
      'Given a library and a document in that library, retrieve the signed URL of text extracted. For documents that are sent to the OCR this returns the result of the OCR queries.',
    successDescription: 'Successful Response',
  })
  .input(type({ library_id: type('string.uuid'), document_id: type('string.uuid') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LibrariesLibraryIdDocumentsDocumentIdReprocess = os
  .route({
    method: 'POST',
    path: '/v1/libraries/{library_id}/documents/{document_id}/reprocess',
    tags: ['beta.libraries.documents'],
    summary: 'Reprocess a document.',
    description:
      'Given a library and a document in that library, reprocess that document, it will be billed again.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ library_id: type('string.uuid'), document_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LibrariesLibraryIdShare = os
  .route({
    method: 'GET',
    path: '/v1/libraries/{library_id}/share',
    tags: ['beta.libraries.accesses'],
    summary: 'List all of the access to this library.',
    description: 'Given a library, list all of the Entity that have access and to what level.',
    successDescription: 'Successful Response',
  })
  .input(type({ library_id: type('string.uuid') }))
  .output(ListSharingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1LibrariesLibraryIdShare = os
  .route({
    method: 'PUT',
    path: '/v1/libraries/{library_id}/share',
    tags: ['beta.libraries.accesses'],
    summary: 'Create or update an access level.',
    description:
      'Given a library id, you can create or update the access level of an entity. You have to be owner of the library to share a library. An owner cannot change their own role. A library cannot be shared outside of the organization.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      library_id: type('string.uuid'),
      'org_id?': type('string.uuid | null'),
      level: ShareEnumSchema,
      share_with_uuid: type('string.uuid').describe(
        'The id of the user or workspace to share with',
      ),
      share_with_type: EntityTypeSchema,
    }),
  )
  .output(SharingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1LibrariesLibraryIdShare = os
  .route({
    method: 'DELETE',
    path: '/v1/libraries/{library_id}/share',
    tags: ['beta.libraries.accesses'],
    summary: 'Delete an access level.',
    description:
      'Given a library id, you can delete the access level of an entity. An owner cannot delete their own access. You have to be the owner of the library to delete an access other than yours. Warning: the response will change from 200 (returning the deleted sharing) to 204 No Content in a future version.',
    successDescription: 'Access deleted (deprecated, will be removed in favor of 204).',
  })
  .input(
    type({
      library_id: type('string.uuid'),
      'org_id?': type('string.uuid | null'),
      share_with_uuid: type('string.uuid').describe(
        'The id of the entity to stop sharing with, as returned by the list endpoint',
      ),
      share_with_type: EntityTypeSchema,
    }),
  )
  .output(SharingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityDatasets = os
  .route({
    method: 'GET',
    path: '/v1/observability/datasets',
    tags: ['beta.observability.datasets'],
    summary: 'List existing datasets',
    description: 'List existing datasets',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'q?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityDatasets = os
  .route({
    method: 'POST',
    path: '/v1/observability/datasets',
    tags: ['beta.observability.datasets'],
    summary: 'Create a new empty dataset',
    description: 'Create a new empty dataset',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreateDatasetRequestSchema)
  .output(DatasetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityDatasetsDatasetId = os
  .route({
    method: 'GET',
    path: '/v1/observability/datasets/{dataset_id}',
    tags: ['beta.observability.datasets'],
    summary: 'Get dataset by ID or slug',
    description: 'Get dataset by ID or slug',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
    }),
  )
  .output(DatasetPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ObservabilityDatasetsDatasetId = os
  .route({
    method: 'DELETE',
    path: '/v1/observability/datasets/{dataset_id}',
    tags: ['beta.observability.datasets'],
    summary: 'Delete a dataset',
    description: 'Delete a dataset',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ObservabilityDatasetsDatasetId = os
  .route({
    method: 'PATCH',
    path: '/v1/observability/datasets/{dataset_id}',
    tags: ['beta.observability.datasets'],
    summary: 'Patch dataset',
    description: 'Patch dataset',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      ).or('null'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      ).or('null'),
      'metadata?': type(type({ '[string]': JsonValueSchema })).or('null'),
    }),
  )
  .output(DatasetPreviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityDatasetsDatasetIdRecords = os
  .route({
    method: 'GET',
    path: '/v1/observability/datasets/{dataset_id}/records',
    tags: ['beta.observability.datasets'],
    summary: 'List existing records in the dataset',
    description: 'List existing records in the dataset',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      'split?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Only the records of this split: those whose label at `split_path` equals it, as text.',
        ),
      'split_path?': type('string')
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
        ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(ListDatasetRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityDatasetsDatasetIdRecords = os
  .route({
    method: 'POST',
    path: '/v1/observability/datasets/{dataset_id}/records',
    tags: ['beta.observability.datasets'],
    summary: 'Add a record to the dataset',
    description: 'Add a record to the dataset',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      payload: DatasetRecordPayloadSchema,
      'properties?': type('unknown'),
      'source?': type("'DIRECT_INPUT' | 'TELEMETRY_SPAN'").describe(
        'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
      ),
    }),
  )
  .output(DatasetRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityDatasetsDatasetIdRecordsBulk = os
  .route({
    method: 'POST',
    path: '/v1/observability/datasets/{dataset_id}/records/bulk',
    tags: ['beta.observability.datasets'],
    summary: 'Add several records to the dataset',
    description:
      'Creates 1 to 100 records in one transaction: if one record is invalid, none is created. Records are returned in the request order.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      records: type(type(CreateDatasetRecordsItemSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe('Records to add. They are created together: if one is invalid, none is created.'),
    }),
  )
  .output(CreateDatasetRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityDatasetsDatasetIdImportsFromFile = os
  .route({
    method: 'POST',
    path: '/v1/observability/datasets/{dataset_id}/imports/from-file',
    tags: ['beta.observability.datasets'],
    summary: 'Populate the dataset with records from an uploaded file',
    description: 'Populate the dataset with records from an uploaded file',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      file_id: type('string'),
    }),
  )
  .output(DatasetImportTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityDatasetsDatasetIdImportsFromSpans = os
  .route({
    method: 'POST',
    path: '/v1/observability/datasets/{dataset_id}/imports/from-spans',
    tags: ['beta.observability.datasets'],
    summary: 'Populate the dataset with records mapped from telemetry spans',
    description:
      'Starts an asynchronous import of the requested telemetry spans. References not returned by the tenant-scoped telemetry query are skipped without distinguishing absence from access restrictions.',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      span_references: type(type(TelemetrySpanReferenceSchema).array())
        .and(type('1 <= unknown[] <= 500'))
        .describe(
          'Spans to attempt to import; unavailable references are skipped, and trace and span IDs are attached as record properties automatically.',
        ),
      mapping_contract: SpanDatasetMappingContractSchema,
    }),
  )
  .output(DatasetImportTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityDatasetsDatasetIdImportsFromDataset = os
  .route({
    method: 'POST',
    path: '/v1/observability/datasets/{dataset_id}/imports/from-dataset',
    tags: ['beta.observability.datasets'],
    summary: 'Populate the dataset with records from another dataset',
    description: 'Populate the dataset with records from another dataset',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      dataset_record_ids: type('string.uuid[]').and(type('1 <= unknown[] <= 10000')),
    }),
  )
  .output(DatasetImportTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityDatasetsDatasetIdExportsToJsonl = os
  .route({
    method: 'GET',
    path: '/v1/observability/datasets/{dataset_id}/exports/to-jsonl',
    tags: ['beta.observability.datasets'],
    summary:
      'Export to the Files API and retrieve presigned URL to download the resulting JSONL file',
    description:
      'Export to the Files API and retrieve presigned URL to download the resulting JSONL file',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
    }),
  )
  .output(ExportDatasetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityDatasetsDatasetIdTasksTaskId = os
  .route({
    method: 'GET',
    path: '/v1/observability/datasets/{dataset_id}/tasks/{task_id}',
    tags: ['beta.observability.datasets'],
    summary: 'Get status of a dataset import task',
    description: 'Get status of a dataset import task',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      task_id: type('string.uuid'),
    }),
  )
  .output(DatasetImportTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityDatasetsDatasetIdTasks = os
  .route({
    method: 'GET',
    path: '/v1/observability/datasets/{dataset_id}/tasks',
    tags: ['beta.observability.datasets'],
    summary: 'List import tasks for the given dataset',
    description: 'List import tasks for the given dataset',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      dataset_id: type('string').describe(
        'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(ListDatasetImportTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityDatasetRecordsDatasetRecordId = os
  .route({
    method: 'GET',
    path: '/v1/observability/dataset-records/{dataset_record_id}',
    tags: ['beta.observability.datasets.records'],
    summary: 'Get the content of a given dataset record',
    description: 'Get the content of a given dataset record',
    successDescription: 'Successful Response',
  })
  .input(type({ dataset_record_id: type('string.uuid') }))
  .output(DatasetRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ObservabilityDatasetRecordsDatasetRecordId = os
  .route({
    method: 'DELETE',
    path: '/v1/observability/dataset-records/{dataset_record_id}',
    tags: ['beta.observability.datasets.records'],
    summary: 'Delete a record from a dataset',
    description: 'Delete a record from a dataset',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ dataset_record_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityDatasetRecordsBulkDelete = os
  .route({
    method: 'POST',
    path: '/v1/observability/dataset-records/bulk-delete',
    tags: ['beta.observability.datasets.records'],
    summary: 'Delete multiple records from datasets',
    description: 'Delete multiple records from datasets',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(DeleteDatasetRecordsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObservabilityDatasetRecordsDatasetRecordIdPayload = os
  .route({
    method: 'PUT',
    path: '/v1/observability/dataset-records/{dataset_record_id}/payload',
    tags: ['beta.observability.datasets.records'],
    summary: 'Update a dataset record payload',
    description: 'Update a dataset record payload',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ dataset_record_id: type('string.uuid'), payload: DatasetRecordPayloadSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObservabilityDatasetRecordsDatasetRecordIdProperties = os
  .route({
    method: 'PUT',
    path: '/v1/observability/dataset-records/{dataset_record_id}/properties',
    tags: ['beta.observability.datasets.records'],
    summary: 'Update dataset record properties',
    description: 'Update dataset record properties',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ dataset_record_id: type('string.uuid'), properties: type('unknown') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityPipelines = os
  .route({
    method: 'GET',
    path: '/v1/observability/pipelines',
    tags: ['beta.observability.evaluations'],
    summary: 'List pipelines',
    description: 'List pipelines',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'enabled?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'q?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(PipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityPipelines = os
  .route({
    method: 'POST',
    path: '/v1/observability/pipelines',
    tags: ['beta.observability.evaluations'],
    summary: 'Create a pipeline',
    description: 'Create a pipeline',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreatePipelineRequestSchema)
  .output(PipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityPipelinesPipelineId = os
  .route({
    method: 'GET',
    path: '/v1/observability/pipelines/{pipeline_id}',
    tags: ['beta.observability.evaluations'],
    summary: 'Get a pipeline',
    description: 'Get a pipeline',
    successDescription: 'Successful Response',
  })
  .input(type({ pipeline_id: type('string.uuid') }))
  .output(PipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ObservabilityPipelinesPipelineId = os
  .route({
    method: 'PUT',
    path: '/v1/observability/pipelines/{pipeline_id}',
    tags: ['beta.observability.evaluations'],
    summary: 'Update a pipeline',
    description: 'Update a pipeline',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      pipeline_id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      ).or('null'),
      'selectors?': type(type(PipelineConfigSelectorSchema).array()).and(type('unknown[] >= 1')),
      'definitions?': type(type(LlmJudgeReferenceSchema).array()).and(type('unknown[] >= 1')),
      'enabled?': type('boolean'),
    }),
  )
  .output(PipelineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ObservabilityPipelinesPipelineId = os
  .route({
    method: 'DELETE',
    path: '/v1/observability/pipelines/{pipeline_id}',
    tags: ['beta.observability.evaluations'],
    summary: 'Delete a pipeline',
    description: 'Delete a pipeline',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ pipeline_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityLogsSearch = os
  .route({
    method: 'POST',
    path: '/v1/observability/logs/search',
    tags: ['beta.observability.logs'],
    summary: 'Search logs',
    description: 'Search logs',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'cursor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'search_expression?': type('string | null'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(GetLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityTracesSearch = os
  .route({
    method: 'POST',
    path: '/v1/observability/traces/search',
    tags: ['beta.observability.traces'],
    summary: 'Search traces',
    description: 'Search traces',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'cursor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'search_expression?': type('string | null').describe(
        "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
      ),
    }),
  )
  .output(GetTracesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityTracesAggregate = os
  .route({
    method: 'POST',
    path: '/v1/observability/traces/aggregate',
    tags: ['beta.observability.traces'],
    summary: 'Aggregate traces',
    description: 'Aggregate traces',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      metric: MetricDefinitionSchema,
      'dimensions?': type('string[]'),
      'time_dimension?': type(TimeDimensionSchema).or('null'),
      'search_expression?': type('string | null'),
      'order_by?': type(type(OrderByClauseSchema).array()).or('null'),
      'limit?': type('number.integer >= 1 & number.integer <= 10000'),
    }),
  )
  .output(AggregationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilitySpansSearch = os
  .route({
    method: 'POST',
    path: '/v1/observability/spans/search',
    tags: ['beta.observability.spans'],
    summary: 'Search spans',
    description: 'Search spans',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'cursor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'search_expression?': type('string | null'),
    }),
  )
  .output(GetSpansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilitySpansAggregate = os
  .route({
    method: 'POST',
    path: '/v1/observability/spans/aggregate',
    tags: ['beta.observability.spans'],
    summary: 'Aggregate spans',
    description: 'Aggregate spans',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      metric: MetricDefinitionSchema,
      'dimensions?': type('string[]'),
      'time_dimension?': type(TimeDimensionSchema).or('null'),
      'search_expression?': type('string | null'),
      'order_by?': type(type(OrderByClauseSchema).array()).or('null'),
      'limit?': type('number.integer >= 1 & number.integer <= 10000'),
    }),
  )
  .output(AggregationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilitySpansEvaluationsAggregate = os
  .route({
    method: 'POST',
    path: '/v1/observability/spans/evaluations/aggregate',
    tags: ['beta.observability.spans'],
    summary: 'Aggregate span evaluations',
    description: 'Aggregate span evaluations',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      metric: MetricDefinitionSchema,
      'dimensions?': type('string[]'),
      'time_dimension?': type(TimeDimensionSchema).or('null'),
      'search_expression?': type('string | null'),
      'order_by?': type(type(OrderByClauseSchema).array()).or('null'),
      'limit?': type('number.integer >= 1 & number.integer <= 10000'),
    }),
  )
  .output(AggregationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilitySpansEvaluationsSearch = os
  .route({
    method: 'POST',
    path: '/v1/observability/spans/evaluations/search',
    tags: ['beta.observability.spans'],
    summary: 'Search span evaluations',
    description: 'Search span evaluations',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'cursor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'search_expression?': type('string | null'),
    }),
  )
  .output(GetSpanEvaluationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilitySpansEvaluationsSearchLatest = os
  .route({
    method: 'POST',
    path: '/v1/observability/spans/evaluations/search/latest',
    tags: ['beta.observability.spans'],
    summary: 'Search latest span evaluations',
    description: 'Search latest span evaluations',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'cursor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'search_expression?': type('string | null'),
    }),
  )
  .output(GetSpanEvaluationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityPipelineResultsSearch = os
  .route({
    method: 'POST',
    path: '/v1/observability/pipeline-results/search',
    tags: ['beta.observability.spans'],
    summary: 'Search pipeline results',
    description: 'Search pipeline results',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'cursor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      pipeline_config_slugs: type('string[]').and(type('1 <= unknown[] <= 100')),
      'search_expression?': type('string | null'),
    }),
  )
  .output(GetPipelineResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityPipelinesPipelineIdResultsFields = os
  .route({
    method: 'GET',
    path: '/v1/observability/pipelines/{pipeline_id}/results/fields',
    tags: ['beta.observability.spans'],
    summary: 'Get pipeline result field definitions',
    description: 'Get pipeline result field definitions',
    successDescription: 'Successful Response',
  })
  .input(type({ pipeline_id: type('string.uuid') }))
  .output(GetPipelineResultFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityTracesFields = os
  .route({
    method: 'GET',
    path: '/v1/observability/traces/fields',
    tags: ['beta.observability.traces'],
    summary: 'Get trace field definitions',
    description: 'Get trace field definitions',
    successDescription: 'Successful Response',
  })
  .output(GetTraceFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityTracesTraceId = os
  .route({
    method: 'GET',
    path: '/v1/observability/traces/{trace_id}',
    tags: ['beta.observability.traces'],
    summary: 'Get trace by id',
    description: 'Get trace by id',
    successDescription: 'Successful Response',
  })
  .input(type({ trace_id: type('string') }))
  .output(GetTraceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityTracesTraceIdSpans = os
  .route({
    method: 'GET',
    path: '/v1/observability/traces/{trace_id}/spans',
    tags: ['beta.observability.traces'],
    summary: 'Get trace spans',
    description: 'Get trace spans',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      trace_id: type('string'),
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'cursor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(GetSpansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityLogsFields = os
  .route({
    method: 'GET',
    path: '/v1/observability/logs/fields',
    tags: ['beta.observability.logs'],
    summary: 'Get log field definitions',
    description: 'Get log field definitions',
    successDescription: 'Successful Response',
  })
  .output(GetLogFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilitySpansFields = os
  .route({
    method: 'GET',
    path: '/v1/observability/spans/fields',
    tags: ['beta.observability.spans'],
    summary: 'Get span field definitions',
    description: 'Get span field definitions',
    successDescription: 'Successful Response',
  })
  .output(GetSpanFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilitySpansEvaluationsFields = os
  .route({
    method: 'GET',
    path: '/v1/observability/spans/evaluations/fields',
    tags: ['beta.observability.spans'],
    summary: 'Get span evaluation field definitions',
    description: 'Get span evaluation field definitions',
    successDescription: 'Successful Response',
  })
  .output(GetSpanEvaluationFieldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityTracesFieldsFieldNameOptions = os
  .route({
    method: 'GET',
    path: '/v1/observability/traces/fields/{field_name}/options',
    tags: ['beta.observability.traces'],
    summary: 'Get options for a trace field',
    description: 'Get options for a trace field',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      field_name: type('string'),
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(GetTraceFieldOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityLogsFieldsFieldNameOptions = os
  .route({
    method: 'GET',
    path: '/v1/observability/logs/fields/{field_name}/options',
    tags: ['beta.observability.logs'],
    summary: 'Get options for a log field',
    description: 'Get options for a log field',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      field_name: type('string'),
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(GetLogFieldOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilitySpansFieldsFieldNameOptions = os
  .route({
    method: 'GET',
    path: '/v1/observability/spans/fields/{field_name}/options',
    tags: ['beta.observability.spans'],
    summary: 'Get options for a span field',
    description: 'Get options for a span field',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      field_name: type('string'),
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(GetSpanFieldOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilitySpansEvaluationsFieldsFieldNameOptions = os
  .route({
    method: 'GET',
    path: '/v1/observability/spans/evaluations/fields/{field_name}/options',
    tags: ['beta.observability.spans'],
    summary: 'Get options for a span evaluation field',
    description: 'Get options for a span evaluation field',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      field_name: type('string'),
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(GetSpanEvaluationFieldOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityTracesTraceIdSpansSpanId = os
  .route({
    method: 'GET',
    path: '/v1/observability/traces/{trace_id}/spans/{span_id}',
    tags: ['beta.observability.traces'],
    summary: 'Get span by id',
    description: 'Get span by id',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      trace_id: type('string'),
      span_id: type('string'),
      'from?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'to?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(GetSpanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityProjects = os
  .route({
    method: 'GET',
    path: '/v1/observability/projects',
    tags: ['beta.observability.evaluations.projects'],
    summary: 'List projects',
    description: 'List projects',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'q?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Case-insensitive filter on project name/slug.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(ProjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityProjectsProjectSlug = os
  .route({
    method: 'GET',
    path: '/v1/observability/projects/{project_slug}',
    tags: ['beta.observability.evaluations.projects'],
    summary: 'Get project by slug',
    description: 'Get project by slug',
    successDescription: 'Successful Response',
  })
  .input(type({ project_slug: type('string') }))
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityProjectsProjectSlugEvaluationsV2 = os
  .route({
    method: 'GET',
    path: '/v1/observability/projects/{project_slug}/evaluations_v2',
    tags: ['beta.observability.evaluations'],
    summary: 'List evaluations for a project',
    description: 'List evaluations for a project',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      project_slug: type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(EvaluationsV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityEvaluationsV2EvaluationSlug = os
  .route({
    method: 'GET',
    path: '/v1/observability/evaluations_v2/{evaluation_slug}',
    tags: ['beta.observability.evaluations'],
    summary: 'Get evaluation by slug',
    description: 'Get evaluation by slug',
    successDescription: 'Successful Response',
  })
  .input(type({ evaluation_slug: type('string') }))
  .output(EvaluationV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch = os
  .route({
    method: 'POST',
    path: '/v1/observability/evaluations_v2/{evaluation_slug}/runs/search',
    tags: ['beta.observability.evaluations.runs'],
    summary: 'Search evaluation runs with filters',
    description: 'Search evaluation runs with filters',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      evaluation_slug: type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(ListEvaluationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityEvaluationRunsV2Search = os
  .route({
    method: 'POST',
    path: '/v1/observability/evaluation-runs_v2/search',
    tags: ['beta.observability.evaluations.runs'],
    summary: 'Search evaluation runs across all evaluations',
    description: 'Search evaluation runs across all evaluations',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(SearchAllEvaluationRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityEvaluationRunsV2RunId = os
  .route({
    method: 'GET',
    path: '/v1/observability/evaluation-runs_v2/{run_id}',
    tags: ['beta.observability.evaluations.runs'],
    summary: 'Get a specific evaluation run by ID',
    description: 'Get a specific evaluation run by ID',
    successDescription: 'Successful Response',
  })
  .input(type({ run_id: type('string.uuid') }))
  .output(EvaluationRunV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityEvaluationRunsV2RunIdStatistics = os
  .route({
    method: 'GET',
    path: '/v1/observability/evaluation-runs_v2/{run_id}/statistics',
    tags: ['beta.observability.evaluations.runs'],
    summary: 'Get statistics for a specific evaluation run',
    description: 'Get statistics for a specific evaluation run',
    successDescription: 'Successful Response',
  })
  .input(type({ run_id: type('string.uuid') }))
  .output(RunStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute = os
  .route({
    method: 'POST',
    path: '/v1/observability/evaluation-runs_v2/{run_id}/statistics/compute',
    tags: ['beta.observability.evaluations.runs'],
    summary: 'Compute statistics for a specific evaluation run with optional filters',
    description: 'Compute statistics for a specific evaluation run with optional filters',
    successDescription: 'Successful Response',
  })
  .input(type({ run_id: type('string.uuid') }))
  .output(RunStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId = os
  .route({
    method: 'GET',
    path: '/v1/observability/evaluation-runs_v2/{run_id}/records/{record_id}',
    tags: ['beta.observability.evaluations.records'],
    summary: 'Get a specific record from an evaluation run',
    description: 'Get a specific record from an evaluation run',
    successDescription: 'Successful Response',
  })
  .input(type({ run_id: type('string.uuid'), record_id: type('string.uuid') }))
  .output(EvaluationRunRecordV2ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityEvaluationRunsV2RunIdRecordsSearch = os
  .route({
    method: 'POST',
    path: '/v1/observability/evaluation-runs_v2/{run_id}/records/search',
    tags: ['beta.observability.evaluations.records'],
    summary: 'Search records for an evaluation run with content filters',
    description: 'Search records for an evaluation run with content filters',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      run_id: type('string.uuid'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(ListEvaluationRunRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityOptimizations = os
  .route({
    method: 'GET',
    path: '/v1/observability/optimizations',
    tags: ['beta.observability.evaluations.optimizations'],
    summary: 'List optimizations with optional filters',
    description: 'List optimizations with optional filters',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'project?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by project slug'),
      'evaluation?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by evaluation slug'),
      'status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by lifecycle status'),
      'algorithm?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by algorithm'),
      'tags?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by tags'),
        ).or('null'),
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(ListOptimizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityOptimizationsOptimizationId = os
  .route({
    method: 'GET',
    path: '/v1/observability/optimizations/{optimization_id}',
    tags: ['beta.observability.evaluations.optimizations'],
    summary: 'Get an optimization by id (with its anchored evaluation + project)',
    description: 'Get an optimization by id (with its anchored evaluation + project)',
    successDescription: 'Successful Response',
  })
  .input(type({ optimization_id: type('string.uuid') }))
  .output(OptimizationDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityOptimizationsOptimizationIdTrials = os
  .route({
    method: 'GET',
    path: '/v1/observability/optimizations/{optimization_id}/trials',
    tags: ['beta.observability.evaluations.optimizations'],
    summary: "List an optimization's trials with their observation runs (paginated)",
    description: "List an optimization's trials with their observation runs (paginated)",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      optimization_id: type('string.uuid'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(ListOptimizationTrialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityScorers = os
  .route({
    method: 'GET',
    path: '/v1/observability/scorers',
    tags: ['beta.observability.evaluations.scorers'],
    summary: 'List scorers',
    description: 'List scorers',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'created_by_me?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only return scorers created by the current user'),
      'ootb?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Only return out-of-the-box scorers'),
      'q?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Case-insensitive filter on scorer slug, name, or description'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(ListScorersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ObservabilityScorers = os
  .route({
    method: 'POST',
    path: '/v1/observability/scorers',
    tags: ['beta.observability.evaluations.scorers'],
    summary: 'Create a scorer',
    description: 'Create a scorer',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreateScorerRequestSchema)
  .output(ScorerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ObservabilityScorersScorerSlug = os
  .route({
    method: 'GET',
    path: '/v1/observability/scorers/{scorer_slug}',
    tags: ['beta.observability.evaluations.scorers'],
    summary: 'Get a scorer by slug',
    description: 'Get a scorer by slug',
    successDescription: 'Successful Response',
  })
  .input(type({ scorer_slug: type('string') }))
  .output(ScorerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ObservabilityScorersScorerSlug = os
  .route({
    method: 'PATCH',
    path: '/v1/observability/scorers/{scorer_slug}',
    tags: ['beta.observability.evaluations.scorers'],
    summary: 'Edit a scorer',
    description: 'Edit a scorer',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      scorer_slug: type('string'),
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      ).or('null'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      ).or('null'),
      'config?': type(LlmJudgeConfigSchema).or('null'),
    }),
  )
  .output(ScorerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Connectors = os
  .route({
    method: 'GET',
    path: '/v1/connectors',
    tags: ['beta.connectors'],
    summary: 'List all connectors.',
    description: 'List all your custom connectors with keyset pagination and filters.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'query_filters?': ConnectorsQueryFiltersSchema,
      'cursor?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    }),
  )
  .output(PaginatedConnectorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Connectors = os
  .route({
    method: 'POST',
    path: '/v1/connectors',
    tags: ['beta.connectors'],
    summary: 'Create a new connector.',
    description:
      'Create a new MCP or HTTP connector. You can customize its visibility, URL, and auth type.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(
    type(type(CreateConnectorRequestSchema).and({ protocol: "'mcp'" })).or(
      type(CreateHTTPConnectorRequestSchema).and({ protocol: "'http'" }),
    ),
  )
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorsConnectorIdOrNameAuthUrl = os
  .route({
    method: 'GET',
    path: '/v1/connectors/{connector_id_or_name}/auth_url',
    tags: ['beta.connectors'],
    summary: 'Get the auth URL for a connector.',
    description:
      'Get the OAuth2 authorization URL for a connector to initiate user authentication.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id_or_name: type('string.uuid | string'),
      'app_return_url?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'method_type?': AuthenticationTypeSchema.describe(
        "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
      ),
      'credentials_name?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').and(/^[a-zA-Z0-9_-]{1,64}$/),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'credentials_title?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'github_installation_link?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
        ),
    }),
  )
  .output(AuthUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConnectorsConnectorIdShare = os
  .route({
    method: 'PUT',
    path: '/v1/connectors/{connector_id}/share',
    tags: ['beta.connectors'],
    summary: 'Share a private connector to the current workspace.',
    description:
      "Transfers ownership of a private user-owned connector to the current workspace, making it available to all workspace members. The creator can later revert this via the unshare endpoint. Any authentication flows that rely on the original owner's identity (e.g. OAuth on-behalf-of) will be affected and must be reconfigured after sharing. Only the connector's creator can call this endpoint. Requires the ShareConnectorToWorkspace workspace permission.",
    successDescription: 'Successful Response',
  })
  .input(type({ connector_id: type('string.uuid') }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectorsConnectorIdShare = os
  .route({
    method: 'DELETE',
    path: '/v1/connectors/{connector_id}/share',
    tags: ['beta.connectors'],
    summary: 'Unshare a connector from the current workspace.',
    description:
      "Reverts a workspace-shared connector back to a private, creator-owned connector. Workspace-scoped connections and other members' connections are removed; the creator's own connection is preserved. Only the connector's creator can call this endpoint. Requires the ShareConnectorToWorkspace workspace permission.",
    successDescription: 'Successful Response',
  })
  .input(type({ connector_id: type('string.uuid') }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ConnectorsConnectorIdOrganizationShare = os
  .route({
    method: 'PUT',
    path: '/v1/connectors/{connector_id}/organization/share',
    tags: ['beta.connectors'],
    summary: 'Share a connector to the current organization.',
    description:
      "Transfers ownership of a private user-owned connector to the current organization, making it available to all organization members. The creator can later revert this via the unshare endpoint. Any authentication flows that rely on the original owner's identity (e.g. OAuth on-behalf-of) will be affected and must be reconfigured after sharing. Requires the ShareConnectorToOrg organization permission.",
    successDescription: 'Successful Response',
  })
  .input(type({ connector_id: type('string.uuid') }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectorsConnectorIdOrganizationShare = os
  .route({
    method: 'DELETE',
    path: '/v1/connectors/{connector_id}/organization/share',
    tags: ['beta.connectors'],
    summary: 'Unshare a connector from the current organization.',
    description:
      "Reverts an organization-shared connector back to a private, creator-owned connector. Organization-scoped connections and other members' connections are removed; the creator's own connection is preserved. Requires the ShareConnectorToOrg organization permission.",
    successDescription: 'Successful Response',
  })
  .input(type({ connector_id: type('string.uuid') }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorsConnectorIdConsumerScopeActivate = os
  .route({
    method: 'POST',
    path: '/v1/connectors/{connector_id}/{consumer_scope}/activate',
    tags: ['beta.connectors'],
    summary: 'Activate a connector for the given consumer (organization, workspace, user).',
    description: 'Enable a connector for the consumer.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id: type('string.uuid'),
      consumer_scope: type("'user' | 'workspace' | 'organization'"),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorsConnectorIdConsumerScopeDeactivate = os
  .route({
    method: 'POST',
    path: '/v1/connectors/{connector_id}/{consumer_scope}/deactivate',
    tags: ['beta.connectors'],
    summary:
      'Deactivate a connector for the current consumer (at organization, workspace or user level).',
    description: 'Disable a connector for the calling consumer only.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id: type('string.uuid'),
      consumer_scope: type("'user' | 'workspace' | 'organization'"),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorsConnectorIdOrNameToolsToolNameCall = os
  .route({
    method: 'POST',
    path: '/v1/connectors/{connector_id_or_name}/tools/{tool_name}/call',
    tags: ['beta.connectors'],
    summary: 'Call Connector Tool',
    description: 'Call a tool on an MCP connector.',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      tool_name: type('string'),
      connector_id_or_name: type('string.uuid | string'),
      'credentials_name?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').and(/^[a-zA-Z0-9_-]{1,64}$/),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'arguments?': type('unknown'),
    }),
  )
  .output(ConnectorToolCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorsConnectorIdOrNameTools = os
  .route({
    method: 'GET',
    path: '/v1/connectors/{connector_id_or_name}/tools',
    tags: ['beta.connectors'],
    summary: 'List tools for a connector.',
    description: 'List all tools available for an MCP connector.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id_or_name: type('string.uuid | string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
        ),
      'credentials_name?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').and(/^[a-zA-Z0-9_-]{1,64}$/),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(type(type(MCPToolSchema).array()).or('unknown[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorsConnectorIdOrNameAuthenticationMethods = os
  .route({
    method: 'GET',
    path: '/v1/connectors/{connector_id_or_name}/authentication_methods',
    tags: ['beta.connectors'],
    summary: 'Get authentication methods for a connector.',
    description:
      'Get the authentication schema for a connector. Returns the list of supported authentication methods and their required headers.',
    successDescription: 'Successful Response',
  })
  .input(type({ connector_id_or_name: type('string.uuid | string') }))
  .output(type(PublicAuthenticationMethodSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorsConnectorIdOrNameOrganizationCredentials = os
  .route({
    method: 'GET',
    path: '/v1/connectors/{connector_id_or_name}/organization/credentials',
    tags: ['beta.connectors'],
    summary: 'List organization credentials for a connector.',
    description: 'List all credentials configured at the organization level for a given connector.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id_or_name: type('string.uuid | string'),
      'auth_type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              AuthenticationTypeSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'fetch_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorsConnectorIdOrNameWorkspaceCredentials = os
  .route({
    method: 'GET',
    path: '/v1/connectors/{connector_id_or_name}/workspace/credentials',
    tags: ['beta.connectors'],
    summary: 'List workspace credentials for a connector.',
    description: 'List all credentials configured at the workspace level for a given connector.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id_or_name: type('string.uuid | string'),
      'auth_type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              AuthenticationTypeSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'fetch_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorsConnectorIdOrNameUserCredentials = os
  .route({
    method: 'GET',
    path: '/v1/connectors/{connector_id_or_name}/user/credentials',
    tags: ['beta.connectors'],
    summary: 'List user credentials for a connector.',
    description: 'List all credentials configured at the user level for a given connector.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id_or_name: type('string.uuid | string'),
      'auth_type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              AuthenticationTypeSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'fetch_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CredentialsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectorsConnectorIdOrNameUserCredentials = os
  .route({
    method: 'DELETE',
    path: '/v1/connectors/{connector_id_or_name}/user/credentials',
    tags: ['beta.connectors'],
    summary: 'Delete all user credentials for a connector.',
    description: 'Delete all credentials configured at the user level for a given connector.',
    successDescription: 'Successful Response',
  })
  .input(type({ connector_id_or_name: type('string.uuid | string') }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ConnectorsConnectorIdOrNameConsumerScopeCredentials = os
  .route({
    method: 'POST',
    path: '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials',
    tags: ['beta.connectors'],
    summary: 'Create consumer credentials for a connector.',
    description:
      'Create consumer credentials for a given connector and consumer scope (workspace, user)',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id_or_name: type('string.uuid | string'),
      consumer_scope: type("'user' | 'workspace'"),
      name: type('string').describe(
        'Name of the credentials. Use this name to access or modify your credentials.',
      ),
      'title?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Human-readable title for the credentials.'),
      'is_default?': type('boolean | null').describe(
        'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
      ),
      'credentials?': type(ConnectionCredentialsInputSchema)
        .or('null')
        .describe(
          'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
        ),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials = os
  .route({
    method: 'PATCH',
    path: '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials',
    tags: ['beta.connectors'],
    summary: 'Create or update consumer credentials for a connector.',
    description: 'Create or update consumer credentials for a given connector.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id_or_name: type('string.uuid | string'),
      consumer_scope: type("'user' | 'workspace' | 'organization'"),
      name: type('string').describe(
        'Name of the credentials. Use this name to access or modify your credentials.',
      ),
      'title?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Human-readable title for the credentials.'),
      'is_default?': type('boolean | null').describe(
        'Controls whether this credential is the default for its auth method. On creation: if no credential exists yet for this auth method, the credential is automatically set as default when is_default is true or omitted; setting is_default to false is rejected because a default must exist. If other credentials already exist, setting is_default to true promotes this credential (demoting the previous default); false or omitted creates it as non-default. On update: true promotes this credential, false is rejected if it is currently the default (promote another credential first), omitted leaves the default status unchanged.',
      ),
      'credentials?': type(ConnectionCredentialsInputSchema)
        .or('null')
        .describe(
          'The credential data (headers, query_params, bearer_token, or OAuth2 client credentials).',
        ),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName = os
  .route({
    method: 'DELETE',
    path: '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials/{credentials_name}',
    tags: ['beta.connectors'],
    summary: 'Delete credentials for a consumer.',
    description: 'Delete connector credentials for a given consumer.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      credentials_name: type('string').and(/^[a-zA-Z0-9_-]{1,64}$/),
      connector_id_or_name: type('string.uuid | string'),
      consumer_scope: type("'user' | 'workspace' | 'organization'"),
    }),
  )
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ConnectorsConnectorIdOrNameIdOrName = os
  .route({
    method: 'GET',
    path: '/v1/connectors/{connector_id_or_name}#idOrName',
    tags: ['beta.connectors'],
    summary: 'Get a connector.',
    description: 'Get a connector by its ID or name.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      connector_id_or_name: type('string.uuid | string'),
      'fetch_user_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Fetch the user-level data associated with the connector (e.g. connection credentials).',
        ),
    }),
  )
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ConnectorsConnectorIdId = os
  .route({
    method: 'DELETE',
    path: '/v1/connectors/{connector_id}#id',
    tags: ['beta.connectors'],
    summary: 'Delete a connector.',
    description: 'Delete a connector by its ID.',
    successDescription: 'Successful Response',
  })
  .input(type({ connector_id: type('string.uuid') }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1ConnectorsConnectorIdId = os
  .route({
    method: 'PATCH',
    path: '/v1/connectors/{connector_id}#id',
    tags: ['beta.connectors'],
    summary: 'Update a connector.',
    description: 'Update a connector by its ID.',
    successDescription: 'Successful Response',
  })
  .input(type({ connector_id: type('string.uuid') }))
  .output(ConnectorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudioVoices = os
  .route({
    method: 'GET',
    path: '/v1/audio/voices',
    tags: ['audio.voices'],
    summary: 'List all voices',
    description:
      'Offset pagination will not be supported anymore. Use GET /v2/audio/voices instead.',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of voices to return'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('Offset for pagination'),
      'type?': type("'all' | 'custom' | 'preset'").describe(
        'Filter the voices between customs and presets',
      ),
    }),
  )
  .output(VoiceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AudioVoices = os
  .route({
    method: 'POST',
    path: '/v1/audio/voices',
    tags: ['audio.voices'],
    summary: 'Create a new voice',
    description: 'Create a new voice with a base64-encoded audio sample',
    successDescription: 'Successful Response',
  })
  .input(VoiceCreateRequestSchema)
  .output(VoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudioVoicesVoiceId = os
  .route({
    method: 'GET',
    path: '/v1/audio/voices/{voice_id}',
    tags: ['audio.voices'],
    summary: 'Get voice details',
    description: 'Get voice details (excluding sample)',
    successDescription: 'Successful Response',
  })
  .input(type({ voice_id: type('string') }))
  .output(VoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AudioVoicesVoiceId = os
  .route({
    method: 'DELETE',
    path: '/v1/audio/voices/{voice_id}',
    tags: ['audio.voices'],
    summary: 'Delete a custom voice',
    description: 'Delete a custom voice',
    successDescription: 'Successful Response',
  })
  .input(type({ voice_id: type('string.uuid') }))
  .output(VoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AudioVoicesVoiceId = os
  .route({
    method: 'PATCH',
    path: '/v1/audio/voices/{voice_id}',
    tags: ['audio.voices'],
    summary: 'Update voice metadata',
    description: 'Update voice metadata (name, gender, languages, age, tags, retention notice).',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      voice_id: type('string.uuid'),
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      ).or('null'),
      'languages?': type(type('string[]').and(type('unknown[] <= 16'))).or('null'),
      'gender?': type(VoiceGenderSchema).or('null'),
      'age?': type('number.integer >= 0 & number.integer <= 120 | null'),
      'tags?': type(
        type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
          ).array(),
        ).and(type('unknown[] <= 16')),
      ).or('null'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      'retention_notice?': type('number.integer >= 1 & number.integer <= 365 | null'),
    }),
  )
  .output(VoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudioVoicesVoiceIdSample = os
  .route({
    method: 'GET',
    path: '/v1/audio/voices/{voice_id}/sample',
    tags: ['audio.voices'],
    summary: 'Get voice sample audio',
    description: 'Get the audio sample for a voice',
    successDescription: 'Successful Response',
  })
  .input(type({ voice_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AudioSessions = os
  .route({
    method: 'POST',
    path: '/v1/audio/sessions',
    tags: ['audio.sessions'],
    summary: 'Create an agent session',
    description: 'Create a real-time audio agent session.',
    successDescription: 'Successful Response',
  })
  .input(AudioSessionCreateRequestSchema)
  .output(AudioSessionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudioSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/v1/audio/sessions/{session_id}',
    tags: ['audio.sessions'],
    summary: 'Get session status',
    description: 'Retrieve an audio agent session with the transcript of its conversation.',
    successDescription: 'Successful Response',
  })
  .input(type({ session_id: type('string.uuid') }))
  .output(AudioSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AudioSessionsSessionId = os
  .route({
    method: 'DELETE',
    path: '/v1/audio/sessions/{session_id}',
    tags: ['audio.sessions'],
    summary: 'Stop an agent session',
    description: 'Stop an audio agent session and release its resources.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ session_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AudioSessionsSessionId = os
  .route({
    method: 'PATCH',
    path: '/v1/audio/sessions/{session_id}',
    tags: ['audio.sessions'],
    summary: 'Update a live agent session',
    description:
      "Update the instructions, tools or turn handling of a live session.\n\nThe agent applies the update at its next turn boundary, so it is not yet\napplied when this returns.\nThe agent's `session_updated` and `session_update_failed` webhooks report\nthe outcome to your server.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      session_id: type('string.uuid'),
      'instructions?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 32000 || ctx.mustBe('at most 32000 characters'),
        ),
      ).or('null'),
      'tools?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(VoiceAgentWebSearchToolSchema).and({ type: "'web_search'" })).or(
                      type(VoiceAgentDocumentLibraryToolSchema).and({ type: "'document_library'" }),
                    ),
                  ).or(type(VoiceAgentCustomConnectorSchema).and({ type: "'connector'" })),
                ).or(type(VoiceAgentFunctionToolRequestSchema).and({ type: "'function'" })),
              ).or(type(TransferCallToolSchema).and({ type: "'transfer_call'" })),
            ).or(type(HangUpToolSchema).and({ type: "'hang_up'" })),
          ).array(),
        ).and(type('unknown[] <= 32')),
      ).or('null'),
      'turn?': type(AudioSessionTurnUpdateSchema).or('null'),
    }),
  )
  .output(AudioSessionUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudioAgents = os
  .route({
    method: 'GET',
    path: '/v1/audio/agents',
    tags: ['audio.agents'],
    summary: 'List audio agents',
    description: 'List audio agents',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of agents to return'),
      'page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor returned as next_page_token by the previous page'),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Substring match on the agent name'),
    }),
  )
  .output(AudioAgentListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AudioAgents = os
  .route({
    method: 'POST',
    path: '/v1/audio/agents',
    tags: ['audio.agents'],
    summary: 'Create an audio agent',
    description: 'Create an audio agent',
    successDescription: 'Successful Response',
  })
  .input(AudioAgentCreateRequestSchema)
  .output(AudioAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudioAgentsAgentId = os
  .route({
    method: 'GET',
    path: '/v1/audio/agents/{agent_id}',
    tags: ['audio.agents'],
    summary: 'Get an audio agent',
    description: 'Get an audio agent',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string.uuid'),
      'version?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Version to return. Defaults to the latest version.'),
        ).or('null'),
      ),
    }),
  )
  .output(AudioAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AudioAgentsAgentId = os
  .route({
    method: 'PUT',
    path: '/v1/audio/agents/{agent_id}',
    tags: ['audio.agents'],
    summary: 'Update an audio agent',
    description: 'Update an audio agent',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      configuration: AudioAgentConfigurationRequestSchema,
    }),
  )
  .output(AudioAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AudioAgentsAgentId = os
  .route({
    method: 'DELETE',
    path: '/v1/audio/agents/{agent_id}',
    tags: ['audio.agents'],
    summary: 'Delete an audio agent',
    description: 'Delete an audio agent',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ agent_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudioAgentsAgentIdVersions = os
  .route({
    method: 'GET',
    path: '/v1/audio/agents/{agent_id}/versions',
    tags: ['audio.agents'],
    summary: 'List audio agent versions',
    description: 'List audio agent versions',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string.uuid'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of versions to return'),
      'page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor returned as next_page_token by the previous page'),
    }),
  )
  .output(AudioAgentListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AudioAgentsAgentIdSessions = os
  .route({
    method: 'GET',
    path: '/v1/audio/agents/{agent_id}/sessions',
    tags: ['audio.agents'],
    summary: 'List audio agent sessions',
    description: 'List audio agent sessions',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      agent_id: type('string.uuid'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of sessions to return'),
      'page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor returned as next_page_token by the previous page'),
    }),
  )
  .output(AudioAgentSessionListPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}',
    tags: ['workflows.executions'],
    summary: 'Get Workflow Execution',
    description: 'Get Workflow Execution',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      execution_id: type('string'),
      'include_search_keys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Include the execution's search keys (metadata) in the response."),
    }),
  )
  .output(WorkflowExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionIdHistory = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}/history',
    tags: ['workflows.executions'],
    summary: 'Get Workflow Execution History',
    description: 'Get Workflow Execution History',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      execution_id: type('string'),
      'decode_payloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsExecutionsExecutionIdSignals = os
  .route({
    method: 'POST',
    path: '/v1/workflows/executions/{execution_id}/signals',
    tags: ['workflows.executions'],
    summary: 'Signal Workflow Execution',
    description: 'Signal Workflow Execution',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      execution_id: type('string'),
      name: type('string').describe('The name of the signal to send'),
      'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
        .or('null')
        .describe('Input data for the signal, matching its schema'),
      'call_context?': type(
        type({
          '[string]': type(
            type('boolean').or(
              'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
            ),
          ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
        }).narrow((data) =>
          Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
        ),
      )
        .or('null')
        .describe(
          'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        ),
    }),
  )
  .output(SignalWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsExecutionsExecutionIdQueries = os
  .route({
    method: 'POST',
    path: '/v1/workflows/executions/{execution_id}/queries',
    tags: ['workflows.executions'],
    summary: 'Query Workflow Execution',
    description: 'Query Workflow Execution',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      execution_id: type('string'),
      name: type('string').describe('The name of the query to request'),
      'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
        .or('null')
        .describe('Input data for the query, matching its schema'),
    }),
  )
  .output(QueryWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsExecutionsExecutionIdTerminate = os
  .route({
    method: 'POST',
    path: '/v1/workflows/executions/{execution_id}/terminate',
    tags: ['workflows.executions'],
    summary: 'Terminate Workflow Execution',
    description: 'Terminate Workflow Execution',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ execution_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsExecutionsTerminate = os
  .route({
    method: 'POST',
    path: '/v1/workflows/executions/terminate',
    tags: ['workflows.executions'],
    summary: 'Batch Terminate Workflow Executions',
    description: 'Batch Terminate Workflow Executions',
    successDescription: 'Successful Response',
  })
  .input(BatchExecutionBodySchema)
  .output(BatchExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsExecutionsExecutionIdCancel = os
  .route({
    method: 'POST',
    path: '/v1/workflows/executions/{execution_id}/cancel',
    tags: ['workflows.executions'],
    summary: 'Cancel Workflow Execution',
    description: 'Cancel Workflow Execution',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ execution_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsExecutionsCancel = os
  .route({
    method: 'POST',
    path: '/v1/workflows/executions/cancel',
    tags: ['workflows.executions'],
    summary: 'Batch Cancel Workflow Executions',
    description: 'Batch Cancel Workflow Executions',
    successDescription: 'Successful Response',
  })
  .input(BatchExecutionBodySchema)
  .output(BatchExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsExecutionsExecutionIdReset = os
  .route({
    method: 'POST',
    path: '/v1/workflows/executions/{execution_id}/reset',
    tags: ['workflows.executions'],
    summary: 'Reset Workflow',
    description: 'Reset Workflow',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      execution_id: type('string'),
      event_id: type('number.integer').describe('The event ID to reset the workflow execution to'),
      'reason?': type('string | null').describe('Reason for resetting the workflow execution'),
      'exclude_signals?': type('boolean').describe(
        'Whether to exclude signals that happened after the reset point',
      ),
      'exclude_updates?': type('boolean').describe(
        'Whether to exclude updates that happened after the reset point',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsExecutionsExecutionIdUpdates = os
  .route({
    method: 'POST',
    path: '/v1/workflows/executions/{execution_id}/updates',
    tags: ['workflows.executions'],
    summary: 'Update Workflow Execution',
    description: 'Update Workflow Execution',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      execution_id: type('string'),
      name: type('string').describe('The name of the update to request'),
      'input?': type(type(NetworkEncodedInputSchema).or('unknown'))
        .or('null')
        .describe('Input data for the update, matching its schema'),
      'call_context?': type(
        type({
          '[string]': type(
            type('boolean').or(
              'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
            ),
          ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
        }).narrow((data) =>
          Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
        ),
      )
        .or('null')
        .describe(
          'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        ),
    }),
  )
  .output(UpdateWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionIdTraceInfo = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}/trace/info',
    tags: ['workflows.executions'],
    summary: 'Get Workflow Execution Trace Info',
    description: 'Get Workflow Execution Trace Info',
    successDescription: 'Successful Response',
  })
  .input(type({ execution_id: type('string') }))
  .output(ExecutionTraceInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionIdTraceOtel = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}/trace/otel',
    tags: ['workflows.executions'],
    summary: 'Get Workflow Execution Trace Otel',
    description: 'Get Workflow Execution Trace Otel',
    successDescription: 'Successful Response',
  })
  .input(type({ execution_id: type('string') }))
  .output(WorkflowExecutionTraceOTelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionIdTraceSummary = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}/trace/summary',
    tags: ['workflows.executions'],
    summary: 'Get Workflow Execution Trace Summary',
    description: 'Get Workflow Execution Trace Summary',
    successDescription: 'Successful Response',
  })
  .input(type({ execution_id: type('string') }))
  .output(WorkflowExecutionTraceSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionIdTraceEvents = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}/trace/events',
    tags: ['workflows.executions'],
    summary: 'Get Workflow Execution Trace Events',
    description: 'Get Workflow Execution Trace Events',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      execution_id: type('string'),
      'merge_same_id_events?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'include_internal_events?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(WorkflowExecutionTraceEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionIdStream = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}/stream',
    tags: ['workflows.executions'],
    summary: 'Stream',
    description: 'Stream',
    successDescription: 'Stream of Server-Sent Events (SSE)',
  })
  .input(
    type({
      execution_id: type('string'),
      'event_source?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              EventSourceSchema,
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'last_event_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionIdLogs = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}/logs',
    tags: ['workflows.executions'],
    summary: 'Get Workflow Execution Logs',
    description:
      'Retrieve logs for a workflow execution.\n\nUse `after`/`before`/`order` on the first request to set the time range and sort order; for\nthe next pages pass the `cursor` from the previous response (it remembers the range and order).',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      execution_id: type('string'),
      'run_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by workflow run ID'),
      'activity_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').and(/^\d+$/),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by activity ID'),
      'after?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Only return logs at or after this timestamp'),
      'before?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Only return logs before this timestamp'),
      'order?': type("'asc' | 'desc'").describe(
        "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
      ),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of logs to return'),
    }),
  )
  .output(ExecutionLogSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsExecutionsExecutionIdLogsStream = os
  .route({
    method: 'GET',
    path: '/v1/workflows/executions/{execution_id}/logs/stream',
    tags: ['workflows.executions'],
    summary: 'Stream Workflow Execution Logs',
    description:
      'Stream logs for a workflow execution via SSE.\n\nResume cursor comes from the `Last-Event-ID` header or `last_event_id` query param (header wins)\nand takes precedence over `after`; omit all to tail from the execution start.',
    successDescription:
      'Stream of Server-Sent Events (SSE): `log` events carry an ExecutionLogRecord; `error` events carry a StreamError payload.',
  })
  .input(
    type({
      execution_id: type('string'),
      'run_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by workflow run ID'),
      'activity_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').and(/^\d+$/),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by activity ID'),
      'after?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
        ),
      'last_event_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Resume from this cursor (a prior response's SSE id)"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsWorkflowNameMetrics = os
  .route({
    method: 'GET',
    path: '/v1/workflows/{workflow_name}/metrics',
    tags: ['workflows.metrics'],
    summary: 'Get Workflow Metrics',
    description:
      'Get comprehensive metrics for a specific workflow.\n\nArgs:\n    workflow_name: The name of the workflow type to get metrics for\n    start_time: Optional start time filter (ISO 8601 format)\n    end_time: Optional end time filter (ISO 8601 format)\n\nReturns:\n    WorkflowMetrics: Dictionary containing metrics:\n        - execution_count: Total number of executions\n        - success_count: Number of successful executions\n        - error_count: Number of failed/terminated executions\n        - average_latency_ms: Average execution duration in milliseconds\n        - retry_rate: Deprecated, always -1. Never measured retries; use error_count instead\n        - latency_over_time: Time-series data of execution durations\n\nExample:\n    GET /v1/workflows/MyWorkflow/metrics\n    GET /v1/workflows/MyWorkflow/metrics?start_time=2025-01-01T00:00:00Z\n    GET /v1/workflows/MyWorkflow/metrics?start_time=2025-01-01T00:00:00Z&end_time=2025-12-31T23:59:59Z',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      workflow_name: type('string'),
      'start_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter workflows started after this time (ISO 8601)'),
      'end_time?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter workflows started before this time (ISO 8601)'),
    }),
  )
  .output(WorkflowMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsRuns = os
  .route({
    method: 'GET',
    path: '/v1/workflows/runs',
    tags: ['workflows.runs'],
    summary: 'List Runs',
    description: 'List Runs',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'workflow_identifier?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by workflow name or id'),
      'root_execution_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
        ),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Search by workflow name, display name, or ID'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                WorkflowExecutionStatusSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(WorkflowExecutionStatusSchema).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by workflow status'),
        ).or('null'),
      ),
      'deployment_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by deployment name'),
      'sort_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'start_time' | 'end_time'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Field to sort by'),
      'order?': type("'asc' | 'desc'").describe('Sort direction'),
      'start_time_after?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Include runs with start_time >= value'),
      'start_time_before?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Include runs with start_time &lt;= value'),
      'end_time_after?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
        ),
      'end_time_before?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
        ),
      'user_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Filter by user id. Use 'current' to filter by the authenticated user"),
      'workflow_tags?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type('string[]').and(type('unknown[] <= 20')),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter to runs of workflows tagged with all listed tags (AND).'),
        ).or('null'),
      ),
      'exclude_workflow_tags?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type('string[]').and(type('unknown[] <= 20')),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Exclude runs of workflows tagged with any of the listed tags.'),
        ).or('null'),
      ),
      'include_internal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include runs of internal/technical workflows (e.g. parallel-execution)'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Number of items per page'),
      'next_page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Token for the next page of results'),
      'search_key?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type(type('string').and(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/)).array(),
                  ).and(type('unknown[] <= 3')),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
            ),
        ).or('null'),
      ),
    }),
  )
  .output(WorkflowExecutionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsRunsRunId = os
  .route({
    method: 'GET',
    path: '/v1/workflows/runs/{run_id}',
    tags: ['workflows.runs'],
    summary: 'Get Run',
    description: 'Get Run',
    successDescription: 'Successful Response',
  })
  .input(type({ run_id: type('string.uuid') }))
  .output(WorkflowExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsRunsRunIdHistory = os
  .route({
    method: 'GET',
    path: '/v1/workflows/runs/{run_id}/history',
    tags: ['workflows.runs'],
    summary: 'Get Run History',
    description: 'Get Run History',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      run_id: type('string.uuid'),
      'decode_payloads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsSchedules = os
  .route({
    method: 'GET',
    path: '/v1/workflows/schedules',
    tags: ['workflows.schedules'],
    summary: 'Get Schedules',
    description: 'Get Schedules',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'workflow_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by exact workflow name'),
      'user_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Filter by user ID. Pass 'current' to resolve to the authenticated user's ID."),
      'status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'active' | 'paused'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Filter by schedule status: 'active' or 'paused'"),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Fuzzy search query for workflow name, display name, description, or ID'),
      'page_size?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 1 & number.integer <= 1000'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
            ),
        ).or('null'),
      ),
      'next_page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Token for the next page of results'),
    }),
  )
  .output(WorkflowScheduleListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsSchedules = os
  .route({
    method: 'POST',
    path: '/v1/workflows/schedules',
    tags: ['workflows.schedules'],
    summary: 'Schedule Workflow',
    description: 'Schedule Workflow',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(WorkflowScheduleRequestSchema)
  .output(WorkflowScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsSchedulesScheduleId = os
  .route({
    method: 'GET',
    path: '/v1/workflows/schedules/{schedule_id}',
    tags: ['workflows.schedules'],
    summary: 'Get Schedule',
    description: 'Get Schedule',
    successDescription: 'Successful Response',
  })
  .input(type({ schedule_id: type('string') }))
  .output(ScheduleDefinitionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WorkflowsSchedulesScheduleId = os
  .route({
    method: 'DELETE',
    path: '/v1/workflows/schedules/{schedule_id}',
    tags: ['workflows.schedules'],
    summary: 'Unschedule Workflow',
    description: 'Unschedule Workflow',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ schedule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1WorkflowsSchedulesScheduleId = os
  .route({
    method: 'PATCH',
    path: '/v1/workflows/schedules/{schedule_id}',
    tags: ['workflows.schedules'],
    summary: 'Update Schedule',
    description: 'Update Schedule',
    successDescription: 'Successful Response',
  })
  .input(type({ schedule_id: type('string'), schedule: PartialScheduleDefinitionSchema }))
  .output(WorkflowScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsSchedulesScheduleIdPause = os
  .route({
    method: 'POST',
    path: '/v1/workflows/schedules/{schedule_id}/pause',
    tags: ['workflows.schedules'],
    summary: 'Pause Schedule',
    description: 'Pause Schedule',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ schedule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsSchedulesScheduleIdResume = os
  .route({
    method: 'POST',
    path: '/v1/workflows/schedules/{schedule_id}/resume',
    tags: ['workflows.schedules'],
    summary: 'Resume Schedule',
    description: 'Resume Schedule',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ schedule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsSchedulesScheduleIdTrigger = os
  .route({
    method: 'POST',
    path: '/v1/workflows/schedules/{schedule_id}/trigger',
    tags: ['workflows.schedules'],
    summary: 'Trigger Schedule',
    description: 'Trigger Schedule',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ schedule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsEventsStream = os
  .route({
    method: 'GET',
    path: '/v1/workflows/events/stream',
    tags: ['events', 'workflows.events'],
    summary: 'Get Stream Events',
    description:
      'Stream workflow events as Server-Sent Events (SSE).\n\nOne of `root_workflow_exec_id`, `parent_workflow_exec_id` or `workflow_exec_id` is required.',
    successDescription: 'Stream of Server-Sent Events (SSE)',
  })
  .input(
    type({
      'scope?': type("'activity' | 'workflow' | '*'"),
      'activity_name?': type('string'),
      'activity_id?': type('string'),
      'workflow_name?': type('string'),
      'workflow_exec_id?': type('string'),
      'root_workflow_exec_id?': type('string'),
      'parent_workflow_exec_id?': type('string'),
      'stream?': type('string'),
      'start_seq?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'metadata_filters?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown'),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
      'workflow_event_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(WorkflowEventTypeSchema).array(),
              ),
              type('unknown')
                .pipe((data) => (data === 'null' ? null : data))
                .to('null'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).or('null'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsEventsList = os
  .route({
    method: 'GET',
    path: '/v1/workflows/events/list',
    tags: ['events', 'workflows.events'],
    summary: 'Get Workflow Events',
    description: 'Get Workflow Events',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'root_workflow_exec_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Execution ID of the root workflow that initiated this execution chain.'),
      'workflow_exec_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Execution ID of the workflow that emitted this event.'),
      'workflow_run_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Run ID of the workflow that emitted this event.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Maximum number of events to return.'),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor for pagination.'),
    }),
  )
  .output(ListWorkflowEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsDeploymentsDeploymentIdUnharden = os
  .route({
    method: 'POST',
    path: '/v1/workflows/deployments/{deployment_id}/unharden',
    tags: ['workflows.deployments'],
    summary: 'Unharden Deployment',
    description: 'Unharden Deployment',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      deployment_id: type('string.uuid'),
      'workspace_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Workspace ID to scope the request to. Defaults to the caller's context."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsDeployments = os
  .route({
    method: 'GET',
    path: '/v1/workflows/deployments',
    tags: ['workflows.deployments'],
    summary: 'List Deployments',
    description: 'List Deployments',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'active_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_hardened?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter deployments by hardened status'),
        ).or('null'),
      ),
      'workflow_name?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'created_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Filter deployments by creator's user id"),
      'owner?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Filter deployments by owner's user id"),
      'location_types?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(LocationTypeSchema).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Filter deployments with at least one worker on any of these location types (OR)',
            ),
        ).or('null'),
      ),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter deployments by name or ID prefix'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'updated_at' | 'created_at'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
        ),
      'order?': type("'asc' | 'desc'").describe(
        'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1')
        .describe('Maximum number of deployments to return'),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor from a previous response for pagination'),
      'workspace_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Workspace ID to scope the request to. Defaults to the caller's context."),
      'repository_url?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter managed deployments by source repository URL (exact match)'),
      'dockerfile_path?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter managed deployments by Dockerfile path (exact match)'),
    }),
  )
  .output(DeploymentListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsDeployments = os
  .route({
    method: 'POST',
    path: '/v1/workflows/deployments',
    tags: ['workflows.deployments'],
    summary: 'Create Deployment',
    description: 'Create Deployment',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(CreateDeploymentRequestSchema)
  .output(ManagedDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsDeploymentsName = os
  .route({
    method: 'GET',
    path: '/v1/workflows/deployments/{name}',
    tags: ['workflows.deployments'],
    summary: 'Get Deployment',
    description: 'Get Deployment',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      name: type('string'),
      'workflow_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Scope serving status to this workflow'),
    }),
  )
  .output(DeploymentDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WorkflowsDeploymentsName = os
  .route({
    method: 'DELETE',
    path: '/v1/workflows/deployments/{name}',
    tags: ['workflows.deployments'],
    summary: 'Delete Deployment',
    description: 'Delete Deployment',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(type({ name: type('string') }))
  .output(ManagedDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1WorkflowsDeploymentsName = os
  .route({
    method: 'PATCH',
    path: '/v1/workflows/deployments/{name}',
    tags: ['workflows.deployments'],
    summary: 'Update Deployment',
    description: 'Update Deployment',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      name: type('string'),
      'spec?': type(WorkflowsWorkerSpecUpdateSchema).or('null'),
      'resources?': type(DeploymentResourceConfigUpdateSchema).or('null'),
    }),
  )
  .output(ManagedDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsDeploymentsNameStop = os
  .route({
    method: 'POST',
    path: '/v1/workflows/deployments/{name}/stop',
    tags: ['workflows.deployments'],
    summary: 'Stop Deployment',
    description: 'Stop Deployment',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(type({ name: type('string') }))
  .output(ManagedDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsDeploymentsNameStart = os
  .route({
    method: 'POST',
    path: '/v1/workflows/deployments/{name}/start',
    tags: ['workflows.deployments'],
    summary: 'Start Deployment',
    description: 'Start Deployment',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(type({ name: type('string') }))
  .output(ManagedDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsDeploymentsNameRestart = os
  .route({
    method: 'POST',
    path: '/v1/workflows/deployments/{name}/restart',
    tags: ['workflows.deployments'],
    summary: 'Restart Deployment',
    description: 'Restart Deployment',
    successStatus: 202,
    successDescription: 'Successful Response',
  })
  .input(type({ name: type('string') }))
  .output(ManagedDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsDeploymentsNameWorkers = os
  .route({
    method: 'GET',
    path: '/v1/workflows/deployments/{name}/workers',
    tags: ['workflows.deployments'],
    summary: 'List Deployment Workers',
    description: 'List Deployment Workers',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      name: type('string'),
      'worker_status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'active' | 'inactive'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of workers to return'),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
        ),
    }),
  )
  .output(DeploymentWorkerListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsDeploymentsNameArchive = os
  .route({
    method: 'GET',
    path: '/v1/workflows/deployments/{name}/archive',
    tags: ['workflows.deployments'],
    summary: 'Get Deployment Archive',
    description:
      'Get the archive a managed deployment builds from, with a signed URL to download it.\n\n`download_url` expires within 24 hours, and is null once Mistral Cloud has deleted the archive.\nA deployment that builds from a repository answers 404.',
    successDescription: 'Successful Response',
  })
  .input(type({ name: type('string') }))
  .output(DeploymentArchiveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsDeploymentsArchives = os
  .route({
    method: 'POST',
    path: '/v1/workflows/deployments/archives',
    tags: ['workflows.deployments'],
    summary: 'Create Deployment Archive',
    description:
      'Create an empty archive, with a signed URL to upload the tarball a managed deployment builds from.\n\nPUT the gzipped tar to `upload_url` with `upload_headers`, then pass `archive_id` in the spec on create or update.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreateDeploymentArchiveRequestSchema)
  .output(DeploymentArchiveUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsDeploymentsNameLogs = os
  .route({
    method: 'GET',
    path: '/v1/workflows/deployments/{name}/logs',
    tags: ['workflows.deployments'],
    summary: 'Get Deployment Logs',
    description:
      "Retrieve logs for a deployment (across all of its workers).\n\nUse `after`/`before`/`order` on the first request to set the time range and sort order; for\nthe next pages pass the `cursor` from the previous response (it remembers the range and order).\n\n`log_type=build` serves the managed build pipeline's output instead. It pages the same way,\nand a null `next_cursor` means the window is drained.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      name: type('string'),
      'log_type?': DeploymentLogTypeSchema.describe(
        "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
      ),
      'worker_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by worker name'),
      'workflow_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by workflow name'),
      'after?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Only return logs at or after this timestamp'),
      'before?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Only return logs before this timestamp'),
      'order?': type("'asc' | 'desc'").describe(
        "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
      ),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of logs to return'),
    }),
  )
  .output(DeploymentLogSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsDeploymentsNameLogsStream = os
  .route({
    method: 'GET',
    path: '/v1/workflows/deployments/{name}/logs/stream',
    tags: ['workflows.deployments'],
    summary: 'Stream Deployment Logs',
    description:
      'Stream logs for a deployment (all of its workers) via SSE.\n\nResume cursor comes from the `Last-Event-ID` header or `last_event_id` query param (header wins)\nand takes precedence over `after`; omit all to tail from the deployment start.',
    successDescription:
      'Stream of Server-Sent Events (SSE): `log` events carry a DeploymentLogRecord; `error` events carry a StreamError payload.',
  })
  .input(
    type({
      name: type('string'),
      'worker_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by worker name'),
      'workflow_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by workflow name'),
      'after?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
        ),
      'last_event_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe("Resume from this cursor (a prior response's SSE id)"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Workflows = os
  .route({
    method: 'GET',
    path: '/v1/workflows',
    tags: ['workflows'],
    summary: 'Get Workflows',
    description: 'Get Workflows',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                WorkflowExecutionStatusSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(WorkflowExecutionStatusSchema).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by workflow status'),
        ).or('null'),
      ),
      'include_shared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include shared workflows'),
      'available_in_chat_assistant?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Whether to only return workflows available in chat assistant'),
        ).or('null'),
      ),
      'deployment_name?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by deployment name(s)'),
        ).or('null'),
      ),
      'deployment_status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'active' | 'inactive'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
        ),
      'archived?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            ),
        ).or('null'),
      ),
      'tags?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter to workflows tagged with all listed tags (AND).'),
        ).or('null'),
      ),
      'exclude_tags?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Exclude workflows tagged with any of the listed tags.'),
        ).or('null'),
      ),
      'sort_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'display_name'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Field to sort by'),
      'order?': type("'asc' | 'desc'").describe('Sort direction'),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The cursor for pagination'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('The maximum number of workflows to return'),
      'active_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Deprecated: use deployment_status instead'),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Fuzzy search query for workflow name, display name, description, or ID'),
    }),
  )
  .output(WorkflowListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsRegistrations = os
  .route({
    method: 'GET',
    path: '/v1/workflows/registrations',
    tags: ['workflows'],
    summary: 'Get Workflow Registrations',
    description: 'Get Workflow Registrations',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'workflow_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The workflow ID to filter by'),
      'task_queue?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The task queue to filter by'),
      'active_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to only return active workflows versions'),
      'include_shared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include shared workflow versions'),
      'workflow_name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Exact workflow name to filter by'),
      'workflow_search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The workflow name to filter by'),
      'archived?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            ),
        ).or('null'),
      ),
      'with_workflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include the workflow definition'),
      'available_in_chat_assistant?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Whether to only return workflows available in chat assistant'),
        ).or('null'),
      ),
      'exclude_tags?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Exclude registrations of workflows tagged with any of the listed tags.'),
        ).or('null'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('The maximum number of workflows versions to return'),
      'cursor?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The cursor for pagination'),
    }),
  )
  .output(WorkflowRegistrationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsWorkflowIdentifierExecute = os
  .route({
    method: 'POST',
    path: '/v1/workflows/{workflow_identifier}/execute',
    tags: ['workflows'],
    summary: 'Execute Workflow',
    description: 'Execute Workflow',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      workflow_identifier: type('string'),
      'execution_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
        ),
      'input?': type(type('unknown').or(type({})))
        .or('null')
        .describe(
          "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
        ),
      'wait_for_result?': type('boolean').describe(
        'If true, wait for the workflow to complete and return the result directly.',
      ),
      'timeout_seconds?': type('number | null').describe(
        'Maximum time to wait for completion when wait_for_result is true.',
      ),
      'custom_tracing_attributes?': type(type({ '[string]': 'string' })).or('null'),
      'force_new_trace?': type('boolean').describe(
        "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
      ),
      'traceparent?': type('string | null').describe(
        "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
      ),
      'extensions?': type('unknown | null').describe(
        'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
      ),
      'call_context?': type(
        type({
          '[string]': type(
            type('boolean').or(
              'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
            ),
          ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
        }).narrow((data) =>
          Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
        ),
      )
        .or('null')
        .describe(
          'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        ),
      'task_queue?': type('string | null').describe('Deprecated. Use deployment_name instead.'),
      'deployment_name?': type('string | null').describe(
        'Name of the deployment to route this execution to',
      ),
    }),
  )
  .output(type(WorkflowExecutionResponseSchema).or(WorkflowExecutionSyncResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsRegistrationsWorkflowRegistrationIdExecute = os
  .route({
    method: 'POST',
    path: '/v1/workflows/registrations/{workflow_registration_id}/execute',
    tags: ['workflows'],
    summary: 'Execute Workflow Registration',
    description: 'Execute Workflow Registration',
    deprecated: true,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      workflow_registration_id: type('string.uuid'),
      'execution_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'Allows you to specify a custom execution ID. If not provided, a random ID will be generated.',
        ),
      'input?': type(type('unknown').or(type({})))
        .or('null')
        .describe(
          "The input to the workflow. This should be a dictionary or a BaseModel that matches the workflow's input schema.",
        ),
      'wait_for_result?': type('boolean').describe(
        'If true, wait for the workflow to complete and return the result directly.',
      ),
      'timeout_seconds?': type('number | null').describe(
        'Maximum time to wait for completion when wait_for_result is true.',
      ),
      'custom_tracing_attributes?': type(type({ '[string]': 'string' })).or('null'),
      'force_new_trace?': type('boolean').describe(
        "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
      ),
      'traceparent?': type('string | null').describe(
        "W3C trace context to join this execution to the caller's trace. Ignored when force_new_trace is set.",
      ),
      'extensions?': type('unknown | null').describe(
        'Plugin-specific data to propagate into WorkflowContext.extensions at execution time.',
      ),
      'call_context?': type(
        type({
          '[string]': type(
            type('boolean').or(
              'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
            ),
          ).or(type('string').and(/^[A-Za-z0-9._:@\/-]{1,256}$/)),
        }).narrow((data) =>
          Object.keys(data).every((key) => new RegExp('^[a-z][a-z0-9_]{0,63}$').test(key)),
        ),
      )
        .or('null')
        .describe(
          'Cleartext technical values (ids, flags) for the code this call runs, read with `get_call_context()`. Not covered by payload encryption: never put customer content here.',
        ),
      'task_queue?': type('string | null').describe('Deprecated. Use deployment_name instead.'),
      'deployment_name?': type('string | null').describe(
        'Name of the deployment to route this execution to',
      ),
    }),
  )
  .output(type(WorkflowExecutionResponseSchema).or(WorkflowExecutionSyncResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsWorkflowIdentifier = os
  .route({
    method: 'GET',
    path: '/v1/workflows/{workflow_identifier}',
    tags: ['workflows'],
    summary: 'Get Workflow',
    description: 'Get Workflow',
    successDescription: 'Successful Response',
  })
  .input(type({ workflow_identifier: type('string') }))
  .output(WorkflowGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowIdentifier = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_identifier}',
    tags: ['workflows'],
    summary: 'Update Workflow',
    description: 'Update Workflow',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      workflow_identifier: type('string'),
      'display_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
      )
        .or('null')
        .describe('New display name value'),
      'description?': type('string | null').describe('New description value'),
      'available_in_chat_assistant?': type('boolean | null').describe(
        'Whether to make the workflow available in the chat assistant',
      ),
      'tags?': type('string[] | null').describe('New tags. Replaces the existing tag list.'),
    }),
  )
  .output(WorkflowUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkflowsRegistrationsWorkflowRegistrationId = os
  .route({
    method: 'GET',
    path: '/v1/workflows/registrations/{workflow_registration_id}',
    tags: ['workflows'],
    summary: 'Get Workflow Registration',
    description: 'Get Workflow Registration',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      workflow_registration_id: type('string.uuid'),
      'with_workflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include the workflow definition'),
      'include_shared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include shared workflow versions'),
    }),
  )
  .output(WorkflowRegistrationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsArchive = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/archive',
    tags: ['workflows'],
    summary: 'Bulk Archive Workflows',
    description: 'Bulk Archive Workflows',
    successDescription: 'Successful Response',
  })
  .input(WorkflowBulkArchiveRequestSchema)
  .output(WorkflowBulkArchiveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsUnarchive = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/unarchive',
    tags: ['workflows'],
    summary: 'Bulk Unarchive Workflows',
    description: 'Bulk Unarchive Workflows',
    successDescription: 'Successful Response',
  })
  .input(WorkflowBulkUnarchiveRequestSchema)
  .output(WorkflowBulkUnarchiveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkflowsWorkflowIdentifierTags = os
  .route({
    method: 'POST',
    path: '/v1/workflows/{workflow_identifier}/tags',
    tags: ['workflows'],
    summary: 'Add Workflow Tags',
    description: 'Add Workflow Tags',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    type({
      workflow_identifier: type('string'),
      tags: type('string[]').describe('Tags to add to the workflow. Existing tags are kept.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowIdentifierArchive = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_identifier}/archive',
    tags: ['workflows'],
    summary: 'Archive Workflow',
    description: 'Archive Workflow',
    successDescription: 'Successful Response',
  })
  .input(type({ workflow_identifier: type('string') }))
  .output(WorkflowArchiveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkflowsWorkflowIdentifierUnarchive = os
  .route({
    method: 'PUT',
    path: '/v1/workflows/{workflow_identifier}/unarchive',
    tags: ['workflows'],
    summary: 'Unarchive Workflow',
    description: 'Unarchive Workflow',
    successDescription: 'Successful Response',
  })
  .input(type({ workflow_identifier: type('string') }))
  .output(WorkflowUnarchiveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1RagIngestionPipelineConfigurations = os
  .route({
    method: 'GET',
    path: '/v1/rag/ingestion_pipeline_configurations',
    tags: ['beta.rag.ingestion_pipeline_configurations'],
    summary: 'List ingestion pipeline configurations',
    description:
      'For the current workspace, lists all of the registered ingestion pipeline configurations.',
    successDescription: 'Successful Response',
  })
  .output(type(IngestionPipelineConfigurationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1RagIngestionPipelineConfigurations = os
  .route({
    method: 'PUT',
    path: '/v1/rag/ingestion_pipeline_configurations',
    tags: ['beta.rag.ingestion_pipeline_configurations'],
    summary: 'Register Config',
    description: 'Register an ingestion configuration.',
    successDescription: 'Successful Response',
  })
  .input(CreateIngestionPipelineConfigurationRequestSchema)
  .output(IngestionPipelineConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1RagIngestionPipelineConfigurationsIdRunInfo = os
  .route({
    method: 'PUT',
    path: '/v1/rag/ingestion_pipeline_configurations/{id}/run_info',
    tags: ['beta.rag.ingestion_pipeline_configurations'],
    summary: 'Update Run Info',
    description: 'Update Run Info',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      id: type('string.uuid'),
      execution_time: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      chunks_count: type('number.integer >= 0 & number.integer <= 2147483647'),
    }),
  )
  .output(IngestionPipelineConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ContextSearchIndexes = os
  .route({
    method: 'GET',
    path: '/v1/context/search-indexes',
    tags: ['beta.context.search_indexes'],
    summary: 'List managed indexes',
    description: 'Lists all managed search indexes for the current workspace.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of indexes to return'),
      'page_token?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Cursor returned as next_page_token by the previous page'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Case-insensitive substring to match against index names'),
      'status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                ManagedIndexStatusSchema,
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Status to match'),
        ).or('null'),
      ),
      'creator_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Creator ID to match'),
    }),
  )
  .output(ListManagedIndexesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ContextSearchIndexes = os
  .route({
    method: 'POST',
    path: '/v1/context/search-indexes',
    tags: ['beta.context.search_indexes'],
    summary: 'Create a managed index',
    description:
      'Reserves a managed search index and starts asynchronous backing-table provisioning. Poll the returned Location until status is ready or failed.',
    successStatus: 202,
    successDescription: 'Index reserved and queued for provisioning',
  })
  .input(CreateManagedIndexRequestSchema)
  .output(ManagedIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ContextSearchIndexesIndexName = os
  .route({
    method: 'GET',
    path: '/v1/context/search-indexes/{index_name}',
    tags: ['beta.context.search_indexes'],
    summary: 'Get a managed index',
    description: 'Returns the managed search index with the given name.',
    successDescription: 'Successful Response',
  })
  .input(type({ index_name: type('string') }))
  .output(ManagedIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ContextSearchIndexesIndexName = os
  .route({
    method: 'PUT',
    path: '/v1/context/search-indexes/{index_name}',
    tags: ['beta.context.search_indexes'],
    summary: 'Update a managed index schema',
    description:
      'Records a new schema for the managed search index and applies it asynchronously. The index keeps serving its current schema until the new one is on disk; poll it until status is ready. Additive only: the new schema must keep every field the current one has.',
    successStatus: 202,
    successDescription: 'Schema recorded and queued',
  })
  .input(type({ index_name: type('string'), schema: ManagedIndexFieldsSchema }))
  .output(ManagedIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ContextSearchIndexesIndexName = os
  .route({
    method: 'DELETE',
    path: '/v1/context/search-indexes/{index_name}',
    tags: ['beta.context.search_indexes'],
    summary: 'Delete a managed index',
    description:
      'Marks the managed search index for deletion and returns it with status deleting. The backing table is dropped asynchronously; poll the index until it returns 404.',
    successStatus: 202,
    successDescription: 'Index marked for deletion',
  })
  .input(type({ index_name: type('string') }))
  .output(DeleteManagedIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ContextSearchIndexesIndexNameDocuments = os
  .route({
    method: 'POST',
    path: '/v1/context/search-indexes/{index_name}/documents',
    tags: ['beta.context.search_indexes'],
    summary: 'Ingest documents into a managed index',
    description:
      'Validates and persists documents. Returns 200 with each document reported as accepted or rejected in the response body, or 403 once the index holds its limit of chunks.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      index_name: type('string'),
      documents: type('unknown[]').and(type('1 <= unknown[] <= 100')),
    }),
  )
  .output(IngestDocumentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ContextSearchIndexesIndexNameDocuments = os
  .route({
    method: 'DELETE',
    path: '/v1/context/search-indexes/{index_name}/documents',
    tags: ['beta.context.search_indexes'],
    summary: 'Delete documents from a managed index',
    description:
      'Deletes the given documents by id. Returns the ids actually removed and, in `missing`, any requested ids that were not present.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      index_name: type('string'),
      document_ids: type('string[]').and(type('1 <= unknown[] <= 100')),
    }),
  )
  .output(DeleteDocumentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ContextSearchIndexesIndexNameSearch = os
  .route({
    method: 'POST',
    path: '/v1/context/search-indexes/{index_name}/search',
    tags: ['beta.context.search_indexes'],
    summary: 'Search a managed index',
    description:
      'Runs an approximate-nearest-neighbor vector search over the index and returns matching chunks, closest-first.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      index_name: type('string'),
      retriever: type(
        type(type(KeywordRetrieverSchema).and({ type: "'keyword'" })).or(
          type(NearestNeighbourRetrieverSchema).and({ type: "'nearest_neighbour'" }),
        ),
      ).or(type(RRFRetrieverSchema).and({ type: "'rrf'" })),
    }),
  )
  .output(SearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ContextSearchIndexesIndexNameNavigate = os
  .route({
    method: 'POST',
    path: '/v1/context/search-indexes/{index_name}/navigate',
    tags: ['beta.context.search_indexes'],
    summary: 'Navigate to adjacent chunks',
    description:
      'Returns the chunks adjacent to a position within a source, in reading order. NEXT fetches chunks at or after the end offset; PREVIOUS fetches chunks before the start offset. A 200 with an empty list means the source exists but no chunk falls in the requested direction; a 404 means the source has no chunks at all.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      index_name: type('string'),
      source_id: type('string'),
      start_offset: type('number.integer'),
      end_offset: type('number.integer'),
      direction: NavigationDirectionSchema,
      'top_k?': type('number.integer >= 1'),
      'content_type?': type('string'),
    }),
  )
  .output(NavigationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ContextSearchIndexesIndexNameRead = os
  .route({
    method: 'POST',
    path: '/v1/context/search-indexes/{index_name}/read',
    tags: ['beta.context.search_indexes'],
    summary: 'Read chunks within a span',
    description:
      'Returns the chunks of a source whose span falls within [start_offset, end_offset). Either bound may be omitted to leave that side open. A 200 with an empty list means the source exists but no chunk falls in the range; a 404 means the source has no chunks at all.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      index_name: type('string'),
      source_id: type('string'),
      'start_offset?': type('number.integer | null'),
      'end_offset?': type('number.integer | null'),
      'top_k?': type('number.integer >= 1'),
      'content_type?': type('string'),
    }),
  )
  .output(NavigationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ContextSearchIndexesIndexNameGrep = os
  .route({
    method: 'POST',
    path: '/v1/context/search-indexes/{index_name}/grep',
    tags: ['beta.context.search_indexes'],
    summary: 'Grep for a pattern within a source',
    description:
      'Lexical substring match within a single source, in reading order. PHRASE mode matches the pattern literally (whitespace-sensitive, case-insensitive); TERM mode requires every whitespace-split token present in any order. A 200 with an empty list means the source exists but no chunk matched; a 404 means the source has no chunks at all.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      index_name: type('string'),
      source_id: type('string'),
      pattern: type('string'),
      'mode?': GrepModeSchema,
      'top_k?': type('number.integer >= 1'),
      'content_type?': type('string'),
    }),
  )
  .output(NavigationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ContextSearchIndexesIndexNameChunksChunkId = os
  .route({
    method: 'GET',
    path: '/v1/context/search-indexes/{index_name}/chunks/{chunk_id}',
    tags: ['beta.context.search_indexes'],
    summary: 'Get a single chunk by id',
    description:
      'Returns a single chunk by its canonical id. A 404 means no chunk with that id exists in the index.',
    successDescription: 'Successful Response',
  })
  .input(type({ index_name: type('string'), chunk_id: type('string') }))
  .output(NavigationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ContextSearchIndexesIndexNameSummaryFieldLanguage = os
  .route({
    method: 'GET',
    path: '/v1/context/search-indexes/{index_name}/summary_field/{language}',
    tags: ['beta.context.search_indexes'],
    summary: 'Get Managed Index Summary',
    description: 'Retrieve the summary field for a managed index if it exists',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      language: type("'en' | 'fr' | 'es' | 'de' | 'it' | 'pt_br' | 'pl' | 'ar' | 'nl'"),
      index_name: type('string'),
    }),
  )
  .output(GetSummaryResponseSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ContextSearchIndexesIndexNameSummaryFieldLanguage = os
  .route({
    method: 'POST',
    path: '/v1/context/search-indexes/{index_name}/summary_field/{language}',
    tags: ['beta.context.search_indexes'],
    summary: 'Generate a summary field for a managed index',
    description:
      "Streams a summary for the managed index in chunks of json.\n\nThe first chunk contains metadata for the summary, the following contain\nchunks of 'content' that should be joined together to form a full summary.\n\nIf force is true, regenerate the requested language even if a summary\nalready exists.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      language: type("'en' | 'fr' | 'es' | 'de' | 'it' | 'pt_br' | 'pl' | 'ar' | 'nl'"),
      index_name: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Regenerate the summary even if one already exists for this language'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ContextSearchIndexesIndexNameSummaryFieldLanguage = os
  .route({
    method: 'PUT',
    path: '/v1/context/search-indexes/{index_name}/summary_field/{language}',
    tags: ['beta.context.search_indexes'],
    summary: 'Set Managed Index Summary',
    description: 'Update the summary field for a managed index',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      language: type("'en' | 'fr' | 'es' | 'de' | 'it' | 'pt_br' | 'pl' | 'ar' | 'nl'"),
      index_name: type('string'),
      content: type('string'),
      status: type("'handwritten' | 'generated_confirmed'"),
      translated: type('boolean'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Triggers = os
  .route({
    method: 'GET',
    path: '/v1/triggers',
    tags: ['beta.triggers'],
    summary: 'List Triggers',
    description: 'List Triggers',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'handler?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                TriggerHandlerSchema,
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by handler type'),
        ).or('null'),
      ),
      'primitive_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by primitive ID (workflow, agent, or app)'),
      'event_source_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by event source ID (webhook id)'),
    }),
  )
  .output(type(TriggerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Triggers = os
  .route({
    method: 'POST',
    path: '/v1/triggers',
    tags: ['beta.triggers'],
    summary: 'Create Trigger',
    description: 'Create Trigger',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreateTriggerSchema)
  .output(TriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TriggersTriggerId = os
  .route({
    method: 'GET',
    path: '/v1/triggers/{trigger_id}',
    tags: ['beta.triggers'],
    summary: 'Get Trigger',
    description: 'Get Trigger',
    successDescription: 'Successful Response',
  })
  .input(type({ trigger_id: type('string.uuid') }))
  .output(TriggerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1TriggersTriggerId = os
  .route({
    method: 'DELETE',
    path: '/v1/triggers/{trigger_id}',
    tags: ['beta.triggers'],
    summary: 'Delete Trigger',
    description: 'Delete Trigger',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ trigger_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TriggersTriggerIdEvents = os
  .route({
    method: 'GET',
    path: '/v1/triggers/{trigger_id}/events',
    tags: ['beta.triggers'],
    summary: 'List Trigger Events',
    description: 'List Trigger Events',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      trigger_id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Maximum number of events to return'),
    }),
  )
  .output(TriggerEventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Webhooks = os
  .route({
    method: 'GET',
    path: '/v1/webhooks',
    tags: ['beta.webhooks'],
    summary: 'List Webhooks',
    description: 'List Webhooks',
    successDescription: 'Successful Response',
  })
  .output(type(WebhookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Webhooks = os
  .route({
    method: 'POST',
    path: '/v1/webhooks',
    tags: ['beta.webhooks'],
    summary: 'Create Webhook',
    description: 'Create Webhook',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(CreateWebhookSchema)
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/v1/webhooks/{webhook_id}',
    tags: ['beta.webhooks'],
    summary: 'Get Webhook',
    description: 'Get Webhook',
    successDescription: 'Successful Response',
  })
  .input(type({ webhook_id: type('string.uuid') }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/v1/webhooks/{webhook_id}',
    tags: ['beta.webhooks'],
    summary: 'Delete Webhook',
    description: 'Delete Webhook',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ webhook_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WebhooksWebhookIdSigningSecret = os
  .route({
    method: 'GET',
    path: '/v1/webhooks/{webhook_id}/signing-secret',
    tags: ['beta.webhooks'],
    summary: 'Get Webhook Signing Secret',
    description: 'Get Webhook Signing Secret',
    successDescription: 'Successful Response',
  })
  .input(type({ webhook_id: type('string.uuid') }))
  .output(WebhookSigningSecretSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersMe = os
  .route({
    method: 'GET',
    path: '/v1/users/me',
    tags: ['beta.users'],
    summary: 'Get Identity',
    description: 'Get Identity',
  })
  .output(UserIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersMeOrganizations = os
  .route({
    method: 'GET',
    path: '/v1/users/me/organizations',
    tags: ['beta.users'],
    summary: 'List Organizations',
    description:
      'List every organization the authenticated user is a member of.\n\nIdentity-only: the caller need not have selected an organization, so this\nreads only the user and never scopes by the active org.',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('Number of organizations to skip before returning results.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of organizations to return.'),
    }),
  )
  .output(ListOrganizationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1UsersMeWorkspaces = os
  .route({
    method: 'GET',
    path: '/v1/users/me/workspaces',
    tags: ['beta.users'],
    summary: 'List Workspaces',
    description:
      'List every workspace the authenticated user is a member of, across all\ntheir organizations, each tagged with the organization it belongs to.',
  })
  .input(
    type({
      'organization_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Return only workspaces belonging to this organization.'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe('Number of workspaces to skip before returning results.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Maximum number of workspaces to return.'),
    }),
  )
  .output(ListWorkspacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Whoami = os
  .route({
    method: 'GET',
    path: '/v1/whoami',
    tags: ['beta.users'],
    summary: 'Whoami',
    description:
      "Return the authenticated caller's identity.\n\nPrincipal-agnostic: resolves both users and service accounts.",
  })
  .output(WhoamiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BillingBudget = os
  .route({
    method: 'GET',
    path: '/v1/billing/budget',
    tags: ['beta.billing'],
    summary: 'Get Budget',
    description:
      "Return the organization's API and Vibe budgets for the current billing period.\n\nRequires the `see_org_inference_usage` permission.",
  })
  .output(GetBudgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1BillingSubscription = os
  .route({
    method: 'GET',
    path: '/v1/billing/subscription',
    tags: ['beta.billing'],
    summary: 'Get Subscription',
    description: "Return the organization's plan and whether pay-as-you-go is enabled.",
  })
  .output(GetSubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUsageQuery = os
  .route({
    method: 'POST',
    path: '/v1/admin/usage/query',
    tags: ['beta.admin.billing'],
    summary: 'Detailed Usage Query',
    description:
      "Query the organization's detailed usage for a required time range.\n\nOptional filters, caller-selected grouping and time buckets, pagination, aggregates, and distinct API-call counts\nare supported. The response contains usage quantities only; it does not include prices, currency, or calculated\ncosts. For a fixed monthly report with pricing, use `GET /v1/admin/usage`.",
    successDescription: 'Successful Response',
  })
  .input(UsageQueryINSchema)
  .output(UsageQueryOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminSpendingLimits = os
  .route({
    method: 'GET',
    path: '/v1/admin/spending-limits',
    tags: ['beta.admin.billing'],
    summary: 'List Spending Limits',
    description:
      "List the organization's spending limits, each with its usage in the current window.\n\nThese limits count all usage, the included usage too. The monthly cap on what the organization is billed beyond its\nincluded usage is a different limit: `/v1/admin/spend-limit`.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      'scope?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                LimitScopeSchema,
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe(
              'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
            ),
        ).or('null'),
      ),
      'subject_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Needs a scope.'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1')
        .describe('The page to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('The most results on a page.'),
    }),
  )
  .output(AdminLimitsOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminSpendingLimits = os
  .route({
    method: 'POST',
    path: '/v1/admin/spending-limits',
    tags: ['beta.admin.billing'],
    summary: 'Create Spending Limit',
    description:
      'Create a spending limit. A 409 names the limit the subject already has on that product and window.\n\nThese limits count all usage, the included usage too. The monthly cap on what the organization is billed beyond its\nincluded usage is a different limit: `/v1/admin/spend-limit`.',
    successStatus: 201,
    successDescription: 'Successful Response',
  })
  .input(AdminLimitInSchema)
  .output(AdminLimitOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminSpendingLimitsApplied = os
  .route({
    method: 'GET',
    path: '/v1/admin/spending-limits/applied',
    tags: ['beta.admin.billing'],
    summary: 'Get Applied Spending Limits',
    description:
      "The spending limits that hold a user, as requests are checked against them, with the user's usage.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      user_id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The user.'),
    }),
  )
  .output(AppliedLimitsOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminSpendingLimitsLimitId = os
  .route({
    method: 'GET',
    path: '/v1/admin/spending-limits/{limit_id}',
    tags: ['beta.admin.billing'],
    summary: 'Get Spending Limit',
    description: 'Get a spending limit with its usage in the current window.',
    successDescription: 'Successful Response',
  })
  .input(type({ limit_id: type('string') }))
  .output(AdminLimitOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminSpendingLimitsLimitId = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/spending-limits/{limit_id}',
    tags: ['beta.admin.billing'],
    summary: 'Delete Spending Limit',
    description: 'Delete a spending limit.',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(type({ limit_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AdminSpendingLimitsLimitId = os
  .route({
    method: 'PATCH',
    path: '/v1/admin/spending-limits/{limit_id}',
    tags: ['beta.admin.billing'],
    summary: 'Update Spending Limit',
    description:
      "Change a spending limit's amount, or who gets its emails. To change its window, delete it and create another.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      limit_id: type('string'),
      'amount?': type('number.integer | null').describe(
        "The new limit, a whole amount in the limit's currency. Left out: unchanged. An exemption has no amount to change: delete it, then create a limit.",
      ),
      'email_admins?': type('boolean | null').describe('Left out: unchanged.'),
      'email_user?': type('boolean | null').describe('Left out: unchanged.'),
    }),
  )
  .output(AdminLimitOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminSpendingLimitsLimitIdApiKeys = os
  .route({
    method: 'GET',
    path: '/v1/admin/spending-limits/{limit_id}/api-keys',
    tags: ['beta.admin.billing'],
    summary: 'Get Spending Limit Api Keys',
    description: "Each API key's usage of the default every API key gets, largest first.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      limit_id: type('string'),
      'api_key_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type('string[]').and(type('unknown[] <= 100')),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Only these API keys.'),
        ).or('null'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1')
        .describe('The page to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('The most results on a page.'),
    }),
  )
  .output(AdminApiKeysUsageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminSpendingLimitsLimitIdUsers = os
  .route({
    method: 'GET',
    path: '/v1/admin/spending-limits/{limit_id}/users',
    tags: ['beta.admin.billing'],
    summary: 'Get Spending Limit Users',
    description:
      "Each user's usage of the default every user gets, or of a group's allowance for each member, largest first.",
    successDescription: 'Successful Response',
  })
  .input(
    type({
      limit_id: type('string'),
      'user_id?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type('string[]').and(type('unknown[] <= 100')),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Only these users.'),
        ).or('null'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1')
        .describe('The page to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('The most results on a page.'),
    }),
  )
  .output(AdminUsersUsageOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUsers = os
  .route({
    method: 'GET',
    path: '/v1/admin/users',
    tags: ['beta.admin.users'],
    summary: 'Get Users',
    description: 'List Organization members and pending invitations.',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000000')
        .describe('Page number to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of results per page.'),
      'email?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Email address to filter users and invitations.'),
      'include_inactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Also return deactivated and blocked members.'),
    }),
  )
  .output(OrganizationAdminUsersOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUsers = os
  .route({
    method: 'POST',
    path: '/v1/admin/users',
    tags: ['beta.admin.users'],
    summary: 'Create Users',
    description: 'Create Organization members.',
  })
  .input(type(OrganizationMemberCreateSchema).array())
  .output(OrganizationUsersCreateOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUsersInvite = os
  .route({
    method: 'GET',
    path: '/v1/admin/users-invite',
    tags: ['beta.admin.users'],
    summary: 'Get Invite',
    description: 'List pending Organization invitations.',
  })
  .output(type(OrganizationUserInviteOUTSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUsersInvite = os
  .route({
    method: 'POST',
    path: '/v1/admin/users-invite',
    tags: ['beta.admin.users'],
    summary: 'Invite Users',
    description: 'Invite users to the Organization.',
  })
  .input(OrganizationInviteINSchema)
  .output(OrganizationInvitesCreateOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminUsersInviteInviteUuid = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/users-invite/{invite_uuid}',
    tags: ['beta.admin.users'],
    summary: 'Delete Invite',
    description: 'Delete Invite',
  })
  .input(type({ invite_uuid: type('string.uuid').describe('Organization invitation ID.') }))
  .output(DeleteOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUsersUserId = os
  .route({
    method: 'GET',
    path: '/v1/admin/users/{user_id}',
    tags: ['beta.admin.users'],
    summary: 'Get User',
    description:
      'Get details for an Organization member, including deactivated and blocked members.',
  })
  .input(type({ user_id: type('string.uuid').describe('User ID.') }))
  .output(AdminUserOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/users/{user_id}',
    tags: ['beta.admin.users'],
    summary: 'Delete User',
    description:
      "Remove a member from the Organization, whatever their account status.\n\nMembers whose email is on one of the Organization's verified domains cannot be removed: deactivate them instead.",
  })
  .input(type({ user_id: type('string.uuid').describe('User ID.') }))
  .output(DeleteOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AdminUsersUserId = os
  .route({
    method: 'PATCH',
    path: '/v1/admin/users/{user_id}',
    tags: ['beta.admin.users'],
    summary: 'Update User',
    description: "Update an Organization member's roles and product seats.",
  })
  .input(
    type({
      user_id: type('string.uuid').describe('User ID.'),
      'role_names?': type(
        type(type("'member' | 'billing_manager' | 'organization_admin'").array()).and(
          type('unknown[] >= 1'),
        ),
      )
        .or('null')
        .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
      'roles?': type(
        type(type(type(UserRoleSchema).array()).and(type('unknown[] >= 1'))).or(
          type(type(StaticOrganizationRolesSchema).array()).and(type('unknown[] >= 1')),
        ),
      )
        .or('null')
        .describe("Role values to assign. Mutually exclusive with 'role_names'."),
      'role_name?': type("'member' | 'billing_manager' | 'organization_admin' | null").describe(
        "Deprecated single role name, kept for backward compatibility. Mutually exclusive with 'role'.",
      ),
      'role?': type(type(UserRoleSchema).or(StaticOrganizationRolesSchema))
        .or('null')
        .describe(
          "Deprecated legacy single role value, kept for backward compatibility. Mutually exclusive with 'role_name'.",
        ),
      'subscription_types?': type(type("'CHAT' | 'MISTRAL_CODE'").array())
        .or('null')
        .describe('Product seats to assign to the member.'),
    }),
  )
  .output(AdminOrganizationMemberOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUsersUserIdDeactivate = os
  .route({
    method: 'POST',
    path: '/v1/admin/users/{user_id}/deactivate',
    tags: ['beta.admin.users'],
    summary: 'Deactivate User',
    description:
      "Deactivate a user whose email address is on one of the Organization's verified domains: end their sessions,\ndelete their API keys and release their seats. Their memberships, groups and roles are kept, so that\n`POST /users/{user_id}/reactivate` can give their access back.",
  })
  .input(type({ user_id: type('string.uuid').describe('User ID.') }))
  .output(DeactivateUserOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUsersUserIdReactivate = os
  .route({
    method: 'POST',
    path: '/v1/admin/users/{user_id}/reactivate',
    tags: ['beta.admin.users'],
    summary: 'Reactivate User',
    description:
      "Reactivate a deactivated user whose email address is on one of the Organization's verified domains: give\nthem their access back, with their seats when free ones remain.",
  })
  .input(type({ user_id: type('string.uuid').describe('User ID.') }))
  .output(ReactivateUserOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUsersUserIdWorkspaces = os
  .route({
    method: 'GET',
    path: '/v1/admin/users/{user_id}/workspaces',
    tags: ['beta.admin.users'],
    summary: 'Get User Workspaces',
    description: 'List the Workspaces an Organization member belongs to, with their roles.',
  })
  .input(
    type({
      user_id: type('string.uuid').describe('User ID.'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000000')
        .describe('Page number to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of results per page.'),
    }),
  )
  .output(AdminUserWorkspacesOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminRoles = os
  .route({
    method: 'GET',
    path: '/v1/admin/roles',
    tags: ['beta.admin.users'],
    summary: 'Get Roles',
    description: 'List Organization and Workspace roles.',
  })
  .output(RolesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminWorkspaces = os
  .route({
    method: 'GET',
    path: '/v1/admin/workspaces',
    tags: ['beta.admin.workspaces'],
    summary: 'Get Workspaces',
    description: 'List Workspaces in the Organization.',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000000')
        .describe('Page number to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of results per page.'),
      'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include archived Workspaces.'),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Search term to filter Workspaces by name.'),
    }),
  )
  .output(WorkspacesOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminWorkspaces = os
  .route({
    method: 'POST',
    path: '/v1/admin/workspaces',
    tags: ['beta.admin.workspaces'],
    summary: 'Create Workspace',
    description: 'Create a Workspace.',
  })
  .input(AdminWorkspaceInSchema)
  .output(WorkspaceEnrichedOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminWorkspacesWorkspaceUuid = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/workspaces/{workspace_uuid}',
    tags: ['beta.admin.workspaces'],
    summary: 'Delete Workspaces',
    description: 'Archive a Workspace.',
    successStatus: 204,
  })
  .input(type({ workspace_uuid: type('string.uuid').describe('Workspace ID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AdminWorkspacesWorkspaceUuid = os
  .route({
    method: 'PATCH',
    path: '/v1/admin/workspaces/{workspace_uuid}',
    tags: ['beta.admin.workspaces'],
    summary: 'Update Workspaces',
    description: 'Update a Workspace.',
  })
  .input(
    type({
      workspace_uuid: type('string.uuid').describe('Workspace ID.'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Updated Workspace name.'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Updated Workspace description.'),
      'icon?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
      )
        .or('null')
        .describe('Updated Workspace icon.'),
    }),
  )
  .output(WorkspaceOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminWorkspacesWorkspaceUuidUsers = os
  .route({
    method: 'GET',
    path: '/v1/admin/workspaces/{workspace_uuid}/users',
    tags: ['beta.admin.workspaces'],
    summary: 'List Workspace Users',
    description: 'List the members of a Workspace, direct or through a group, with their roles.',
  })
  .input(
    type({
      workspace_uuid: type('string.uuid').describe('Workspace ID.'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000000')
        .describe('Page number to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of results per page.'),
      'include_inactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether to include deactivated and blocked members.'),
    }),
  )
  .output(AdminWorkspaceUsersOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AdminWorkspacesWorkspaceUuidUsers = os
  .route({
    method: 'PATCH',
    path: '/v1/admin/workspaces/{workspace_uuid}/users',
    tags: ['beta.admin.workspaces'],
    summary: 'Add Or Update Users Workspaces',
    description:
      'Add or update Workspace members.\n\nFor each member, either set its roles with `roles` or `role_names`, which replaces all the roles it has in\nthe Workspace, or change them with `add_roles`/`add_role_names` and `remove_roles`/`remove_role_names`,\nwhich keeps its other roles. Users who are not yet members are added with the given roles.',
  })
  .input(
    type({
      workspace_uuid: type('string.uuid').describe('Workspace ID.'),
      'members?': type(type(AdminWorkspaceMemberUpsertSingleINSchema).array())
        .or('null')
        .describe(
          "Workspace members to add or update. 'roles' or 'role_names' replace the member's roles; 'add_*' and 'remove_*' change them without touching the others.",
        ),
    }),
  )
  .output(AddOrUpdateUsersToWorkspaceOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminWorkspacesWorkspaceUuidAddUsers = os
  .route({
    method: 'POST',
    path: '/v1/admin/workspaces/{workspace_uuid}/add-users',
    tags: ['beta.admin.workspaces'],
    summary: 'Add Users Workspaces',
    description: 'Add members to a Workspace.',
  })
  .input(
    type({
      workspace_uuid: type('string.uuid').describe('Workspace ID.'),
      'members?': type(type(AdminWorkspaceMemberSingleINSchema).array())
        .or('null')
        .describe('Workspace members to add or update.'),
    }),
  )
  .output(AddUsersToWorkspaceOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminWorkspacesWorkspaceUuidRemoveUsers = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/workspaces/{workspace_uuid}/remove-users',
    tags: ['beta.admin.workspaces'],
    summary: 'Remove Users Workspaces',
    description: 'Remove members from a Workspace.',
  })
  .input(
    type({
      workspace_uuid: type('string.uuid').describe('Workspace ID.'),
      members: type(BaseWorkspaceMemberINSchema).array().describe('Workspace members to remove.'),
    }),
  )
  .output(RemoveWorkspaceMembersOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminRateLimit = os
  .route({
    method: 'GET',
    path: '/v1/admin/rate-limit',
    tags: ['beta.admin.billing'],
    summary: 'Get Rate Limits',
    description: 'Get Rate Limits',
  })
  .output(RateLimitsOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminSpendLimit = os
  .route({
    method: 'GET',
    path: '/v1/admin/spend-limit',
    tags: ['beta.admin.billing'],
    summary: 'Get Spend Limits',
    description:
      "Get the organization's monthly cap on what it is billed beyond its included usage, with this month's usage.\n\nThe spending limits on all usage (organization, workspace, user group, user, API key) are at\n`/v1/admin/spending-limits`.",
  })
  .output(LimitsOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminSpendLimit = os
  .route({
    method: 'POST',
    path: '/v1/admin/spend-limit',
    tags: ['beta.admin.billing'],
    summary: 'Update Spend Limits',
    description:
      "Set or remove the organization's monthly cap on what it is billed beyond its included usage.\n\nThe spending limits on all usage (organization, workspace, user group, user, API key) are at\n`/v1/admin/spending-limits`.",
  })
  .input(NewUsageLimitINSchema)
  .output(LimitsOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUsage = os
  .route({
    method: 'GET',
    path: '/v1/admin/usage',
    tags: ['beta.admin.billing'],
    summary: 'Monthly Usage and Pricing',
    description:
      "Return the organization's usage for a calendar month in a fixed, product-oriented format.\n\nThe response includes the applicable price catalog and currency. For custom time ranges, filters, grouping, and\npagination, use `POST /v1/admin/usage/query`.",
  })
  .input(
    type({
      'month?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Month to return usage for.'),
      'year?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Year to return usage for.'),
      'workspace_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Workspace ID to filter results.'),
      'api_zone?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                ApiZoneSchema,
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Regional inference zone to filter results.'),
        ).or('null'),
      ),
    }),
  )
  .output(UsageOUTJSONSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminAuditLogs = os
  .route({
    method: 'GET',
    path: '/v1/admin/audit-logs',
    tags: ['beta.admin.audit-logs'],
    summary: 'Get Audit Logs',
    description: 'List audit log entries for the Organization.',
  })
  .input(
    type({
      'actor_type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ActorTypeSchema).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Actor types to include in the audit log results.'),
        ).or('null'),
      ),
      'event_type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(AuditLogEventTypeSchema).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Event types to include in the audit log results.'),
        ).or('null'),
      ),
      'target_type?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(TargetTypeSchema).array(),
                ),
                type('unknown')
                  .pipe((data) => (data === 'null' ? null : data))
                  .to('null'),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Target resource types to include in the audit log results.'),
        ).or('null'),
      ),
      'actor_user_uuid?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter logs by the UUID of the user who performed the action.'),
      'sort?': type("'ascending' | 'descending'").describe('Sort order for audit log entries.'),
      'after?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Return audit log entries after this time.'),
      'before?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Return audit log entries before this time.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Maximum number of results to return.'),
    }),
  )
  .output(type(AuditLogOutSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUserGroups = os
  .route({
    method: 'GET',
    path: '/v1/admin/user-groups',
    tags: ['beta.admin.user-groups'],
    summary: 'Get User Groups',
    description: 'Get all user groups across the organization.',
  })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000000')
        .describe('Page number to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of results per page.'),
      'search?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Search term used to filter user groups by name.'),
      'workspace_uuid?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Filter groups to those assigned to this Workspace. Assignments to archived Workspaces never match.',
        ),
      'role?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
            ),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
        ),
    }),
  )
  .output(AdminUserGroupsOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUserGroups = os
  .route({
    method: 'POST',
    path: '/v1/admin/user-groups',
    tags: ['beta.admin.user-groups'],
    summary: 'Create User Group',
    description: 'Create a new user group.',
  })
  .input(AdminUserGroupInSchema)
  .output(AdminUserGroupOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUserGroupsProvisionWorkspace = os
  .route({
    method: 'POST',
    path: '/v1/admin/user-groups/provision-workspace',
    tags: ['beta.admin.user-groups'],
    summary: 'Provision Group To Workspace',
    description:
      'Deprecated: provision all users from a user group to a workspace with a specific role.\n\nUse `POST /user-groups/{group_uuid}/workspaces` with `role_names` to assign the group to a workspace, and\n`PATCH /user-groups/{group_uuid}/workspaces/{workspace_uuid}` to change the roles of an existing assignment.',
    deprecated: true,
    successStatus: 204,
  })
  .input(AdminProvisionGroupToWorkspaceInSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUserGroupsGroupUuid = os
  .route({
    method: 'GET',
    path: '/v1/admin/user-groups/{group_uuid}',
    tags: ['beta.admin.user-groups'],
    summary: 'Get User Group',
    description: 'Get a specific user group.',
  })
  .input(type({ group_uuid: type('string.uuid').describe('User group ID.') }))
  .output(AdminUserGroupOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminUserGroupsGroupUuid = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/user-groups/{group_uuid}',
    tags: ['beta.admin.user-groups'],
    summary: 'Delete User Group',
    description: 'Delete a user group.',
    successStatus: 204,
  })
  .input(type({ group_uuid: type('string.uuid').describe('User group ID.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AdminUserGroupsGroupUuid = os
  .route({
    method: 'PATCH',
    path: '/v1/admin/user-groups/{group_uuid}',
    tags: ['beta.admin.user-groups'],
    summary: 'Update User Group',
    description: 'Update User Group',
  })
  .input(
    type({
      group_uuid: type('string.uuid'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('Updated name of the user group.'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe(
          'Updated description of the user group. Pass an empty string to clear it; omit the field or pass null to leave it unchanged.',
        ),
    }),
  )
  .output(AdminUserGroupOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUserGroupsGroupUuidMembers = os
  .route({
    method: 'GET',
    path: '/v1/admin/user-groups/{group_uuid}/members',
    tags: ['beta.admin.user-groups'],
    summary: 'Get User Group Members',
    description: 'Get members of a user group.',
  })
  .input(
    type({
      group_uuid: type('string.uuid').describe('User group ID.'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 1000000')
        .describe('Page number to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of results per page.'),
    }),
  )
  .output(AdminUserGroupMembersOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUserGroupsGroupUuidMembers = os
  .route({
    method: 'POST',
    path: '/v1/admin/user-groups/{group_uuid}/members',
    tags: ['beta.admin.user-groups'],
    summary: 'Assign Users To Group',
    description: 'Assign users to a user group.',
    successStatus: 204,
  })
  .input(
    type({
      group_uuid: type('string.uuid'),
      user_uuids: type('string.uuid[]').describe('User IDs to add to the group.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminUserGroupsGroupUuidMembers = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/user-groups/{group_uuid}/members',
    tags: ['beta.admin.user-groups'],
    summary: 'Remove Users From Group',
    description: 'Remove users from a user group.',
    successStatus: 204,
  })
  .input(
    type({
      group_uuid: type('string.uuid'),
      user_uuids: type('string.uuid[]').describe('User IDs to add to the group.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminUserGroupsGroupUuidWorkspaces = os
  .route({
    method: 'GET',
    path: '/v1/admin/user-groups/{group_uuid}/workspaces',
    tags: ['beta.admin.user-groups'],
    summary: 'Get Group Workspace Assignments',
    description: 'List workspace assignments for a user group.',
  })
  .input(
    type({
      group_uuid: type('string.uuid').describe('User group ID.'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0')
        .describe('Page number to return.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 100')
        .describe('Maximum number of results per page.'),
    }),
  )
  .output(GroupWorkspaceAssignmentsOutSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminUserGroupsGroupUuidWorkspaces = os
  .route({
    method: 'POST',
    path: '/v1/admin/user-groups/{group_uuid}/workspaces',
    tags: ['beta.admin.user-groups'],
    summary: 'Assign Group To Workspace',
    description: 'Assign a user group to a workspace.',
    successStatus: 201,
  })
  .input(
    type({
      group_uuid: type('string.uuid').describe('User group ID.'),
      'role_names?': type(
        type(
          type(
            "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
          ).array(),
        ).and(type('unknown[] >= 1')),
      )
        .or('null')
        .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
      'roles?': type(
        type(type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema)).array()).and(
          type('unknown[] >= 1'),
        ),
      )
        .or('null')
        .describe("Role values to assign. Mutually exclusive with 'role_names'."),
      'role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
        .or('null')
        .describe("Deprecated single role value. Use 'role_names' instead."),
      workspace_uuid: type('string.uuid'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/user-groups/{group_uuid}/workspaces/{workspace_uuid}',
    tags: ['beta.admin.user-groups'],
    summary: 'Remove Group From Workspace',
    description: 'Remove a user group from a workspace.',
    successStatus: 204,
  })
  .input(
    type({
      group_uuid: type('string.uuid').describe('User group ID.'),
      workspace_uuid: type('string.uuid').describe('Workspace ID.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid = os
  .route({
    method: 'PATCH',
    path: '/v1/admin/user-groups/{group_uuid}/workspaces/{workspace_uuid}',
    tags: ['beta.admin.user-groups'],
    summary: 'Update Group Workspace Assignment',
    description:
      "Update the workspace role assignment for a user group.\n\nEither set the group's roles with `role_names` or `roles`, which replaces all the roles it has on the\nWorkspace, or change them with `add_role_names`/`add_roles` and `remove_role_names`/`remove_roles`, which\nkeeps its other roles.",
    successStatus: 204,
  })
  .input(
    type({
      group_uuid: type('string.uuid').describe('User group ID.'),
      workspace_uuid: type('string.uuid').describe('Workspace ID.'),
      'add_roles?': type(type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')))
        .or('null')
        .describe(
          "Role values to add to the existing roles. Mutually exclusive with 'add_role_names'.",
        ),
      'add_role_names?': type(
        type(
          type(
            "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
          ).array(),
        ).and(type('unknown[] >= 1')),
      )
        .or('null')
        .describe(
          "Simplified role names to add to the existing roles. Mutually exclusive with 'add_roles'.",
        ),
      'remove_roles?': type(
        type(type(StaticWorkspaceRolesSchema).array()).and(type('unknown[] >= 1')),
      )
        .or('null')
        .describe(
          "Role values to remove from the existing roles. Mutually exclusive with 'remove_role_names'.",
        ),
      'remove_role_names?': type(
        type(
          type(
            "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
          ).array(),
        ).and(type('unknown[] >= 1')),
      )
        .or('null')
        .describe(
          "Simplified role names to remove from the existing roles. Mutually exclusive with 'remove_roles'.",
        ),
      'role_names?': type(
        type(
          type(
            "'user' | 'dev' | 'mistral_code_user' | 'cloud_user' | 'workspace_contributor' | 'workspace_admin'",
          ).array(),
        ).and(type('unknown[] >= 1')),
      )
        .or('null')
        .describe("Simplified role names to assign. Mutually exclusive with 'roles'."),
      'roles?': type(
        type(type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema)).array()).and(
          type('unknown[] >= 1'),
        ),
      )
        .or('null')
        .describe("Role values to assign. Mutually exclusive with 'role_names'."),
      'role?': type(type(WorkspaceRoleSchema).or(StaticWorkspaceRolesSchema))
        .or('null')
        .describe("Deprecated single role value. Use 'role_names' instead."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1AdminUserGroupsGroupUuidOrganizationRole = os
  .route({
    method: 'PATCH',
    path: '/v1/admin/user-groups/{group_uuid}/organization-role',
    tags: ['beta.admin.user-groups'],
    summary: 'Update User Group Organization Role',
    description: 'Update the organization role for a user group.',
    successStatus: 204,
  })
  .input(
    type({
      group_uuid: type('string.uuid').describe('User group ID.'),
      organization_role: type(
        type("'member' | 'billing_manager' | 'organization_admin'").or(UserRoleSchema),
      )
        .or(StaticOrganizationRolesSchema)
        .describe(
          'Organization role to assign to the group: a role name (`member`, `billing_manager`, `organization_admin`) or a role UUID.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminApiKeys = os
  .route({
    method: 'GET',
    path: '/v1/admin/api-keys',
    tags: ['beta.admin.api-keys'],
    summary: 'Get Api Keys',
    description: 'List API keys for the Organization.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Maximum number of results to return.'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to skip before returning results.'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe(
          'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
        ),
    }),
  )
  .output(APIKeysExtendedOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminApiKeys = os
  .route({
    method: 'POST',
    path: '/v1/admin/api-keys',
    tags: ['beta.admin.api-keys'],
    summary: 'Create Api Key',
    description: 'Create a Workspace API key.',
  })
  .input(AdminCreateAPIKeyINSchema)
  .output(APIKeyOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AdminApiKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/v1/admin/api-keys/{key_id}',
    tags: ['beta.admin.api-keys'],
    summary: 'Delete Api Key',
    description: 'Delete an API key.',
  })
  .input(type({ key_id: type('string.uuid').describe('API key ID.') }))
  .output(DeleteAPIKeyOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AdminScimSync = os
  .route({
    method: 'POST',
    path: '/v1/admin/scim/sync',
    tags: ['beta.admin.scim'],
    summary: 'Trigger Scim Sync',
    description:
      'Trigger an on-demand SCIM synchronization for the Organization.\n\nRequires SAML authentication to be enabled and the Organization to be in SCIM\nuser provisioning mode. A dry run previews every change without applying it;\na real run applies the categories selected in `sync_config`. Only one run may\nbe active at a time — a conflicting request returns the already-active run.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(AdminScimSyncTriggerINSchema)
  .output(AdminScimSyncTriggerOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminScimSyncRunId = os
  .route({
    method: 'GET',
    path: '/v1/admin/scim/sync/{run_id}',
    tags: ['beta.admin.scim'],
    summary: 'Get Scim Sync Run',
    description:
      "Retrieve an on-demand SCIM synchronization run for the Organization.\n\nReturns the run's lifecycle status along with the preview or result summary\nonce the synchronization plan has been built.",
  })
  .input(
    type({ run_id: type('string.uuid').describe('Identifier of the SCIM synchronization run.') }),
  )
  .output(AdminScimSyncRunOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminAnalyticsVibeWorkUsageByUserStats = os
  .route({
    method: 'GET',
    path: '/v1/admin/analytics/vibe/work/usage/by_user_stats',
    tags: ['beta.admin.vibe-work-analytics'],
    summary: 'Usage by user',
    description: 'Get Vibe Work usage by user for a time range.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      start_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Start of the queried window, as a Unix timestamp in seconds.'),
      end_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('End of the queried window, as a Unix timestamp in seconds.'),
    }),
  )
  .output(VibeWorkByUserStatsOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminAnalyticsVibeWorkUsageByAgentStats = os
  .route({
    method: 'GET',
    path: '/v1/admin/analytics/vibe/work/usage/by_agent_stats',
    tags: ['beta.admin.vibe-work-analytics'],
    summary: 'Usage by agent',
    description: 'Get Vibe Work usage by agent for a time range.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      start_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Start of the queried window, as a Unix timestamp in seconds.'),
      end_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('End of the queried window, as a Unix timestamp in seconds.'),
    }),
  )
  .output(VibeWorkByAgentStatsOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminAnalyticsVibeWorkUsageByTimeStats = os
  .route({
    method: 'GET',
    path: '/v1/admin/analytics/vibe/work/usage/by_time_stats',
    tags: ['beta.admin.vibe-work-analytics'],
    summary: 'Usage over time',
    description: 'Get Vibe Work usage over time.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      start_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Start of the queried window, as a Unix timestamp in seconds.'),
      end_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('End of the queried window, as a Unix timestamp in seconds.'),
      'granularity?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'hour' | 'day' | 'week' | 'month'"),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Time interval used to group usage results.'),
    }),
  )
  .output(VibeWorkByTimeStatsOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminAnalyticsVibeCodeUsageByWorkspace = os
  .route({
    method: 'GET',
    path: '/v1/admin/analytics/vibe/code/usage/by_workspace',
    tags: ['beta.admin.vibe-code-analytics'],
    summary: 'Usage by workspace',
    description: 'Get Vibe Code usage for a Workspace.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      start_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Start of the queried window, as a Unix timestamp in seconds.'),
      end_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('End of the queried window, as a Unix timestamp in seconds.'),
      'workspace_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Workspace ID to filter results.'),
    }),
  )
  .output(VibeWorkspaceStatsOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AdminAnalyticsVibeCodeUsageByOrganization = os
  .route({
    method: 'GET',
    path: '/v1/admin/analytics/vibe/code/usage/by_organization',
    tags: ['beta.admin.vibe-code-analytics'],
    summary: 'Usage by organization',
    description: 'Get Vibe Code usage for the Organization.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      start_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Start of the queried window, as a Unix timestamp in seconds.'),
      end_time: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('End of the queried window, as a Unix timestamp in seconds.'),
    }),
  )
  .output(VibeOrganizationStatsOUTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
