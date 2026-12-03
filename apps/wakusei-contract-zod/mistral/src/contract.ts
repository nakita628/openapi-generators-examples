import { oc } from '@orpc/contract'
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'sort.field': ListSortFieldSchema.meta({
          description: 'Defaults to created_at when omitted.',
        }).exactOptional(),
        'sort.direction': ListSortDirectionSchema.meta({
          description: 'Defaults to descending for timestamp fields and ascending for text fields.',
        }).exactOptional(),
        sort_by: z
          .string()
          .meta({
            description:
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
          })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({
            description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
          })
          .exactOptional(),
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
      z.object({
        prompt_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .input(z.object({ prompt_id: z.string() }))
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
      z.object({
        prompt_id: z.string(),
        title: z.string().nullable().meta({ description: 'Display title.' }).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Display description.' })
          .exactOptional(),
        sharingScope: RegistrySharingScopeSchema.exactOptional(),
        workspaceRelation: ShareRelationSchema.exactOptional(),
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
    .input(z.object({ prompt_id: z.string() }))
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
      z.object({
        prompt_id: z.string(),
        definition: PromptDefinitionSchema,
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({ description: 'Aliases pointing to this version.' })
          .exactOptional(),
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
      z.object({
        prompt_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        prompt_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: AliasListSchema.exactOptional(),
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
          })
          .exactOptional(),
        'sort.field': ListSortFieldSchema.meta({
          description: 'Defaults to created_at when omitted.',
        }).exactOptional(),
        'sort.direction': ListSortDirectionSchema.meta({
          description: 'Defaults to descending for timestamp fields and ascending for text fields.',
        }).exactOptional(),
        sort_by: z
          .string()
          .meta({
            description:
              'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
          })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({
            description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
          })
          .exactOptional(),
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
      z.object({
        skill_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        alias: z.string().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .input(z.object({ skill_id: z.string() }))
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
      z.object({
        skill_id: z.string(),
        sharingScope: RegistrySharingScopeSchema.exactOptional(),
        workspaceRelation: ShareRelationSchema.exactOptional(),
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
    .input(z.object({ skill_id: z.string() }))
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
      z.object({
        skill_id: z.string(),
        definition: SkillDefinitionSchema,
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: z
          .array(z.string())
          .meta({ description: 'Aliases pointing to this version.' })
          .exactOptional(),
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
      z.object({
        skill_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        skill_id: z.string(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] }),
        notes: z
          .string()
          .nullable()
          .meta({ description: 'Notes for this version.' })
          .exactOptional(),
        aliases: AliasListSchema.exactOptional(),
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
      z.strictObject({ audio_data: z.string().meta({ description: 'Base64 encoded audio data' }) }),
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
      z.object({
        provider: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        model: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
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
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to delete.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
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
      z.xor([
        z.intersection(
          CreateRealtimeSessionRequestSchema,
          z.object({ purpose: z.literal('realtime') }),
        ),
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
      z.object({
        workspace_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        include_deleted: z.stringbool().default(false).exactOptional(),
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        order: SortOrderSchema.default('asc').exactOptional(),
        offset: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(9223372036854776000),
        ),
        limit: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().gt(0).max(500),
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
    .input(z.object({ workspace_id: z.uuid() }))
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
    .input(z.object({ service_account_id: z.uuid() }))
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
    .input(z.object({ service_account_id: z.uuid() })),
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
      z.object({
        service_account_id: z.uuid(),
        description: z.union([z.string().max(4096), z.null()]).exactOptional(),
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
    .input(z.object({ service_account_id: z.uuid() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.union([ModelConversationSchema, AgentConversationSchema]))),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching metadata.' }),
      }),
    )
    .output(z.union([ModelConversationSchema, AgentConversationSchema])),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation to which we append entries.' }),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching metadata.' }),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching entries.' }),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation from which we are fetching messages.' }),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the original conversation which is being restarted.' }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Page number (0-indexed)' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .meta({ description: 'Number of agents per page' })
          .exactOptional(),
        deployment_chat: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(RequestSourceSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by agent name' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search agents by name or ID' })
          .exactOptional(),
        id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .nullable(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AgentSchema)),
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
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .meta({ description: 'Number of agents per page' })
          .exactOptional(),
        deployment_chat: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        sources: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(RequestSourceSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by agent name' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search agents by name or ID' })
          .exactOptional(),
        id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .nullable(),
          )
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor.",
          })
          .exactOptional(),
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
      z.object({
        agent_id: z.string(),
        agent_version: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.string(),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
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
    .input(z.object({ agent_id: z.string() })),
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
        completion_args: CompletionArgsSchema.exactOptional(),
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
      z.object({
        agent_id: z.string(),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        agent_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({ description: 'Page number (0-indexed)' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Number of versions per page' })
          .exactOptional(),
      }),
    )
    .output(z.array(AgentSchema)),
  getV1AgentsAgentIdVersionsVersion: oc
    .route({
      method: 'GET',
      path: '/v1/agents/{agent_id}/versions/{version}',
      tags: ['beta.agents'],
      summary: 'Retrieve a specific version of an agent.',
      description: 'Get a specific agent version by version number.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ agent_id: z.string(), version: z.string() }))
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
    .input(z.object({ agent_id: z.string() }))
    .output(z.array(AgentAliasResponseSchema)),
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
      z.object({
        agent_id: z.string(),
        alias: z
          .string()
          .regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
          .min(1)
          .max(64),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        agent_id: z.string(),
        alias: z
          .string()
          .regex(/^[a-z]([a-z0-9_-]*[a-z0-9])?$/)
          .min(1)
          .max(64),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the conversation to which we append entries.' }),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'ID of the original conversation which is being restarted.' }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        include_total: z.stringbool().default(true).exactOptional(),
        sample_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(SampleTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        source: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(SourceSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        purpose: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                FilePurposeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        mimetypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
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
    .input(z.object({ file_id: z.uuid() }))
    .output(GetFileResponseSchema),
  deleteV1FilesFileId: oc
    .route({
      method: 'DELETE',
      path: '/v1/files/{file_id}',
      tags: ['files'],
      summary: 'Delete File',
      description: 'Delete a file.',
    })
    .input(z.object({ file_id: z.uuid() }))
    .output(DeleteFileResponseSchema),
  getV1FilesFileIdContent: oc
    .route({
      method: 'GET',
      path: '/v1/files/{file_id}/content',
      tags: ['files'],
      summary: 'Download File',
      description: 'Download a file',
    })
    .input(z.object({ file_id: z.uuid() })),
  getV1FilesFileIdUrl: oc
    .route({
      method: 'GET',
      path: '/v1/files/{file_id}/url',
      tags: ['files'],
      summary: 'Get Signed Url',
      description: 'Get Signed Url',
    })
    .input(
      z.object({
        file_id: z.uuid(),
        expiry: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .meta({
            description:
              'Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h.',
          })
          .exactOptional(),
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
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to archive.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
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
      z.object({
        model_id: z
          .string()
          .meta({
            description: 'The ID of the model to unarchive.',
            examples: ['ft:open-mistral-7b:587a6b29:20240514:7e773925'],
          }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        model: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .nullable(),
          )
          .exactOptional(),
        created_after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        created_by_me: z.stringbool().default(false).exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(BatchJobStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        order_by: z.enum(['created', '-created']).default('-created').exactOptional(),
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
      z.object({
        job_id: z.uuid(),
        inline: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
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
    .input(z.object({ job_id: z.uuid() }))
    .output(DeleteBatchJobResponseSchema),
  postV1BatchJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/batch/jobs/{job_id}/cancel',
      tags: ['batch'],
      summary: 'Cancel Batch Job',
      description: 'Request the cancellation of a batch job.',
    })
    .input(z.object({ job_id: z.uuid() }))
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
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Continuation token from a previous response's next_page_token. Preferred over `page`.",
          })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({
            description:
              'Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.',
            deprecated: true,
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Case-insensitive search on the library name.' })
          .exactOptional(),
        filter_owned_by_me: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Deprecated: this parameter will be removed in a future version.',
                deprecated: true,
              })
              .nullable(),
          )
          .exactOptional(),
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
    .input(z.object({ library_id: z.uuid() }))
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
      z.object({
        library_id: z.uuid(),
        name: z.string().exactOptional(),
        description: z.union([z.string(), z.null()]).exactOptional(),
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
    .input(z.object({ library_id: z.uuid() }))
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
      z.object({
        library_id: z.uuid(),
        name: z.string().exactOptional(),
        description: z.union([z.string(), z.null()]).exactOptional(),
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
      z.object({
        library_id: z.uuid(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        filters_attributes: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Deprecated: this parameter will be removed in a future version.',
            deprecated: true,
          })
          .exactOptional(),
        sort_by: z.string().default('created_at').exactOptional(),
        sort_order: z.string().default('desc').exactOptional(),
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
    .input(z.object({ library_id: z.uuid() }))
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
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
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
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() })),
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
      z.object({
        library_id: z.uuid(),
        document_id: z.uuid(),
        page_start: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        page_end: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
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
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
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
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
    .output(z.string()),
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
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() }))
    .output(z.string()),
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
    .input(z.object({ library_id: z.uuid(), document_id: z.uuid() })),
  getV1LibrariesLibraryIdShare: oc
    .route({
      method: 'GET',
      path: '/v1/libraries/{library_id}/share',
      tags: ['beta.libraries.accesses'],
      summary: 'List all of the access to this library.',
      description: 'Given a library, list all of the Entity that have access and to what level.',
      successDescription: 'Successful Response',
    })
    .input(z.object({ library_id: z.uuid() }))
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
      z.object({
        library_id: z.uuid(),
        org_id: z.union([z.uuid(), z.null()]).meta({ deprecated: true }).exactOptional(),
        share_with_uuid: z
          .uuid()
          .meta({
            description:
              'The id of the entity to stop sharing with, as returned by the list endpoint',
          }),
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
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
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
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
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
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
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
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        split: z
          .union([
            z.string().min(1).max(256),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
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
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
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
      z.object({
        dataset_id: z
          .string()
          .meta({
            description:
              'Dataset UUID or workspace-scoped slug. UUID-shaped values are always interpreted as dataset IDs.',
          }),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ dataset_record_id: z.uuid() }))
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
    .input(z.object({ dataset_record_id: z.uuid() })),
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
    .input(z.object({ dataset_record_id: z.uuid(), payload: DatasetRecordPayloadSchema })),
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
    .input(z.object({ dataset_record_id: z.uuid(), properties: z.any() })),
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
      z.object({
        enabled: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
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
    .input(z.object({ pipeline_id: z.uuid() }))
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
      z.object({
        pipeline_id: z.uuid(),
        name: z.string().min(1).max(200).exactOptional(),
        description: z.union([z.string().max(2000), z.null()]).exactOptional(),
        selectors: z.array(PipelineConfigSelectorSchema).min(1).exactOptional(),
        definitions: z.array(LlmJudgeReferenceSchema).min(1).exactOptional(),
        enabled: z.boolean().exactOptional(),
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
    .input(z.object({ pipeline_id: z.uuid() })),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        search_expression: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter expression. Trace fields (e.g. `service_name`, `error_count`, `models_used`) are evaluated on the aggregated trace. Span attribute fields (e.g. `temporalWorkflowID`, `wf.type`, `gen_ai.provider.name`) are evaluated on the spans of the trace: a trace matches when one of its spans matches. Span attribute conditions combined with AND must hold on the same span, e.g. `temporalWorkflowID = 'wf-1' AND wf.type = 'activity'` only matches traces with a span carrying both attributes. Results are always one row per trace.",
          })
          .exactOptional(),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        metric: MetricDefinitionSchema,
        dimensions: z.array(z.string()).default([]).exactOptional(),
        time_dimension: z.union([TimeDimensionSchema, z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
        order_by: z.union([z.array(OrderByClauseSchema), z.null()]).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        metric: MetricDefinitionSchema,
        dimensions: z.array(z.string()).default([]).exactOptional(),
        time_dimension: z.union([TimeDimensionSchema, z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
        order_by: z.union([z.array(OrderByClauseSchema), z.null()]).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        metric: MetricDefinitionSchema,
        dimensions: z.array(z.string()).default([]).exactOptional(),
        time_dimension: z.union([TimeDimensionSchema, z.null()]).exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
        order_by: z.union([z.array(OrderByClauseSchema), z.null()]).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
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
      z.object({
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        pipeline_config_slugs: z.array(z.string()).min(1).max(100),
        search_expression: z.union([z.string(), z.null()]).exactOptional(),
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
    .input(z.object({ pipeline_id: z.uuid() }))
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
    .input(z.object({ trace_id: z.string() }))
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
      z.object({
        trace_id: z.string(),
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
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
      z.object({
        field_name: z.string(),
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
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
      z.object({
        field_name: z.string(),
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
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
      z.object({
        field_name: z.string(),
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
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
      z.object({
        field_name: z.string(),
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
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
      z.object({
        trace_id: z.string(),
        span_id: z.string(),
        from: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        to: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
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
      z.object({
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Case-insensitive filter on project name/slug.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ project_slug: z.string() }))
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
      z.object({
        project_slug: z.string(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ evaluation_slug: z.string() }))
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
      z.object({
        evaluation_slug: z.string(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ run_id: z.uuid() }))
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
    .input(z.object({ run_id: z.uuid() }))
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
    .input(z.object({ run_id: z.uuid() }))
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
    .input(z.object({ run_id: z.uuid(), record_id: z.uuid() }))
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
      z.object({
        run_id: z.uuid(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        project: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by project slug' })
          .exactOptional(),
        evaluation: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by evaluation slug' })
          .exactOptional(),
        status: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by lifecycle status' })
          .exactOptional(),
        algorithm: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by algorithm' })
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by tags' })
              .nullable(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ optimization_id: z.uuid() }))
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
      z.object({
        optimization_id: z.uuid(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        created_by_me: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only return scorers created by the current user' })
          .exactOptional(),
        ootb: z
          .stringbool()
          .default(false)
          .meta({ description: 'Only return out-of-the-box scorers' })
          .exactOptional(),
        q: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Case-insensitive filter on scorer slug, name, or description' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(50)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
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
    .input(z.object({ scorer_slug: z.string() }))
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
      z.object({
        scorer_slug: z.string(),
        name: z.union([z.string().min(1).max(200), z.null()]).exactOptional(),
        description: z.union([z.string().max(2000), z.null()]).exactOptional(),
        config: z.union([LlmJudgeConfigSchema, z.null()]).exactOptional(),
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
      z.object({
        query_filters: ConnectorsQueryFiltersSchema.default({
          fetch_user_data: false,
          check_credentials_status: false,
        }).exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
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
      z.xor([
        z.intersection(CreateConnectorRequestSchema, z.object({ protocol: z.literal('mcp') })),
        z.intersection(CreateHTTPConnectorRequestSchema, z.object({ protocol: z.literal('http') })),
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
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        app_return_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        method_type: AuthenticationTypeSchema.default('oauth2')
          .meta({
            description:
              "Auth method type to use for the authorization URL. Required when the connector supports multiple interactive auth methods; otherwise the sole method is selected automatically. Use this to pick a specific method (e.g. 'oauth2' vs 'github_app').",
          })
          .exactOptional(),
        credentials_name: z
          .union([
            z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        credentials_title: z
          .union([
            z.string().max(255),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        github_installation_link: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Only valid with method_type=oauth2. When true, returns a GitHub App installation URL (https://github.com/apps/&lt;slug&gt;/installations/new) if the connector has the proper configuration The Github application needs to have 'Request user authorization (OAuth) during installation' enabled to perform the proper auth loop.",
          })
          .exactOptional(),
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
    .input(z.object({ connector_id: z.uuid() }))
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
    .input(z.object({ connector_id: z.uuid() }))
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
    .input(z.object({ connector_id: z.uuid() }))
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
    .input(z.object({ connector_id: z.uuid() }))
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
      z.object({
        connector_id: z.uuid(),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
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
      z.object({
        connector_id: z.uuid(),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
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
      z.object({
        tool_name: z.string(),
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        credentials_name: z
          .union([
            z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
        arguments: z.any().exactOptional(),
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
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        refresh: z.stringbool().default(false).exactOptional(),
        pretty: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Return a simplified payload with only name, description, annotations, and a compact inputSchema.',
          })
          .exactOptional(),
        credentials_name: z
          .union([
            z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .exactOptional(),
      }),
    )
    .output(z.union([z.array(MCPToolSchema), z.array(z.any())])),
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
    .input(z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }))
    .output(z.array(PublicAuthenticationMethodSchema)),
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
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        auth_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AuthenticationTypeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        fetch_default: z.stringbool().default(false).exactOptional(),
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
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        auth_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AuthenticationTypeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        fetch_default: z.stringbool().default(false).exactOptional(),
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
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        auth_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                AuthenticationTypeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        fetch_default: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ connector_id_or_name: z.union([z.uuid(), z.string()]) }))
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
      z.object({
        credentials_name: z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/),
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        consumer_scope: z.enum(['user', 'workspace', 'organization']),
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
      z.object({
        connector_id_or_name: z.union([z.uuid(), z.string()]),
        fetch_user_data: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Fetch the user-level data associated with the connector (e.g. connection credentials).',
          })
          .exactOptional(),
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
    .input(z.object({ connector_id: z.uuid() }))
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
    .input(z.object({ connector_id: z.uuid() }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of voices to return' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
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
    .input(z.object({ voice_id: z.string() }))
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
    .input(z.object({ voice_id: z.uuid() }))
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
    .input(z.object({ voice_id: z.string() })),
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
    .input(z.object({ session_id: z.uuid() }))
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
    .input(z.object({ session_id: z.uuid() })),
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
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of agents to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Substring match on the agent name' })
          .exactOptional(),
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
      z.object({
        agent_id: z.uuid(),
        version: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Version to return. Defaults to the latest version.' })
              .nullable(),
          )
          .exactOptional(),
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
      z.object({
        agent_id: z.uuid(),
        name: z.string().max(255),
        description: z.union([z.string().max(500), z.null()]).exactOptional(),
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
    .input(z.object({ agent_id: z.uuid() })),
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
      z.object({
        agent_id: z.uuid(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of versions to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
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
      z.object({
        agent_id: z.uuid(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of sessions to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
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
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ description: 'Maximum number of voices to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        type: z
          .enum(['all', 'custom', 'preset'])
          .default('all')
          .meta({ description: 'Filter the voices between customs and presets' })
          .exactOptional(),
        gender: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(VoiceGenderSchema).max(3),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Keep voices matching any of these genders' })
              .nullable(),
          )
          .exactOptional(),
        language: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().max(12)).max(16),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Keep voices supporting any of these languages' })
              .nullable(),
          )
          .exactOptional(),
        query: z
          .union([
            z.string().max(100),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Case-insensitive match on voice name' })
          .exactOptional(),
        kind: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                VoiceKindSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Keep voices cloned with this technology' })
              .nullable(),
          )
          .exactOptional(),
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
      z.object({
        execution_id: z.string(),
        include_search_keys: z
          .stringbool()
          .default(false)
          .meta({ description: "Include the execution's search keys (metadata) in the response." })
          .exactOptional(),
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
      z.object({
        execution_id: z.string(),
        decode_payloads: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.any()),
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
      z.object({
        execution_id: z.string(),
        name: z.string().meta({ description: 'The name of the query to request' }),
        input: z
          .union([NetworkEncodedInputSchema, z.any(), z.null()])
          .meta({ description: 'Input data for the query, matching its schema' })
          .exactOptional(),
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
    .input(z.object({ execution_id: z.string() })),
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
    .input(z.object({ execution_id: z.string() })),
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
    .input(z.object({ execution_id: z.string() }))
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
    .input(z.object({ execution_id: z.string() }))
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
    .input(z.object({ execution_id: z.string() }))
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
      z.object({
        execution_id: z.string(),
        merge_same_id_events: z.stringbool().default(false).exactOptional(),
        include_internal_events: z.stringbool().default(false).exactOptional(),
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
      z.object({
        execution_id: z.string(),
        event_source: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                EventSourceSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
        last_event_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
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
      z.object({
        execution_id: z.string(),
        run_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by workflow run ID' })
          .exactOptional(),
        activity_id: z
          .union([
            z.string().regex(/^\d+$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter logs by activity ID' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return logs at or after this timestamp' })
          .exactOptional(),
        before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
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
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Maximum number of logs to return' })
          .exactOptional(),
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
      z.object({
        execution_id: z.string(),
        run_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by workflow run ID' })
          .exactOptional(),
        activity_id: z
          .union([
            z.string().regex(/^\d+$/),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter logs by activity ID' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          })
          .exactOptional(),
        last_event_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Resume from this cursor (a prior response's SSE id)" })
          .exactOptional(),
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
      z.object({
        workflow_name: z.string(),
        start_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter workflows started after this time (ISO 8601)' })
          .exactOptional(),
        end_time: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Filter workflows started before this time (ISO 8601)' })
          .exactOptional(),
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
      z.object({
        workflow_identifier: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by workflow name or id' })
          .exactOptional(),
        root_execution_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter by root execution id; returns the whole execution tree (the root and all its descendant sub-workflows).',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search by workflow name, display name, or ID' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                WorkflowExecutionStatusSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(WorkflowExecutionStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by workflow status' })
              .nullable(),
          )
          .exactOptional(),
        deployment_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by deployment name' })
          .exactOptional(),
        sort_by: z
          .union([
            z.enum(['start_time', 'end_time']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Field to sort by' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        start_time_after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Include runs with start_time >= value' })
          .exactOptional(),
        start_time_before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Include runs with start_time &lt;= value' })
          .exactOptional(),
        end_time_after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Include runs with end_time >= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          })
          .exactOptional(),
        end_time_before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Include runs with end_time &lt;= value. Running executions (no end_time) are excluded; use the status filter to include them.',
          })
          .exactOptional(),
        user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Filter by user id. Use 'current' to filter by the authenticated user",
          })
          .exactOptional(),
        workflow_tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(20),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Filter to runs of workflows tagged with all listed tags (AND).',
              })
              .nullable(),
          )
          .exactOptional(),
        exclude_workflow_tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(20),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description: 'Exclude runs of workflows tagged with any of the listed tags.',
              })
              .nullable(),
          )
          .exactOptional(),
        include_internal: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Include runs of internal/technical workflows (e.g. parallel-execution)',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .meta({ description: 'Number of items per page' })
          .exactOptional(),
        next_page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Token for the next page of results' })
          .exactOptional(),
        search_key: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().regex(/^(?:[^:]+==:.+|[^:]+==|[^:]+:.+|[^:]+)$/)).max(3),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  "Filter executions by search key as repeated entries (max 3, AND'd together). 'key:value' matches a similar value, 'key==:value' matches the exact value, a bare 'key' matches executions that have the key set at all, and 'key==' matches executions whose value for the key is null.",
              })
              .nullable(),
          )
          .exactOptional(),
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
    .input(z.object({ run_id: z.uuid() }))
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
      z.object({
        run_id: z.uuid(),
        decode_payloads: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.any()),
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
      z.object({
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by exact workflow name' })
          .exactOptional(),
        user_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Filter by user ID. Pass 'current' to resolve to the authenticated user's ID.",
          })
          .exactOptional(),
        status: z
          .union([
            z.enum(['active', 'paused']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: "Filter by schedule status: 'active' or 'paused'" })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Fuzzy search query for workflow name, display name, description, or ID',
          })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(1000),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Number of items per page. Omitting this parameter fetches all results at once (deprecated — pass page_size to use pagination).',
              })
              .nullable(),
          )
          .exactOptional(),
        next_page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Token for the next page of results' })
          .exactOptional(),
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
    .input(z.object({ schedule_id: z.string() }))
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
    .input(z.object({ schedule_id: z.string() })),
  patchV1WorkflowsSchedulesScheduleId: oc
    .route({
      method: 'PATCH',
      path: '/v1/workflows/schedules/{schedule_id}',
      tags: ['workflows.schedules'],
      summary: 'Update Schedule',
      description: 'Update Schedule',
      successDescription: 'Successful Response',
    })
    .input(z.object({ schedule_id: z.string(), schedule: PartialScheduleDefinitionSchema }))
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
    .input(z.object({ schedule_id: z.string() })),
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
    .input(z.object({ schedule_id: z.string() })),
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
    .input(z.object({ schedule_id: z.string() })),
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
      z.object({
        scope: z.enum(['activity', 'workflow', '*']).default('*').exactOptional(),
        activity_name: z.string().default('*').exactOptional(),
        activity_id: z.string().default('*').exactOptional(),
        workflow_name: z.string().default('*').exactOptional(),
        workflow_exec_id: z.string().default('*').exactOptional(),
        root_workflow_exec_id: z.string().default('*').exactOptional(),
        parent_workflow_exec_id: z.string().default('*').exactOptional(),
        stream: z.string().default('*').exactOptional(),
        start_seq: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        metadata_filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([z.any(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
              .nullable(),
          )
          .exactOptional(),
        workflow_event_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(WorkflowEventTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .nullable(),
          )
          .exactOptional(),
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
      z.object({
        root_workflow_exec_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Execution ID of the root workflow that initiated this execution chain.',
          })
          .exactOptional(),
        workflow_exec_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Execution ID of the workflow that emitted this event.' })
          .exactOptional(),
        workflow_run_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Run ID of the workflow that emitted this event.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .meta({ description: 'Maximum number of events to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor for pagination.' })
          .exactOptional(),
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
      z.object({
        deployment_id: z.uuid(),
        workspace_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Workspace ID to scope the request to. Defaults to the caller's context.",
          })
          .exactOptional(),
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
      z.object({
        active_only: z.stringbool().default(true).exactOptional(),
        is_hardened: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter deployments by hardened status' })
              .nullable(),
          )
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        created_by: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Filter deployments by creator's user id" })
          .exactOptional(),
        owner: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Filter deployments by owner's user id" })
          .exactOptional(),
        location_types: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(LocationTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter deployments with at least one worker on any of these location types (OR)',
              })
              .nullable(),
          )
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter deployments by name or ID prefix' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['updated_at', 'created_at']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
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
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(100)
          .meta({ description: 'Maximum number of deployments to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor from a previous response for pagination' })
          .exactOptional(),
        workspace_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: "Workspace ID to scope the request to. Defaults to the caller's context.",
          })
          .exactOptional(),
        repository_url: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Filter managed deployments by source repository URL (exact match)',
          })
          .exactOptional(),
        dockerfile_path: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter managed deployments by Dockerfile path (exact match)' })
          .exactOptional(),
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
      z.object({
        name: z.string(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Scope serving status to this workflow' })
          .exactOptional(),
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
    .input(z.object({ name: z.string() }))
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
      z.object({
        name: z.string(),
        spec: z.union([WorkflowsWorkerSpecUpdateSchema, z.null()]).exactOptional(),
        resources: z.union([DeploymentResourceConfigUpdateSchema, z.null()]).exactOptional(),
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
    .input(z.object({ name: z.string() }))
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
    .input(z.object({ name: z.string() }))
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
    .input(z.object({ name: z.string() }))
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
      z.object({
        name: z.string(),
        worker_status: z
          .union([
            z.enum(['active', 'inactive']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Filter by worker activity. active=only active, inactive=only inactive, None=no filter',
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Maximum number of workers to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Cursor from a previous response's `next_cursor`. Resend `worker_status` unchanged alongside it.",
          })
          .exactOptional(),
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
    .input(z.object({ name: z.string() }))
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
      z.object({
        name: z.string(),
        log_type: DeploymentLogTypeSchema.default('runtime')
          .meta({
            description:
              "Which stream to read. 'runtime' is the workers' own logs; 'build' reads the image build output and requires a managed deployment.",
          })
          .exactOptional(),
        worker_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by worker name' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by workflow name' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Only return logs at or after this timestamp' })
          .exactOptional(),
        before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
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
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              "Pagination cursor from a previous response's `next_cursor`; carries the window and order",
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .meta({ description: 'Maximum number of logs to return' })
          .exactOptional(),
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
      z.object({
        name: z.string(),
        worker_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by worker name' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by workflow name' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Start a fresh stream at this timestamp (ignored when resuming via last_event_id)',
          })
          .exactOptional(),
        last_event_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: "Resume from this cursor (a prior response's SSE id)" })
          .exactOptional(),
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
      z.object({
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                WorkflowExecutionStatusSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(WorkflowExecutionStatusSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by workflow status' })
              .nullable(),
          )
          .exactOptional(),
        include_shared: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to include shared workflows' })
          .exactOptional(),
        available_in_chat_assistant: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Whether to only return workflows available in chat assistant' })
              .nullable(),
          )
          .exactOptional(),
        deployment_name: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by deployment name(s)' })
              .nullable(),
          )
          .exactOptional(),
        deployment_status: z
          .union([
            z.enum(['active', 'inactive']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Filter by deployment activity. active=only active, inactive=only inactive, None=no filter',
          })
          .exactOptional(),
        archived: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter by archived state. False=exclude archived, True=only archived, None=include all',
              })
              .nullable(),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter to workflows tagged with all listed tags (AND).' })
              .nullable(),
          )
          .exactOptional(),
        exclude_tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Exclude workflows tagged with any of the listed tags.' })
              .nullable(),
          )
          .exactOptional(),
        sort_by: z
          .union([
            z.literal('display_name'),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Field to sort by' })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ description: 'Sort direction' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The cursor for pagination' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .meta({ description: 'The maximum number of workflows to return' })
          .exactOptional(),
        active_only: z
          .stringbool()
          .default(false)
          .meta({ description: 'Deprecated: use deployment_status instead', deprecated: true })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Fuzzy search query for workflow name, display name, description, or ID',
          })
          .exactOptional(),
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
      z.object({
        workflow_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The workflow ID to filter by' })
          .exactOptional(),
        task_queue: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The task queue to filter by' })
          .exactOptional(),
        active_only: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to only return active workflows versions' })
          .exactOptional(),
        include_shared: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to include shared workflow versions' })
          .exactOptional(),
        workflow_name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Exact workflow name to filter by' })
          .exactOptional(),
        workflow_search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The workflow name to filter by' })
          .exactOptional(),
        archived: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Filter by archived state. False=exclude archived, True=only archived, None=include all',
              })
              .nullable(),
          )
          .exactOptional(),
        with_workflow: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to include the workflow definition' })
          .exactOptional(),
        available_in_chat_assistant: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.stringbool(),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Whether to only return workflows available in chat assistant' })
              .nullable(),
          )
          .exactOptional(),
        exclude_tags: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'Exclude registrations of workflows tagged with any of the listed tags.',
              })
              .nullable(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .meta({ description: 'The maximum number of workflows versions to return' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'The cursor for pagination' })
          .exactOptional(),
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
    .output(z.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema])),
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
    .output(z.union([WorkflowExecutionResponseSchema, WorkflowExecutionSyncResponseSchema])),
  getV1WorkflowsWorkflowIdentifier: oc
    .route({
      method: 'GET',
      path: '/v1/workflows/{workflow_identifier}',
      tags: ['workflows'],
      summary: 'Get Workflow',
      description: 'Get Workflow',
      successDescription: 'Successful Response',
    })
    .input(z.object({ workflow_identifier: z.string() }))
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
      z.object({
        workflow_registration_id: z.uuid(),
        with_workflow: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to include the workflow definition' })
          .exactOptional(),
        include_shared: z
          .stringbool()
          .default(true)
          .meta({ description: 'Whether to include shared workflow versions' })
          .exactOptional(),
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
      z.object({
        workflow_identifier: z.string(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags to add to the workflow. Existing tags are kept.' }),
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
    .input(z.object({ workflow_identifier: z.string() }))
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
    .input(z.object({ workflow_identifier: z.string() }))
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
    .output(z.array(IngestionPipelineConfigurationSchema)),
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
      z.object({
        id: z.uuid(),
        execution_time: z.iso.datetime({ offset: true }),
        chunks_count: z.int().min(0).max(2147483647),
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
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .meta({ description: 'Maximum number of indexes to return' })
          .exactOptional(),
        page_token: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Cursor returned as next_page_token by the previous page' })
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Case-insensitive substring to match against index names' })
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ManagedIndexStatusSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Status to match' })
              .nullable(),
          )
          .exactOptional(),
        creator_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Creator ID to match' })
          .exactOptional(),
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
    .input(z.object({ index_name: z.string() }))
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
    .input(z.object({ index_name: z.string(), schema: ManagedIndexFieldsSchema }))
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
    .input(z.object({ index_name: z.string() }))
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
    .input(z.object({ index_name: z.string(), documents: z.array(z.any()).min(1).max(100) }))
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
    .input(z.object({ index_name: z.string(), document_ids: z.array(z.string()).min(1).max(100) }))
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
      z.object({
        index_name: z.string(),
        source_id: z.string(),
        start_offset: z.union([z.int(), z.null()]).exactOptional(),
        end_offset: z.union([z.int(), z.null()]).exactOptional(),
        top_k: z.int().min(1).default(20).exactOptional(),
        content_type: z.string().default('content').exactOptional(),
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
      z.object({
        index_name: z.string(),
        source_id: z.string(),
        pattern: z.string(),
        mode: GrepModeSchema.exactOptional(),
        top_k: z.int().min(1).default(5).exactOptional(),
        content_type: z.string().default('content').exactOptional(),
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
    .input(z.object({ index_name: z.string(), chunk_id: z.string() }))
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
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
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
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
        force: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Regenerate the summary even if one already exists for this language',
          })
          .exactOptional(),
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
      z.object({
        language: z.enum(['en', 'fr', 'es', 'de', 'it', 'pt_br', 'pl', 'ar', 'nl']),
        index_name: z.string(),
        content: z.string(),
        status: z.enum(['handwritten', 'generated_confirmed']),
        translated: z.boolean(),
      }),
    )
    .output(z.any()),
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
      z.object({
        handler: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                TriggerHandlerSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Filter by handler type' })
              .nullable(),
          )
          .exactOptional(),
        primitive_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by primitive ID (workflow, agent, or app)' })
          .exactOptional(),
        event_source_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter by event source ID (webhook id)' })
          .exactOptional(),
      }),
    )
    .output(z.array(TriggerSchema)),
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
    .input(z.object({ trigger_id: z.uuid() }))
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
    .input(z.object({ trigger_id: z.uuid() })),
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
      z.object({
        trigger_id: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(10)
          .meta({ description: 'Maximum number of events to return' })
          .exactOptional(),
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
    .output(z.array(WebhookSchema)),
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
    .input(z.object({ webhook_id: z.uuid() }))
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
    .input(z.object({ webhook_id: z.uuid() })),
  getV1WebhooksWebhookIdSigningSecret: oc
    .route({
      method: 'GET',
      path: '/v1/webhooks/{webhook_id}/signing-secret',
      tags: ['beta.webhooks'],
      summary: 'Get Webhook Signing Secret',
      description: 'Get Webhook Signing Secret',
      successDescription: 'Successful Response',
    })
    .input(z.object({ webhook_id: z.uuid() }))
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({
            description: 'Number of organizations to skip before returning results.',
            examples: [0],
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'Maximum number of organizations to return.', examples: [100] })
          .exactOptional(),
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
      z.object({
        organization_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Return only workspaces belonging to this organization.',
            examples: ['1a2b3c4d-5e6f-4a8b-9c0d-1e2f3a4b5c6d'],
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .meta({
            description: 'Number of workspaces to skip before returning results.',
            examples: [0],
          })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ description: 'Maximum number of workspaces to return.', examples: [100] })
          .exactOptional(),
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
      z.object({
        scope: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                LimitScopeSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({
                description:
                  'What the limit applies to: the organization, a workspace, a user group, a user or an API key.',
              })
              .nullable(),
          )
          .exactOptional(),
        subject_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Needs a scope.' })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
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
    .input(z.object({ user_id: z.string().min(1).meta({ description: 'The user.' }) }))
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
    .input(z.object({ limit_id: z.string() }))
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
    .input(z.object({ limit_id: z.string() })),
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
      z.object({
        limit_id: z.string(),
        api_key_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only these API keys.' })
              .nullable(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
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
      z.object({
        limit_id: z.string(),
        user_id: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).max(100),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Only these users.' })
              .nullable(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .meta({ description: 'The page to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .meta({ description: 'The most results on a page.' })
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        email: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Email address to filter users and invitations.',
            examples: ['alice.martin@example.com'],
          })
          .exactOptional(),
        include_inactive: z
          .stringbool()
          .default(false)
          .meta({ description: 'Also return deactivated and blocked members.', examples: [true] })
          .exactOptional(),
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
    .input(z.array(OrganizationMemberCreateSchema))
    .output(OrganizationUsersCreateOUTSchema),
  getV1AdminUsersInvite: oc
    .route({
      method: 'GET',
      path: '/v1/admin/users-invite',
      tags: ['beta.admin.users'],
      summary: 'Get Invite',
      description: 'List pending Organization invitations.',
    })
    .output(z.array(OrganizationUserInviteOUTSchema)),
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
    .input(z.object({ invite_uuid: z.uuid().meta({ description: 'Organization invitation ID.' }) }))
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
    .input(z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }))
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
    .input(z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }))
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
    .input(z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }))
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
    .input(z.object({ user_id: z.uuid().meta({ description: 'User ID.' }) }))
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
      z.object({
        user_id: z.uuid().meta({ description: 'User ID.' }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        is_archived: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether to include archived Workspaces.' })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Search term to filter Workspaces by name.', examples: ['Product'] })
          .exactOptional(),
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
    .input(z.object({ workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }) })),
  patchV1AdminWorkspacesWorkspaceUuid: oc
    .route({
      method: 'PATCH',
      path: '/v1/admin/workspaces/{workspace_uuid}',
      tags: ['beta.admin.workspaces'],
      summary: 'Update Workspaces',
      description: 'Update a Workspace.',
    })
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
      z.object({
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        include_inactive: z
          .stringbool()
          .default(false)
          .meta({
            description: 'Whether to include deactivated and blocked members.',
            examples: [false],
          })
          .exactOptional(),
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
      z.object({
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        members: z
          .union([z.array(AdminWorkspaceMemberSingleINSchema), z.null()])
          .meta({ description: 'Workspace members to add or update.' })
          .exactOptional(),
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
      z.object({
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
        members: z
          .array(BaseWorkspaceMemberINSchema)
          .meta({ description: 'Workspace members to remove.' }),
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
      z.object({
        month: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Month to return usage for.' })
          .exactOptional(),
        year: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Year to return usage for.' })
          .exactOptional(),
        workspace_id: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Workspace ID to filter results.' })
          .exactOptional(),
        api_zone: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                ApiZoneSchema,
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Regional inference zone to filter results.' })
              .nullable(),
          )
          .exactOptional(),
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
      z.object({
        actor_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(ActorTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Actor types to include in the audit log results.' })
              .nullable(),
          )
          .exactOptional(),
        event_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AuditLogEventTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Event types to include in the audit log results.' })
              .nullable(),
          )
          .exactOptional(),
        target_type: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(TargetTypeSchema),
                ),
                z.preprocess((val) => (val === 'null' ? null : val), z.null()),
              ])
              .meta({ description: 'Target resource types to include in the audit log results.' })
              .nullable(),
          )
          .exactOptional(),
        actor_user_uuid: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({ description: 'Filter logs by the UUID of the user who performed the action.' })
          .exactOptional(),
        sort: z
          .enum(['ascending', 'descending'])
          .default('descending')
          .meta({ description: 'Sort order for audit log entries.' })
          .exactOptional(),
        after: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Return audit log entries after this time.' })
          .exactOptional(),
        before: z
          .union([
            z.iso.datetime({ offset: true }),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Return audit log entries before this time.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .meta({ description: 'Maximum number of results to return.' })
          .exactOptional(),
      }),
    )
    .output(z.array(AuditLogOutSchema)),
  getV1AdminUserGroups: oc
    .route({
      method: 'GET',
      path: '/v1/admin/user-groups',
      tags: ['beta.admin.user-groups'],
      summary: 'Get User Groups',
      description: 'Get all user groups across the organization.',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
        search: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Search term used to filter user groups by name.',
            examples: ['Engineering'],
          })
          .exactOptional(),
        workspace_uuid: z
          .union([z.uuid(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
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
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({
            description:
              'Filter groups to those holding this role on a Workspace. When combined with workspace_uuid, the role must be held on that Workspace. Assignments to archived Workspaces never match.',
            examples: ['workspace_admin'],
          })
          .exactOptional(),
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
    .input(z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) }))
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
    .input(z.object({ group_uuid: z.uuid().meta({ description: 'User group ID.' }) })),
  patchV1AdminUserGroupsGroupUuid: oc
    .route({
      method: 'PATCH',
      path: '/v1/admin/user-groups/{group_uuid}',
      tags: ['beta.admin.user-groups'],
      summary: 'Update User Group',
      description: 'Update User Group',
    })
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
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(1000000),
          )
          .default(1)
          .meta({ description: 'Page number to return.', examples: [1] })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.', examples: [25] })
          .exactOptional(),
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
      z.object({
        group_uuid: z.uuid(),
        user_uuids: z.array(z.uuid()).meta({ description: 'User IDs to add to the group.' }),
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
      z.object({
        group_uuid: z.uuid(),
        user_uuids: z.array(z.uuid()).meta({ description: 'User IDs to add to the group.' }),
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
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0),
          )
          .default(1)
          .meta({ description: 'Page number to return.' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().gt(0).max(100),
          )
          .default(25)
          .meta({ description: 'Maximum number of results per page.' })
          .exactOptional(),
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
      z.object({
        group_uuid: z.uuid().meta({ description: 'User group ID.' }),
        workspace_uuid: z.uuid().meta({ description: 'Workspace ID.' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .meta({ description: 'Maximum number of results to return.' })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ description: 'Number of results to skip before returning results.' })
          .exactOptional(),
        name: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description:
              'Filter API keys by name substring or the last 4 characters of the key. Matching is case-insensitive and accent-insensitive.',
          })
          .exactOptional(),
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
    .input(z.object({ key_id: z.uuid().meta({ description: 'API key ID.' }) }))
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
      z.object({
        run_id: z
          .uuid()
          .meta({
            description: 'Identifier of the SCIM synchronization run.',
            examples: ['6f9619ff-8b86-d011-b42d-00cf4fc964ff'],
          }),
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
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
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
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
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
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
        granularity: z
          .union([
            z.enum(['hour', 'day', 'week', 'month']),
            z.preprocess((val) => (val === 'null' ? null : val), z.null()),
          ])
          .meta({ description: 'Time interval used to group usage results.', examples: ['day'] })
          .exactOptional(),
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
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
        workspace_id: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .meta({
            description: 'Workspace ID to filter results.',
            examples: ['e2f0a7c4-1b6d-4a9e-8c3f-5d7b9a1c2e3f'],
          })
          .exactOptional(),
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
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'Start of the queried window, as a Unix timestamp in seconds.',
            examples: [1764547200],
          }),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'End of the queried window, as a Unix timestamp in seconds.',
            examples: [1767225600],
          }),
      }),
    )
    .output(VibeOrganizationStatsOUTSchema),
}
