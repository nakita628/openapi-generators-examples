import { oc } from '@orpc/contract'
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
  AliasListSchema,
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
  CreatePromptRequestSchema,
  CreatePromptVersionResponseSchema,
  CreateRealtimeSessionRequestSchema,
  CreateRealtimeSessionResponseSchema,
  CreateResponseRequestSchema,
  CreateResponseResponseSchema,
  CreateScorerRequestSchema,
  CreateServiceAccountRequestSchema,
  CreateSkillRequestSchema,
  CreateSkillVersionResponseSchema,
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
  DeletePromptResponseSchema,
  DeleteSkillResponseSchema,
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
  ListPromptVersionsResponseSchema,
  ListPromptsResponseSchema,
  ListScorersResponseSchema,
  ListServiceAccountRolesResponseSchema,
  ListServiceAccountsResponseSchema,
  ListSharingResponseSchema,
  ListSkillVersionsResponseSchema,
  ListSkillsResponseSchema,
  ListSortDirectionSchema,
  ListSortFieldSchema,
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
  PromptDefinitionSchema,
  PromptSchema,
  PublicAuthenticationMethodSchema,
  QueryWorkflowResponseSchema,
  RRFRetrieverSchema,
  RateLimitsOUTSchema,
  ReactivateUserOUTSchema,
  RegistrySharingScopeSchema,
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
  ShareRelationSchema,
  SharingSchema,
  SignalWorkflowResponseSchema,
  SkillDefinitionSchema,
  SkillSchema,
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
  VoiceKindSchema,
  VoiceListPageSchema,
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
} from './components'

export const contract = {
  getV2Prompts: oc
    .route({
      method: 'GET',
      path: '/v2/prompts',
      tags: ['beta.prompts'],
      summary: 'ListPrompts',
      description: 'ListPrompts',
      successDescription: 'Success',
    })
    .input(
      v.object({
        pageSize: v.optional(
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
        ),
        pageToken: v.optional(v.string()),
        alias: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'sort.field': v.optional(
          v.pipe(ListSortFieldSchema, v.description('Defaults to created_at when omitted.')),
        ),
        'sort.direction': v.optional(
          v.pipe(
            ListSortDirectionSchema,
            v.description(
              'Defaults to descending for timestamp fields and ascending for text fields.',
            ),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            ),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.string(),
            v.description('REST-friendly alias for sort.direction. Supported values: asc, desc.'),
          ),
        ),
      }),
    )
    .output(ListPromptsResponseSchema),
  postV2Prompts: oc
    .route({
      method: 'POST',
      path: '/v2/prompts',
      tags: ['beta.prompts'],
      summary: 'CreatePrompt',
      description: 'CreatePrompt',
      successDescription: 'Success',
    })
    .input(CreatePromptRequestSchema)
    .output(PromptSchema),
  getV2PromptsPromptId: oc
    .route({
      method: 'GET',
      path: '/v2/prompts/{prompt_id}',
      tags: ['beta.prompts'],
      summary: 'GetPrompt',
      description: 'GetPrompt',
      successDescription: 'Success',
    })
    .input(
      v.object({
        prompt_id: v.string(),
        version: v.optional(
          v.pipe(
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
            v.metadata({ examples: [1] }),
          ),
        ),
        alias: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(PromptSchema),
  deleteV2PromptsPromptId: oc
    .route({
      method: 'DELETE',
      path: '/v2/prompts/{prompt_id}',
      tags: ['beta.prompts'],
      summary: 'DeletePrompt',
      description: 'DeletePrompt',
      successDescription: 'Success',
    })
    .input(v.object({ prompt_id: v.string() }))
    .output(DeletePromptResponseSchema),
  patchV2PromptsPromptId: oc
    .route({
      method: 'PATCH',
      path: '/v2/prompts/{prompt_id}',
      tags: ['beta.prompts'],
      summary: 'UpdatePrompt',
      description: 'UpdatePrompt',
      successDescription: 'Success',
    })
    .input(
      v.object({
        prompt_id: v.string(),
        title: v.optional(v.pipe(v.nullable(v.string()), v.description('Display title.'))),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Display description.')),
        ),
        sharingScope: v.optional(RegistrySharingScopeSchema),
        workspaceRelation: v.optional(ShareRelationSchema),
      }),
    )
    .output(PromptSchema),
  getV2PromptsPromptIdVersions: oc
    .route({
      method: 'GET',
      path: '/v2/prompts/{prompt_id}/versions',
      tags: ['beta.prompts'],
      summary: 'ListPromptVersions',
      description: 'ListPromptVersions',
      successDescription: 'Success',
    })
    .input(v.object({ prompt_id: v.string() }))
    .output(ListPromptVersionsResponseSchema),
  postV2PromptsPromptIdVersions: oc
    .route({
      method: 'POST',
      path: '/v2/prompts/{prompt_id}/versions',
      tags: ['beta.prompts'],
      summary: 'CreatePromptVersion',
      description: 'CreatePromptVersion',
      successDescription: 'Success',
    })
    .input(
      v.object({
        prompt_id: v.string(),
        definition: PromptDefinitionSchema,
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(
          v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
        ),
      }),
    )
    .output(CreatePromptVersionResponseSchema),
  getV2PromptsPromptIdVersionsVersion: oc
    .route({
      method: 'GET',
      path: '/v2/prompts/{prompt_id}/versions/{version}',
      tags: ['beta.prompts'],
      summary: 'GetPromptVersion',
      description: 'GetPromptVersion',
      successDescription: 'Success',
    })
    .input(
      v.object({
        prompt_id: v.string(),
        version: v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(PromptSchema),
  patchV2PromptsPromptIdVersionsVersion: oc
    .route({
      method: 'PATCH',
      path: '/v2/prompts/{prompt_id}/versions/{version}',
      tags: ['beta.prompts'],
      summary: 'UpdatePromptVersionMetadata',
      description: 'UpdatePromptVersionMetadata',
      successDescription: 'Success',
    })
    .input(
      v.object({
        prompt_id: v.string(),
        version: v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(AliasListSchema),
      }),
    )
    .output(PromptSchema),
  getV2Skills: oc
    .route({
      method: 'GET',
      path: '/v2/skills',
      tags: ['beta.skills'],
      summary: 'ListSkills',
      description: 'ListSkills',
      successDescription: 'Success',
    })
    .input(
      v.object({
        pageSize: v.optional(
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
        ),
        pageToken: v.optional(v.string()),
        alias: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
            ),
          ),
        ),
        'sort.field': v.optional(
          v.pipe(ListSortFieldSchema, v.description('Defaults to created_at when omitted.')),
        ),
        'sort.direction': v.optional(
          v.pipe(
            ListSortDirectionSchema,
            v.description(
              'Defaults to descending for timestamp fields and ascending for text fields.',
            ),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            ),
          ),
        ),
        sort_direction: v.optional(
          v.pipe(
            v.string(),
            v.description('REST-friendly alias for sort.direction. Supported values: asc, desc.'),
          ),
        ),
      }),
    )
    .output(ListSkillsResponseSchema),
  postV2Skills: oc
    .route({
      method: 'POST',
      path: '/v2/skills',
      tags: ['beta.skills'],
      summary: 'CreateSkill',
      description: 'CreateSkill',
      successDescription: 'Success',
    })
    .input(CreateSkillRequestSchema)
    .output(SkillSchema),
  getV2SkillsSkillId: oc
    .route({
      method: 'GET',
      path: '/v2/skills/{skill_id}',
      tags: ['beta.skills'],
      summary: 'GetSkill',
      description: 'GetSkill',
      successDescription: 'Success',
    })
    .input(
      v.object({
        skill_id: v.string(),
        version: v.optional(
          v.pipe(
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
            v.metadata({ examples: [1] }),
          ),
        ),
        alias: v.optional(v.string()),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(SkillSchema),
  deleteV2SkillsSkillId: oc
    .route({
      method: 'DELETE',
      path: '/v2/skills/{skill_id}',
      tags: ['beta.skills'],
      summary: 'DeleteSkill',
      description: 'DeleteSkill',
      successDescription: 'Success',
    })
    .input(v.object({ skill_id: v.string() }))
    .output(DeleteSkillResponseSchema),
  patchV2SkillsSkillId: oc
    .route({
      method: 'PATCH',
      path: '/v2/skills/{skill_id}',
      tags: ['beta.skills'],
      summary: 'UpdateSkill',
      description: 'UpdateSkill',
      successDescription: 'Success',
    })
    .input(
      v.object({
        skill_id: v.string(),
        sharingScope: v.optional(RegistrySharingScopeSchema),
        workspaceRelation: v.optional(ShareRelationSchema),
      }),
    )
    .output(SkillSchema),
  getV2SkillsSkillIdVersions: oc
    .route({
      method: 'GET',
      path: '/v2/skills/{skill_id}/versions',
      tags: ['beta.skills'],
      summary: 'ListSkillVersions',
      description: 'ListSkillVersions',
      successDescription: 'Success',
    })
    .input(v.object({ skill_id: v.string() }))
    .output(ListSkillVersionsResponseSchema),
  postV2SkillsSkillIdVersions: oc
    .route({
      method: 'POST',
      path: '/v2/skills/{skill_id}/versions',
      tags: ['beta.skills'],
      summary: 'CreateSkillVersion',
      description: 'CreateSkillVersion',
      successDescription: 'Success',
    })
    .input(
      v.object({
        skill_id: v.string(),
        definition: SkillDefinitionSchema,
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(
          v.pipe(v.array(v.string()), v.description('Aliases pointing to this version.')),
        ),
      }),
    )
    .output(CreateSkillVersionResponseSchema),
  getV2SkillsSkillIdVersionsVersion: oc
    .route({
      method: 'GET',
      path: '/v2/skills/{skill_id}/versions/{version}',
      tags: ['beta.skills'],
      summary: 'GetSkillVersion',
      description: 'GetSkillVersion',
      successDescription: 'Success',
    })
    .input(
      v.object({
        skill_id: v.string(),
        version: v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(SkillSchema),
  patchV2SkillsSkillIdVersionsVersion: oc
    .route({
      method: 'PATCH',
      path: '/v2/skills/{skill_id}/versions/{version}',
      tags: ['beta.skills'],
      summary: 'UpdateSkillVersionMetadata',
      description: 'UpdateSkillVersionMetadata',
      successDescription: 'Success',
    })
    .input(
      v.object({
        skill_id: v.string(),
        version: v.pipe(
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
          v.metadata({ examples: [1] }),
        ),
        notes: v.optional(v.pipe(v.nullable(v.string()), v.description('Notes for this version.'))),
        aliases: v.optional(AliasListSchema),
      }),
    )
    .output(SkillSchema),
  postV1AudioSpeech: oc
    .route({
      method: 'POST',
      path: '/v1/audio/speech',
      tags: ['audio.speech'],
      summary: 'Speech',
      description: 'Speech',
      successDescription: 'Speech audio data.',
    })
    .input(SpeechRequestSchema)
    .output(
      v.strictObject({
        audio_data: v.pipe(v.string(), v.description('Base64 encoded audio data')),
      }),
    ),
  getV1Models: oc
    .route({
      method: 'GET',
      path: '/v1/models',
      tags: ['models'],
      summary: 'List Models',
      description: 'List all models available to the user.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        provider: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        model: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(ModelListSchema),
  getV1ModelsModelId: oc
    .route({
      method: 'GET',
      path: '/v1/models/{model_id}',
      tags: ['models'],
      summary: 'Retrieve Model',
      description: 'Retrieve information about a model.',
      successDescription: 'Successful Response',
    })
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
    ),
  deleteV1ModelsModelId: oc
    .route({
      method: 'DELETE',
      path: '/v1/models/{model_id}',
      tags: ['models'],
      summary: 'Delete Model',
      description: 'Delete a fine-tuned model.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        model_id: v.pipe(
          v.string(),
          v.description('The ID of the model to delete.'),
          v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
        ),
      }),
    )
    .output(DeleteModelResponseSchema),
  postV1Responses: oc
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
    .output(CreateResponseResponseSchema),
  postV1ResponsesInputTokens: oc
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
    .output(CountResponseInputTokensResponseSchema),
  postV1ClientSessions: oc
    .route({
      method: 'POST',
      path: '/v1/client/sessions',
      tags: ['realtime.sessions'],
      summary: 'Create Client Session',
      description: 'Create a client session. Requires the `create_client_session` permission.',
      successStatus: 201,
      successDescription: 'Successful Response',
    })
    .input(
      v.union([
        v.intersect([
          CreateRealtimeSessionRequestSchema,
          v.object({ purpose: v.literal('realtime') }),
        ]),
      ]),
    )
    .output(CreateRealtimeSessionResponseSchema),
  getV1ServiceAccounts: oc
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
      v.object({
        workspace_id: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        include_deleted: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        q: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        order: v.optional(v.optional(SortOrderSchema, 'asc')),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(9223372036854776000),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.gtValue(0),
          v.maxValue(500),
        ),
      }),
    )
    .output(ListServiceAccountsResponseSchema),
  postV1ServiceAccounts: oc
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
    .output(ServiceAccountSchema),
  getV1ServiceAccountsAssignableRoles: oc
    .route({
      method: 'GET',
      path: '/v1/service-accounts/assignable-roles',
      tags: ['beta.service_accounts'],
      summary: 'List Assignable Service Account Roles',
      description:
        'List the workspace roles that can be assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      successDescription: 'Successful Response',
    })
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
    .output(ListAssignableServiceAccountRolesResponseSchema),
  getV1ServiceAccountsServiceAccountId: oc
    .route({
      method: 'GET',
      path: '/v1/service-accounts/{service_account_id}',
      tags: ['beta.service_accounts'],
      summary: 'Get Service Account',
      description:
        'Retrieve a service account.\n\nRequires the `see_all_workspace_service_accounts` or `read_workspace_service_account` permission.',
      successDescription: 'Successful Response',
    })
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
    .output(ServiceAccountSchema),
  deleteV1ServiceAccountsServiceAccountId: oc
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
    .input(
      v.object({
        service_account_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV1ServiceAccountsServiceAccountId: oc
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
    .output(ServiceAccountSchema),
  getV1ServiceAccountsServiceAccountIdRoles: oc
    .route({
      method: 'GET',
      path: '/v1/service-accounts/{service_account_id}/roles',
      tags: ['beta.service_accounts'],
      summary: 'List Service Account Roles',
      description:
        'List the workspace roles assigned to a service account.\n\nRequires the Workspace admin (`workspace_admin`) role.',
      successDescription: 'Successful Response',
    })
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
    .output(ListServiceAccountRolesResponseSchema),
  putV1ServiceAccountsServiceAccountIdRoles: oc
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
    .output(ListServiceAccountRolesResponseSchema),
  getV1Conversations: oc
    .route({
      method: 'GET',
      path: '/v1/conversations',
      tags: ['beta.conversations'],
      summary: 'List all created conversations.',
      description: 'Retrieve a list of conversation entities sorted by creation time.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.any(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.array(v.union([ModelConversationSchema, AgentConversationSchema]))),
  postV1Conversations: oc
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
    .output(ConversationResponseSchema),
  getV1ConversationsConversationId: oc
    .route({
      method: 'GET',
      path: '/v1/conversations/{conversation_id}',
      tags: ['beta.conversations'],
      summary: 'Retrieve a conversation information.',
      description: 'Given a conversation_id retrieve a conversation entity with its attributes.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation from which we are fetching metadata.'),
        ),
      }),
    )
    .output(v.union([ModelConversationSchema, AgentConversationSchema])),
  postV1ConversationsConversationId: oc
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation to which we append entries.'),
        ),
      }),
    )
    .output(ConversationResponseSchema),
  deleteV1ConversationsConversationId: oc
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation from which we are fetching metadata.'),
        ),
      }),
    ),
  getV1ConversationsConversationIdHistory: oc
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation from which we are fetching entries.'),
        ),
      }),
    )
    .output(ConversationHistorySchema),
  getV1ConversationsConversationIdMessages: oc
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation from which we are fetching messages.'),
        ),
      }),
    )
    .output(ConversationMessagesSchema),
  postV1ConversationsConversationIdRestart: oc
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the original conversation which is being restarted.'),
        ),
      }),
    )
    .output(ConversationResponseSchema),
  getV1Agents: oc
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
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.description('Page number (0-indexed)'),
            v.metadata({ default: 0 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '20',
            ),
            v.description('Number of agents per page'),
            v.metadata({ default: 20 }),
          ),
        ),
        deployment_chat: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(RequestSourceSchema),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by agent name'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Search agents by name or ID'),
          ),
        ),
        id: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.any(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(v.array(AgentSchema)),
  postV1Agents: oc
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
    .output(AgentSchema),
  getV1AgentsPages: oc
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
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '20',
            ),
            v.description('Number of agents per page'),
            v.metadata({ default: 20 }),
          ),
        ),
        deployment_chat: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(RequestSourceSchema),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by agent name'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Search agents by name or ID'),
          ),
        ),
        id: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.any(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
            ),
          ),
        ),
      }),
    )
    .output(AgentListPageSchema),
  getV1AgentsAgentId: oc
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
      v.object({
        agent_id: v.string(),
        agent_version: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(AgentSchema),
  deleteV1AgentsAgentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/agents/{agent_id}',
      tags: ['beta.agents'],
      summary: 'Delete an agent entity.',
      description: 'Delete an agent entity.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ agent_id: v.string() })),
  patchV1AgentsAgentId: oc
    .route({
      method: 'PATCH',
      path: '/v1/agents/{agent_id}',
      tags: ['beta.agents'],
      summary: 'Update an agent entity.',
      description: 'Update an agent attributes and create a new version.',
      successDescription: 'Successful Response',
    })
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
        completion_args: v.optional(CompletionArgsSchema),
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
    .output(AgentSchema),
  patchV1AgentsAgentIdVersion: oc
    .route({
      method: 'PATCH',
      path: '/v1/agents/{agent_id}/version',
      tags: ['beta.agents'],
      summary: 'Update an agent version.',
      description: 'Switch the version of an agent.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.string(),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AgentSchema),
  getV1AgentsAgentIdVersions: oc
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
      v.object({
        agent_id: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.description('Page number (0-indexed)'),
            v.metadata({ default: 0 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.description('Number of versions per page'),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.array(AgentSchema)),
  getV1AgentsAgentIdVersionsVersion: oc
    .route({
      method: 'GET',
      path: '/v1/agents/{agent_id}/versions/{version}',
      tags: ['beta.agents'],
      summary: 'Retrieve a specific version of an agent.',
      description: 'Get a specific agent version by version number.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ agent_id: v.string(), version: v.string() }))
    .output(AgentSchema),
  getV1AgentsAgentIdAliases: oc
    .route({
      method: 'GET',
      path: '/v1/agents/{agent_id}/aliases',
      tags: ['beta.agents'],
      summary: 'List all aliases for an agent.',
      description: 'Retrieve all version aliases for a specific agent.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ agent_id: v.string() }))
    .output(v.array(AgentAliasResponseSchema)),
  putV1AgentsAgentIdAliases: oc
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
      v.object({
        agent_id: v.string(),
        alias: v.pipe(
          v.string(),
          v.regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        version: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(AgentAliasResponseSchema),
  deleteV1AgentsAgentIdAliases: oc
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
      v.object({
        agent_id: v.string(),
        alias: v.pipe(
          v.string(),
          v.regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
  postV1ConversationsStream: oc
    .route({
      method: 'POST',
      path: '/v1/conversations#stream',
      tags: ['beta.conversations'],
      summary: 'Create a conversation and append entries to it.',
      description:
        'Create a new conversation, using a base model or an agent and append entries. Completion and tool executions are run and the response is appended to the conversation.Use the returned conversation_id to continue the conversation.',
      successDescription: 'Successful Response',
    })
    .input(ConversationStreamRequestSchema),
  postV1ConversationsConversationIdStream: oc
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the conversation to which we append entries.'),
        ),
      }),
    ),
  postV1ConversationsConversationIdRestartStream: oc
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
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('ID of the original conversation which is being restarted.'),
        ),
      }),
    ),
  getV1Files: oc
    .route({
      method: 'GET',
      path: '/v1/files',
      tags: ['files'],
      summary: 'List Files',
      description: "Returns a list of files that belong to the user's organization.",
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        include_total: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        sample_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SampleTypeSchema),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SourceSchema),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        search: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        purpose: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                FilePurposeSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        mimetypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(ListFilesResponseSchema),
  postV1Files: oc
    .route({
      method: 'POST',
      path: '/v1/files',
      tags: ['files'],
      summary: 'Upload File',
      description:
        'Upload a file that can be used across various endpoints.\n\nThe size of individual files can be a maximum of 512 MB.\n\nPlease contact us if you need to increase these storage limits.',
    })
    .output(CreateFileResponseSchema),
  getV1FilesFileId: oc
    .route({
      method: 'GET',
      path: '/v1/files/{file_id}',
      tags: ['files'],
      summary: 'Retrieve File',
      description: 'Returns information about a specific file.',
    })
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
    .output(GetFileResponseSchema),
  deleteV1FilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/v1/files/{file_id}',
      tags: ['files'],
      summary: 'Delete File',
      description: 'Delete a file.',
    })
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
    .output(DeleteFileResponseSchema),
  getV1FilesFileIdContent: oc
    .route({
      method: 'GET',
      path: '/v1/files/{file_id}/content',
      tags: ['files'],
      summary: 'Download File',
      description: 'Download a file',
    })
    .input(
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1FilesFileIdUrl: oc
    .route({
      method: 'GET',
      path: '/v1/files/{file_id}/url',
      tags: ['files'],
      summary: 'Get Signed Url',
      description: 'Get Signed Url',
    })
    .input(
      v.object({
        file_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        expiry: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.description(
              'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
      }),
    )
    .output(GetSignedUrlResponseSchema),
  patchV1FineTuningModelsModelId: oc
    .route({
      method: 'PATCH',
      path: '/v1/fine_tuning/models/{model_id}',
      tags: ['models'],
      summary: 'Update Fine Tuned Model',
      description: 'Update a model name or description.',
    })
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
    ),
  postV1FineTuningModelsModelIdArchive: oc
    .route({
      method: 'POST',
      path: '/v1/fine_tuning/models/{model_id}/archive',
      tags: ['models'],
      summary: 'Archive Fine Tuned Model',
      description: 'Archive a fine-tuned model.',
    })
    .input(
      v.object({
        model_id: v.pipe(
          v.string(),
          v.description('The ID of the model to archive.'),
          v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
        ),
      }),
    )
    .output(ArchiveModelResponseSchema),
  deleteV1FineTuningModelsModelIdArchive: oc
    .route({
      method: 'DELETE',
      path: '/v1/fine_tuning/models/{model_id}/archive',
      tags: ['models'],
      summary: 'Unarchive Fine Tuned Model',
      description: 'Un-archive a fine-tuned model.',
    })
    .input(
      v.object({
        model_id: v.pipe(
          v.string(),
          v.description('The ID of the model to unarchive.'),
          v.metadata({ examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'] }),
        ),
      }),
    )
    .output(UnarchiveModelResponseSchema),
  getV1BatchJobs: oc
    .route({
      method: 'GET',
      path: '/v1/batch/jobs',
      tags: ['batch'],
      summary: 'Get Batch Jobs',
      description: 'Get a list of batch jobs for your organization and user.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        model: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        agent_id: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.any(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        created_after: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        created_by_me: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(BatchJobStatusSchema),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        order_by: v.optional(v.optional(v.picklist(['created', '-created']), '-created')),
      }),
    )
    .output(ListBatchJobsResponseSchema),
  postV1BatchJobs: oc
    .route({
      method: 'POST',
      path: '/v1/batch/jobs',
      tags: ['batch'],
      summary: 'Create Batch Job',
      description: 'Create a new batch job, it will be queued for processing.',
    })
    .input(CreateBatchJobRequestSchema)
    .output(BatchJobSchema),
  getV1BatchJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/batch/jobs/{job_id}',
      tags: ['batch'],
      summary: 'Get Batch Job',
      description:
        'Get a batch job details by its UUID.\n\nArgs:\n    inline: If True, return results inline in the response.',
    })
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        inline: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(BatchJobSchema),
  deleteV1BatchJobsJobId: oc
    .route({
      method: 'DELETE',
      path: '/v1/batch/jobs/{job_id}',
      tags: ['batch'],
      summary: 'Delete Batch Job',
      description: 'Request the deletion of a batch job.',
    })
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
    .output(DeleteBatchJobResponseSchema),
  postV1BatchJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/batch/jobs/{job_id}/cancel',
      tags: ['batch'],
      summary: 'Cancel Batch Job',
      description: 'Request the cancellation of a batch job.',
    })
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
    .output(BatchJobSchema),
  postV1ChatCompletions: oc
    .route({
      method: 'POST',
      path: '/v1/chat/completions',
      tags: ['chat'],
      summary: 'Chat Completion',
      description: 'Chat Completion',
      successDescription: 'Successful Response',
    })
    .input(ChatCompletionRequestSchema)
    .output(ChatCompletionResponseSchema),
  postV1FimCompletions: oc
    .route({
      method: 'POST',
      path: '/v1/fim/completions',
      tags: ['fim'],
      summary: 'Fim Completion',
      description: 'FIM completion.',
      successDescription: 'Successful Response',
    })
    .input(FIMCompletionRequestSchema)
    .output(FIMCompletionResponseSchema),
  postV1AgentsCompletions: oc
    .route({
      method: 'POST',
      path: '/v1/agents/completions',
      tags: ['agents'],
      summary: 'Agents Completion',
      description: 'Agents Completion',
      successDescription: 'Successful Response',
    })
    .input(AgentsCompletionRequestSchema)
    .output(ChatCompletionResponseSchema),
  postV1Embeddings: oc
    .route({
      method: 'POST',
      path: '/v1/embeddings',
      tags: ['embeddings'],
      summary: 'Embeddings',
      description: 'Embeddings',
      successDescription: 'Successful Response',
    })
    .input(EmbeddingRequestSchema)
    .output(EmbeddingResponseSchema),
  postV1Moderations: oc
    .route({
      method: 'POST',
      path: '/v1/moderations',
      tags: ['classifiers'],
      summary: 'Moderations',
      description: 'Moderations',
      successDescription: 'Successful Response',
    })
    .input(ModerationRequestSchema)
    .output(ModerationResponseSchema),
  postV1ChatModerations: oc
    .route({
      method: 'POST',
      path: '/v1/chat/moderations',
      tags: ['classifiers'],
      summary: 'Chat Moderations',
      description: 'Chat Moderations',
      successDescription: 'Successful Response',
    })
    .input(ChatModerationRequestSchema)
    .output(ModerationResponseSchema),
  postV1Ocr: oc
    .route({
      method: 'POST',
      path: '/v1/ocr',
      tags: ['ocr'],
      summary: 'OCR',
      description: 'OCR',
      successDescription: 'Successful Response',
    })
    .input(OCRRequestSchema)
    .output(OCRResponseSchema),
  postV1Classifications: oc
    .route({
      method: 'POST',
      path: '/v1/classifications',
      tags: ['classifiers'],
      summary: 'Classifications',
      description: 'Classifications',
      successDescription: 'Successful Response',
    })
    .input(ClassificationRequestSchema)
    .output(ClassificationResponseSchema),
  postV1ChatClassifications: oc
    .route({
      method: 'POST',
      path: '/v1/chat/classifications',
      tags: ['classifiers'],
      summary: 'Chat Classifications',
      description: 'Chat Classifications',
      successDescription: 'Successful Response',
    })
    .input(ChatClassificationRequestSchema)
    .output(ClassificationResponseSchema),
  postV1AudioTranscriptions: oc
    .route({
      method: 'POST',
      path: '/v1/audio/transcriptions',
      tags: ['audio.transcriptions'],
      summary: 'Create Transcription',
      description: 'Create Transcription',
      successDescription: 'Successful Response',
    })
    .output(TranscriptionResponseSchema),
  postV1AudioTranscriptionsStream: oc.route({
    method: 'POST',
    path: '/v1/audio/transcriptions#stream',
    tags: ['audio.transcriptions'],
    summary: 'Create Streaming Transcription (SSE)',
    description: 'Create Streaming Transcription (SSE)',
    successDescription: 'Stream of transcription events',
  }),
  getV1Libraries: oc
    .route({
      method: 'GET',
      path: '/v1/libraries',
      tags: ['beta.libraries'],
      summary: 'List all libraries you have access to.',
      description: 'List all libraries that you have created or have been shared with you.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Continuation token from a previous response's next_page_token. Preferred over `page`.",
            ),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.description(
              'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
            ),
            v.metadata({ deprecated: true, default: 0 }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Case-insensitive search on the library name.'),
          ),
        ),
        filter_owned_by_me: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Deprecated: this parameter will be removed in a future version.'),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(ListLibrariesResponseSchema),
  postV1Libraries: oc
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
    .output(LibrarySchema),
  getV1LibrariesLibraryId: oc
    .route({
      method: 'GET',
      path: '/v1/libraries/{library_id}',
      tags: ['beta.libraries'],
      summary: 'Detailed information about a specific Library.',
      description: 'Given a library id, details information about that Library.',
      successDescription: 'Successful Response',
    })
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
    .output(LibrarySchema),
  putV1LibrariesLibraryId: oc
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
    .output(LibrarySchema),
  deleteV1LibrariesLibraryId: oc
    .route({
      method: 'DELETE',
      path: '/v1/libraries/{library_id}',
      tags: ['beta.libraries'],
      summary: "Delete a library and all of it's document.",
      description:
        'Given a library id, deletes it together with all documents that have been uploaded to that library. Warning: the response will change from 200 (returning the deleted library) to 204 No Content in a future version.',
      successDescription: 'Library deleted (deprecated, will be removed in favor of 204).',
    })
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
    .output(LibrarySchema),
  patchV1LibrariesLibraryId: oc
    .route({
      method: 'PATCH',
      path: '/v1/libraries/{library_id}',
      tags: ['beta.libraries'],
      summary: 'Update a library.',
      description: 'Given a library id, you can update the name and description.',
      successDescription: 'Successful Response',
    })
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
    .output(LibrarySchema),
  getV1LibrariesLibraryIdDocuments: oc
    .route({
      method: 'GET',
      path: '/v1/libraries/{library_id}/documents',
      tags: ['beta.libraries.documents'],
      summary: 'List documents in a given library.',
      description: 'Given a library, lists the document that have been uploaded to that library.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        library_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        search: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        filters_attributes: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Deprecated: this parameter will be removed in a future version.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        sort_by: v.optional(v.optional(v.string(), 'created_at')),
        sort_order: v.optional(v.optional(v.string(), 'desc')),
      }),
    )
    .output(ListDocumentsResponseSchema),
  postV1LibrariesLibraryIdDocuments: oc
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
    .output(DocumentSchema),
  getV1LibrariesLibraryIdDocumentsDocumentId: oc
    .route({
      method: 'GET',
      path: '/v1/libraries/{library_id}/documents/{document_id}',
      tags: ['beta.libraries.documents'],
      summary: 'Retrieve the metadata of a specific document.',
      description:
        'Given a library and a document in this library, you can retrieve the metadata of that document.',
      successDescription: 'Successful Response',
    })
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
    .output(DocumentSchema),
  putV1LibrariesLibraryIdDocumentsDocumentId: oc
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
    .output(DocumentSchema),
  deleteV1LibrariesLibraryIdDocumentsDocumentId: oc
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
    ),
  patchV1LibrariesLibraryIdDocumentsDocumentId: oc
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
    .output(DocumentSchema),
  getV1LibrariesLibraryIdDocumentsDocumentIdTextContent: oc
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
        page_start: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        page_end: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    )
    .output(DocumentTextContentSchema),
  getV1LibrariesLibraryIdDocumentsDocumentIdStatus: oc
    .route({
      method: 'GET',
      path: '/v1/libraries/{library_id}/documents/{document_id}/status',
      tags: ['beta.libraries.documents'],
      summary: 'Retrieve the processing status of a specific document.',
      description:
        'Given a library and a document in that library, retrieve the processing status of that document.',
      successDescription: 'Successful Response',
    })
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
    .output(ProcessingStatusSchema),
  getV1LibrariesLibraryIdDocumentsDocumentIdSignedUrl: oc
    .route({
      method: 'GET',
      path: '/v1/libraries/{library_id}/documents/{document_id}/signed-url',
      tags: ['beta.libraries.documents'],
      summary: 'Retrieve the signed URL of a specific document.',
      description:
        'Given a library and a document in that library, retrieve the signed URL of a specific document.The url will expire after 30 minutes and can be accessed by anyone with the link.',
      successDescription: 'Successful Response',
    })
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
    .output(v.string()),
  getV1LibrariesLibraryIdDocumentsDocumentIdExtractedTextSignedUrl: oc
    .route({
      method: 'GET',
      path: '/v1/libraries/{library_id}/documents/{document_id}/extracted-text-signed-url',
      tags: ['beta.libraries.documents'],
      summary: 'Retrieve the signed URL of text extracted from a given document.',
      description:
        'Given a library and a document in that library, retrieve the signed URL of text extracted. For documents that are sent to the OCR this returns the result of the OCR queries.',
      successDescription: 'Successful Response',
    })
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
    .output(v.string()),
  postV1LibrariesLibraryIdDocumentsDocumentIdReprocess: oc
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
    ),
  getV1LibrariesLibraryIdShare: oc
    .route({
      method: 'GET',
      path: '/v1/libraries/{library_id}/share',
      tags: ['beta.libraries.accesses'],
      summary: 'List all of the access to this library.',
      description: 'Given a library, list all of the Entity that have access and to what level.',
      successDescription: 'Successful Response',
    })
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
    .output(ListSharingResponseSchema),
  putV1LibrariesLibraryIdShare: oc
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
    .output(SharingSchema),
  deleteV1LibrariesLibraryIdShare: oc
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
    )
    .output(SharingSchema),
  getV1ObservabilityDatasets: oc
    .route({
      method: 'GET',
      path: '/v1/observability/datasets',
      tags: ['beta.observability.datasets'],
      summary: 'List existing datasets',
      description: 'List existing datasets',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        q: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(ListDatasetsResponseSchema),
  postV1ObservabilityDatasets: oc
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
    .output(DatasetSchema),
  getV1ObservabilityDatasetsDatasetId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/datasets/{dataset_id}',
      tags: ['beta.observability.datasets'],
      summary: 'Get dataset by ID or slug',
      description: 'Get dataset by ID or slug',
      successDescription: 'Successful Response',
    })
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
    .output(DatasetPreviewSchema),
  deleteV1ObservabilityDatasetsDatasetId: oc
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
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
      }),
    ),
  patchV1ObservabilityDatasetsDatasetId: oc
    .route({
      method: 'PATCH',
      path: '/v1/observability/datasets/{dataset_id}',
      tags: ['beta.observability.datasets'],
      summary: 'Patch dataset',
      description: 'Patch dataset',
      successDescription: 'Successful Response',
    })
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
    .output(DatasetPreviewSchema),
  getV1ObservabilityDatasetsDatasetIdRecords: oc
    .route({
      method: 'GET',
      path: '/v1/observability/datasets/{dataset_id}/records',
      tags: ['beta.observability.datasets'],
      summary: 'List existing records in the dataset',
      description: 'List existing records in the dataset',
      successDescription: 'Successful Response',
    })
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
            v.union([
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Only the records of this split: those whose label at `split_path` equals it, as text.',
            ),
          ),
        ),
        split_path: v.optional(
          v.pipe(
            v.optional(v.pipe(v.string(), v.maxCodePoints(512)), 'properties.split'),
            v.description(
              'Where the split label is read in each record: `payload` or `properties`, then the nested keys, separated by dots. Only used with `split`.',
            ),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(ListDatasetRecordsResponseSchema),
  postV1ObservabilityDatasetsDatasetIdRecords: oc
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
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        payload: DatasetRecordPayloadSchema,
        properties: v.optional(v.any()),
        source: v.optional(
          v.pipe(
            v.optional(v.picklist(['DIRECT_INPUT', 'TELEMETRY_SPAN']), 'DIRECT_INPUT'),
            v.description(
              'Caller-declared channel that initiated record creation. This value does not certify that the payload is an unmodified copy of its source.',
            ),
          ),
        ),
      }),
    )
    .output(DatasetRecordSchema),
  postV1ObservabilityDatasetsDatasetIdRecordsBulk: oc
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
    .output(CreateDatasetRecordsResponseSchema),
  postV1ObservabilityDatasetsDatasetIdImportsFromFile: oc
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
    .output(DatasetImportTaskSchema),
  postV1ObservabilityDatasetsDatasetIdImportsFromSpans: oc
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
        mapping_contract: SpanDatasetMappingContractSchema,
      }),
    )
    .output(DatasetImportTaskSchema),
  postV1ObservabilityDatasetsDatasetIdImportsFromDataset: oc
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
    .output(DatasetImportTaskSchema),
  getV1ObservabilityDatasetsDatasetIdExportsToJsonl: oc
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
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
      }),
    )
    .output(ExportDatasetResponseSchema),
  getV1ObservabilityDatasetsDatasetIdTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/datasets/{dataset_id}/tasks/{task_id}',
      tags: ['beta.observability.datasets'],
      summary: 'Get status of a dataset import task',
      description: 'Get status of a dataset import task',
      successDescription: 'Successful Response',
    })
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
    .output(DatasetImportTaskSchema),
  getV1ObservabilityDatasetsDatasetIdTasks: oc
    .route({
      method: 'GET',
      path: '/v1/observability/datasets/{dataset_id}/tasks',
      tags: ['beta.observability.datasets'],
      summary: 'List import tasks for the given dataset',
      description: 'List import tasks for the given dataset',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dataset_id: v.pipe(
          v.string(),
          v.description(
            'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(ListDatasetImportTasksResponseSchema),
  getV1ObservabilityDatasetRecordsDatasetRecordId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/dataset-records/{dataset_record_id}',
      tags: ['beta.observability.datasets.records'],
      summary: 'Get the content of a given dataset record',
      description: 'Get the content of a given dataset record',
      successDescription: 'Successful Response',
    })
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
    .output(DatasetRecordSchema),
  deleteV1ObservabilityDatasetRecordsDatasetRecordId: oc
    .route({
      method: 'DELETE',
      path: '/v1/observability/dataset-records/{dataset_record_id}',
      tags: ['beta.observability.datasets.records'],
      summary: 'Delete a record from a dataset',
      description: 'Delete a record from a dataset',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        dataset_record_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1ObservabilityDatasetRecordsBulkDelete: oc
    .route({
      method: 'POST',
      path: '/v1/observability/dataset-records/bulk-delete',
      tags: ['beta.observability.datasets.records'],
      summary: 'Delete multiple records from datasets',
      description: 'Delete multiple records from datasets',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(DeleteDatasetRecordsRequestSchema),
  putV1ObservabilityDatasetRecordsDatasetRecordIdPayload: oc
    .route({
      method: 'PUT',
      path: '/v1/observability/dataset-records/{dataset_record_id}/payload',
      tags: ['beta.observability.datasets.records'],
      summary: 'Update a dataset record payload',
      description: 'Update a dataset record payload',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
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
    ),
  putV1ObservabilityDatasetRecordsDatasetRecordIdProperties: oc
    .route({
      method: 'PUT',
      path: '/v1/observability/dataset-records/{dataset_record_id}/properties',
      tags: ['beta.observability.datasets.records'],
      summary: 'Update dataset record properties',
      description: 'Update dataset record properties',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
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
    ),
  getV1ObservabilityPipelines: oc
    .route({
      method: 'GET',
      path: '/v1/observability/pipelines',
      tags: ['beta.observability.evaluations'],
      summary: 'List pipelines',
      description: 'List pipelines',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        enabled: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        from: v.optional(
          v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        q: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(PipelinesResponseSchema),
  postV1ObservabilityPipelines: oc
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
    .output(PipelineSchema),
  getV1ObservabilityPipelinesPipelineId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/pipelines/{pipeline_id}',
      tags: ['beta.observability.evaluations'],
      summary: 'Get a pipeline',
      description: 'Get a pipeline',
      successDescription: 'Successful Response',
    })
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
    .output(PipelineSchema),
  putV1ObservabilityPipelinesPipelineId: oc
    .route({
      method: 'PUT',
      path: '/v1/observability/pipelines/{pipeline_id}',
      tags: ['beta.observability.evaluations'],
      summary: 'Update a pipeline',
      description: 'Update a pipeline',
      successDescription: 'Successful Response',
    })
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
    .output(PipelineSchema),
  deleteV1ObservabilityPipelinesPipelineId: oc
    .route({
      method: 'DELETE',
      path: '/v1/observability/pipelines/{pipeline_id}',
      tags: ['beta.observability.evaluations'],
      summary: 'Delete a pipeline',
      description: 'Delete a pipeline',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        pipeline_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  postV1ObservabilityLogsSearch: oc
    .route({
      method: 'POST',
      path: '/v1/observability/logs/search',
      tags: ['beta.observability.logs'],
      summary: 'Search logs',
      description: 'Search logs',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        search_expression: v.optional(v.union([v.string(), v.null()])),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      }),
    )
    .output(GetLogsSchema),
  postV1ObservabilityTracesSearch: oc
    .route({
      method: 'POST',
      path: '/v1/observability/traces/search',
      tags: ['beta.observability.traces'],
      summary: 'Search traces',
      description: 'Search traces',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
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
    .output(GetTracesSchema),
  postV1ObservabilityTracesAggregate: oc
    .route({
      method: 'POST',
      path: '/v1/observability/traces/aggregate',
      tags: ['beta.observability.traces'],
      summary: 'Aggregate traces',
      description: 'Aggregate traces',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        metric: MetricDefinitionSchema,
        dimensions: v.optional(v.optional(v.array(v.string()), [])),
        time_dimension: v.optional(v.union([TimeDimensionSchema, v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
        order_by: v.optional(v.union([v.array(OrderByClauseSchema), v.null()])),
        limit: v.optional(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
        ),
      }),
    )
    .output(AggregationSchema),
  postV1ObservabilitySpansSearch: oc
    .route({
      method: 'POST',
      path: '/v1/observability/spans/search',
      tags: ['beta.observability.spans'],
      summary: 'Search spans',
      description: 'Search spans',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        search_expression: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GetSpansSchema),
  postV1ObservabilitySpansAggregate: oc
    .route({
      method: 'POST',
      path: '/v1/observability/spans/aggregate',
      tags: ['beta.observability.spans'],
      summary: 'Aggregate spans',
      description: 'Aggregate spans',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        metric: MetricDefinitionSchema,
        dimensions: v.optional(v.optional(v.array(v.string()), [])),
        time_dimension: v.optional(v.union([TimeDimensionSchema, v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
        order_by: v.optional(v.union([v.array(OrderByClauseSchema), v.null()])),
        limit: v.optional(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
        ),
      }),
    )
    .output(AggregationSchema),
  postV1ObservabilitySpansEvaluationsAggregate: oc
    .route({
      method: 'POST',
      path: '/v1/observability/spans/evaluations/aggregate',
      tags: ['beta.observability.spans'],
      summary: 'Aggregate span evaluations',
      description: 'Aggregate span evaluations',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        metric: MetricDefinitionSchema,
        dimensions: v.optional(v.optional(v.array(v.string()), [])),
        time_dimension: v.optional(v.union([TimeDimensionSchema, v.null()])),
        search_expression: v.optional(v.union([v.string(), v.null()])),
        order_by: v.optional(v.union([v.array(OrderByClauseSchema), v.null()])),
        limit: v.optional(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)), 1000),
        ),
      }),
    )
    .output(AggregationSchema),
  postV1ObservabilitySpansEvaluationsSearch: oc
    .route({
      method: 'POST',
      path: '/v1/observability/spans/evaluations/search',
      tags: ['beta.observability.spans'],
      summary: 'Search span evaluations',
      description: 'Search span evaluations',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        search_expression: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GetSpanEvaluationsSchema),
  postV1ObservabilitySpansEvaluationsSearchLatest: oc
    .route({
      method: 'POST',
      path: '/v1/observability/spans/evaluations/search/latest',
      tags: ['beta.observability.spans'],
      summary: 'Search latest span evaluations',
      description: 'Search latest span evaluations',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        search_expression: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GetSpanEvaluationsSchema),
  postV1ObservabilityPipelineResultsSearch: oc
    .route({
      method: 'POST',
      path: '/v1/observability/pipeline-results/search',
      tags: ['beta.observability.spans'],
      summary: 'Search pipeline results',
      description: 'Search pipeline results',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        pipeline_config_slugs: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
        search_expression: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(GetPipelineResultsSchema),
  getV1ObservabilityPipelinesPipelineIdResultsFields: oc
    .route({
      method: 'GET',
      path: '/v1/observability/pipelines/{pipeline_id}/results/fields',
      tags: ['beta.observability.spans'],
      summary: 'Get pipeline result field definitions',
      description: 'Get pipeline result field definitions',
      successDescription: 'Successful Response',
    })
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
    .output(GetPipelineResultFieldsSchema),
  getV1ObservabilityTracesFields: oc
    .route({
      method: 'GET',
      path: '/v1/observability/traces/fields',
      tags: ['beta.observability.traces'],
      summary: 'Get trace field definitions',
      description: 'Get trace field definitions',
      successDescription: 'Successful Response',
    })
    .output(GetTraceFieldsSchema),
  getV1ObservabilityTracesTraceId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/traces/{trace_id}',
      tags: ['beta.observability.traces'],
      summary: 'Get trace by id',
      description: 'Get trace by id',
      successDescription: 'Successful Response',
    })
    .input(v.object({ trace_id: v.string() }))
    .output(GetTraceSchema),
  getV1ObservabilityTracesTraceIdSpans: oc
    .route({
      method: 'GET',
      path: '/v1/observability/traces/{trace_id}/spans',
      tags: ['beta.observability.traces'],
      summary: 'Get trace spans',
      description: 'Get trace spans',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(GetSpansSchema),
  getV1ObservabilityLogsFields: oc
    .route({
      method: 'GET',
      path: '/v1/observability/logs/fields',
      tags: ['beta.observability.logs'],
      summary: 'Get log field definitions',
      description: 'Get log field definitions',
      successDescription: 'Successful Response',
    })
    .output(GetLogFieldsSchema),
  getV1ObservabilitySpansFields: oc
    .route({
      method: 'GET',
      path: '/v1/observability/spans/fields',
      tags: ['beta.observability.spans'],
      summary: 'Get span field definitions',
      description: 'Get span field definitions',
      successDescription: 'Successful Response',
    })
    .output(GetSpanFieldsSchema),
  getV1ObservabilitySpansEvaluationsFields: oc
    .route({
      method: 'GET',
      path: '/v1/observability/spans/evaluations/fields',
      tags: ['beta.observability.spans'],
      summary: 'Get span evaluation field definitions',
      description: 'Get span evaluation field definitions',
      successDescription: 'Successful Response',
    })
    .output(GetSpanEvaluationFieldsSchema),
  getV1ObservabilityTracesFieldsFieldNameOptions: oc
    .route({
      method: 'GET',
      path: '/v1/observability/traces/fields/{field_name}/options',
      tags: ['beta.observability.traces'],
      summary: 'Get options for a trace field',
      description: 'Get options for a trace field',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(GetTraceFieldOptionsSchema),
  getV1ObservabilityLogsFieldsFieldNameOptions: oc
    .route({
      method: 'GET',
      path: '/v1/observability/logs/fields/{field_name}/options',
      tags: ['beta.observability.logs'],
      summary: 'Get options for a log field',
      description: 'Get options for a log field',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(GetLogFieldOptionsSchema),
  getV1ObservabilitySpansFieldsFieldNameOptions: oc
    .route({
      method: 'GET',
      path: '/v1/observability/spans/fields/{field_name}/options',
      tags: ['beta.observability.spans'],
      summary: 'Get options for a span field',
      description: 'Get options for a span field',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(GetSpanFieldOptionsSchema),
  getV1ObservabilitySpansEvaluationsFieldsFieldNameOptions: oc
    .route({
      method: 'GET',
      path: '/v1/observability/spans/evaluations/fields/{field_name}/options',
      tags: ['beta.observability.spans'],
      summary: 'Get options for a span evaluation field',
      description: 'Get options for a span evaluation field',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(GetSpanEvaluationFieldOptionsSchema),
  getV1ObservabilityTracesTraceIdSpansSpanId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/traces/{trace_id}/spans/{span_id}',
      tags: ['beta.observability.traces'],
      summary: 'Get span by id',
      description: 'Get span by id',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(GetSpanSchema),
  getV1ObservabilityProjects: oc
    .route({
      method: 'GET',
      path: '/v1/observability/projects',
      tags: ['beta.observability.evaluations.projects'],
      summary: 'List projects',
      description: 'List projects',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        q: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Case-insensitive filter on project name/slug.'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(ProjectsSchema),
  getV1ObservabilityProjectsProjectSlug: oc
    .route({
      method: 'GET',
      path: '/v1/observability/projects/{project_slug}',
      tags: ['beta.observability.evaluations.projects'],
      summary: 'Get project by slug',
      description: 'Get project by slug',
      successDescription: 'Successful Response',
    })
    .input(v.object({ project_slug: v.string() }))
    .output(ProjectSchema),
  getV1ObservabilityProjectsProjectSlugEvaluationsV2: oc
    .route({
      method: 'GET',
      path: '/v1/observability/projects/{project_slug}/evaluations_v2',
      tags: ['beta.observability.evaluations'],
      summary: 'List evaluations for a project',
      description: 'List evaluations for a project',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project_slug: v.string(),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(EvaluationsV2Schema),
  getV1ObservabilityEvaluationsV2EvaluationSlug: oc
    .route({
      method: 'GET',
      path: '/v1/observability/evaluations_v2/{evaluation_slug}',
      tags: ['beta.observability.evaluations'],
      summary: 'Get evaluation by slug',
      description: 'Get evaluation by slug',
      successDescription: 'Successful Response',
    })
    .input(v.object({ evaluation_slug: v.string() }))
    .output(EvaluationV2Schema),
  postV1ObservabilityEvaluationsV2EvaluationSlugRunsSearch: oc
    .route({
      method: 'POST',
      path: '/v1/observability/evaluations_v2/{evaluation_slug}/runs/search',
      tags: ['beta.observability.evaluations.runs'],
      summary: 'Search evaluation runs with filters',
      description: 'Search evaluation runs with filters',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        evaluation_slug: v.string(),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(1000),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(ListEvaluationRunsResponseSchema),
  postV1ObservabilityEvaluationRunsV2Search: oc
    .route({
      method: 'POST',
      path: '/v1/observability/evaluation-runs_v2/search',
      tags: ['beta.observability.evaluations.runs'],
      summary: 'Search evaluation runs across all evaluations',
      description: 'Search evaluation runs across all evaluations',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(1000),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(SearchAllEvaluationRunsResponseSchema),
  getV1ObservabilityEvaluationRunsV2RunId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/evaluation-runs_v2/{run_id}',
      tags: ['beta.observability.evaluations.runs'],
      summary: 'Get a specific evaluation run by ID',
      description: 'Get a specific evaluation run by ID',
      successDescription: 'Successful Response',
    })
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
    .output(EvaluationRunV2ResponseSchema),
  getV1ObservabilityEvaluationRunsV2RunIdStatistics: oc
    .route({
      method: 'GET',
      path: '/v1/observability/evaluation-runs_v2/{run_id}/statistics',
      tags: ['beta.observability.evaluations.runs'],
      summary: 'Get statistics for a specific evaluation run',
      description: 'Get statistics for a specific evaluation run',
      successDescription: 'Successful Response',
    })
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
    .output(RunStatisticsResponseSchema),
  postV1ObservabilityEvaluationRunsV2RunIdStatisticsCompute: oc
    .route({
      method: 'POST',
      path: '/v1/observability/evaluation-runs_v2/{run_id}/statistics/compute',
      tags: ['beta.observability.evaluations.runs'],
      summary: 'Compute statistics for a specific evaluation run with optional filters',
      description: 'Compute statistics for a specific evaluation run with optional filters',
      successDescription: 'Successful Response',
    })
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
    .output(RunStatisticsResponseSchema),
  getV1ObservabilityEvaluationRunsV2RunIdRecordsRecordId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/evaluation-runs_v2/{run_id}/records/{record_id}',
      tags: ['beta.observability.evaluations.records'],
      summary: 'Get a specific record from an evaluation run',
      description: 'Get a specific record from an evaluation run',
      successDescription: 'Successful Response',
    })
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
    .output(EvaluationRunRecordV2ResponseSchema),
  postV1ObservabilityEvaluationRunsV2RunIdRecordsSearch: oc
    .route({
      method: 'POST',
      path: '/v1/observability/evaluation-runs_v2/{run_id}/records/search',
      tags: ['beta.observability.evaluations.records'],
      summary: 'Search records for an evaluation run with content filters',
      description: 'Search records for an evaluation run with content filters',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(ListEvaluationRunRecordsResponseSchema),
  getV1ObservabilityOptimizations: oc
    .route({
      method: 'GET',
      path: '/v1/observability/optimizations',
      tags: ['beta.observability.evaluations.optimizations'],
      summary: 'List optimizations with optional filters',
      description: 'List optimizations with optional filters',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        project: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by project slug'),
          ),
        ),
        evaluation: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by evaluation slug'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by lifecycle status'),
          ),
        ),
        algorithm: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by algorithm'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by tags'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(ListOptimizationsResponseSchema),
  getV1ObservabilityOptimizationsOptimizationId: oc
    .route({
      method: 'GET',
      path: '/v1/observability/optimizations/{optimization_id}',
      tags: ['beta.observability.evaluations.optimizations'],
      summary: 'Get an optimization by id (with its anchored evaluation + project)',
      description: 'Get an optimization by id (with its anchored evaluation + project)',
      successDescription: 'Successful Response',
    })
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
    .output(OptimizationDetailSchema),
  getV1ObservabilityOptimizationsOptimizationIdTrials: oc
    .route({
      method: 'GET',
      path: '/v1/observability/optimizations/{optimization_id}/trials',
      tags: ['beta.observability.evaluations.optimizations'],
      summary: "List an optimization's trials with their observation runs (paginated)",
      description: "List an optimization's trials with their observation runs (paginated)",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        optimization_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(ListOptimizationTrialsResponseSchema),
  getV1ObservabilityScorers: oc
    .route({
      method: 'GET',
      path: '/v1/observability/scorers',
      tags: ['beta.observability.evaluations.scorers'],
      summary: 'List scorers',
      description: 'List scorers',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        created_by_me: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Only return scorers created by the current user'),
          ),
        ),
        ootb: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Only return out-of-the-box scorers'),
          ),
        ),
        q: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Case-insensitive filter on scorer slug, name, or description'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(100),
              ),
              '50',
            ),
            v.metadata({ default: 50 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
      }),
    )
    .output(ListScorersResponseSchema),
  postV1ObservabilityScorers: oc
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
    .output(ScorerSchema),
  getV1ObservabilityScorersScorerSlug: oc
    .route({
      method: 'GET',
      path: '/v1/observability/scorers/{scorer_slug}',
      tags: ['beta.observability.evaluations.scorers'],
      summary: 'Get a scorer by slug',
      description: 'Get a scorer by slug',
      successDescription: 'Successful Response',
    })
    .input(v.object({ scorer_slug: v.string() }))
    .output(ScorerSchema),
  patchV1ObservabilityScorersScorerSlug: oc
    .route({
      method: 'PATCH',
      path: '/v1/observability/scorers/{scorer_slug}',
      tags: ['beta.observability.evaluations.scorers'],
      summary: 'Edit a scorer',
      description: 'Edit a scorer',
      successDescription: 'Successful Response',
    })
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
    .output(ScorerSchema),
  getV1Connectors: oc
    .route({
      method: 'GET',
      path: '/v1/connectors',
      tags: ['beta.connectors'],
      summary: 'List all connectors.',
      description: 'List all your custom connectors with keyset pagination and filters.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        query_filters: v.optional(
          v.optional(ConnectorsQueryFiltersSchema, {
            fetch_user_data: false,
            check_credentials_status: false,
          }),
        ),
        cursor: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(PaginatedConnectorsSchema),
  postV1Connectors: oc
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
      v.union([
        v.intersect([CreateConnectorRequestSchema, v.object({ protocol: v.literal('mcp') })]),
        v.intersect([CreateHTTPConnectorRequestSchema, v.object({ protocol: v.literal('http') })]),
      ]),
    )
    .output(ConnectorSchema),
  getV1ConnectorsConnectorIdOrNameAuthUrl: oc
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
        app_return_url: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        method_type: v.optional(
          v.pipe(
            v.optional(AuthenticationTypeSchema, 'oauth2'),
            v.description(
              "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
            ),
          ),
        ),
        credentials_name: v.optional(
          v.union([
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        credentials_title: v.optional(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        github_installation_link: v.optional(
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
              "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
            ),
          ),
        ),
      }),
    )
    .output(AuthUrlResponseSchema),
  putV1ConnectorsConnectorIdShare: oc
    .route({
      method: 'PUT',
      path: '/v1/connectors/{connector_id}/share',
      tags: ['beta.connectors'],
      summary: 'Share a private connector to the current workspace.',
      description:
        "Transfers ownership of a private user-owned connector to the current workspace, making it available to all workspace members. The creator can later revert this via the unshare endpoint. Any authentication flows that rely on the original owner's identity (e.g. OAuth on-behalf-of) will be affected and must be reconfigured after sharing. Only the connector's creator can call this endpoint. Requires the ShareConnectorToWorkspace workspace permission.",
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  deleteV1ConnectorsConnectorIdShare: oc
    .route({
      method: 'DELETE',
      path: '/v1/connectors/{connector_id}/share',
      tags: ['beta.connectors'],
      summary: 'Unshare a connector from the current workspace.',
      description:
        "Reverts a workspace-shared connector back to a private, creator-owned connector. Workspace-scoped connections and other members' connections are removed; the creator's own connection is preserved. Only the connector's creator can call this endpoint. Requires the ShareConnectorToWorkspace workspace permission.",
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  putV1ConnectorsConnectorIdOrganizationShare: oc
    .route({
      method: 'PUT',
      path: '/v1/connectors/{connector_id}/organization/share',
      tags: ['beta.connectors'],
      summary: 'Share a connector to the current organization.',
      description:
        "Transfers ownership of a private user-owned connector to the current organization, making it available to all organization members. The creator can later revert this via the unshare endpoint. Any authentication flows that rely on the original owner's identity (e.g. OAuth on-behalf-of) will be affected and must be reconfigured after sharing. Requires the ShareConnectorToOrg organization permission.",
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  deleteV1ConnectorsConnectorIdOrganizationShare: oc
    .route({
      method: 'DELETE',
      path: '/v1/connectors/{connector_id}/organization/share',
      tags: ['beta.connectors'],
      summary: 'Unshare a connector from the current organization.',
      description:
        "Reverts an organization-shared connector back to a private, creator-owned connector. Organization-scoped connections and other members' connections are removed; the creator's own connection is preserved. Requires the ShareConnectorToOrg organization permission.",
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  postV1ConnectorsConnectorIdConsumerScopeActivate: oc
    .route({
      method: 'POST',
      path: '/v1/connectors/{connector_id}/{consumer_scope}/activate',
      tags: ['beta.connectors'],
      summary: 'Activate a connector for the given consumer (organization, workspace, user).',
      description: 'Enable a connector for the consumer.',
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  postV1ConnectorsConnectorIdConsumerScopeDeactivate: oc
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
    .output(MessageResponseSchema),
  postV1ConnectorsConnectorIdOrNameToolsToolNameCall: oc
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
          v.union([
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        arguments: v.optional(v.any()),
      }),
    )
    .output(ConnectorToolCallResponseSchema),
  getV1ConnectorsConnectorIdOrNameTools: oc
    .route({
      method: 'GET',
      path: '/v1/connectors/{connector_id_or_name}/tools',
      tags: ['beta.connectors'],
      summary: 'List tools for a connector.',
      description: 'List all tools available for an MCP connector.',
      successDescription: 'Successful Response',
    })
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
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        refresh: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        pretty: v.optional(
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
              'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
            ),
          ),
        ),
        credentials_name: v.optional(
          v.union([
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]{1,64}$/)),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    )
    .output(v.union([v.array(MCPToolSchema), v.array(v.any())])),
  getV1ConnectorsConnectorIdOrNameAuthenticationMethods: oc
    .route({
      method: 'GET',
      path: '/v1/connectors/{connector_id_or_name}/authentication_methods',
      tags: ['beta.connectors'],
      summary: 'Get authentication methods for a connector.',
      description:
        'Get the authentication schema for a connector. Returns the list of supported authentication methods and their required headers.',
      successDescription: 'Successful Response',
    })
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
    .output(v.array(PublicAuthenticationMethodSchema)),
  getV1ConnectorsConnectorIdOrNameOrganizationCredentials: oc
    .route({
      method: 'GET',
      path: '/v1/connectors/{connector_id_or_name}/organization/credentials',
      tags: ['beta.connectors'],
      summary: 'List organization credentials for a connector.',
      description:
        'List all credentials configured at the organization level for a given connector.',
      successDescription: 'Successful Response',
    })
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
        auth_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                AuthenticationTypeSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        fetch_default: v.optional(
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
    .output(CredentialsResponseSchema),
  getV1ConnectorsConnectorIdOrNameWorkspaceCredentials: oc
    .route({
      method: 'GET',
      path: '/v1/connectors/{connector_id_or_name}/workspace/credentials',
      tags: ['beta.connectors'],
      summary: 'List workspace credentials for a connector.',
      description: 'List all credentials configured at the workspace level for a given connector.',
      successDescription: 'Successful Response',
    })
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
        auth_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                AuthenticationTypeSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        fetch_default: v.optional(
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
    .output(CredentialsResponseSchema),
  getV1ConnectorsConnectorIdOrNameUserCredentials: oc
    .route({
      method: 'GET',
      path: '/v1/connectors/{connector_id_or_name}/user/credentials',
      tags: ['beta.connectors'],
      summary: 'List user credentials for a connector.',
      description: 'List all credentials configured at the user level for a given connector.',
      successDescription: 'Successful Response',
    })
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
        auth_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                AuthenticationTypeSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        fetch_default: v.optional(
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
    .output(CredentialsResponseSchema),
  deleteV1ConnectorsConnectorIdOrNameUserCredentials: oc
    .route({
      method: 'DELETE',
      path: '/v1/connectors/{connector_id_or_name}/user/credentials',
      tags: ['beta.connectors'],
      summary: 'Delete all user credentials for a connector.',
      description: 'Delete all credentials configured at the user level for a given connector.',
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  postV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: oc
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
    .output(MessageResponseSchema),
  patchV1ConnectorsConnectorIdOrNameConsumerScopeCredentials: oc
    .route({
      method: 'PATCH',
      path: '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials',
      tags: ['beta.connectors'],
      summary: 'Create or update consumer credentials for a connector.',
      description: 'Create or update consumer credentials for a given connector.',
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  deleteV1ConnectorsConnectorIdOrNameConsumerScopeCredentialsCredentialsName: oc
    .route({
      method: 'DELETE',
      path: '/v1/connectors/{connector_id_or_name}/{consumer_scope}/credentials/{credentials_name}',
      tags: ['beta.connectors'],
      summary: 'Delete credentials for a consumer.',
      description: 'Delete connector credentials for a given consumer.',
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  getV1ConnectorsConnectorIdOrNameIdOrName: oc
    .route({
      method: 'GET',
      path: '/v1/connectors/{connector_id_or_name}#idOrName',
      tags: ['beta.connectors'],
      summary: 'Get a connector.',
      description: 'Get a connector by its ID or name.',
      successDescription: 'Successful Response',
    })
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
        fetch_user_data: v.optional(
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
              'Fetch the user-level data associated with the connector (e.g. connection credentials).',
            ),
          ),
        ),
      }),
    )
    .output(ConnectorSchema),
  deleteV1ConnectorsConnectorIdId: oc
    .route({
      method: 'DELETE',
      path: '/v1/connectors/{connector_id}#id',
      tags: ['beta.connectors'],
      summary: 'Delete a connector.',
      description: 'Delete a connector by its ID.',
      successDescription: 'Successful Response',
    })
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
    .output(MessageResponseSchema),
  patchV1ConnectorsConnectorIdId: oc
    .route({
      method: 'PATCH',
      path: '/v1/connectors/{connector_id}#id',
      tags: ['beta.connectors'],
      summary: 'Update a connector.',
      description: 'Update a connector by its ID.',
      successDescription: 'Successful Response',
    })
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
    .output(ConnectorSchema),
  getV1AudioVoices: oc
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.description('Maximum number of voices to return'),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.description('Offset for pagination'),
            v.metadata({ default: 0 }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.optional(v.picklist(['all', 'custom', 'preset']), 'all'),
            v.description('Filter the voices between customs and presets'),
          ),
        ),
      }),
    )
    .output(VoiceListResponseSchema),
  postV1AudioVoices: oc
    .route({
      method: 'POST',
      path: '/v1/audio/voices',
      tags: ['audio.voices'],
      summary: 'Create a new voice',
      description: 'Create a new voice with a base64-encoded audio sample',
      successDescription: 'Successful Response',
    })
    .input(VoiceCreateRequestSchema)
    .output(VoiceResponseSchema),
  getV1AudioVoicesVoiceId: oc
    .route({
      method: 'GET',
      path: '/v1/audio/voices/{voice_id}',
      tags: ['audio.voices'],
      summary: 'Get voice details',
      description: 'Get voice details (excluding sample)',
      successDescription: 'Successful Response',
    })
    .input(v.object({ voice_id: v.string() }))
    .output(VoiceResponseSchema),
  deleteV1AudioVoicesVoiceId: oc
    .route({
      method: 'DELETE',
      path: '/v1/audio/voices/{voice_id}',
      tags: ['audio.voices'],
      summary: 'Delete a custom voice',
      description: 'Delete a custom voice',
      successDescription: 'Successful Response',
    })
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
    .output(VoiceResponseSchema),
  patchV1AudioVoicesVoiceId: oc
    .route({
      method: 'PATCH',
      path: '/v1/audio/voices/{voice_id}',
      tags: ['audio.voices'],
      summary: 'Update voice metadata',
      description: 'Update voice metadata (name, gender, languages, age, tags, retention notice).',
      successDescription: 'Successful Response',
    })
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
    .output(VoiceResponseSchema),
  getV1AudioVoicesVoiceIdSample: oc
    .route({
      method: 'GET',
      path: '/v1/audio/voices/{voice_id}/sample',
      tags: ['audio.voices'],
      summary: 'Get voice sample audio',
      description: 'Get the audio sample for a voice',
      successDescription: 'Successful Response',
    })
    .input(v.object({ voice_id: v.string() })),
  postV1AudioSessions: oc
    .route({
      method: 'POST',
      path: '/v1/audio/sessions',
      tags: ['audio.sessions'],
      summary: 'Create an agent session',
      description: 'Create a real-time audio agent session.',
      successDescription: 'Successful Response',
    })
    .input(AudioSessionCreateRequestSchema)
    .output(AudioSessionCreateResponseSchema),
  getV1AudioSessionsSessionId: oc
    .route({
      method: 'GET',
      path: '/v1/audio/sessions/{session_id}',
      tags: ['audio.sessions'],
      summary: 'Get session status',
      description: 'Retrieve an audio agent session with the transcript of its conversation.',
      successDescription: 'Successful Response',
    })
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
    .output(AudioSessionResponseSchema),
  deleteV1AudioSessionsSessionId: oc
    .route({
      method: 'DELETE',
      path: '/v1/audio/sessions/{session_id}',
      tags: ['audio.sessions'],
      summary: 'Stop an agent session',
      description: 'Stop an audio agent session and release its resources.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchV1AudioSessionsSessionId: oc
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
    .output(AudioSessionUpdateResponseSchema),
  getV1AudioAgents: oc
    .route({
      method: 'GET',
      path: '/v1/audio/agents',
      tags: ['audio.agents'],
      summary: 'List audio agents',
      description: 'List audio agents',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.description('Maximum number of agents to return'),
            v.metadata({ default: 10 }),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Substring match on the agent name'),
          ),
        ),
      }),
    )
    .output(AudioAgentListPageSchema),
  postV1AudioAgents: oc
    .route({
      method: 'POST',
      path: '/v1/audio/agents',
      tags: ['audio.agents'],
      summary: 'Create an audio agent',
      description: 'Create an audio agent',
      successDescription: 'Successful Response',
    })
    .input(AudioAgentCreateRequestSchema)
    .output(AudioAgentResponseSchema),
  getV1AudioAgentsAgentId: oc
    .route({
      method: 'GET',
      path: '/v1/audio/agents/{agent_id}',
      tags: ['audio.agents'],
      summary: 'Get an audio agent',
      description: 'Get an audio agent',
      successDescription: 'Successful Response',
    })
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
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Version to return. Defaults to the latest version.'),
          ),
        ),
      }),
    )
    .output(AudioAgentResponseSchema),
  putV1AudioAgentsAgentId: oc
    .route({
      method: 'PUT',
      path: '/v1/audio/agents/{agent_id}',
      tags: ['audio.agents'],
      summary: 'Update an audio agent',
      description: 'Update an audio agent',
      successDescription: 'Successful Response',
    })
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
    .output(AudioAgentResponseSchema),
  deleteV1AudioAgentsAgentId: oc
    .route({
      method: 'DELETE',
      path: '/v1/audio/agents/{agent_id}',
      tags: ['audio.agents'],
      summary: 'Delete an audio agent',
      description: 'Delete an audio agent',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1AudioAgentsAgentIdVersions: oc
    .route({
      method: 'GET',
      path: '/v1/audio/agents/{agent_id}/versions',
      tags: ['audio.agents'],
      summary: 'List audio agent versions',
      description: 'List audio agent versions',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.description('Maximum number of versions to return'),
            v.metadata({ default: 10 }),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
      }),
    )
    .output(AudioAgentListPageSchema),
  getV1AudioAgentsAgentIdSessions: oc
    .route({
      method: 'GET',
      path: '/v1/audio/agents/{agent_id}/sessions',
      tags: ['audio.agents'],
      summary: 'List audio agent sessions',
      description: 'List audio agent sessions',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.description('Maximum number of sessions to return'),
            v.metadata({ default: 10 }),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
      }),
    )
    .output(AudioAgentSessionListPageSchema),
  getV2AudioVoices: oc
    .route({
      method: 'GET',
      path: '/v2/audio/voices',
      tags: ['audio.voices'],
      summary: 'List voices, cursor-paginated',
      description: 'List voices, cursor-paginated',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.description('Maximum number of voices to return'),
            v.metadata({ default: 10 }),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.optional(v.picklist(['all', 'custom', 'preset']), 'all'),
            v.description('Filter the voices between customs and presets'),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(VoiceGenderSchema),
                    v.maxLength(3),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Keep voices matching any of these genders'),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(12))),
                    v.maxLength(16),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Keep voices supporting any of these languages'),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Case-insensitive match on voice name'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  VoiceKindSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Keep voices cloned with this technology'),
          ),
        ),
      }),
    )
    .output(VoiceListPageSchema),
  getV1WorkflowsExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/executions/{execution_id}',
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution',
      description: 'Get Workflow Execution',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        execution_id: v.string(),
        include_search_keys: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description("Include the execution's search keys (metadata) in the response."),
          ),
        ),
      }),
    )
    .output(WorkflowExecutionResponseSchema),
  getV1WorkflowsExecutionsExecutionIdHistory: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/executions/{execution_id}/history',
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution History',
      description: 'Get Workflow Execution History',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        execution_id: v.string(),
        decode_payloads: v.optional(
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
    .output(v.any()),
  postV1WorkflowsExecutionsExecutionIdSignals: oc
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
    .output(SignalWorkflowResponseSchema),
  postV1WorkflowsExecutionsExecutionIdQueries: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/executions/{execution_id}/queries',
      tags: ['workflows.executions'],
      summary: 'Query Workflow Execution',
      description: 'Query Workflow Execution',
      successDescription: 'Successful Response',
    })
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
    .output(QueryWorkflowResponseSchema),
  postV1WorkflowsExecutionsExecutionIdTerminate: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/executions/{execution_id}/terminate',
      tags: ['workflows.executions'],
      summary: 'Terminate Workflow Execution',
      description: 'Terminate Workflow Execution',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ execution_id: v.string() })),
  postV1WorkflowsExecutionsTerminate: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/executions/terminate',
      tags: ['workflows.executions'],
      summary: 'Batch Terminate Workflow Executions',
      description: 'Batch Terminate Workflow Executions',
      successDescription: 'Successful Response',
    })
    .input(BatchExecutionBodySchema)
    .output(BatchExecutionResponseSchema),
  postV1WorkflowsExecutionsExecutionIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/executions/{execution_id}/cancel',
      tags: ['workflows.executions'],
      summary: 'Cancel Workflow Execution',
      description: 'Cancel Workflow Execution',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ execution_id: v.string() })),
  postV1WorkflowsExecutionsCancel: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/executions/cancel',
      tags: ['workflows.executions'],
      summary: 'Batch Cancel Workflow Executions',
      description: 'Batch Cancel Workflow Executions',
      successDescription: 'Successful Response',
    })
    .input(BatchExecutionBodySchema)
    .output(BatchExecutionResponseSchema),
  postV1WorkflowsExecutionsExecutionIdReset: oc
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
        exclude_signals: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to exclude signals that happened after the reset point'),
          ),
        ),
        exclude_updates: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to exclude updates that happened after the reset point'),
          ),
        ),
      }),
    ),
  postV1WorkflowsExecutionsExecutionIdUpdates: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/executions/{execution_id}/updates',
      tags: ['workflows.executions'],
      summary: 'Update Workflow Execution',
      description: 'Update Workflow Execution',
      successDescription: 'Successful Response',
    })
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
    .output(UpdateWorkflowResponseSchema),
  getV1WorkflowsExecutionsExecutionIdTraceInfo: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/executions/{execution_id}/trace/info',
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Trace Info',
      description: 'Get Workflow Execution Trace Info',
      successDescription: 'Successful Response',
    })
    .input(v.object({ execution_id: v.string() }))
    .output(ExecutionTraceInfoResponseSchema),
  getV1WorkflowsExecutionsExecutionIdTraceOtel: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/executions/{execution_id}/trace/otel',
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Trace Otel',
      description: 'Get Workflow Execution Trace Otel',
      successDescription: 'Successful Response',
    })
    .input(v.object({ execution_id: v.string() }))
    .output(WorkflowExecutionTraceOTelResponseSchema),
  getV1WorkflowsExecutionsExecutionIdTraceSummary: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/executions/{execution_id}/trace/summary',
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Trace Summary',
      description: 'Get Workflow Execution Trace Summary',
      successDescription: 'Successful Response',
    })
    .input(v.object({ execution_id: v.string() }))
    .output(WorkflowExecutionTraceSummaryResponseSchema),
  getV1WorkflowsExecutionsExecutionIdTraceEvents: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/executions/{execution_id}/trace/events',
      tags: ['workflows.executions'],
      summary: 'Get Workflow Execution Trace Events',
      description: 'Get Workflow Execution Trace Events',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        execution_id: v.string(),
        merge_same_id_events: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        include_internal_events: v.optional(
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
    .output(WorkflowExecutionTraceEventsResponseSchema),
  getV1WorkflowsExecutionsExecutionIdStream: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/executions/{execution_id}/stream',
      tags: ['workflows.executions'],
      summary: 'Stream',
      description: 'Stream',
      successDescription: 'Stream of Server-Sent Events (SSE)',
    })
    .input(
      v.object({
        execution_id: v.string(),
        event_source: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                EventSourceSchema,
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        last_event_id: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
      }),
    ),
  getV1WorkflowsExecutionsExecutionIdLogs: oc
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter logs by workflow run ID'),
          ),
        ),
        activity_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.regex(/^\d+$/)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return logs before this timestamp'),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.optional(v.picklist(['asc', 'desc']), 'asc'),
            v.description(
              "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '50',
            ),
            v.description('Maximum number of logs to return'),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(ExecutionLogSearchResponseSchema),
  getV1WorkflowsExecutionsExecutionIdLogsStream: oc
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter logs by workflow run ID'),
          ),
        ),
        activity_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.regex(/^\d+$/)),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
            ),
          ),
        ),
        last_event_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Resume from this cursor (a prior response's SSE id)"),
          ),
        ),
      }),
    ),
  getV1WorkflowsWorkflowNameMetrics: oc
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter workflows started before this time (ISO 8601)'),
          ),
        ),
      }),
    )
    .output(WorkflowMetricsSchema),
  getV1WorkflowsRuns: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/runs',
      tags: ['workflows.runs'],
      summary: 'List Runs',
      description: 'List Runs',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        workflow_identifier: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by workflow name or id'),
          ),
        ),
        root_execution_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
            ),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Search by workflow name, display name, or ID'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  WorkflowExecutionStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(WorkflowExecutionStatusSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by workflow status'),
          ),
        ),
        deployment_name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by deployment name'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.union([
              v.picklist(['start_time', 'end_time']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Field to sort by'),
          ),
        ),
        order: v.optional(
          v.pipe(v.optional(v.picklist(['asc', 'desc']), 'desc'), v.description('Sort direction')),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
            ),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Filter by user id. Use 'current' to filter by the authenticated user"),
          ),
        ),
        workflow_tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                    v.maxLength(20),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter to runs of workflows tagged with all listed tags (AND).'),
          ),
        ),
        exclude_workflow_tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                    v.maxLength(20),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Exclude runs of workflows tagged with any of the listed tags.'),
          ),
        ),
        include_internal: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Include runs of internal/technical workflows (e.g. parallel-execution)'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '50',
            ),
            v.description('Number of items per page'),
            v.metadata({ default: 50 }),
          ),
        ),
        next_page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Token for the next page of results'),
          ),
        ),
        search_key: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.regex(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/))),
                    v.maxLength(3),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
            ),
          ),
        ),
      }),
    )
    .output(WorkflowExecutionListResponseSchema),
  getV1WorkflowsRunsRunId: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/runs/{run_id}',
      tags: ['workflows.runs'],
      summary: 'Get Run',
      description: 'Get Run',
      successDescription: 'Successful Response',
    })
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
    .output(WorkflowExecutionResponseSchema),
  getV1WorkflowsRunsRunIdHistory: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/runs/{run_id}/history',
      tags: ['workflows.runs'],
      summary: 'Get Run History',
      description: 'Get Run History',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        run_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        decode_payloads: v.optional(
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
    .output(v.any()),
  getV1WorkflowsSchedules: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/schedules',
      tags: ['workflows.schedules'],
      summary: 'Get Schedules',
      description: 'Get Schedules',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        workflow_name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by exact workflow name'),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              v.picklist(['active', 'paused']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Filter by schedule status: 'active' or 'paused'"),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Fuzzy search query for workflow name, display name, description, or ID'),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(1000),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
            ),
          ),
        ),
        next_page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Token for the next page of results'),
          ),
        ),
      }),
    )
    .output(WorkflowScheduleListResponseSchema),
  postV1WorkflowsSchedules: oc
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
    .output(WorkflowScheduleResponseSchema),
  getV1WorkflowsSchedulesScheduleId: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/schedules/{schedule_id}',
      tags: ['workflows.schedules'],
      summary: 'Get Schedule',
      description: 'Get Schedule',
      successDescription: 'Successful Response',
    })
    .input(v.object({ schedule_id: v.string() }))
    .output(ScheduleDefinitionOutputSchema),
  deleteV1WorkflowsSchedulesScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/v1/workflows/schedules/{schedule_id}',
      tags: ['workflows.schedules'],
      summary: 'Unschedule Workflow',
      description: 'Unschedule Workflow',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ schedule_id: v.string() })),
  patchV1WorkflowsSchedulesScheduleId: oc
    .route({
      method: 'PATCH',
      path: '/v1/workflows/schedules/{schedule_id}',
      tags: ['workflows.schedules'],
      summary: 'Update Schedule',
      description: 'Update Schedule',
      successDescription: 'Successful Response',
    })
    .input(v.object({ schedule_id: v.string(), schedule: PartialScheduleDefinitionSchema }))
    .output(WorkflowScheduleResponseSchema),
  postV1WorkflowsSchedulesScheduleIdPause: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/schedules/{schedule_id}/pause',
      tags: ['workflows.schedules'],
      summary: 'Pause Schedule',
      description: 'Pause Schedule',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ schedule_id: v.string() })),
  postV1WorkflowsSchedulesScheduleIdResume: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/schedules/{schedule_id}/resume',
      tags: ['workflows.schedules'],
      summary: 'Resume Schedule',
      description: 'Resume Schedule',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ schedule_id: v.string() })),
  postV1WorkflowsSchedulesScheduleIdTrigger: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/schedules/{schedule_id}/trigger',
      tags: ['workflows.schedules'],
      summary: 'Trigger Schedule',
      description: 'Trigger Schedule',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ schedule_id: v.string() })),
  getV1WorkflowsEventsStream: oc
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
      v.object({
        scope: v.optional(v.optional(v.picklist(['activity', 'workflow', '*']), '*')),
        activity_name: v.optional(v.optional(v.string(), '*')),
        activity_id: v.optional(v.optional(v.string(), '*')),
        workflow_name: v.optional(v.optional(v.string(), '*')),
        workflow_exec_id: v.optional(v.optional(v.string(), '*')),
        root_workflow_exec_id: v.optional(v.optional(v.string(), '*')),
        parent_workflow_exec_id: v.optional(v.optional(v.string(), '*')),
        stream: v.optional(v.optional(v.string(), '*')),
        start_seq: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        metadata_filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.any(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
        workflow_event_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(WorkflowEventTypeSchema),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.null(),
                ),
              ]),
            ),
          ),
        ),
      }),
    ),
  getV1WorkflowsEventsList: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/events/list',
      tags: ['events', 'workflows.events'],
      summary: 'Get Workflow Events',
      description: 'Get Workflow Events',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        root_workflow_exec_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Execution ID of the root workflow that initiated this execution chain.'),
          ),
        ),
        workflow_exec_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Execution ID of the workflow that emitted this event.'),
          ),
        ),
        workflow_run_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Run ID of the workflow that emitted this event.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.description('Maximum number of events to return.'),
            v.metadata({ default: 100 }),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor for pagination.'),
          ),
        ),
      }),
    )
    .output(ListWorkflowEventResponseSchema),
  postV1WorkflowsDeploymentsDeploymentIdUnharden: oc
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Workspace ID to scope the request to. Defaults to the caller's context.",
            ),
          ),
        ),
      }),
    ),
  getV1WorkflowsDeployments: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/deployments',
      tags: ['workflows.deployments'],
      summary: 'List Deployments',
      description: 'List Deployments',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        active_only: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        is_hardened: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter deployments by hardened status'),
          ),
        ),
        workflow_name: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        ),
        created_by: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Filter deployments by creator's user id"),
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Filter deployments by owner's user id"),
          ),
        ),
        location_types: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(LocationTypeSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Filter deployments with at least one worker on any of these location types (OR)',
            ),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter deployments by name or ID prefix'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.picklist(['updated_at', 'created_at']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Field to sort by. When omitted, active and managed deployments are grouped first, then sorted by created_at. When set, results are sorted purely by the specified field with no grouping.',
            ),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.optional(v.picklist(['asc', 'desc']), 'desc'),
            v.description(
              'Sort direction. Applied to order_by when set, or within each activity group when omitted.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '100',
            ),
            v.description('Maximum number of deployments to return'),
            v.metadata({ default: 100 }),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Workspace ID to scope the request to. Defaults to the caller's context.",
            ),
          ),
        ),
        repository_url: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter managed deployments by source repository URL (exact match)'),
          ),
        ),
        dockerfile_path: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter managed deployments by Dockerfile path (exact match)'),
          ),
        ),
      }),
    )
    .output(DeploymentListResponseSchema),
  postV1WorkflowsDeployments: oc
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
    .output(ManagedDeploymentResponseSchema),
  getV1WorkflowsDeploymentsName: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/deployments/{name}',
      tags: ['workflows.deployments'],
      summary: 'Get Deployment',
      description: 'Get Deployment',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        name: v.string(),
        workflow_name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Scope serving status to this workflow'),
          ),
        ),
      }),
    )
    .output(DeploymentDetailResponseSchema),
  deleteV1WorkflowsDeploymentsName: oc
    .route({
      method: 'DELETE',
      path: '/v1/workflows/deployments/{name}',
      tags: ['workflows.deployments'],
      summary: 'Delete Deployment',
      description: 'Delete Deployment',
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(v.object({ name: v.string() }))
    .output(ManagedDeploymentResponseSchema),
  patchV1WorkflowsDeploymentsName: oc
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
      v.object({
        name: v.string(),
        spec: v.optional(v.union([WorkflowsWorkerSpecUpdateSchema, v.null()])),
        resources: v.optional(v.union([DeploymentResourceConfigUpdateSchema, v.null()])),
      }),
    )
    .output(ManagedDeploymentResponseSchema),
  postV1WorkflowsDeploymentsNameStop: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/deployments/{name}/stop',
      tags: ['workflows.deployments'],
      summary: 'Stop Deployment',
      description: 'Stop Deployment',
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(v.object({ name: v.string() }))
    .output(ManagedDeploymentResponseSchema),
  postV1WorkflowsDeploymentsNameStart: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/deployments/{name}/start',
      tags: ['workflows.deployments'],
      summary: 'Start Deployment',
      description: 'Start Deployment',
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(v.object({ name: v.string() }))
    .output(ManagedDeploymentResponseSchema),
  postV1WorkflowsDeploymentsNameRestart: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/deployments/{name}/restart',
      tags: ['workflows.deployments'],
      summary: 'Restart Deployment',
      description: 'Restart Deployment',
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(v.object({ name: v.string() }))
    .output(ManagedDeploymentResponseSchema),
  getV1WorkflowsDeploymentsNameWorkers: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/deployments/{name}/workers',
      tags: ['workflows.deployments'],
      summary: 'List Deployment Workers',
      description: 'List Deployment Workers',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        name: v.string(),
        worker_status: v.optional(
          v.pipe(
            v.union([
              v.picklist(['active', 'inactive']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '50',
            ),
            v.description('Maximum number of workers to return'),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
            ),
          ),
        ),
      }),
    )
    .output(DeploymentWorkerListResponseSchema),
  getV1WorkflowsDeploymentsNameArchive: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/deployments/{name}/archive',
      tags: ['workflows.deployments'],
      summary: 'Get Deployment Archive',
      description:
        'Get the archive a managed deployment builds from, with a signed URL to download it.\n\n`download_url` expires within 24 hours, and is null once Mistral Cloud has deleted the archive.\nA deployment that builds from a repository answers 404.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ name: v.string() }))
    .output(DeploymentArchiveResponseSchema),
  postV1WorkflowsDeploymentsArchives: oc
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
    .output(DeploymentArchiveUploadResponseSchema),
  getV1WorkflowsDeploymentsNameLogs: oc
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
      v.object({
        name: v.string(),
        log_type: v.optional(
          v.pipe(
            v.optional(DeploymentLogTypeSchema, 'runtime'),
            v.description(
              "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
            ),
          ),
        ),
        worker_name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter logs by worker name'),
          ),
        ),
        workflow_name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter logs by workflow name'),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Only return logs before this timestamp'),
          ),
        ),
        order: v.optional(
          v.pipe(
            v.optional(v.picklist(['asc', 'desc']), 'asc'),
            v.description(
              "First-page sort order: 'asc' (oldest first) or 'desc'. Ignored when `cursor` is set.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '50',
            ),
            v.description('Maximum number of logs to return'),
            v.metadata({ default: 50 }),
          ),
        ),
      }),
    )
    .output(DeploymentLogSearchResponseSchema),
  getV1WorkflowsDeploymentsNameLogsStream: oc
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
      v.object({
        name: v.string(),
        worker_name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter logs by worker name'),
          ),
        ),
        workflow_name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter logs by workflow name'),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
            ),
          ),
        ),
        last_event_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description("Resume from this cursor (a prior response's SSE id)"),
          ),
        ),
      }),
    ),
  getV1Workflows: oc
    .route({
      method: 'GET',
      path: '/v1/workflows',
      tags: ['workflows'],
      summary: 'Get Workflows',
      description: 'Get Workflows',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  WorkflowExecutionStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(WorkflowExecutionStatusSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by workflow status'),
          ),
        ),
        include_shared: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Whether to include shared workflows'),
          ),
        ),
        available_in_chat_assistant: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Whether to only return workflows available in chat assistant'),
          ),
        ),
        deployment_name: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by deployment name(s)'),
          ),
        ),
        deployment_status: v.optional(
          v.pipe(
            v.union([
              v.picklist(['active', 'inactive']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter to workflows tagged with all listed tags (AND).'),
          ),
        ),
        exclude_tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Exclude workflows tagged with any of the listed tags.'),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.union([
              v.literal('display_name'),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Field to sort by'),
          ),
        ),
        order: v.optional(
          v.pipe(v.optional(v.picklist(['asc', 'desc']), 'asc'), v.description('Sort direction')),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The cursor for pagination'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '50',
            ),
            v.description('The maximum number of workflows to return'),
            v.metadata({ default: 50 }),
          ),
        ),
        active_only: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Deprecated: use deployment_status instead'),
            v.metadata({ deprecated: true }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Fuzzy search query for workflow name, display name, description, or ID'),
          ),
        ),
      }),
    )
    .output(WorkflowListResponseSchema),
  getV1WorkflowsRegistrations: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/registrations',
      tags: ['workflows'],
      summary: 'Get Workflow Registrations',
      description: 'Get Workflow Registrations',
      successDescription: 'Successful Response',
    })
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The workflow ID to filter by'),
          ),
        ),
        task_queue: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The task queue to filter by'),
          ),
        ),
        active_only: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether to only return active workflows versions'),
          ),
        ),
        include_shared: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Whether to include shared workflow versions'),
          ),
        ),
        workflow_name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Exact workflow name to filter by'),
          ),
        ),
        workflow_search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The workflow name to filter by'),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'Filter by archived state. False=exclude archived, True=only archived, None=include all',
            ),
          ),
        ),
        with_workflow: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether to include the workflow definition'),
          ),
        ),
        available_in_chat_assistant: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Whether to only return workflows available in chat assistant'),
          ),
        ),
        exclude_tags: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Exclude registrations of workflows tagged with any of the listed tags.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '50',
            ),
            v.description('The maximum number of workflows versions to return'),
            v.metadata({ default: 50 }),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('The cursor for pagination'),
          ),
        ),
      }),
    )
    .output(WorkflowRegistrationListResponseSchema),
  postV1WorkflowsWorkflowIdentifierExecute: oc
    .route({
      method: 'POST',
      path: '/v1/workflows/{workflow_identifier}/execute',
      tags: ['workflows'],
      summary: 'Execute Workflow',
      description: 'Execute Workflow',
      successDescription: 'Successful Response',
    })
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
        wait_for_result: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, wait for the workflow to complete and return the result directly.',
            ),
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
        force_new_trace: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
            ),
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
    .output(v.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema])),
  postV1WorkflowsRegistrationsWorkflowRegistrationIdExecute: oc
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
        wait_for_result: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, wait for the workflow to complete and return the result directly.',
            ),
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
        force_new_trace: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "If true, ignore the caller's trace context and start a new, independent trace for this execution instead of joining the caller's trace.",
            ),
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
    .output(v.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema])),
  getV1WorkflowsWorkflowIdentifier: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/{workflow_identifier}',
      tags: ['workflows'],
      summary: 'Get Workflow',
      description: 'Get Workflow',
      successDescription: 'Successful Response',
    })
    .input(v.object({ workflow_identifier: v.string() }))
    .output(WorkflowGetResponseSchema),
  putV1WorkflowsWorkflowIdentifier: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_identifier}',
      tags: ['workflows'],
      summary: 'Update Workflow',
      description: 'Update Workflow',
      successDescription: 'Successful Response',
    })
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
    .output(WorkflowUpdateResponseSchema),
  getV1WorkflowsRegistrationsWorkflowRegistrationId: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/registrations/{workflow_registration_id}',
      tags: ['workflows'],
      summary: 'Get Workflow Registration',
      description: 'Get Workflow Registration',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        workflow_registration_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        with_workflow: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether to include the workflow definition'),
          ),
        ),
        include_shared: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Whether to include shared workflow versions'),
          ),
        ),
      }),
    )
    .output(WorkflowRegistrationGetResponseSchema),
  putV1WorkflowsArchive: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/archive',
      tags: ['workflows'],
      summary: 'Bulk Archive Workflows',
      description: 'Bulk Archive Workflows',
      successDescription: 'Successful Response',
    })
    .input(WorkflowBulkArchiveRequestSchema)
    .output(WorkflowBulkArchiveResponseSchema),
  putV1WorkflowsUnarchive: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/unarchive',
      tags: ['workflows'],
      summary: 'Bulk Unarchive Workflows',
      description: 'Bulk Unarchive Workflows',
      successDescription: 'Successful Response',
    })
    .input(WorkflowBulkUnarchiveRequestSchema)
    .output(WorkflowBulkUnarchiveResponseSchema),
  postV1WorkflowsWorkflowIdentifierTags: oc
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
      v.object({
        workflow_identifier: v.string(),
        tags: v.pipe(
          v.array(v.string()),
          v.description('Tags to add to the workflow. Existing tags are kept.'),
        ),
      }),
    ),
  putV1WorkflowsWorkflowIdentifierArchive: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_identifier}/archive',
      tags: ['workflows'],
      summary: 'Archive Workflow',
      description: 'Archive Workflow',
      successDescription: 'Successful Response',
    })
    .input(v.object({ workflow_identifier: v.string() }))
    .output(WorkflowArchiveResponseSchema),
  putV1WorkflowsWorkflowIdentifierUnarchive: oc
    .route({
      method: 'PUT',
      path: '/v1/workflows/{workflow_identifier}/unarchive',
      tags: ['workflows'],
      summary: 'Unarchive Workflow',
      description: 'Unarchive Workflow',
      successDescription: 'Successful Response',
    })
    .input(v.object({ workflow_identifier: v.string() }))
    .output(WorkflowUnarchiveResponseSchema),
  getV1RagIngestionPipelineConfigurations: oc
    .route({
      method: 'GET',
      path: '/v1/rag/ingestion_pipeline_configurations',
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      summary: 'List ingestion pipeline configurations',
      description:
        'For the current workspace, lists all of the registered ingestion pipeline configurations.',
      successDescription: 'Successful Response',
    })
    .output(v.array(IngestionPipelineConfigurationSchema)),
  putV1RagIngestionPipelineConfigurations: oc
    .route({
      method: 'PUT',
      path: '/v1/rag/ingestion_pipeline_configurations',
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      summary: 'Register Config',
      description: 'Register an ingestion configuration.',
      successDescription: 'Successful Response',
    })
    .input(CreateIngestionPipelineConfigurationRequestSchema)
    .output(IngestionPipelineConfigurationSchema),
  putV1RagIngestionPipelineConfigurationsIdRunInfo: oc
    .route({
      method: 'PUT',
      path: '/v1/rag/ingestion_pipeline_configurations/{id}/run_info',
      tags: ['beta.rag.ingestion_pipeline_configurations'],
      summary: 'Update Run Info',
      description: 'Update Run Info',
      successDescription: 'Successful Response',
    })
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
    .output(IngestionPipelineConfigurationSchema),
  getV1ContextSearchIndexes: oc
    .route({
      method: 'GET',
      path: '/v1/context/search-indexes',
      tags: ['beta.context.search_indexes'],
      summary: 'List managed indexes',
      description: 'Lists all managed search indexes for the current workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '20',
            ),
            v.description('Maximum number of indexes to return'),
            v.metadata({ default: 20 }),
          ),
        ),
        page_token: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Cursor returned as next_page_token by the previous page'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Case-insensitive substring to match against index names'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  ManagedIndexStatusSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Status to match'),
          ),
        ),
        creator_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Creator ID to match'),
          ),
        ),
      }),
    )
    .output(ListManagedIndexesResponseSchema),
  postV1ContextSearchIndexes: oc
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
    .output(ManagedIndexResponseSchema),
  getV1ContextSearchIndexesIndexName: oc
    .route({
      method: 'GET',
      path: '/v1/context/search-indexes/{index_name}',
      tags: ['beta.context.search_indexes'],
      summary: 'Get a managed index',
      description: 'Returns the managed search index with the given name.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ index_name: v.string() }))
    .output(ManagedIndexResponseSchema),
  putV1ContextSearchIndexesIndexName: oc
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
    .input(v.object({ index_name: v.string(), schema: ManagedIndexFieldsSchema }))
    .output(ManagedIndexResponseSchema),
  deleteV1ContextSearchIndexesIndexName: oc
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
    .input(v.object({ index_name: v.string() }))
    .output(DeleteManagedIndexResponseSchema),
  postV1ContextSearchIndexesIndexNameDocuments: oc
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
      v.object({
        index_name: v.string(),
        documents: v.pipe(v.array(v.any()), v.minLength(1), v.maxLength(100)),
      }),
    )
    .output(IngestDocumentsResponseSchema),
  deleteV1ContextSearchIndexesIndexNameDocuments: oc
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
      v.object({
        index_name: v.string(),
        document_ids: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
      }),
    )
    .output(DeleteDocumentsResponseSchema),
  postV1ContextSearchIndexesIndexNameSearch: oc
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
    .output(SearchResponseSchema),
  postV1ContextSearchIndexesIndexNameNavigate: oc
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
      v.object({
        index_name: v.string(),
        source_id: v.string(),
        start_offset: v.pipe(v.number(), v.integer()),
        end_offset: v.pipe(v.number(), v.integer()),
        direction: NavigationDirectionSchema,
        top_k: v.optional(v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1)),
        content_type: v.optional(v.optional(v.string(), 'content')),
      }),
    )
    .output(NavigationResponseSchema),
  postV1ContextSearchIndexesIndexNameRead: oc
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
      v.object({
        index_name: v.string(),
        source_id: v.string(),
        start_offset: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        end_offset: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        top_k: v.optional(v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 20)),
        content_type: v.optional(v.optional(v.string(), 'content')),
      }),
    )
    .output(NavigationResponseSchema),
  postV1ContextSearchIndexesIndexNameGrep: oc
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
      v.object({
        index_name: v.string(),
        source_id: v.string(),
        pattern: v.string(),
        mode: v.optional(GrepModeSchema),
        top_k: v.optional(v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 5)),
        content_type: v.optional(v.optional(v.string(), 'content')),
      }),
    )
    .output(NavigationResponseSchema),
  getV1ContextSearchIndexesIndexNameChunksChunkId: oc
    .route({
      method: 'GET',
      path: '/v1/context/search-indexes/{index_name}/chunks/{chunk_id}',
      tags: ['beta.context.search_indexes'],
      summary: 'Get a single chunk by id',
      description:
        'Returns a single chunk by its canonical id. A 404 means no chunk with that id exists in the index.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ index_name: v.string(), chunk_id: v.string() }))
    .output(NavigationResponseSchema),
  getV1ContextSearchIndexesIndexNameSummaryFieldLanguage: oc
    .route({
      method: 'GET',
      path: '/v1/context/search-indexes/{index_name}/summary_field/{language}',
      tags: ['beta.context.search_indexes'],
      summary: 'Get Managed Index Summary',
      description: 'Retrieve the summary field for a managed index if it exists',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        language: v.picklist(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: v.string(),
      }),
    )
    .output(GetSummaryResponseSummarySchema),
  postV1ContextSearchIndexesIndexNameSummaryFieldLanguage: oc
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
      v.object({
        language: v.picklist(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: v.string(),
        force: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Regenerate the summary even if one already exists for this language'),
          ),
        ),
      }),
    ),
  putV1ContextSearchIndexesIndexNameSummaryFieldLanguage: oc
    .route({
      method: 'PUT',
      path: '/v1/context/search-indexes/{index_name}/summary_field/{language}',
      tags: ['beta.context.search_indexes'],
      summary: 'Set Managed Index Summary',
      description: 'Update the summary field for a managed index',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        language: v.picklist(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: v.string(),
        content: v.string(),
        status: v.picklist(['handwritten', 'generated_confirmed']),
        translated: v.boolean(),
      }),
    )
    .output(v.any()),
  getV1Triggers: oc
    .route({
      method: 'GET',
      path: '/v1/triggers',
      tags: ['beta.triggers'],
      summary: 'List Triggers',
      description: 'List Triggers',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        handler: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  TriggerHandlerSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Filter by handler type'),
          ),
        ),
        primitive_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by primitive ID (workflow, agent, or app)'),
          ),
        ),
        event_source_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter by event source ID (webhook id)'),
          ),
        ),
      }),
    )
    .output(v.array(TriggerSchema)),
  postV1Triggers: oc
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
    .output(TriggerSchema),
  getV1TriggersTriggerId: oc
    .route({
      method: 'GET',
      path: '/v1/triggers/{trigger_id}',
      tags: ['beta.triggers'],
      summary: 'Get Trigger',
      description: 'Get Trigger',
      successDescription: 'Successful Response',
    })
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
    .output(TriggerSchema),
  deleteV1TriggersTriggerId: oc
    .route({
      method: 'DELETE',
      path: '/v1/triggers/{trigger_id}',
      tags: ['beta.triggers'],
      summary: 'Delete Trigger',
      description: 'Delete Trigger',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1TriggersTriggerIdEvents: oc
    .route({
      method: 'GET',
      path: '/v1/triggers/{trigger_id}/events',
      tags: ['beta.triggers'],
      summary: 'List Trigger Events',
      description: 'List Trigger Events',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        trigger_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(1000),
              ),
              '10',
            ),
            v.description('Maximum number of events to return'),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(TriggerEventListSchema),
  getV1Webhooks: oc
    .route({
      method: 'GET',
      path: '/v1/webhooks',
      tags: ['beta.webhooks'],
      summary: 'List Webhooks',
      description: 'List Webhooks',
      successDescription: 'Successful Response',
    })
    .output(v.array(WebhookSchema)),
  postV1Webhooks: oc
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
    .output(WebhookSchema),
  getV1WebhooksWebhookId: oc
    .route({
      method: 'GET',
      path: '/v1/webhooks/{webhook_id}',
      tags: ['beta.webhooks'],
      summary: 'Get Webhook',
      description: 'Get Webhook',
      successDescription: 'Successful Response',
    })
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
    .output(WebhookSchema),
  deleteV1WebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/v1/webhooks/{webhook_id}',
      tags: ['beta.webhooks'],
      summary: 'Delete Webhook',
      description: 'Delete Webhook',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1WebhooksWebhookIdSigningSecret: oc
    .route({
      method: 'GET',
      path: '/v1/webhooks/{webhook_id}/signing-secret',
      tags: ['beta.webhooks'],
      summary: 'Get Webhook Signing Secret',
      description: 'Get Webhook Signing Secret',
      successDescription: 'Successful Response',
    })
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
    .output(WebhookSigningSecretSchema),
  getV1UsersMe: oc
    .route({
      method: 'GET',
      path: '/v1/users/me',
      tags: ['beta.users'],
      summary: 'Get Identity',
      description: 'Get Identity',
    })
    .output(UserIdentitySchema),
  getV1UsersMeOrganizations: oc
    .route({
      method: 'GET',
      path: '/v1/users/me/organizations',
      tags: ['beta.users'],
      summary: 'List Organizations',
      description:
        'List every organization the authenticated user is a member of.\n\nIdentity-only: the caller need not have selected an organization, so this\nreads only the user and never scopes by the active org.',
    })
    .input(
      v.object({
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.description('Number of organizations to skip before returning results.'),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.description('Maximum number of organizations to return.'),
            v.metadata({ examples: [100], default: 100 }),
          ),
        ),
      }),
    )
    .output(ListOrganizationsResponseSchema),
  getV1UsersMeWorkspaces: oc
    .route({
      method: 'GET',
      path: '/v1/users/me/workspaces',
      tags: ['beta.users'],
      summary: 'List Workspaces',
      description:
        'List every workspace the authenticated user is a member of, across all\ntheir organizations, each tagged with the organization it belongs to.',
    })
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Return only workspaces belonging to this organization.'),
            v.metadata({ examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.description('Number of workspaces to skip before returning results.'),
            v.metadata({ examples: [0], default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.description('Maximum number of workspaces to return.'),
            v.metadata({ examples: [100], default: 100 }),
          ),
        ),
      }),
    )
    .output(ListWorkspacesResponseSchema),
  getV1Whoami: oc
    .route({
      method: 'GET',
      path: '/v1/whoami',
      tags: ['beta.users'],
      summary: 'Whoami',
      description:
        "Return the authenticated caller's identity.\n\nPrincipal-agnostic: resolves both users and service accounts.",
    })
    .output(WhoamiResponseSchema),
  getV1BillingBudget: oc
    .route({
      method: 'GET',
      path: '/v1/billing/budget',
      tags: ['beta.billing'],
      summary: 'Get Budget',
      description:
        "Return the organization's API and Vibe budgets for the current billing period.\n\nRequires the `see_org_inference_usage` permission.",
    })
    .output(GetBudgetResponseSchema),
  getV1BillingSubscription: oc
    .route({
      method: 'GET',
      path: '/v1/billing/subscription',
      tags: ['beta.billing'],
      summary: 'Get Subscription',
      description: "Return the organization's plan and whether pay-as-you-go is enabled.",
    })
    .output(GetSubscriptionResponseSchema),
  postV1AdminUsageQuery: oc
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
    .output(UsageQueryOUTSchema),
  getV1AdminSpendingLimits: oc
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
      v.object({
        scope: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  LimitScopeSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description(
              'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
            ),
          ),
        ),
        subject_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Needs a scope.'),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.description('The page to return.'),
            v.metadata({ default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('The most results on a page.'),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(AdminLimitsOutSchema),
  postV1AdminSpendingLimits: oc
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
    .output(AdminLimitOutSchema),
  getV1AdminSpendingLimitsApplied: oc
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
      v.object({
        user_id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The user.')),
      }),
    )
    .output(AppliedLimitsOutSchema),
  getV1AdminSpendingLimitsLimitId: oc
    .route({
      method: 'GET',
      path: '/v1/admin/spending-limits/{limit_id}',
      tags: ['beta.admin.billing'],
      summary: 'Get Spending Limit',
      description: 'Get a spending limit with its usage in the current window.',
      successDescription: 'Successful Response',
    })
    .input(v.object({ limit_id: v.string() }))
    .output(AdminLimitOutSchema),
  deleteV1AdminSpendingLimitsLimitId: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/spending-limits/{limit_id}',
      tags: ['beta.admin.billing'],
      summary: 'Delete Spending Limit',
      description: 'Delete a spending limit.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ limit_id: v.string() })),
  patchV1AdminSpendingLimitsLimitId: oc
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
    .output(AdminLimitOutSchema),
  getV1AdminSpendingLimitsLimitIdApiKeys: oc
    .route({
      method: 'GET',
      path: '/v1/admin/spending-limits/{limit_id}/api-keys',
      tags: ['beta.admin.billing'],
      summary: 'Get Spending Limit Api Keys',
      description: "Each API key's usage of the default every API key gets, largest first.",
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        limit_id: v.string(),
        api_key_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                    v.maxLength(100),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only these API keys.'),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.description('The page to return.'),
            v.metadata({ default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('The most results on a page.'),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(AdminApiKeysUsageOutSchema),
  getV1AdminSpendingLimitsLimitIdUsers: oc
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
      v.object({
        limit_id: v.string(),
        user_id: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                    v.maxLength(100),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Only these users.'),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.description('The page to return.'),
            v.metadata({ default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('The most results on a page.'),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(AdminUsersUsageOutSchema),
  getV1AdminUsers: oc
    .route({
      method: 'GET',
      path: '/v1/admin/users',
      tags: ['beta.admin.users'],
      summary: 'Get Users',
      description: 'List Organization members and pending invitations.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(1000000),
              ),
              '1',
            ),
            v.description('Page number to return.'),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('Maximum number of results per page.'),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Email address to filter users and invitations.'),
            v.metadata({ examples: ['alice.martin@example.com'] }),
          ),
        ),
        include_inactive: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Also return deactivated and blocked members.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(OrganizationAdminUsersOUTSchema),
  postV1AdminUsers: oc
    .route({
      method: 'POST',
      path: '/v1/admin/users',
      tags: ['beta.admin.users'],
      summary: 'Create Users',
      description: 'Create Organization members.',
    })
    .input(v.array(OrganizationMemberCreateSchema))
    .output(OrganizationUsersCreateOUTSchema),
  getV1AdminUsersInvite: oc
    .route({
      method: 'GET',
      path: '/v1/admin/users-invite',
      tags: ['beta.admin.users'],
      summary: 'Get Invite',
      description: 'List pending Organization invitations.',
    })
    .output(v.array(OrganizationUserInviteOUTSchema)),
  postV1AdminUsersInvite: oc
    .route({
      method: 'POST',
      path: '/v1/admin/users-invite',
      tags: ['beta.admin.users'],
      summary: 'Invite Users',
      description: 'Invite users to the Organization.',
    })
    .input(OrganizationInviteINSchema)
    .output(OrganizationInvitesCreateOUTSchema),
  deleteV1AdminUsersInviteInviteUuid: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/users-invite/{invite_uuid}',
      tags: ['beta.admin.users'],
      summary: 'Delete Invite',
      description: 'Delete Invite',
    })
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
    .output(DeleteOUTSchema),
  getV1AdminUsersUserId: oc
    .route({
      method: 'GET',
      path: '/v1/admin/users/{user_id}',
      tags: ['beta.admin.users'],
      summary: 'Get User',
      description:
        'Get details for an Organization member, including deactivated and blocked members.',
    })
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
    .output(AdminUserOUTSchema),
  deleteV1AdminUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/users/{user_id}',
      tags: ['beta.admin.users'],
      summary: 'Delete User',
      description:
        "Remove a member from the Organization, whatever their account status.\n\nMembers whose email is on one of the Organization's verified domains cannot be removed: deactivate them instead.",
    })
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
    .output(DeleteOUTSchema),
  patchV1AdminUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/v1/admin/users/{user_id}',
      tags: ['beta.admin.users'],
      summary: 'Update User',
      description: "Update an Organization member's roles and product seats.",
    })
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
    .output(AdminOrganizationMemberOUTSchema),
  postV1AdminUsersUserIdDeactivate: oc
    .route({
      method: 'POST',
      path: '/v1/admin/users/{user_id}/deactivate',
      tags: ['beta.admin.users'],
      summary: 'Deactivate User',
      description:
        "Deactivate a user whose email address is on one of the Organization's verified domains: end their sessions,\ndelete their API keys and release their seats. Their memberships, groups and roles are kept, so that\n`POST /users/{user_id}/reactivate` can give their access back.",
    })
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
    .output(DeactivateUserOUTSchema),
  postV1AdminUsersUserIdReactivate: oc
    .route({
      method: 'POST',
      path: '/v1/admin/users/{user_id}/reactivate',
      tags: ['beta.admin.users'],
      summary: 'Reactivate User',
      description:
        "Reactivate a deactivated user whose email address is on one of the Organization's verified domains: give\nthem their access back, with their seats when free ones remain.",
    })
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
    .output(ReactivateUserOUTSchema),
  getV1AdminUsersUserIdWorkspaces: oc
    .route({
      method: 'GET',
      path: '/v1/admin/users/{user_id}/workspaces',
      tags: ['beta.admin.users'],
      summary: 'Get User Workspaces',
      description: 'List the Workspaces an Organization member belongs to, with their roles.',
    })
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
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(1000000),
              ),
              '1',
            ),
            v.description('Page number to return.'),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('Maximum number of results per page.'),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
      }),
    )
    .output(AdminUserWorkspacesOUTSchema),
  getV1AdminRoles: oc
    .route({
      method: 'GET',
      path: '/v1/admin/roles',
      tags: ['beta.admin.users'],
      summary: 'Get Roles',
      description: 'List Organization and Workspace roles.',
    })
    .output(RolesOutSchema),
  getV1AdminWorkspaces: oc
    .route({
      method: 'GET',
      path: '/v1/admin/workspaces',
      tags: ['beta.admin.workspaces'],
      summary: 'Get Workspaces',
      description: 'List Workspaces in the Organization.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(1000000),
              ),
              '1',
            ),
            v.description('Page number to return.'),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('Maximum number of results per page.'),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
        is_archived: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether to include archived Workspaces.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Search term to filter Workspaces by name.'),
            v.metadata({ examples: ['Product'] }),
          ),
        ),
      }),
    )
    .output(WorkspacesOutSchema),
  postV1AdminWorkspaces: oc
    .route({
      method: 'POST',
      path: '/v1/admin/workspaces',
      tags: ['beta.admin.workspaces'],
      summary: 'Create Workspace',
      description: 'Create a Workspace.',
    })
    .input(AdminWorkspaceInSchema)
    .output(WorkspaceEnrichedOUTSchema),
  deleteV1AdminWorkspacesWorkspaceUuid: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/workspaces/{workspace_uuid}',
      tags: ['beta.admin.workspaces'],
      summary: 'Delete Workspaces',
      description: 'Archive a Workspace.',
      successStatus: 204,
    })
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
    ),
  patchV1AdminWorkspacesWorkspaceUuid: oc
    .route({
      method: 'PATCH',
      path: '/v1/admin/workspaces/{workspace_uuid}',
      tags: ['beta.admin.workspaces'],
      summary: 'Update Workspaces',
      description: 'Update a Workspace.',
    })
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
    .output(WorkspaceOUTSchema),
  getV1AdminWorkspacesWorkspaceUuidUsers: oc
    .route({
      method: 'GET',
      path: '/v1/admin/workspaces/{workspace_uuid}/users',
      tags: ['beta.admin.workspaces'],
      summary: 'List Workspace Users',
      description: 'List the members of a Workspace, direct or through a group, with their roles.',
    })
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
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(1000000),
              ),
              '1',
            ),
            v.description('Page number to return.'),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('Maximum number of results per page.'),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
        include_inactive: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('Whether to include deactivated and blocked members.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(AdminWorkspaceUsersOUTSchema),
  patchV1AdminWorkspacesWorkspaceUuidUsers: oc
    .route({
      method: 'PATCH',
      path: '/v1/admin/workspaces/{workspace_uuid}/users',
      tags: ['beta.admin.workspaces'],
      summary: 'Add Or Update Users Workspaces',
      description:
        'Add or update Workspace members.\n\nFor each member, either set its roles with `roles` or `role_names`, which replaces all the roles it has in\nthe Workspace, or change them with `add_roles`/`add_role_names` and `remove_roles`/`remove_role_names`,\nwhich keeps its other roles. Users who are not yet members are added with the given roles.',
    })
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
    .output(AddOrUpdateUsersToWorkspaceOUTSchema),
  postV1AdminWorkspacesWorkspaceUuidAddUsers: oc
    .route({
      method: 'POST',
      path: '/v1/admin/workspaces/{workspace_uuid}/add-users',
      tags: ['beta.admin.workspaces'],
      summary: 'Add Users Workspaces',
      description: 'Add members to a Workspace.',
    })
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
    .output(AddUsersToWorkspaceOUTSchema),
  deleteV1AdminWorkspacesWorkspaceUuidRemoveUsers: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/workspaces/{workspace_uuid}/remove-users',
      tags: ['beta.admin.workspaces'],
      summary: 'Remove Users Workspaces',
      description: 'Remove members from a Workspace.',
    })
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
    .output(RemoveWorkspaceMembersOUTSchema),
  getV1AdminRateLimit: oc
    .route({
      method: 'GET',
      path: '/v1/admin/rate-limit',
      tags: ['beta.admin.billing'],
      summary: 'Get Rate Limits',
      description: 'Get Rate Limits',
    })
    .output(RateLimitsOUTSchema),
  getV1AdminSpendLimit: oc
    .route({
      method: 'GET',
      path: '/v1/admin/spend-limit',
      tags: ['beta.admin.billing'],
      summary: 'Get Spend Limits',
      description:
        "Get the organization's monthly cap on what it is billed beyond its included usage, with this month's usage.\n\nThe spending limits on all usage (organization, workspace, user group, user, API key) are at\n`/v1/admin/spending-limits`.",
    })
    .output(LimitsOUTSchema),
  postV1AdminSpendLimit: oc
    .route({
      method: 'POST',
      path: '/v1/admin/spend-limit',
      tags: ['beta.admin.billing'],
      summary: 'Update Spend Limits',
      description:
        "Set or remove the organization's monthly cap on what it is billed beyond its included usage.\n\nThe spending limits on all usage (organization, workspace, user group, user, API key) are at\n`/v1/admin/spending-limits`.",
    })
    .input(NewUsageLimitINSchema)
    .output(LimitsOUTSchema),
  getV1AdminUsage: oc
    .route({
      method: 'GET',
      path: '/v1/admin/usage',
      tags: ['beta.admin.billing'],
      summary: 'Monthly Usage and Pricing',
      description:
        "Return the organization's usage for a calendar month in a fixed, product-oriented format.\n\nThe response includes the applicable price catalog and currency. For custom time ranges, filters, grouping, and\npagination, use `POST /v1/admin/usage/query`.",
    })
    .input(
      v.object({
        month: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Month to return usage for.'),
          ),
        ),
        year: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Year to return usage for.'),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Workspace ID to filter results.'),
          ),
        ),
        api_zone: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  ApiZoneSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Regional inference zone to filter results.'),
          ),
        ),
      }),
    )
    .output(UsageOUTJSONSchema),
  getV1AdminAuditLogs: oc
    .route({
      method: 'GET',
      path: '/v1/admin/audit-logs',
      tags: ['beta.admin.audit-logs'],
      summary: 'Get Audit Logs',
      description: 'List audit log entries for the Organization.',
    })
    .input(
      v.object({
        actor_type: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(ActorTypeSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Actor types to include in the audit log results.'),
          ),
        ),
        event_type: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(AuditLogEventTypeSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Event types to include in the audit log results.'),
          ),
        ),
        target_type: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(TargetTypeSchema),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.null(),
                  ),
                ]),
              ),
            ),
            v.description('Target resource types to include in the audit log results.'),
          ),
        ),
        actor_user_uuid: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Filter logs by the UUID of the user who performed the action.'),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.optional(v.picklist(['ascending', 'descending']), 'descending'),
            v.description('Sort order for audit log entries.'),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Return audit log entries before this time.'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.description('Maximum number of results to return.'),
            v.metadata({ default: 20 }),
          ),
        ),
      }),
    )
    .output(v.array(AuditLogOutSchema)),
  getV1AdminUserGroups: oc
    .route({
      method: 'GET',
      path: '/v1/admin/user-groups',
      tags: ['beta.admin.user-groups'],
      summary: 'Get User Groups',
      description: 'Get all user groups across the organization.',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(1000000),
              ),
              '1',
            ),
            v.description('Page number to return.'),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('Maximum number of results per page.'),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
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
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
            ),
            v.metadata({ examples: ['workspace_admin'] }),
          ),
        ),
      }),
    )
    .output(AdminUserGroupsOutSchema),
  postV1AdminUserGroups: oc
    .route({
      method: 'POST',
      path: '/v1/admin/user-groups',
      tags: ['beta.admin.user-groups'],
      summary: 'Create User Group',
      description: 'Create a new user group.',
    })
    .input(AdminUserGroupInSchema)
    .output(AdminUserGroupOutSchema),
  postV1AdminUserGroupsProvisionWorkspace: oc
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
    .input(AdminProvisionGroupToWorkspaceInSchema),
  getV1AdminUserGroupsGroupUuid: oc
    .route({
      method: 'GET',
      path: '/v1/admin/user-groups/{group_uuid}',
      tags: ['beta.admin.user-groups'],
      summary: 'Get User Group',
      description: 'Get a specific user group.',
    })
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
    .output(AdminUserGroupOutSchema),
  deleteV1AdminUserGroupsGroupUuid: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/user-groups/{group_uuid}',
      tags: ['beta.admin.user-groups'],
      summary: 'Delete User Group',
      description: 'Delete a user group.',
      successStatus: 204,
    })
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
    ),
  patchV1AdminUserGroupsGroupUuid: oc
    .route({
      method: 'PATCH',
      path: '/v1/admin/user-groups/{group_uuid}',
      tags: ['beta.admin.user-groups'],
      summary: 'Update User Group',
      description: 'Update User Group',
    })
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
    .output(AdminUserGroupOutSchema),
  getV1AdminUserGroupsGroupUuidMembers: oc
    .route({
      method: 'GET',
      path: '/v1/admin/user-groups/{group_uuid}/members',
      tags: ['beta.admin.user-groups'],
      summary: 'Get User Group Members',
      description: 'Get members of a user group.',
    })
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
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 1000000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(1000000),
              ),
              '1',
            ),
            v.description('Page number to return.'),
            v.metadata({ examples: [1], default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('Maximum number of results per page.'),
            v.metadata({ examples: [25], default: 25 }),
          ),
        ),
      }),
    )
    .output(AdminUserGroupMembersOutSchema),
  postV1AdminUserGroupsGroupUuidMembers: oc
    .route({
      method: 'POST',
      path: '/v1/admin/user-groups/{group_uuid}/members',
      tags: ['beta.admin.user-groups'],
      summary: 'Assign Users To Group',
      description: 'Assign users to a user group.',
      successStatus: 204,
    })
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
    ),
  deleteV1AdminUserGroupsGroupUuidMembers: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/user-groups/{group_uuid}/members',
      tags: ['beta.admin.user-groups'],
      summary: 'Remove Users From Group',
      description: 'Remove users from a user group.',
      successStatus: 204,
    })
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
    ),
  getV1AdminUserGroupsGroupUuidWorkspaces: oc
    .route({
      method: 'GET',
      path: '/v1/admin/user-groups/{group_uuid}/workspaces',
      tags: ['beta.admin.user-groups'],
      summary: 'Get Group Workspace Assignments',
      description: 'List workspace assignments for a user group.',
    })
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
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
              ),
              '1',
            ),
            v.description('Page number to return.'),
            v.metadata({ default: 1 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', exclusiveMinimum: 0, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.gtValue(0),
                v.maxValue(100),
              ),
              '25',
            ),
            v.description('Maximum number of results per page.'),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(GroupWorkspaceAssignmentsOutSchema),
  postV1AdminUserGroupsGroupUuidWorkspaces: oc
    .route({
      method: 'POST',
      path: '/v1/admin/user-groups/{group_uuid}/workspaces',
      tags: ['beta.admin.user-groups'],
      summary: 'Assign Group To Workspace',
      description: 'Assign a user group to a workspace.',
      successStatus: 201,
    })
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
    ),
  deleteV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/user-groups/{group_uuid}/workspaces/{workspace_uuid}',
      tags: ['beta.admin.user-groups'],
      summary: 'Remove Group From Workspace',
      description: 'Remove a user group from a workspace.',
      successStatus: 204,
    })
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
    ),
  patchV1AdminUserGroupsGroupUuidWorkspacesWorkspaceUuid: oc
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
    ),
  patchV1AdminUserGroupsGroupUuidOrganizationRole: oc
    .route({
      method: 'PATCH',
      path: '/v1/admin/user-groups/{group_uuid}/organization-role',
      tags: ['beta.admin.user-groups'],
      summary: 'Update User Group Organization Role',
      description: 'Update the organization role for a user group.',
      successStatus: 204,
    })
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
    ),
  getV1AdminApiKeys: oc
    .route({
      method: 'GET',
      path: '/v1/admin/api-keys',
      tags: ['beta.admin.api-keys'],
      summary: 'Get Api Keys',
      description: 'List API keys for the Organization.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.description('Maximum number of results to return.'),
            v.metadata({ default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.description('Number of results to skip before returning results.'),
            v.metadata({ default: 0 }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description(
              'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
            ),
          ),
        ),
      }),
    )
    .output(APIKeysExtendedOUTSchema),
  postV1AdminApiKeys: oc
    .route({
      method: 'POST',
      path: '/v1/admin/api-keys',
      tags: ['beta.admin.api-keys'],
      summary: 'Create Api Key',
      description: 'Create a Workspace API key.',
    })
    .input(AdminCreateAPIKeyINSchema)
    .output(APIKeyOUTSchema),
  deleteV1AdminApiKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/v1/admin/api-keys/{key_id}',
      tags: ['beta.admin.api-keys'],
      summary: 'Delete Api Key',
      description: 'Delete an API key.',
    })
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
    .output(DeleteAPIKeyOUTSchema),
  postV1AdminScimSync: oc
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
    .output(AdminScimSyncTriggerOUTSchema),
  getV1AdminScimSyncRunId: oc
    .route({
      method: 'GET',
      path: '/v1/admin/scim/sync/{run_id}',
      tags: ['beta.admin.scim'],
      summary: 'Get Scim Sync Run',
      description:
        "Retrieve an on-demand SCIM synchronization run for the Organization.\n\nReturns the run's lifecycle status along with the preview or result summary\nonce the synchronization plan has been built.",
    })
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
    .output(AdminScimSyncRunOUTSchema),
  getV1AdminAnalyticsVibeWorkUsageByUserStats: oc
    .route({
      method: 'GET',
      path: '/v1/admin/analytics/vibe/work/usage/by_user_stats',
      tags: ['beta.admin.vibe-work-analytics'],
      summary: 'Usage by user',
      description: 'Get Vibe Work usage by user for a time range.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
      }),
    )
    .output(VibeWorkByUserStatsOUTSchema),
  getV1AdminAnalyticsVibeWorkUsageByAgentStats: oc
    .route({
      method: 'GET',
      path: '/v1/admin/analytics/vibe/work/usage/by_agent_stats',
      tags: ['beta.admin.vibe-work-analytics'],
      summary: 'Usage by agent',
      description: 'Get Vibe Work usage by agent for a time range.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
      }),
    )
    .output(VibeWorkByAgentStatsOUTSchema),
  getV1AdminAnalyticsVibeWorkUsageByTimeStats: oc
    .route({
      method: 'GET',
      path: '/v1/admin/analytics/vibe/work/usage/by_time_stats',
      tags: ['beta.admin.vibe-work-analytics'],
      summary: 'Usage over time',
      description: 'Get Vibe Work usage over time.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
        granularity: v.optional(
          v.pipe(
            v.union([
              v.picklist(['hour', 'day', 'week', 'month']),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Time interval used to group usage results.'),
            v.metadata({ examples: ['day'] }),
          ),
        ),
      }),
    )
    .output(VibeWorkByTimeStatsOUTSchema),
  getV1AdminAnalyticsVibeCodeUsageByWorkspace: oc
    .route({
      method: 'GET',
      path: '/v1/admin/analytics/vibe/code/usage/by_workspace',
      tags: ['beta.admin.vibe-code-analytics'],
      summary: 'Usage by workspace',
      description: 'Get Vibe Code usage for a Workspace.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
        workspace_id: v.optional(
          v.pipe(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.null(),
              ),
            ]),
            v.description('Workspace ID to filter results.'),
            v.metadata({ examples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'] }),
          ),
        ),
      }),
    )
    .output(VibeWorkspaceStatsOUTSchema),
  getV1AdminAnalyticsVibeCodeUsageByOrganization: oc
    .route({
      method: 'GET',
      path: '/v1/admin/analytics/vibe/code/usage/by_organization',
      tags: ['beta.admin.vibe-code-analytics'],
      summary: 'Usage by organization',
      description: 'Get Vibe Code usage for the Organization.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Start of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1764547200] }),
        ),
        end_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('End of the queried window, as a Unix timestamp in seconds.'),
          v.metadata({ examples: [1767225600] }),
        ),
      }),
    )
    .output(VibeOrganizationStatsOUTSchema),
}
