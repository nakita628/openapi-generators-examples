import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ASRConversationalConfigSchema,
  AddChapterResponseModelSchema,
  AddKnowledgeBaseResponseModelSchema,
  AddLeadsResponseSchema,
  AddProjectResponseModelSchema,
  AddPronunciationDictionaryResponseModelSchema,
  AddUrlRequestSchema,
  AddVoiceIVCResponseModelSchema,
  AddVoiceResponseModelSchema,
  AddVoiceToUserVoiceCollectionResponseModelSchema,
  AddWorkspaceGroupMemberResponseModelSchema,
  AddWorkspaceInviteResponseModelSchema,
  AdhocAgentConfigOverrideForTestRequestModelSchema,
  AgentBranchResponseSchema,
  AgentCallLimitsSchema,
  AgentConversationTicketPrioritySchema,
  AgentConversationTicketResponseModelSchema,
  AgentConversationTicketSortBySchema,
  AgentConversationTicketSourceSchema,
  AgentConversationTicketStatusSchema,
  AgentDeploymentRequestSchema,
  AgentDeploymentResponseSchema,
  AgentKnowledgeBaseRagQueryResponseModelSchema,
  AgentMergeProposalResponseSchema,
  AgentPlatformSettingsRequestModelSchema,
  AgentRuleSchema,
  AgentSimulatedChatTestResponseModelSchema,
  AgentSortBySchema,
  AgentSummaryBatchSuccessfulResponseModelSchema,
  AgentVersionMetadataSchema,
  AgentWorkflowRequestModelSchema,
  AllowedOutputFormatsSchema,
  AnalysisItemAttachmentDestinationSchema,
  AnalysisItemKindSchema,
  AnalysisItemResponseModelSchema,
  AnalysisItemSourceSchema,
  AnalysisItemVersionsResponseModelSchema,
  AnalysisItemsResponseModelSchema,
  AnalysisScopeSchema,
  ApiIntegrationOAuth2AuthCodeResponseSchema,
  ApiIntegrationOAuth2CustomAppResponseSchema,
  AssetListResponseSchema,
  AssetResponseSchema,
  AssignableUserResponseModelSchema,
  AttentionPageResponseSchema,
  AttentionViewSchema,
  AudioEffectsCatalogResponseModelSchema,
  AudioNativeCreateProjectResponseModelSchema,
  AudioNativeEditContentResponseModelSchema,
  AudioWithTimestampsAndVoiceSegmentsResponseModelSchema,
  AudioWithTimestampsResponseModelSchema,
  AuditActivityNameSchema,
  AuditClassNameSchema,
  AuthConnectionLocatorSchema,
  BaseTurnConfigSchema,
  BasicAuthResponseSchema,
  BatchCallDetailedResponseSchema,
  BatchCallResponseSchema,
  BatchFailureResponseModelSchema,
  BearerAuthResponseSchema,
  BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema,
  BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema,
  BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema,
  BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema,
  BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema,
  BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema,
  BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema,
  BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema,
  BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema,
  BodyCreatePVCVoiceV1VoicesPvcPostSchema,
  BodyCreatePodcastV1StudioPodcastsPostSchema,
  BodyCreateServiceAccountV1ServiceAccountsPostSchema,
  BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema,
  BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema,
  BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema,
  BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema,
  BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema,
  BodyDownloadHistoryItemsV1HistoryDownloadPostSchema,
  BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema,
  BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema,
  BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema,
  BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema,
  BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema,
  BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema,
  BodyInviteUserV1WorkspaceInvitesAddPostSchema,
  BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema,
  BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema,
  BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema,
  BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema,
  BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
  BodySmbCancelTeamInviteSchema,
  BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema,
  BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema,
  BodyUpdateMemberV1WorkspaceMembersPostSchema,
  BranchProtectionStatusSchema,
  BreakdownTypesSchema,
  CallResultSchema,
  CallStatusSchema,
  CampaignCallsResponseSchema,
  CampaignFollowUpRequestsResponseSchema,
  CampaignLeadsResponseSchema,
  CampaignPageResponseSchema,
  CampaignProgressResponseSchema,
  CampaignResponseSchema,
  CampaignStatusSchema,
  ChapterContentInputModelSchema,
  ChapterSnapshotExtendedResponseModelSchema,
  ChapterSnapshotsResponseModelSchema,
  ChapterWithContentResponseModelSchema,
  ChunkingOverrideRequestModelSchema,
  ClientSecretResponseSchema,
  ClientToolConfigInputSchema,
  ClientToolResultItemSchema,
  CompileProceduresResponseModelSchema,
  CompositionPlanSchema,
  ConflictResolutionSchema,
  ConstantSchemaOverrideSchema,
  ContextualUpdateInputItemSchema,
  ConvAIDynamicVariableSchema,
  ConvAIEnvVarLocatorSchema,
  ConvAIFileUploadResponseModelSchema,
  ConvAISecretLocatorSchema,
  ConvAIWorkspaceStoredSecretConfigSchema,
  ConversationConfigInputSchema,
  ConversationInitiationSourceSchema,
  ConversationProductSchema,
  ConversationSignedUrlResponseModelSchema,
  ConversationSimulationSpecificationSchema,
  ConversationTagResponseModelSchema,
  ConversationTurnSchema,
  ConversationalConfigAPIModelInputSchema,
  ConvertChapterResponseModelSchema,
  ConvertProjectResponseModelSchema,
  CreateAgentBranchResponseModelSchema,
  CreateAgentConversationRequestSchema,
  CreateAgentConversationResponseSchema,
  CreateAgentConversationTicketRequestModelSchema,
  CreateAgentMergeProposalResponseModelSchema,
  CreateAgentResponseModelSchema,
  CreateAgentTestFolderResponseModelSchema,
  CreateAgentTestResponseModelSchema,
  CreateAuthConnectionEnvironmentVariableRequestSchema,
  CreateBasicAuthRequestSchema,
  CreateBearerAuthRequestSchema,
  CreateClientSecretRequestSchema,
  CreateConversationTagRequestModelSchema,
  CreateCrawlJobResponseModelSchema,
  CreateCustomHeaderAuthRequestSchema,
  CreateEnvironmentRequestSchema,
  CreateExotelPhoneNumberRequestSchema,
  CreateMTLSAuthRequestSchema,
  CreateOAuth2ClientCredsRequestSchema,
  CreateOAuth2JWTRequestSchema,
  CreateOrderRequestSchema,
  CreateOrderResponseSchema,
  CreatePhoneAssignmentRequestSchema,
  CreatePhoneNumberResponseModelSchema,
  CreatePrivateKeyJWTRequestSchema,
  CreateProcedureRequestModelSchema,
  CreateProcedureResponseModelSchema,
  CreatePronunciationDictionaryResponseModelSchema,
  CreateRealtimeConversationGroupRequestModelSchema,
  CreateResponseUnitTestRequestSchema,
  CreateSIPTrunkPhoneNumberRequestV2Schema,
  CreateSecretEnvironmentVariableRequestSchema,
  CreateSimulationTestRequestSchema,
  CreateSpeechEngineRequestSchema,
  CreateStringEnvironmentVariableRequestSchema,
  CreateTeamInviteRequestSchema,
  CreateTicketMessageResponseSchema,
  CreateTicketRequestSchema,
  CreateTicketSLAPolicyRequestSchema,
  CreateTicketTagRequestSchema,
  CreateToolCallUnitTestRequestSchema,
  CreateTwilioPhoneNumberRequestSchema,
  CustomHeaderAuthResponseSchema,
  DateModelSchema,
  DeleteAgentHoldAudioResponseModelSchema,
  DeleteChapterResponseModelSchema,
  DeleteDubbingResponseModelSchema,
  DeleteHistoryItemResponseSchema,
  DeleteProjectResponseModelSchema,
  DeleteSampleResponseModelSchema,
  DeleteUserVoiceCollectionResponseModelSchema,
  DeleteVoiceResponseModelSchema,
  DeleteVoiceSampleResponseModelSchema,
  DeleteWorkspaceGroupMemberResponseModelSchema,
  DeleteWorkspaceInviteResponseModelSchema,
  DeleteWorkspaceWebhookResponseModelSchema,
  DialogueInputSchema,
  DoDubbingResponseModelSchema,
  DubbingBulkSourceSegmentUpdateResponseSchema,
  DubbingBulkTargetSegmentUpdateResponseSchema,
  DubbingLanguageListResponseSchema,
  DubbingLanguageResponseSchema,
  DubbingMetadataPageResponseModelSchema,
  DubbingMetadataResponseSchema,
  DubbingProjectListResponseSchema,
  DubbingProjectResponseSchema,
  DubbingRegenerateResponseSchema,
  DubbingRenderResponseModelSchema,
  DubbingResourceSchema,
  DubbingSegmentUpdateRequestSchema,
  DubbingSourceSegmentUpdateResponseSchema,
  DubbingSourceTranscriptResponseSchema,
  DubbingTargetSegmentUpdateRequestSchema,
  DubbingTargetSegmentUpdateResponseSchema,
  DubbingTargetTranscriptResponseSchema,
  DubbingTranscriptResponseModelSchema,
  DubbingTranscriptRevisionResponseSchema,
  DubbingTranscriptsResponseModelSchema,
  DuplicateSpeechEngineRequestSchema,
  DynamicVariableAssignmentSchema,
  DynamicVariableSchemaOverrideSchema,
  EditChapterResponseModelSchema,
  EditProjectResponseModelSchema,
  EditVoiceResponseModelSchema,
  EditVoiceSettingsResponseModelSchema,
  EffectsSpecInputSchema,
  EmbeddingModelEnumSchema,
  EnvironmentAuthConnectionLocatorSchema,
  EnvironmentResponseSchema,
  EnvironmentVariableAuthConnectionValueRequestSchema,
  EnvironmentVariableResponseSchema,
  EnvironmentVariableSecretValueRequestSchema,
  EnvironmentVariablesListResponseSchema,
  EnvironmentsListResponseSchema,
  EraseUserMemoryResponseModelSchema,
  EvaluationResultFilterSchema,
  ExotelOutboundCallResponseSchema,
  ExportUserMemoryResponseModelSchema,
  ExtendedSubscriptionResponseModelSchema,
  FindAgentsUserByIdentityRequestModelSchema,
  FindAgentsUserByIdentityResponseModelSchema,
  FinetuneCreatedBySchema,
  FinetuneVisibilitySchema,
  ForcedAlignmentResponseModelSchema,
  GetAgentConversationTicketsPageResponseModelSchema,
  GetAgentEmbedResponseModelSchema,
  GetAgentKnowledgebaseSizeResponseModelSchema,
  GetAgentLinkResponseModelSchema,
  GetAgentResponseModelSchema,
  GetAgentSubagentDependentsResponseModelSchema,
  GetAgentTestFolderResponseModelSchema,
  GetAgentTopicsResponseModelSchema,
  GetAgentsPageResponseModelSchema,
  GetAnalysisItemDependentAgentsResponseModelSchema,
  GetAudioIsolationHistoryResponseModelSchema,
  GetAudioNativeProjectSettingsResponseModelSchema,
  GetChaptersResponseModelSchema,
  GetConvAIDashboardSettingsResponseModelSchema,
  GetConvAISettingsResponseModelSchema,
  GetConversationResponseModelSchema,
  GetConversationSummaryResponseModelSchema,
  GetConversationTagsPageResponseModelSchema,
  GetConversationUsersPageResponseModelSchema,
  GetConversationsPageResponseModelSchema,
  GetCrawlJobResponseModelSchema,
  GetDocumentChunkingOverrideResponseModelSchema,
  GetKnowledgeBaseDependentAgentsResponseModelSchema,
  GetKnowledgeBaseFileResponseModelSchema,
  GetKnowledgeBaseFolderResponseModelSchema,
  GetKnowledgeBaseListResponseModelSchema,
  GetKnowledgeBaseTextResponseModelSchema,
  GetKnowledgeBaseURLResponseModelSchema,
  GetLibraryVoicesResponseModelSchema,
  GetLiveCountResponseSchema,
  GetMemberUsageLimitResponseModelSchema,
  GetPhoneNumberExotelResponseModelSchema,
  GetPhoneNumberSIPTrunkResponseModelSchema,
  GetPhoneNumberTwilioResponseModelSchema,
  GetPhoneNumbersPageResponseModelSchema,
  GetProjectsResponseModelSchema,
  GetPronunciationDictionariesMetadataResponseModelSchema,
  GetPronunciationDictionaryMetadataResponseModelSchema,
  GetPronunciationDictionaryWithRulesResponseModelSchema,
  GetResponseUnitTestResponseModelSchema,
  GetSIPLogMessagesResponseSchema,
  GetSecretDependenciesResponseModelSchema,
  GetSimulationTestResponseModelSchema,
  GetSpeechHistoryResponseModelSchema,
  GetTestInvocationsPageResponseModelSchema,
  GetTestSuiteInvocationResponseModelSchema,
  GetTestsPageResponseModelSchema,
  GetTestsSummariesByIdsResponseModelSchema,
  GetTicketResponseSchema,
  GetToolCallUnitTestResponseModelSchema,
  GetToolDependentAgentsResponseModelSchema,
  GetToolExecutionsPageResponseModelSchema,
  GetUserVoiceCollectionsResponseModelSchema,
  GetVoiceAccentsResponseModelSchema,
  GetVoicesResponseModelSchema,
  GetWhatsAppAccountResponseSchema,
  GetWorkspaceSecretsResponseModelSchema,
  GuardrailTypeSchema,
  HolidayResponseModelSchema,
  HolidayTypeSchema,
  ImageGenerationRequestSchema,
  InboundSIPTrunkConfigRequestModelSchema,
  ItemIdSchema,
  KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema,
  KnowledgeBaseContentSearchResponseModelSchema,
  KnowledgeBaseDependentTypeSchema,
  KnowledgeBaseDocumentChunkResponseModelSchema,
  KnowledgeBaseDocumentChunksResponseModelSchema,
  KnowledgeBaseDocumentTypeSchema,
  KnowledgeBaseSortBySchema,
  KnowledgeBaseSourceFileUrlResponseModelSchema,
  KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema,
  LLMListResponseModelSchema,
  LLMSchemaOverrideSchema,
  LLMServiceTierSchema,
  LLMUsageCalculatorPublicRequestModelSchema,
  LLMUsageCalculatorResponseModelSchema,
  LanguageAddedResponseSchema,
  LanguagesResponseSchema,
  LeadDetailResponseSchema,
  ListAuthConnectionsResponseSchema,
  ListCrawlJobsResponseModelSchema,
  ListMCPToolsResponseModelSchema,
  ListOrdersResponseSchema,
  ListProceduresResponseModelSchema,
  ListResponseAgentBranchSummarySchema,
  ListResponseAgentDeploymentHistoryItemSchema,
  ListSpeechEnginesResponseSchema,
  ListTestsByIdsRequestModelSchema,
  ListWhatsAppAccountsResponseSchema,
  LivekitStackTypeSchema,
  MCPApprovalPolicySchema,
  MCPServerRequestModelSchema,
  MCPServerResponseModelSchema,
  MCPServersResponseModelSchema,
  MCPToolApprovalPolicySchema,
  MCPToolConfigInputSchema,
  MCPToolConfigOverrideOutputSchema,
  MTLSAuthResponseSchema,
  MediaGenerationCreateResponseSchema,
  MediaGenerationListResponseSchema,
  MediaGenerationResponseSchema,
  MediaIdSchema,
  MergePreviewResponseModelSchema,
  MergeProposalReviewStateSchema,
  MergeProposalStatusSchema,
  MessageSearchSortBySchema,
  MessagesSearchResponseSchema,
  MetricTypeSchema,
  ModelResponseModelSchema,
  MultichannelSpeechToTextResponseModelSchema,
  MusicFinetunePageResponseModelSchema,
  MusicFinetuneResponseModelSchema,
  MusicGenerationModeSchema,
  MusicModelIDSchema,
  MusicPromptSchema,
  MusicUploadResponseSchema,
  NonStreamingOutputFormatsSchema,
  OAuth2ClientCredsResponseSchema,
  OAuth2JWTResponseSchema,
  OmitSchemaOverrideSchema,
  OrderDeliverablesResponseSchema,
  OrderFulfillmentTypeSchema,
  OrderIdSchema,
  OrderItemKindSchema,
  OrderMediaResponseSchema,
  OrderResponseSchema,
  OrderStateSchema,
  OutboundChannelSchema,
  OutboundSIPTrunkConfigRequestModelSchema,
  PaginatedResultAgentMergeProposalResponseSchema,
  PaginatedResultTicketListItemResponseSchema,
  PaginatedResultTicketRequesterResponseSchema,
  PaginatedResultTicketSLAPolicyResponseSchema,
  PaginatedResultTicketTagResponseSchema,
  PatchConvAIDashboardSettingsRequestSchema,
  PatchConvAISettingsRequestSchema,
  PatchWorkspaceWebhookResponseModelSchema,
  PauseAllCampaignsResponseSchema,
  PermissionTypeSchema,
  PhoneNumberOptionalSchema,
  PhoneNumberSchema,
  PhoneNumberSortBySchema,
  PodcastProjectResponseModelSchema,
  PostAgentAvatarResponseModelSchema,
  PostAgentHoldAudioResponseModelSchema,
  PostWorkspaceSecretRequestSchema,
  PostWorkspaceSecretResponseModelSchema,
  PreToolSpeechModeSchema,
  PricingModeSchema,
  PrivacyConfigInputSchema,
  PrivateKeyJWTResponseSchema,
  ProcedureAtVersionResponseModelSchema,
  ProcedureDraftResponseModelSchema,
  ProcedureTypeSchema,
  ProcedureVersionRefSchema,
  ProcedureVisibilityInputSchema,
  ProjectExtendedResponseModelSchema,
  ProjectMutedTracksResponseModelSchema,
  ProjectSnapshotExtendedResponseModelSchema,
  ProjectSnapshotsResponseModelSchema,
  PromptEvaluationCriteriaSchema,
  PronunciationDictionaryAliasRuleRequestModelSchema,
  PronunciationDictionaryPhonemeRuleRequestModelSchema,
  PronunciationDictionaryRulesResponseModelSchema,
  PronunciationDictionaryVersionLocatorDBModelSchema,
  PronunciationDictionaryVersionLocatorRequestModelSchema,
  ProvisionResellerWorkspaceResponseSchema,
  RAGDocumentIndexResponseModelSchema,
  RAGDocumentIndexesResponseModelSchema,
  RAGIndexBatchSuccessfulResponseModelSchema,
  RAGIndexOverviewResponseModelSchema,
  RealtimeConversationGroupResponseModelSchema,
  RealtimeConversationGroupsResponseModelSchema,
  ReceptionAddOnSchema,
  ReceptionAgentInfoResponseSchema,
  ReceptionAssetResourceSchema,
  ReceptionCreateAssetRequestSchema,
  ReceptionCreateHolidayRequestSchema,
  ReceptionCreateProductRequestSchema,
  ReceptionCreateServiceRequestSchema,
  ReceptionCreateStaffRequestSchema,
  ReceptionCustomerFacingAgentResponseSchema,
  ReceptionCustomerFacingConfigPatchSchema,
  ReceptionGroupMembershipSchema,
  ReceptionIntakeQuestionSchema,
  ReceptionKnowledgeSourceSchema,
  ReceptionLocationRequestSchema,
  ReceptionLocationResponseSchema,
  ReceptionPhoneAssignmentSchema,
  ReceptionProcedureResponseSchema,
  ReceptionProcedureSchema,
  ReceptionProductSchema,
  ReceptionPronunciationRulesResponseSchema,
  ReceptionProvisionResellerWorkspaceRequestSchema,
  ReceptionServiceKindSchema,
  ReceptionServicePromotionSchema,
  ReceptionServiceSchema,
  ReceptionServiceUpdateResponseSchema,
  ReceptionServiceVariantSchema,
  ReceptionSetPronunciationRulesRequestSchema,
  ReceptionStaffResourceSchema,
  ReceptionTeamInviteResponseSchema,
  ReceptionTeamMemberResponseSchema,
  ReceptionTransferRuleSchema,
  ReceptionUpdateAgentInfoRequestSchema,
  ReceptionWidgetAppearanceSchema,
  RefreshTokenAuthResponseSchema,
  RegisterMediaResponseSchema,
  RemoveOrderItemResponseSchema,
  RemoveVoiceFromUserVoiceCollectionResponseModelSchema,
  RenderTypeSchema,
  ReplaceWorkspaceConfigRequestSchema,
  ReplicateVoiceToIsolatedEnvironmentResponseModelSchema,
  RequestPVCManualVerificationResponseModelSchema,
  ResellerInvoiceDetailSchema,
  ResellerInvoicesResponseSchema,
  ResellerTierResponseSchema,
  ResellerUpcomingPaymentsResponseSchema,
  ResellerWorkspaceOnboardingResponseSchema,
  ResellerWorkspaceSortSchema,
  ResellerWorkspaceSummarySchema,
  ResellerWorkspacesResponseSchema,
  ResourceMetadataResponseModelSchema,
  RulePrioritySchema,
  SFXModelIdSchema,
  SIPTrunkOutboundCallResponseSchema,
  SampleResponseModelSchema,
  SearchStrategySchema,
  SecretDependencyResourceTypeSchema,
  SegmentCreateResponseSchema,
  SegmentDeleteResponseSchema,
  SegmentDubResponseSchema,
  SegmentMigrationResponseSchema,
  SegmentTranscriptionResponseSchema,
  SegmentTranslationResponseSchema,
  SegmentUpdateResponseSchema,
  ServiceLocationTypeSchema,
  SimilarVoicesForSpeakerResponseSchema,
  SingleTestRunRequestModelSchema,
  SingleUseTokenResponseModelSchema,
  SingleUseTokenTypeSchema,
  SlackBotAuthResponseSchema,
  SortDirectionSchema,
  SpeakerAudioResponseModelSchema,
  SpeakerCreatedResponseSchema,
  SpeakerSeparationResponseModelSchema,
  SpeakerUpdatedResponseSchema,
  SpeechEngineAuthConfigSchema,
  SpeechEngineConfigSchema,
  SpeechEngineConversationInitiationClientDataConfigSchema,
  SpeechEngineResponseSchema,
  SpeechHistoryItemResponseModelSchema,
  SpeechToTextChunkResponseModelSchema,
  StartPVCVoiceTrainingResponseModelSchema,
  StartSpeakerSeparationResponseModelSchema,
  StopAllCampaignsResponseSchema,
  StopConversationTurnRequestSchema,
  StreamEnvelopeSchema,
  StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema,
  StreamingAudioChunkWithTimestampsResponseModelSchema,
  StrippedStrSchema,
  SubmitCampaignRecipientSchema,
  SubmitCampaignRequestSchema,
  SubmitCampaignResponseSchema,
  SubmitOrderResponseSchema,
  SuppressLeadResponseSchema,
  SyncSlackRequestersRequestSchema,
  SyncSlackRequestersResponseSchema,
  SystemToolConfigInputSchema,
  TTSConversationalConfigInputSchema,
  TelephonyProviderSchema,
  TemplateListResponseSchema,
  TemplateRunInputSchema,
  TemplateRunListResponseSchema,
  TemplateRunResponseSchema,
  TemplateSummarySchema,
  TerminalDispositionSchema,
  TestSharingModeSchema,
  TestTypeSchema,
  TextToSpeechGenerationRequestSchema,
  TicketAIAgentAssigneeRequestSchema,
  TicketDeadlineStatusSchema,
  TicketEventVisibilitySchema,
  TicketHumanAgentAssigneeRequestSchema,
  TicketHumanAgentAuthorRequestSchema,
  TicketPrioritySchema,
  TicketRequesterAuthorRequestSchema,
  TicketSLAPolicyResponseSchema,
  TicketSLAPolicyTargetInputSchema,
  TicketSLAStatusSchema,
  TicketSortBySchema,
  TicketStatusSchema,
  TicketSubscriberRequestSchema,
  TicketTagResponseSchema,
  TimeOffTypeSchema,
  TimeRangeModelSchema,
  ToDialogueSettingsResponseModelSchema,
  TokenResponseModelSchema,
  ToolCallSoundBehaviorSchema,
  ToolCallSoundTypeSchema,
  ToolExecutionModeSchema,
  ToolInterruptionModeSchema,
  ToolRequestModelSchema,
  ToolResponseMockConfigInputSchema,
  ToolResponseModelSchema,
  ToolSortBySchema,
  ToolTypeFilterSchema,
  ToolsResponseModelSchema,
  TopicSortBySchema,
  TwilioOutboundCallResponseSchema,
  UpdateAnalysisItemAttachmentsResponseModelSchema,
  UpdateBasicAuthRequestSchema,
  UpdateBearerAuthRequestSchema,
  UpdateDocumentChunkingOverrideResponseModelSchema,
  UpdateMemberUsageLimitResponseModelSchema,
  UpdateOAuth2ClientCredsRequestSchema,
  UpdateOAuth2JWTRequestSchema,
  UpdateOrderRequestSchema,
  UpdateOrderResponseSchema,
  UpdateResponseUnitTestRequestSchema,
  UpdateSimulationTestRequestSchema,
  UpdateToolCallUnitTestRequestSchema,
  UpdateWorkspaceGroupUsageLimitResponseModelSchema,
  UpdateWorkspaceMemberResponseModelSchema,
  UpsertOrderItemRequestSchema,
  UpsertOrderItemResponseSchema,
  UrlSecretAuthResponseSchema,
  UsageAggregationIntervalSchema,
  UsageCharactersResponseModelSchema,
  UserDataCollectionAnalysisItemInputSchema,
  UserEvaluationAnalysisItemSchema,
  UserFeedbackScoreSchema,
  UserMessageInputItemSchema,
  UserResponseModelSchema,
  UserVoiceCollectionResponseModelSchema,
  UsersSortBySchema,
  VADConfigSchema,
  VerifyPVCVoiceCaptchaResponseModelSchema,
  VideoGenerationRequestSchema,
  VoicePreviewsResponseModelSchema,
  VoiceResponseModelSchema,
  VoiceSamplePreviewResponseModelSchema,
  VoiceSampleVisualWaveformResponseModelSchema,
  VoiceSettingsResponseModelSchema,
  VoiceSettingsSchema,
  WatermarkCheckSchema,
  WebhookSendResultResponseModelSchema,
  WebhookTargetSchema,
  WebhookToolConfigInputSchema,
  WebhookTypesSchema,
  WhatsAppAuthResponseSchema,
  WhatsAppOutboundCallResponseSchema,
  WhatsAppOutboundMessageResponseSchema,
  WorkingHoursSchema,
  WorkspaceAnalyticsQueryResponseModelSchema,
  WorkspaceApiKeyListResponseModelSchema,
  WorkspaceAuditLogsPageResponseSchema,
  WorkspaceBatchCallsResponseSchema,
  WorkspaceConfigResponseSchema,
  WorkspaceCreateApiKeyResponseModelSchema,
  WorkspaceCreateServiceAccountResponseModelSchema,
  WorkspaceCreateWebhookResponseModelSchema,
  WorkspaceGroupByNameResponseModelSchema,
  WorkspaceGroupResponseModelSchema,
  WorkspaceMemberResponseModelSchema,
  WorkspaceResourceTypeSchema,
  WorkspaceServiceAccountListResponseModelSchema,
  WorkspaceWebhookEventTypeSchema,
  WorkspaceWebhookListResponseModelSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1History: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'How many history items to return at maximum. Can not exceed 1000, defaults to 100.',
            }),
          start_after_history_item_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date.',
            }),
          ),
          voice_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Voice ID to be filtered for, you can use GET https://api.elevenlabs.io/v1/voices to receive a list of voices and their IDs.',
            }),
          ),
          model_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Model ID to filter history items by.',
              jsonSchemaExamples: ['eleven_turbo_v2', 'eleven_multilingual_v2'],
            }),
          ),
          date_before_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Unix timestamp to filter history items before this date (exclusive).',
              jsonSchemaExamples: [1640995200],
            }),
          ),
          date_after_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Unix timestamp to filter history items after this date (inclusive).',
              jsonSchemaExamples: [1640995200],
            }),
          ),
          sort_direction: Schema.Union([Schema.Literals(['asc', 'desc']), Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({
              description: 'Sort direction for the results.',
              jsonSchemaExamples: ['desc', 'asc'],
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'search term used for filtering',
              jsonSchemaExamples: ['In the land far far away'],
            }),
          ),
          source: Schema.optionalKey(
            Schema.Union([Schema.Literals(['TTS', 'STS', 'Flows']), Schema.Null]).annotate({
              description: 'Source of the generated history item',
              jsonSchemaExamples: ['TTS'],
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Literals(['TTS', 'STS', 'Flows'])),
              Schema.Null,
            ]).annotate({
              description:
                'Sources of the generated history items, matching any of them. Cannot be combined with source.',
              jsonSchemaExamples: [['TTS', 'STS']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpeechHistoryResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history_item_id: Schema.String.annotate({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeechHistoryItemResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1HistoryHistoryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history_item_id: Schema.String.annotate({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteHistoryItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemIdAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history_item_id: Schema.String.annotate({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HistoryDownload: t.procedure
    .input(Schema.toStandardSchemaV1(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SoundGeneration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          }),
          text: Schema.String.annotate({
            description: 'The text that will get converted into a sound effect.',
            jsonSchemaExamples: [
              'A large, ancient wooden door slowly opening in an eerie, abandoned castle..',
            ],
          }),
          loop: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether to create a sound effect that loops smoothly.',
          }),
          duration_seconds: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description:
                'The duration of the sound which will be generated in seconds. Must be at least 0.5 and at most 30. If set to None we will guess the optimal duration using the prompt. Defaults to None.',
            }),
          ),
          prompt_influence: Schema.Union([Schema.Number, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.3)))
            .annotate({
              description:
                'A higher prompt influence makes your generation follow the prompt more closely while also making generations less variable. Must be a value between 0 and 1. Defaults to 0.3.',
            }),
          model_id: SFXModelIdSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_text_to_sound_v2')),
          ).annotate({
            description: 'The model ID to use for the sound generation.',
            jsonSchemaExamples: ['eleven_text_to_sound_v2'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioIsolation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudioIsolationHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description: 'How many history items to return at maximum. Defaults to 100.',
            }),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Page number for search pagination (1-based). Only used when search is provided.',
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Optional search term used for filtering audio isolation history (title/text).',
              jsonSchemaExamples: ['podcast', 'lecture'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAudioIsolationHistoryResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioIsolationHistoryHistoryItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          history_item_id: Schema.String.annotate({
            description: 'Identifier of the audio isolation history item.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioIsolationStream: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudioEffectsCatalog: t.procedure
    .output(Schema.toStandardSchemaV1(AudioEffectsCatalogResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceIdSamplesSampleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteSampleResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          optimize_streaming_latency: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              jsonSchemaDeprecated: true,
            }),
          ),
          output_format: Schema.Literals([
            'alaw_8000',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_128',
            'mp3_44100_192',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'opus_48000_128',
            'opus_48000_192',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'pcm_8000',
            'ulaw_8000',
            'wav_16000',
            'wav_22050',
            'wav_24000',
            'wav_32000',
            'wav_44100',
            'wav_48000',
            'wav_8000',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
          text: Schema.String.annotate({
            description: 'The text that will get converted into speech.',
            jsonSchemaExamples: ['This is a test for the API of ElevenLabs.'],
          }),
          model_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_multilingual_v2')),
          ).annotate({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          }),
          language_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          voice_settings: Schema.optionalKey(
            Schema.Union([VoiceSettingsResponseModelSchema, Schema.Null]).annotate({
              description:
                'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
            }),
          ),
          pronunciation_dictionary_locators: Schema.optionalKey(
            Schema.Union([
              Schema.Array(PronunciationDictionaryVersionLocatorRequestModelSchema),
              Schema.Null,
            ]).annotate({
              description:
                'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
              jsonSchemaExamples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              jsonSchemaExamples: [12345],
            }),
          ),
          previous_text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
              jsonSchemaExamples: [
                'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
              ],
            }),
          ),
          next_text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
              jsonSchemaExamples: [
                'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
              ],
            }),
          ),
          previous_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
              jsonSchemaExamples: [
                ['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB'],
              ],
            }),
          ),
          next_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
              jsonSchemaExamples: [
                ['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj'],
              ],
            }),
          ),
          use_pvc_as_ivc: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
              jsonSchemaExamples: [true],
            }),
          ),
          apply_text_normalization: Schema.Literals(['auto', 'on', 'off'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
              jsonSchemaExamples: [true],
            }),
          apply_language_text_normalization: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            jsonSchemaExamples: [true],
            jsonSchemaDeprecated: true,
          }),
          audio_effects: Schema.optionalKey(
            Schema.Union([EffectsSpecInputSchema, Schema.Null]).annotate({
              description:
                "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdWithTimestamps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          optimize_streaming_latency: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              jsonSchemaDeprecated: true,
            }),
          ),
          output_format: Schema.Literals([
            'alaw_8000',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_128',
            'mp3_44100_192',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'opus_48000_128',
            'opus_48000_192',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'pcm_8000',
            'ulaw_8000',
            'wav_16000',
            'wav_22050',
            'wav_24000',
            'wav_32000',
            'wav_44100',
            'wav_48000',
            'wav_8000',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
          text: Schema.String.annotate({
            description: 'The text that will get converted into speech.',
            jsonSchemaExamples: ['This is a test for the API of ElevenLabs.'],
          }),
          model_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_multilingual_v2')),
          ).annotate({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          }),
          language_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          voice_settings: Schema.optionalKey(
            Schema.Union([VoiceSettingsResponseModelSchema, Schema.Null]).annotate({
              description:
                'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
            }),
          ),
          pronunciation_dictionary_locators: Schema.optionalKey(
            Schema.Array(PronunciationDictionaryVersionLocatorRequestModelSchema).annotate({
              description:
                'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
              jsonSchemaExamples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              jsonSchemaExamples: [12345],
            }),
          ),
          previous_text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
              jsonSchemaExamples: [
                'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
              ],
            }),
          ),
          next_text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
              jsonSchemaExamples: [
                'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
              ],
            }),
          ),
          previous_request_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
              jsonSchemaExamples: [
                ['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB'],
              ],
            }),
          ),
          next_request_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
              jsonSchemaExamples: [
                ['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj'],
              ],
            }),
          ),
          use_pvc_as_ivc: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
              jsonSchemaExamples: [true],
            }),
          ),
          apply_text_normalization: Schema.Literals(['auto', 'on', 'off'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
              jsonSchemaExamples: [true],
            }),
          apply_language_text_normalization: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            jsonSchemaExamples: [true],
            jsonSchemaDeprecated: true,
          }),
          audio_effects: Schema.optionalKey(
            Schema.Union([EffectsSpecInputSchema, Schema.Null]).annotate({
              description:
                "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioWithTimestampsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          optimize_streaming_latency: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              jsonSchemaDeprecated: true,
            }),
          ),
          output_format: Schema.Literals([
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
          text: Schema.String.annotate({
            description: 'The text that will get converted into speech.',
            jsonSchemaExamples: ['This is a test for the API of ElevenLabs.'],
          }),
          model_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_multilingual_v2')),
          ).annotate({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          }),
          language_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          voice_settings: Schema.optionalKey(
            Schema.Union([VoiceSettingsResponseModelSchema, Schema.Null]).annotate({
              description:
                'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
            }),
          ),
          pronunciation_dictionary_locators: Schema.optionalKey(
            Schema.Union([
              Schema.Array(PronunciationDictionaryVersionLocatorRequestModelSchema),
              Schema.Null,
            ]).annotate({
              description:
                'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
              jsonSchemaExamples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              jsonSchemaExamples: [12345],
            }),
          ),
          previous_text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
              jsonSchemaExamples: [
                'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
              ],
            }),
          ),
          next_text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
              jsonSchemaExamples: [
                'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
              ],
            }),
          ),
          previous_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
              jsonSchemaExamples: [
                ['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB'],
              ],
            }),
          ),
          next_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
              jsonSchemaExamples: [
                ['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj'],
              ],
            }),
          ),
          use_pvc_as_ivc: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
              jsonSchemaExamples: [true],
            }),
          ),
          apply_text_normalization: Schema.Literals(['auto', 'on', 'off'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
              jsonSchemaExamples: [true],
            }),
          apply_language_text_normalization: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            jsonSchemaExamples: [true],
            jsonSchemaDeprecated: true,
          }),
          audio_effects: Schema.optionalKey(
            Schema.Union([EffectsSpecInputSchema, Schema.Null]).annotate({
              description:
                "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStreamWithTimestamps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          optimize_streaming_latency: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              jsonSchemaDeprecated: true,
            }),
          ),
          output_format: Schema.Literals([
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
          text: Schema.String.annotate({
            description: 'The text that will get converted into speech.',
            jsonSchemaExamples: ['This is a test for the API of ElevenLabs.'],
          }),
          model_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_multilingual_v2')),
          ).annotate({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          }),
          language_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          voice_settings: Schema.optionalKey(
            Schema.Union([VoiceSettingsResponseModelSchema, Schema.Null]).annotate({
              description:
                'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
            }),
          ),
          pronunciation_dictionary_locators: Schema.optionalKey(
            Schema.Union([
              Schema.Array(PronunciationDictionaryVersionLocatorRequestModelSchema),
              Schema.Null,
            ]).annotate({
              description:
                'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
              jsonSchemaExamples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              jsonSchemaExamples: [12345],
            }),
          ),
          previous_text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
              jsonSchemaExamples: [
                'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
              ],
            }),
          ),
          next_text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
              jsonSchemaExamples: [
                'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
              ],
            }),
          ),
          previous_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
              jsonSchemaExamples: [
                ['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB'],
              ],
            }),
          ),
          next_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
              jsonSchemaExamples: [
                ['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj'],
              ],
            }),
          ),
          use_pvc_as_ivc: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
              jsonSchemaExamples: [true],
            }),
          ),
          apply_text_normalization: Schema.Literals(['auto', 'on', 'off'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
              jsonSchemaExamples: [true],
            }),
          apply_language_text_normalization: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            jsonSchemaExamples: [true],
            jsonSchemaDeprecated: true,
          }),
          audio_effects: Schema.optionalKey(
            Schema.Union([EffectsSpecInputSchema, Schema.Null]).annotate({
              description:
                "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamingAudioChunkWithTimestampsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          inputs: Schema.Array(DialogueInputSchema).annotate({
            description:
              'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
            jsonSchemaExamples: [
              [
                { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
                { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
              ],
            ],
          }),
          model_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_v3')),
          ).annotate({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          }),
          language_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Union([ToDialogueSettingsResponseModelSchema, Schema.Null]).annotate({
              description: 'Settings controlling the dialogue generation.',
              jsonSchemaExamples: [{ stability: 0.5 }],
            }),
          ),
          previous_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            }),
          ),
          future_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            }),
          ),
          pronunciation_dictionary_locators: Schema.optionalKey(
            Schema.Union([
              Schema.Array(PronunciationDictionaryVersionLocatorRequestModelSchema),
              Schema.Null,
            ]).annotate({
              description:
                'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
              jsonSchemaExamples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              jsonSchemaExamples: [12345],
            }),
          ),
          apply_text_normalization: Schema.Literals(['auto', 'on', 'off'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
              jsonSchemaExamples: [true],
            }),
          use_pvc_as_ivc: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
              jsonSchemaExamples: [true],
              jsonSchemaDeprecated: true,
            }),
          ),
          previous_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
            }),
          ),
          next_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
            }),
          ),
          audio_effects: Schema.optionalKey(
            Schema.Union([EffectsSpecInputSchema, Schema.Null]).annotate({
              description:
                "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: AllowedOutputFormatsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')),
          ).annotate({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          inputs: Schema.Array(DialogueInputSchema).annotate({
            description:
              'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
            jsonSchemaExamples: [
              [
                { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
                { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
              ],
            ],
          }),
          model_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_v3')),
          ).annotate({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          }),
          language_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Union([ToDialogueSettingsResponseModelSchema, Schema.Null]).annotate({
              description: 'Settings controlling the dialogue generation.',
              jsonSchemaExamples: [{ stability: 0.5 }],
            }),
          ),
          previous_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            }),
          ),
          future_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            }),
          ),
          pronunciation_dictionary_locators: Schema.optionalKey(
            Schema.Union([
              Schema.Array(PronunciationDictionaryVersionLocatorRequestModelSchema),
              Schema.Null,
            ]).annotate({
              description:
                'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
              jsonSchemaExamples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              jsonSchemaExamples: [12345],
            }),
          ),
          apply_text_normalization: Schema.Literals(['auto', 'on', 'off'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
              jsonSchemaExamples: [true],
            }),
          use_pvc_as_ivc: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
              jsonSchemaExamples: [true],
              jsonSchemaDeprecated: true,
            }),
          ),
          previous_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
            }),
          ),
          next_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
            }),
          ),
          audio_effects: Schema.optionalKey(
            Schema.Union([EffectsSpecInputSchema, Schema.Null]).annotate({
              description:
                "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueStreamWithTimestamps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: AllowedOutputFormatsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')),
          ).annotate({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          inputs: Schema.Array(DialogueInputSchema).annotate({
            description:
              'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
            jsonSchemaExamples: [
              [
                { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
                { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
              ],
            ],
          }),
          model_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_v3')),
          ).annotate({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          }),
          language_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Union([ToDialogueSettingsResponseModelSchema, Schema.Null]).annotate({
              description: 'Settings controlling the dialogue generation.',
              jsonSchemaExamples: [{ stability: 0.5 }],
            }),
          ),
          pronunciation_dictionary_locators: Schema.optionalKey(
            Schema.Union([
              Schema.Array(PronunciationDictionaryVersionLocatorRequestModelSchema),
              Schema.Null,
            ]).annotate({
              description:
                'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
              jsonSchemaExamples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              jsonSchemaExamples: [12345],
            }),
          ),
          apply_text_normalization: Schema.Literals(['auto', 'on', 'off'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
              jsonSchemaExamples: [true],
            }),
          use_pvc_as_ivc: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
              jsonSchemaExamples: [true],
              jsonSchemaDeprecated: true,
            }),
          ),
          previous_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
            }),
          ),
          next_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
            }),
          ),
          previous_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            }),
          ),
          future_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            }),
          ),
          audio_effects: Schema.optionalKey(
            Schema.Union([EffectsSpecInputSchema, Schema.Null]).annotate({
              description:
                "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueWithTimestamps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          inputs: Schema.Array(DialogueInputSchema).annotate({
            description:
              'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
            jsonSchemaExamples: [
              [
                { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
                { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
              ],
            ],
          }),
          model_id: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('eleven_v3')),
          ).annotate({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          }),
          language_code: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Union([ToDialogueSettingsResponseModelSchema, Schema.Null]).annotate({
              description: 'Settings controlling the dialogue generation.',
              jsonSchemaExamples: [{ stability: 0.5 }],
            }),
          ),
          pronunciation_dictionary_locators: Schema.optionalKey(
            Schema.Union([
              Schema.Array(PronunciationDictionaryVersionLocatorRequestModelSchema),
              Schema.Null,
            ]).annotate({
              description:
                'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
              jsonSchemaExamples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
          seed: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
              jsonSchemaExamples: [12345],
            }),
          ),
          apply_text_normalization: Schema.Literals(['auto', 'on', 'off'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
              jsonSchemaExamples: [true],
            }),
          use_pvc_as_ivc: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
              jsonSchemaExamples: [true],
              jsonSchemaDeprecated: true,
            }),
          ),
          previous_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
            }),
          ),
          next_request_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
            }),
          ),
          previous_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            }),
          ),
          future_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            }),
          ),
          audio_effects: Schema.optionalKey(
            Schema.Union([EffectsSpecInputSchema, Schema.Null]).annotate({
              description:
                "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioWithTimestampsAndVoiceSegmentsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoiceChangerVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          optimize_streaming_latency: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              jsonSchemaDeprecated: true,
            }),
          ),
          output_format: Schema.Literals([
            'alaw_8000',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_128',
            'mp3_44100_192',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'opus_48000_128',
            'opus_48000_192',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'pcm_8000',
            'ulaw_8000',
            'wav_16000',
            'wav_22050',
            'wav_24000',
            'wav_32000',
            'wav_44100',
            'wav_48000',
            'wav_8000',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoiceChangerVoiceIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          }),
          optimize_streaming_latency: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
              jsonSchemaDeprecated: true,
            }),
          ),
          output_format: Schema.Literals([
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')))
            .annotate({
              description:
                'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceCreatePreviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: AllowedOutputFormatsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3_44100_192')),
          ).annotate({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          }),
          voice_description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description: 'Description to use for the created voice.',
            jsonSchemaExamples: ['A sassy squeaky mouse'],
          }),
          text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 100, {
                  expected: 'a string of at least 100 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Text to generate, text length has to be between 100 and 1000.',
              jsonSchemaExamples: [
                'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
              ],
            }),
          ),
          auto_generate_text: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to automatically generate a text suitable for the voice description.',
          }),
          loudness: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.5)))
            .annotate({
              description:
                'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
              jsonSchemaExamples: [0.5],
            }),
          quality: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.9)))
            .annotate({
              description: 'Higher quality results in better voice output but less variety.',
              jsonSchemaExamples: [0.9],
            }),
          seed: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
              jsonSchemaExamples: [11],
            }),
          ),
          guidance_scale: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
            .annotate({
              description:
                'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
              jsonSchemaExamples: [5],
            }),
          should_enhance: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoicePreviewsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoice: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema))
    .output(Schema.toStandardSchemaV1(VoiceResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceDesign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: AllowedOutputFormatsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3_44100_192')),
          ).annotate({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          }),
          voice_description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description: 'Description to use for the created voice.',
            jsonSchemaExamples: ['A sassy squeaky mouse'],
          }),
          model_id: Schema.Literals(['eleven_multilingual_ttv_v2', 'eleven_ttv_v3'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('eleven_multilingual_ttv_v2')))
            .annotate({
              description:
                'Model to use for the voice generation. Possible values: eleven_multilingual_ttv_v2, eleven_ttv_v3.',
              jsonSchemaExamples: ['eleven_multilingual_ttv_v2'],
            }),
          text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 100, {
                  expected: 'a string of at least 100 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Text to generate, text length has to be between 100 and 1000.',
              jsonSchemaExamples: [
                'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
              ],
            }),
          ),
          auto_generate_text: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to automatically generate a text suitable for the voice description.',
          }),
          loudness: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.5)))
            .annotate({
              description:
                'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
              jsonSchemaExamples: [0.5],
            }),
          seed: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
              jsonSchemaExamples: [11],
            }),
          ),
          guidance_scale: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
            .annotate({
              description:
                'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
              jsonSchemaExamples: [5],
            }),
          stream_previews: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
            jsonSchemaExamples: [true],
          }),
          should_enhance: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
            jsonSchemaExamples: [true],
          }),
          remixing_session_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The remixing session id.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          remixing_session_iteration_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          quality: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(-1), Schema.isLessThanOrEqualTo(1)),
              Schema.Null,
            ]).annotate({
              description: 'Higher quality results in better voice output but less variety.',
              jsonSchemaExamples: [0.9],
            }),
          ),
          reference_audio_base64: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Reference audio to use for the voice generation. The audio should be base64 encoded. Only supported when using the  eleven_ttv_v3 model.',
            }),
          ),
          prompt_strength: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
              Schema.Null,
            ]).annotate({
              description:
                'Controls the balance of prompt versus reference audio when generating voice samples. 0 means almost no prompt influence, 1 means almost no reference audio influence. Only supported when using the eleven_ttv_v3 model.',
              jsonSchemaExamples: [0.25],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoicePreviewsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceVoiceIdRemix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          output_format: AllowedOutputFormatsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3_44100_192')),
          ).annotate({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          }),
          voice_description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description: 'Description of the changes to make to the voice.',
            jsonSchemaExamples: ['Make the voice have a higher pitch.'],
          }),
          text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 100, {
                  expected: 'a string of at least 100 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Text to generate, text length has to be between 100 and 1000.',
              jsonSchemaExamples: [
                'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
              ],
            }),
          ),
          auto_generate_text: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to automatically generate a text suitable for the voice description.',
          }),
          loudness: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.5)))
            .annotate({
              description:
                'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
              jsonSchemaExamples: [0.5],
            }),
          seed: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
              jsonSchemaExamples: [11],
            }),
          ),
          guidance_scale: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(2)))
            .annotate({
              description:
                'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
              jsonSchemaExamples: [5],
            }),
          stream_previews: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
            jsonSchemaExamples: [true],
          }),
          remixing_session_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The remixing session id.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          remixing_session_iteration_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          prompt_strength: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
              Schema.Null,
            ]).annotate({
              description:
                'Controls the balance of prompt versus reference audio when generating voice samples. 0 means almost no prompt influence, 1 means almost no reference audio influence. Only supported when using the eleven_ttv_v3 model.',
              jsonSchemaExamples: [0.25],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoicePreviewsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TextToVoiceGeneratedVoiceIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generated_voice_id: Schema.String.annotate({
            description: 'The generated_voice_id to stream.',
            jsonSchemaExamples: ['37HceQefKmEi3bGovXjL'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1User: t.procedure.output(Schema.toStandardSchemaV1(UserResponseModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UserSubscription: t.procedure
    .output(Schema.toStandardSchemaV1(ExtendedSubscriptionResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesCollections: t.procedure
    .output(Schema.toStandardSchemaV1(GetUserVoiceCollectionsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesCollections: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema))
    .output(Schema.toStandardSchemaV1(UserVoiceCollectionResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String.annotate({ description: 'Collection ID.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserVoiceCollectionResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ collection_id: Schema.String.annotate({ description: 'Collection ID.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteUserVoiceCollectionResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1VoicesCollectionsCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.annotate({ description: 'Collection ID.' }),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Title of the collection to create/update.' }),
          ),
          icon: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Icon of the collection to create/update.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserVoiceCollectionResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesCollectionsCollectionIdVoiceVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.annotate({ description: 'Collection ID.' }),
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddVoiceToUserVoiceCollectionResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesCollectionsCollectionIdVoiceVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection_id: Schema.String.annotate({ description: 'Collection ID.' }),
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveVoiceFromUserVoiceCollectionResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesSettingsDefault: t.procedure
    .output(Schema.toStandardSchemaV1(VoiceSettingsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceSettingsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdSettingsEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          stability: Schema.Union([
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            Schema.Null,
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.5)))
            .annotate({
              description:
                'Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion.',
            }),
          use_speaker_boost: Schema.Union([Schema.Boolean, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
            .annotate({
              description:
                'This setting boosts the similarity to the original speaker. Using this setting requires a slightly higher computational load, which in turn increases latency.',
            }),
          similarity_boost: Schema.Union([
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
            Schema.Null,
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0.75)))
            .annotate({
              description:
                'Determines how closely the AI should adhere to the original voice when attempting to replicate it.',
            }),
          style: Schema.Union([Schema.Number, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'Determines the style exaggeration of the voice. This setting attempts to amplify the style of the original speaker. It does consume additional computational resources and might increase latency if set to anything other than 0.',
            }),
          speed: Schema.Union([Schema.Number, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Adjusts the speed of the voice. A value of 1.0 is the default speed, while values less than 1.0 slow down the speech, and values greater than 1.0 speed it up.',
            }),
          clone_strength: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
              Schema.Null,
            ]).annotate({
              description:
                'Controls how closely the output matches your professional voice clone samples (0–1). Lower values sound more versatile, while higher values preserve more of the original voice characteristics. We recommend 0 for most use cases, but if you do run into issues 0.5 could be a good fallback. Applies only to professional voice clones fine-tuned for the selected v4 model.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditVoiceSettingsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesAccents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'If provided, only accents for this language code are returned.',
              jsonSchemaExamples: ['en'],
            }),
          ),
          model_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.',
              jsonSchemaExamples: ['eleven_v3'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoiceAccentsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Voices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_legacy: Schema.Union([Schema.Boolean, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'If set to true, legacy premade voices will be included in responses from /v1/voices',
              jsonSchemaExamples: [true],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetVoicesResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          with_settings: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'This parameter is now deprecated. It is ignored and will be removed in a future version.',
            jsonSchemaDeprecated: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteVoiceResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdEdit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditVoiceResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdReplicateToIsolatedEnvironment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          target_workspace_id: Schema.String.annotate({
            description:
              "ID of the workspace to replicate the voice into. It must belong to the same consolidated billing group as the calling workspace; the target's data residency is derived from that link.",
          }),
          preserve_voice_id: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When true (default) the replicated voice keeps the same voice ID in the target residency; set to false to assign a new voice ID.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplicateVoiceToIsolatedEnvironmentResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesAdd: t.procedure
    .output(Schema.toStandardSchemaV1(AddVoiceIVCResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesAddPublicUserIdVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          public_user_id: Schema.String.annotate({
            description: 'Public user ID used to publicly identify ElevenLabs users.',
            jsonSchemaExamples: [
              '63e06b7e7cafdc46be4d2e0b3f045940231ae058d508589653d74d1265a574ca',
            ],
          }),
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          new_name: Schema.String.annotate({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
            jsonSchemaExamples: ['John Smith'],
          }),
          bookmarked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddVoiceResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioPodcasts: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreatePodcastV1StudioPodcastsPostSchema))
    .output(Schema.toStandardSchemaV1(PodcastProjectResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdPronunciationDictionaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          pronunciation_dictionary_locators: Schema.Array(
            PronunciationDictionaryVersionLocatorDBModelSchema,
          ).annotate({
            description:
              'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
            jsonSchemaExamples: [
              [
                '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
              ],
            ],
          }),
          invalidate_affected_text: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'This will automatically mark text in this project for reconversion when the new dictionary applies or the old one no longer does.',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePronunciationDictionaryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjects: t.procedure
    .output(Schema.toStandardSchemaV1(GetProjectsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjects: t.procedure
    .output(Schema.toStandardSchemaV1(AddProjectResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          share_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The share ID of the project',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectExtendedResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the Studio project, used for identification only.',
            jsonSchemaExamples: ['Project 1'],
          }),
          default_title_voice_id: Schema.String.annotate({
            description: 'The voice_id that corresponds to the default voice used for new titles.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          default_paragraph_voice_id: Schema.String.annotate({
            description:
              'The voice_id that corresponds to the default voice used for new paragraphs.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          title: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
              jsonSchemaExamples: ['Romeo and Juliet'],
            }),
          ),
          author: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
              jsonSchemaExamples: ['William Shakespeare'],
            }),
          ),
          isbn_number: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download.',
              jsonSchemaExamples: ['0-306-40615-2'],
            }),
          ),
          volume_normalization: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditProjectResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StudioProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteProjectResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditProjectResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdConvert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConvertProjectResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSnapshotsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdSnapshotsProjectSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          project_snapshot_id: Schema.String.annotate({
            description: 'The ID of the Studio project snapshot.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSnapshotExtendedResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          project_snapshot_id: Schema.String.annotate({
            description: 'The ID of the Studio project snapshot.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          convert_to_mpeg: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to convert the audio to mpeg format.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          project_snapshot_id: Schema.String.annotate({
            description: 'The ID of the Studio project snapshot.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetChaptersResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the chapter, used for identification only.',
            jsonSchemaExamples: ['Chapter 1'],
          }),
          from_url: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
              jsonSchemaExamples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddChapterResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_id: Schema.String.annotate({
            description: 'The ID of the chapter.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterWithContentResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_id: Schema.String.annotate({
            description: 'The ID of the chapter.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The name of the chapter, used for identification only.',
              jsonSchemaExamples: ['Chapter 1'],
            }),
          ),
          content: Schema.optionalKey(
            Schema.Union([ChapterContentInputModelSchema, Schema.Null]).annotate({
              description: 'The chapter content to use.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EditChapterResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_id: Schema.String.annotate({
            description: 'The ID of the chapter.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteChapterResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterIdConvert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_id: Schema.String.annotate({
            description: 'The ID of the chapter.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConvertChapterResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_id: Schema.String.annotate({
            description: 'The ID of the chapter.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterSnapshotsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_id: Schema.String.annotate({
            description: 'The ID of the chapter.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_snapshot_id: Schema.String.annotate({
            description: 'The ID of the chapter snapshot.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChapterSnapshotExtendedResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_id: Schema.String.annotate({
            description: 'The ID of the chapter.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chapter_snapshot_id: Schema.String.annotate({
            description: 'The ID of the chapter snapshot.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          convert_to_mpeg: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to convert the audio to mpeg format.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdMutedTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectMutedTracksResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNative: t.procedure
    .output(Schema.toStandardSchemaV1(AudioNativeCreateProjectResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioNativeProjectIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAudioNativeProjectSettingsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNativeProjectIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'The ID of the Studio project.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudioNativeEditContentResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNativeContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema),
    )
    .output(Schema.toStandardSchemaV1(AudioNativeEditContentResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({
              description:
                'Number of projects per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
            }),
          status: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status.',
            }),
          ),
          sort_direction: Schema.Literals(['ASCENDING', 'DESCENDING'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('DESCENDING')))
            .annotate({ description: 'Sort by creation time; newest first by default.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingProjectListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProject: t.procedure
    .output(Schema.toStandardSchemaV1(DubbingProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'Identifier of the dubbing project to fetch.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingProjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'Identifier of the dubbing project to delete.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'Identifier of the parent dubbing project.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
            }),
          ),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({
              description:
                'Number of language targets per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
            }),
          status: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Filter to targets in this status: `queued`, `processing`, `completed`, `stale`, or `failed`. Omit to return every status.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingLanguageListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'Identifier of the parent dubbing project.',
          }),
          target_language: Schema.String.annotate({
            description:
              "BCP-47 language tag to dub the project into (for example, `fr` or `es-MX`). Must be one of the [languages the project's dubbing model supports](https://elevenlabs.io/docs/help-center/product/dubbing/which-languages-are-supported-in-dubbing), and a region-qualified tag must be one of the supported dialects.",
          }),
          voice_settings: Schema.optionalKey(
            Schema.Union([VoiceSettingsSchema, Schema.Null]).annotate({
              description:
                'Voice settings applied to every speaker in this language. Omit to use the defaults.',
            }),
          ),
          translations: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]).annotate({
              description:
                "Enterprise only. Optional translations to use instead of machine translation. A map from each source segment's `external_id` (or its `id`, if you supplied none) to the translated text; every source segment must be covered exactly once. At most 20,000 entries, totaling at most 4 MiB of text. See [Bring your own transcript](https://elevenlabs.io/docs/eleven-api/guides/how-to/dubbing/bring-your-own-transcript).",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingLanguageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguageLanguageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'Identifier of the parent dubbing project.',
          }),
          language_id: Schema.String.annotate({
            description: 'Identifier of the language target to fetch.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingLanguageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectIdLanguageLanguageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({
            description: 'Identifier of the parent dubbing project.',
          }),
          language_id: Schema.String.annotate({
            description: 'Identifier of the language target to delete.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdTranscript: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingSourceTranscriptResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
          segment_id: Schema.String.annotate({
            description: 'Identifier of the segment to remove.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingTranscriptRevisionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdTranscriptSegmentSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
          segment_id: Schema.String.annotate({ description: 'Identifier of the segment to edit.' }),
          text: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New text for the segment.',
            }),
          ),
          speaker_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New speaker ID for the segment.',
            }),
          ),
          start_s: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description: 'New start time, in seconds.',
            }),
          ),
          end_s: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description: 'New end time, in seconds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingSourceSegmentUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdTranscriptSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
          segments: Schema.Record(Schema.String, DubbingSegmentUpdateRequestSchema).annotate({
            description:
              'Map of segment ID to the partial update to apply to that segment. At least one entry and at most 500.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingBulkSourceSegmentUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdTranscriptSegment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
          text: Schema.String.annotate({ description: 'The text of the new segment.' }),
          speaker_id: Schema.String.annotate({
            description: "Identifier of the segment's speaker.",
          }),
          start_s: Schema.Number.annotate({
            description: 'Start time of the segment, in seconds.',
          }),
          end_s: Schema.Number.annotate({ description: 'End time of the segment, in seconds.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingSourceSegmentUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguageLanguageIdTranscript: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
          language_id: Schema.String.annotate({
            description: 'Identifier of the language target.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingTargetTranscriptResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
          language_id: Schema.String.annotate({
            description: 'Identifier of the language target.',
          }),
          segment_id: Schema.String.annotate({ description: 'Identifier of the segment to edit.' }),
          translation: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New translated text, or null to mark the segment for re-translation.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingTargetSegmentUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
          language_id: Schema.String.annotate({
            description: 'Identifier of the language target.',
          }),
          segments: Schema.Record(Schema.String, DubbingTargetSegmentUpdateRequestSchema).annotate({
            description:
              'Map of segment ID to the translation edit to apply to that segment. At least one entry and at most 500.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingBulkTargetSegmentUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.annotate({ description: 'Identifier of the dubbing project.' }),
          language_id: Schema.String.annotate({
            description: 'Identifier of the language target.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingRegenerateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingResourceDubbingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          language: Schema.Union([Schema.String, Schema.Null]).annotate({
            description: 'The Target language.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LanguageAddedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          speaker_id: Schema.String.annotate({ description: 'ID of the speaker.' }),
          start_time: Schema.Number,
          end_time: Schema.Number,
          text: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          translations: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          segment_id: Schema.String.annotate({ description: 'ID of the segment' }),
          language: Schema.String.annotate({ description: 'ID of the language.' }),
          start_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          end_time: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          text: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdMigrateSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          segment_ids: Schema.Array(Schema.String),
          speaker_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentMigrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingResourceDubbingIdSegmentSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          segment_id: Schema.String.annotate({ description: 'ID of the segment' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdTranscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          segments: Schema.Array(Schema.String).annotate({
            description: 'Transcribe this specific list of segments.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentTranscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdTranslate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          segments: Schema.Array(Schema.String).annotate({
            description: 'Translate only this list of segments.',
          }),
          languages: Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
            description: 'Translate only these languages for each segment.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentTranslationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdDub: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          segments: Schema.Array(Schema.String).annotate({
            description: 'Dub only this list of segments.',
          }),
          languages: Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
            description: 'Dub only these languages for each segment.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentDubResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingResourceDubbingIdSpeakerSpeakerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          speaker_id: Schema.String.annotate({ description: 'ID of the speaker.' }),
          speaker_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Name to attribute to this speaker.',
            }),
          ),
          voice_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone'].",
            }),
          ),
          voice_stability: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description:
                'For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0].',
            }),
          ),
          voice_similarity: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description:
                'For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
            }),
          ),
          voice_style: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description:
                'For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
            }),
          ),
          languages: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Languages to apply these changes to. If empty, will apply to all languages.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeakerUpdatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdSpeaker: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          speaker_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Name to attribute to this speaker.',
            }),
          ),
          voice_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone'].",
            }),
          ),
          voice_stability: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description:
                'For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0].',
            }),
          ),
          voice_similarity: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description:
                'For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
            }),
          ),
          voice_style: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description:
                'For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeakerCreatedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          speaker_id: Schema.String.annotate({ description: 'ID of the speaker.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SimilarVoicesForSpeakerResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdRenderLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          language: Schema.String.annotate({
            description:
              "The target language code to render, eg. 'es'. To render the source track use 'original'.",
          }),
          render_type: RenderTypeSchema.annotate({
            description:
              "The type of the render. One of ['mp4', 'aac', 'mp3', 'wav', 'aaf', 'tracks_zip', 'clips_zip']",
          }),
          normalize_volume: Schema.Union([Schema.Boolean, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({ description: 'Whether to normalize the volume of the rendered audio.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingRenderResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Dubbing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                'How many dubs to return at maximum. Can not exceed 200, defaults to 100.',
            }),
          dubbing_status: Schema.optionalKey(
            Schema.Literals(['dubbing', 'dubbed', 'failed']).annotate({
              description: 'What state the dub is currently in.',
            }),
          ),
          dubbing_statuses: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Literals(['queued', 'preparing', 'dubbing', 'dubbed', 'failed'])),
              Schema.Null,
            ]).annotate({ description: 'Filter by dubbing status.' }),
          ),
          dubbing_models: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Literals(['dubbing_v1', 'dubbing_v2'])),
              Schema.Null,
            ]).annotate({ description: 'Filter by dubbing model generation.' }),
          ),
          target_language_codes: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter by target language code.',
            }),
          ),
          creation_sources: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Literals(['flow_node', 'dubbing_ui', 'dubbing_api'])),
              Schema.Null,
            ]).annotate({ description: 'Filter by dubbing creation source.' }),
          ),
          filter_by_creator: Schema.Literals(['personal', 'others', 'all'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({
              description:
                'Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.',
              jsonSchemaExamples: ['all'],
            }),
          order_by: Schema.Literals(['created_at', 'name'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('created_at')))
            .annotate({ description: 'The field to use for ordering results from this query.' }),
          order_direction: Schema.Literals(['DESCENDING', 'ASCENDING'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('DESCENDING')))
            .annotate({ description: 'The order direction to use for results from this query.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingMetadataPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Dubbing: t.procedure
    .output(Schema.toStandardSchemaV1(DoDubbingResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingDubbingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDubbingResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdAudioLanguageCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          language_code: Schema.String.annotate({ description: 'ID of the language.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdTranscriptLanguageCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          language_code: Schema.String.annotate({
            description:
              "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
            jsonSchemaExamples: ['source', 'en', 'fra'],
          }),
          format_type: Schema.Literals(['srt', 'webvtt', 'json'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('srt')))
            .annotate({
              description:
                "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([DubbingTranscriptResponseModelSchema, Schema.String]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dubbing_id: Schema.String.annotate({ description: 'ID of the dubbing project.' }),
          language_code: Schema.String.annotate({
            description:
              "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
            jsonSchemaExamples: ['source', 'en', 'fra'],
          }),
          format_type: Schema.Literals(['srt', 'webvtt', 'json']).annotate({
            description:
              "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
            jsonSchemaExamples: ['srt', 'webvtt', 'json'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DubbingTranscriptsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ModelResponseModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ContentProvenanceWatermark: t.procedure
    .output(Schema.toStandardSchemaV1(WatermarkCheckSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SimilarVoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Voice category used for filtering',
              jsonSchemaExamples: ['professional'],
            }),
          ),
          gender: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Gender used for filtering',
              jsonSchemaExamples: ['male'],
            }),
          ),
          age: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Age used for filtering',
              jsonSchemaExamples: ['young'],
            }),
          ),
          use_cases: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Use-case used for filtering',
              jsonSchemaExamples: ['audiobook'],
            }),
          ),
          min_notice_period_days: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Filter voices with a minimum notice period of the given number of days.',
              jsonSchemaExamples: [30],
            }),
          ),
          include_custom_rates: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Include/exclude voices with custom rates',
              jsonSchemaExamples: [true],
            }),
          ),
          include_live_moderated: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Include/exclude voices that are live moderated',
              jsonSchemaExamples: [true],
            }),
          ),
          owner_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter voices by public owner ID',
              jsonSchemaExamples: [
                '7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLibraryVoicesResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedVoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many shared voices to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          category: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Voice category used for filtering',
              jsonSchemaExamples: ['professional'],
            }),
          ),
          gender: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Gender used for filtering',
              jsonSchemaExamples: ['male'],
            }),
          ),
          age: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Age used for filtering',
              jsonSchemaExamples: ['young'],
            }),
          ),
          accent: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Accent used for filtering',
              jsonSchemaExamples: ['american'],
            }),
          ),
          language: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Language used for filtering',
              jsonSchemaExamples: ['en'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Locale used for filtering',
              jsonSchemaExamples: ['en-US'],
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search term used for filtering',
              jsonSchemaExamples: ['tiktok'],
            }),
          ),
          use_cases: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Use-case used for filtering',
              jsonSchemaExamples: ['audiobook'],
            }),
          ),
          descriptives: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Search term used for filtering',
              jsonSchemaExamples: ['tiktok'],
            }),
          ),
          featured: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Filter featured voices', jsonSchemaExamples: [true] },
          ),
          min_notice_period_days: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Filter voices with a minimum notice period of the given number of days.',
              jsonSchemaExamples: [30],
            }),
          ),
          include_custom_rates: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Include/exclude voices with custom rates',
              jsonSchemaExamples: [true],
            }),
          ),
          include_live_moderated: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Include/exclude voices that are live moderated',
              jsonSchemaExamples: [true],
            }),
          ),
          reader_app_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Filter voices that are enabled for the reader app',
            jsonSchemaExamples: [true],
          }),
          owner_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter voices by public owner ID',
              jsonSchemaExamples: [
                '7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532',
              ],
            }),
          ),
          sort: Schema.Union([Schema.String, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed('created_date')))
            .annotate({
              description:
                'Sort criteria. Must be one of: created_date, usage_character_count_1y, trending, cloned_by_count.',
              jsonSchemaExamples: ['created_date'],
            }),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLibraryVoicesResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsageCharacterStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_unix: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'UTC Unix timestamp for the start of the usage window, in milliseconds. To include the first day of the window, the timestamp should be at 00:00:00 of that day.',
            jsonSchemaExamples: ['1685574000'],
          }),
          end_unix: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'UTC Unix timestamp for the end of the usage window, in milliseconds. To include the last day of the window, the timestamp should be at 23:59:59 of that day.',
            jsonSchemaExamples: ['1688165999'],
          }),
          include_workspace_metrics: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether or not to include the statistics of the entire workspace.',
          }),
          breakdown_type: BreakdownTypesSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('none')),
          ).annotate({
            description:
              'How to break down the information. Cannot be "user" if include_workspace_metrics is False.',
          }),
          aggregation_interval: UsageAggregationIntervalSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('day')),
          ).annotate({
            description:
              'How to aggregate usage data over time. Can be "hour", "day", "week", "month", or "cumulative".',
          }),
          aggregation_bucket_size: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Aggregation bucket size in seconds. Overrides the aggregation interval.',
            }),
          ),
          metric: MetricTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('credits')),
          ).annotate({ description: 'Which metric to aggregate.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageCharactersResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesAddFromFile: t.procedure
    .output(Schema.toStandardSchemaV1(AddPronunciationDictionaryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesAddFromRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(AddPronunciationDictionaryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionariesPronunciationDictionaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pronunciation_dictionary_id: Schema.String.annotate({
            description: 'The id of the pronunciation dictionary',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPronunciationDictionaryWithRulesResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PronunciationDictionariesPronunciationDictionaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pronunciation_dictionary_id: Schema.String.annotate({
            description: 'The id of the pronunciation dictionary',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to archive the pronunciation dictionary.',
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the pronunciation dictionary, used for identification only.',
              jsonSchemaExamples: ['My Dictionary'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPronunciationDictionaryMetadataResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdSetRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pronunciation_dictionary_id: Schema.String.annotate({
            description: 'The id of the pronunciation dictionary',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          rules: Schema.Array(
            Schema.Union([
              PronunciationDictionaryAliasRuleRequestModelSchema,
              PronunciationDictionaryPhonemeRuleRequestModelSchema,
            ]),
          ).annotate({
            description:
              "List of pronunciation rules. Rule can be either:\n    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }\n    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }",
            jsonSchemaExamples: [
              "\n    [\n        {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b' },\n        {'string_to_replace': 'c', 'type': 'phoneme', 'phoneme': 'd', 'alphabet': 'ipa' }\n    ]",
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PronunciationDictionaryRulesResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdAddRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pronunciation_dictionary_id: Schema.String.annotate({
            description: 'The id of the pronunciation dictionary',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          rules: Schema.Array(
            Schema.Union([
              PronunciationDictionaryAliasRuleRequestModelSchema,
              PronunciationDictionaryPhonemeRuleRequestModelSchema,
            ]),
          ).annotate({
            description:
              "List of pronunciation rules. Rule can be either:\n    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }\n    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }",
            jsonSchemaExamples: [
              "\n    [\n        {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b' },\n        {'string_to_replace': 'c', 'type': 'phoneme', 'phoneme': 'd', 'alphabet': 'ipa' }\n    ]",
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PronunciationDictionaryRulesResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pronunciation_dictionary_id: Schema.String.annotate({
            description: 'The id of the pronunciation dictionary',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          rule_strings: Schema.Array(Schema.String).annotate({
            description: 'List of strings to remove from the pronunciation dictionary.',
            jsonSchemaExamples: ["['a', 'b']"],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PronunciationDictionaryRulesResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionariesDictionaryIdVersionIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dictionary_id: Schema.String.annotate({
            description: 'The id of the pronunciation dictionary',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          version_id: Schema.String.annotate({
            description: 'The id of the pronunciation dictionary version',
            jsonSchemaExamples: ['BdF0s0aZ3oFoKnDYdTox'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many pronunciation dictionaries to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          sort: Schema.Union([Schema.Literals(['creation_time_unix', 'name']), Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed('creation_time_unix')))
            .annotate({
              description: "Which field to sort by, one of 'created_at_unix' or 'name'.",
              jsonSchemaExamples: ['creation_time_unix'],
            }),
          sort_direction: Schema.Union([Schema.String, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed('DESCENDING')))
            .annotate({
              description: "Which direction to sort the voices in. 'ascending' or 'descending'.",
              jsonSchemaExamples: ['descending'],
            }),
          include_archived: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Whether to include archived pronunciation dictionaries in the response.',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPronunciationDictionariesMetadataResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesApiKeysDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key_name: Schema.String.annotate({
            description:
              'Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesApiKeysThirdPartyDisabling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountUserIdApiKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ service_account_user_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkspaceApiKeyListResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsServiceAccountUserIdApiKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_account_user_id: Schema.String,
          name: Schema.String,
          permissions: Schema.Union([
            Schema.Array(PermissionTypeSchema),
            Schema.Literal('all'),
          ]).annotate({ description: 'The permissions of the XI API.' }),
          character_limit: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit.',
            }),
          ),
          allowed_ips: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
              Schema.Null,
            ]).annotate({
              description:
                'List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. \'10.0.0.0/24\') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it.',
            }),
          ),
          third_party_disable_allowed: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
            }),
          ),
          tts_concurrency_limit: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers.',
            }),
          ),
          dubbing_concurrency_limit: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.',
            }),
          ),
          music_concurrency_limit: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Maximum concurrent music generation requests for this API key. Only available for enterprise customers.',
            }),
          ),
          expires_at_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
              jsonSchemaExamples: [1735689600],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceCreateApiKeyResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_user_id: Schema.String, api_key_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_account_user_id: Schema.String,
          api_key_id: Schema.String,
          is_enabled: Schema.Union([Schema.Boolean, Schema.Literal('no_update')])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({ description: 'Whether to enable or disable the API key.' }),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The name of the XI API key to use (used for identification purposes only).',
              jsonSchemaExamples: ['Sneaky Fox'],
            }),
          ),
          permissions: Schema.Union([
            Schema.Array(PermissionTypeSchema),
            Schema.Literals(['all', 'no_update']),
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({ description: 'The permissions of the XI API.' }),
          character_limit: Schema.Union([
            Schema.Number.check(Schema.isInt()),
            Schema.Literals(['clear', 'no_update']),
            Schema.Null,
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({
              description:
                'The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit.',
            }),
          allowed_ips: Schema.Union([
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            Schema.Literals(['clear', 'no_update']),
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({
              description:
                'List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. \'10.0.0.0/24\') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it.',
            }),
          third_party_disable_allowed: Schema.Union([
            Schema.Boolean,
            Schema.Literals(['clear', 'no_update']),
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({
              description:
                'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
            }),
          tts_concurrency_limit: Schema.Union([
            Schema.Number.check(Schema.isInt()),
            Schema.Literals(['clear', 'no_update']),
            Schema.Null,
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({
              description:
                'Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers.',
            }),
          dubbing_concurrency_limit: Schema.Union([
            Schema.Number.check(Schema.isInt()),
            Schema.Literals(['clear', 'no_update']),
            Schema.Null,
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({
              description:
                'Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.',
            }),
          music_concurrency_limit: Schema.Union([
            Schema.Number.check(Schema.isInt()),
            Schema.Literals(['clear', 'no_update']),
            Schema.Null,
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({
              description:
                'Maximum concurrent music generation requests for this API key. Only available for enterprise customers.',
            }),
          expires_at_unix: Schema.Union([
            Schema.Number.check(Schema.isInt()),
            Schema.Literals(['clear', 'no_update']),
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('no_update')))
            .annotate({
              description:
                'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
              jsonSchemaExamples: [1735689600],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_account_user_id: Schema.String, api_key_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceAuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Maximum number of entries per page' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Cursor for the next page (from previous response)',
            }),
          ),
          time_from_unix_ms: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Only include entries at or after this time (ms since epoch)',
            }),
          ),
          time_to_unix_ms: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Only include entries at or before this time (ms since epoch)',
            }),
          ),
          actor_uid: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by actor user ID',
            }),
          ),
          class_name: Schema.optionalKey(
            Schema.Union([AuditClassNameSchema, Schema.Null]).annotate({
              description: 'Filter by OCSF event class name',
            }),
          ),
          activity_name: Schema.optionalKey(
            Schema.Union([AuditActivityNameSchema, Schema.Null]).annotate({
              description: 'Filter by audit activity name',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceAuditLogsPageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceAuthConnections: t.procedure
    .output(Schema.toStandardSchemaV1(ListAuthConnectionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAuthConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CreateOAuth2ClientCredsRequestSchema,
          CreateCustomHeaderAuthRequestSchema,
          CreateBasicAuthRequestSchema,
          CreateBearerAuthRequestSchema,
          CreateOAuth2JWTRequestSchema,
          CreatePrivateKeyJWTRequestSchema,
          CreateMTLSAuthRequestSchema,
        ]).annotate({ description: 'Auth connection to create' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = OAuth2ClientCredsResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('oauth2_client_credentials') })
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
            const M0 = RefreshTokenAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('refresh_token_auth') })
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
            const M0 = BasicAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('basic_auth') })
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
            const M0 = BearerAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('bearer_auth') })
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
            const M0 = OAuth2JWTResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('oauth2_jwt') })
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
            const M0 = PrivateKeyJWTResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('private_key_jwt') })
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
            const M0 = MTLSAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('mtls') })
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
            const M0 = CustomHeaderAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('custom_header_auth') })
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
            const M0 = ApiIntegrationOAuth2AuthCodeResponseSchema
            const M1 = Schema.Struct({
              auth_type: Schema.Literal('api_integration_oauth2_auth_code'),
            })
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
            const M0 = ApiIntegrationOAuth2CustomAppResponseSchema
            const M1 = Schema.Struct({
              auth_type: Schema.Literal('api_integration_oauth2_custom_app'),
            })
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
            const M0 = WhatsAppAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('whatsapp_auth') })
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
            const M0 = SlackBotAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('slack_bot_auth') })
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
            const M0 = UrlSecretAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('url_secret') })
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
        ]).annotate({ description: 'The type of auth connection config' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceAuthConnectionsAuthConnectionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ auth_connection_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspaceAuthConnectionsAuthConnectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_connection_id: Schema.String,
          body: Schema.Union([
            UpdateOAuth2ClientCredsRequestSchema,
            UpdateBasicAuthRequestSchema,
            UpdateBearerAuthRequestSchema,
            UpdateOAuth2JWTRequestSchema,
          ]).annotate({ description: 'Updated auth connection fields' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = OAuth2ClientCredsResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('oauth2_client_credentials') })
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
            const M0 = RefreshTokenAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('refresh_token_auth') })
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
            const M0 = BasicAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('basic_auth') })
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
            const M0 = BearerAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('bearer_auth') })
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
            const M0 = OAuth2JWTResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('oauth2_jwt') })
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
            const M0 = PrivateKeyJWTResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('private_key_jwt') })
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
            const M0 = MTLSAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('mtls') })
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
            const M0 = CustomHeaderAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('custom_header_auth') })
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
            const M0 = ApiIntegrationOAuth2AuthCodeResponseSchema
            const M1 = Schema.Struct({
              auth_type: Schema.Literal('api_integration_oauth2_auth_code'),
            })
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
            const M0 = ApiIntegrationOAuth2CustomAppResponseSchema
            const M1 = Schema.Struct({
              auth_type: Schema.Literal('api_integration_oauth2_custom_app'),
            })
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
            const M0 = WhatsAppAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('whatsapp_auth') })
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
            const M0 = SlackBotAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('slack_bot_auth') })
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
            const M0 = UrlSecretAuthResponseSchema
            const M1 = Schema.Struct({ auth_type: Schema.Literal('url_secret') })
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
        ]).annotate({ description: 'The type of auth connection config' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccounts: t.procedure
    .output(Schema.toStandardSchemaV1(WorkspaceServiceAccountListResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreateServiceAccountV1ServiceAccountsPostSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceCreateServiceAccountResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceGroups: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, WorkspaceGroupResponseModelSchema)),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceGroupsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the target group.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkspaceGroupByNameResponseModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkspaceGroupsGroupIdUsageLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.annotate({ description: 'The ID of the target group.' }),
          usage_limit: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            Schema.Literal('unlimited'),
          ]).annotate({
            description:
              'Monthly credit usage limit shared by the billing group. Use `unlimited` to remove the limit.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWorkspaceGroupUsageLimitResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceGroupsGroupIdMembersRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.annotate({ description: 'The ID of the target group.' }),
          email: Schema.String.annotate({
            description: 'The email of the target workspace member.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteWorkspaceGroupMemberResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceGroupsGroupIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String.annotate({ description: 'The ID of the target group.' }),
          email: Schema.String.annotate({
            description: 'The email of the target workspace member.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddWorkspaceGroupMemberResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceInvitesAdd: t.procedure
    .input(Schema.toStandardSchemaV1(BodyInviteUserV1WorkspaceInvitesAddPostSchema))
    .output(Schema.toStandardSchemaV1(AddWorkspaceInviteResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceInvitesAddBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema))
    .output(Schema.toStandardSchemaV1(AddWorkspaceInviteResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceInvites: t.procedure
    .input(Schema.toStandardSchemaV1(BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema))
    .output(Schema.toStandardSchemaV1(DeleteWorkspaceInviteResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceMembers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkspaceMemberResponseModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceMembers: t.procedure
    .input(Schema.toStandardSchemaV1(BodyUpdateMemberV1WorkspaceMembersPostSchema))
    .output(Schema.toStandardSchemaV1(UpdateWorkspaceMemberResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceMembersUserIdUsageLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'User ID of the target user.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetMemberUsageLimitResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkspaceMembersUserIdUsageLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'User ID of the target user.' }),
          usage_limit: Schema.Union([
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            Schema.Null,
          ]).annotate({
            description:
              'Monthly credit usage limit for the member. Set to null to remove the limit.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateMemberUsageLimitResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceResourcesResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_id: Schema.String.annotate({ description: 'The ID of the target resource.' }),
          resource_type: WorkspaceResourceTypeSchema.annotate({
            description: 'Resource type of the target resource.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceMetadataResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceResourcesResourceIdShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_id: Schema.String.annotate({ description: 'The ID of the target resource.' }),
          role: Schema.Literals(['admin', 'editor', 'commenter', 'viewer']).annotate({
            description:
              "Role to grant to the target: one of 'admin', 'editor', 'commenter', or 'viewer'.",
          }),
          resource_type: WorkspaceResourceTypeSchema.annotate({
            description: 'Resource type of the target resource.',
          }),
          user_email: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The email of the user or service account.',
            }),
          ),
          group_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key.",
            }),
          ),
          workspace_api_key_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceResourcesResourceIdUnshare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_id: Schema.String.annotate({ description: 'The ID of the target resource.' }),
          resource_type: WorkspaceResourceTypeSchema.annotate({
            description: 'Resource type of the target resource.',
          }),
          user_email: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The email of the user or service account.',
            }),
          ),
          group_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key.",
            }),
          ),
          workspace_api_key_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_usages: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to include active usages of the webhook, only usable by admins',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceWebhookListResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceCreateWebhookResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.annotate({
            description: 'The unique ID for the webhook',
            jsonSchemaExamples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteWorkspaceWebhookResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspaceWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.annotate({
            description: 'The unique ID for the webhook',
            jsonSchemaExamples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
          }),
          is_disabled: Schema.Boolean.annotate({
            description: 'Whether to disable or enable the webhook',
            jsonSchemaExamples: [true],
          }),
          name: Schema.String.annotate({
            description: 'The display name of the webhook (used for display purposes only).',
            jsonSchemaExamples: ['My Callback Webhook'],
          }),
          retry_enabled: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to enable automatic retries for transient failures (5xx, 429, timeout)',
              jsonSchemaExamples: [true],
            }),
          ),
          request_headers: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]).annotate({
              description:
                'A list of request headers to include with the webhook delivery (optional)',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Union([Schema.Array(WorkspaceWebhookEventTypeSchema), Schema.Null]).annotate({
              description:
                'The complete set of workspace-level events this webhook should be subscribed to. The webhook is added to the events in the list and removed from any not in the list. Omit to leave the current event subscriptions unchanged.',
              jsonSchemaExamples: [['voice_library_removal_notice', 'speech_to_text']],
            }),
          ),
          log_redacted_fields: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Field names whose values the delivery log hides when it shows the request payload, matched at any depth, ignoring case and punctuation such as _ or -. Fields with secret-looking names, such as tokens and passwords, are always hidden. The stored log and redeliveries keep the original values. At most 50 names, each 1 to 128 characters, with no whitespace, dots or wildcards.',
              jsonSchemaExamples: [['email', 'phone_number']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatchWorkspaceWebhookResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicVideoToMusic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: AllowedOutputFormatsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')),
          ).annotate({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechToText: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients.',
            }),
          ),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean log and transcript storage features are unavailable for this request. Zero retention mode may only be used by enterprise customers.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          SpeechToTextChunkResponseModelSchema,
          MultichannelSpeechToTextResponseModelSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechToTextTranscriptsTranscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transcription_id: Schema.String.annotate({
            description: 'The unique ID of the transcript to retrieve',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          SpeechToTextChunkResponseModelSchema,
          MultichannelSpeechToTextResponseModelSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpeechToTextTranscriptsTranscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transcription_id: Schema.String.annotate({
            description: 'The unique ID of the transcript to delete',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SingleUseTokenTokenType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_type: SingleUseTokenTypeSchema,
          max_session_duration_seconds: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
              Schema.Null,
            ]).annotate({
              description:
                'Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SingleUseTokenResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForcedAlignment: t.procedure
    .output(Schema.toStandardSchemaV1(ForcedAlignmentResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationGetSignedUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            jsonSchemaExamples: [
              'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
              'seng_3701k3ttaq12ewp8b7qv5rfyszkz',
            ],
          }),
          include_conversation_id: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
          }),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the branch to use',
            }),
          ),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the version to use',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            }),
          ),
          debug_events_request: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSignedUrlResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationGetSignedUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            jsonSchemaExamples: [
              'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
              'seng_3701k3ttaq12ewp8b7qv5rfyszkz',
            ],
          }),
          include_conversation_id: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
          }),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the branch to use',
            }),
          ),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the version to use',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            }),
          ),
          debug_events_request: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSignedUrlResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            jsonSchemaExamples: [
              'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
              'seng_3701k3ttaq12ewp8b7qv5rfyszkz',
            ],
          }),
          participant_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Optional custom participant name. If not provided, user ID will be used',
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the branch to use',
            }),
          ),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the version to use',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            }),
          ),
          debug_events_request: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTwilioOutboundCall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(TwilioOutboundCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTwilioRegisterCall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiExotelOutboundCall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(ExotelOutboundCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiWhatsappOutboundCall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppOutboundCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiWhatsappOutboundMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppOutboundMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable_versioning: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Deprecated: all agents are versioned. This parameter is ignored.',
            jsonSchemaDeprecated: true,
          }),
          conversation_config: ConversationalConfigAPIModelInputSchema.annotate({
            description: 'Conversation configuration for an agent',
          }),
          platform_settings: Schema.optionalKey(
            Schema.Union([AgentPlatformSettingsRequestModelSchema, Schema.Null]).annotate({
              description:
                "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
            }),
          ),
          workflow: Schema.optionalKey(
            AgentWorkflowRequestModelSchema.annotate({
              description:
                'Workflow for the agent. This is used to define the flow of the conversation and how the agent interacts with tools.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A name to make the agent easier to find',
              jsonSchemaExamples: ['My agent'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Tags to help classify and filter the agent',
              jsonSchemaExamples: [['Customer Support', 'Technical Help', 'Eleven']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAgentResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_ids: Schema.Array(Schema.String).annotate({
            description: 'List of agent IDs to fetch summaries for',
            jsonSchemaExamples: ['J3Pbu5gP6NNKBscdCdwB', 'K4Qcu6hQ7OOLCtdeDeXC'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            (() => {
              const M0 = AgentSummaryBatchSuccessfulResponseModelSchema
              const M1 = Schema.Struct({ status: Schema.Literal('success') })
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
              const M0 = BatchFailureResponseModelSchema
              const M1 = Schema.Struct({ status: Schema.Literal('failure') })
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the agent version to use',
              jsonSchemaExamples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the branch to use',
              jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
            }),
          ),
          include_procedure_generated_workflow_elements: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If set to true, the agent is deleted even if other agents use it as a subagent, and it is removed from those agents and their branches.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          enable_versioning_if_not_enabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Deprecated: all agents are versioned. This parameter is ignored.',
            jsonSchemaDeprecated: true,
          }),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the branch to use',
              jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
            }),
          ),
          include_procedure_generated_workflow_elements: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          }),
          conversation_config: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description: 'Conversation configuration for an agent',
            }),
          ),
          platform_settings: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description:
                "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
            }),
          ),
          workflow: Schema.optionalKey(
            AgentWorkflowRequestModelSchema.annotate({
              description:
                'Workflow for the agent. This is used to define the flow of the conversation and how the agent interacts with tools.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A name to make the agent easier to find',
              jsonSchemaExamples: ['My agent'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Tags to help classify and filter the agent',
              jsonSchemaExamples: [['Customer Support', 'Technical Help', 'Eleven']],
            }),
          ),
          version_description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Description for this version when publishing changes (only applicable for versioned agents)',
            }),
          ),
          procedures: Schema.optionalKey(
            Schema.Union([
              Schema.Record(Schema.String, ProcedureVersionRefSchema),
              Schema.Null,
            ]).annotate({
              description:
                "Procedure versions to publish, keyed by procedure_id. When provided, this map replaces the procedures from the current draft or branch tip. When omitted or null, unpublished procedure edits are used if present; otherwise, the branch tip's procedures are retained. Pass an empty object to remove all procedures.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdSubagentDependents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentSubagentDependentsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdWidget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          conversation_signature: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentEmbedResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentLinkResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostAgentAvatarResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdHoldAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostAgentHoldAudioResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdHoldAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAgentHoldAudioResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search by agents name.',
            }),
          ),
          archived: Schema.Union([Schema.Boolean, Schema.Null])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description: 'Filter agents by archived status',
              jsonSchemaExamples: [false],
            }),
          show_only_owned_agents: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to true, the endpoint will omit any agents that were shared with you by someone else and include only the ones you own. Deprecated: use created_by_user_id instead.',
            jsonSchemaDeprecated: true,
          }),
          created_by_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter agents by creator user ID. When set, only agents created by this user are returned. Takes precedence over show_only_owned_agents. Use '@me' to refer to the authenticated user.",
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Filter agents by tag. Repeat the parameter to match any of several tags.',
              jsonSchemaExamples: [['Customer Support']],
            }),
          ),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({ description: 'The direction to sort the results' }),
          sort_by: Schema.optionalKey(
            Schema.Union([AgentSortBySchema, Schema.Null]).annotate({
              description: 'The field to sort the results by',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentsPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentAgentIdKnowledgeBaseSize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAgentKnowledgebaseSizeResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentAgentIdLlmUsageCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          prompt_length: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Length of the prompt in characters.',
            }),
          ),
          number_of_pages: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: "Pages of content in pdf documents OR urls in agent's Knowledge Base.",
            }),
          ),
          rag_enabled: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Whether RAG is enabled.',
            }),
          ),
          service_tier: Schema.optionalKey(
            Schema.Union([LLMServiceTierSchema, Schema.Null]).annotate({
              description:
                'Service tier to price against. Only affects models that offer the tier; others fall back to their standard price.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LLMUsageCalculatorResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'A name to make the agent easier to find',
              jsonSchemaExamples: ['My agent'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAgentResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdSimulateConversation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          simulation_specification: ConversationSimulationSpecificationSchema.annotate({
            description: 'A specification detailing how the conversation should be simulated',
          }),
          extra_evaluation_criteria: Schema.optionalKey(
            Schema.Union([Schema.Array(PromptEvaluationCriteriaSchema), Schema.Null]).annotate({
              description: 'A list of evaluation criteria to test',
            }),
          ),
          new_turns_limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description: 'Maximum number of new turns to generate in the conversation simulation',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSimulatedChatTestResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdSimulateConversationStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          simulation_specification: ConversationSimulationSpecificationSchema.annotate({
            description: 'A specification detailing how the conversation should be simulated',
          }),
          extra_evaluation_criteria: Schema.optionalKey(
            Schema.Union([Schema.Array(PromptEvaluationCriteriaSchema), Schema.Null]).annotate({
              description: 'A list of evaluation criteria to test',
            }),
          ),
          new_turns_limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description: 'Maximum number of new turns to generate in the conversation simulation',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CreateResponseUnitTestRequestSchema,
          CreateToolCallUnitTestRequestSchema,
          CreateSimulationTestRequestSchema,
        ]).annotate({ description: 'Create Chat Response Test Request Information' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAgentTestResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema),
    )
    .output(Schema.toStandardSchemaV1(CreateAgentTestFolderResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String.annotate({
            description: 'The folder ID.',
            jsonSchemaExamples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentTestFolderResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String.annotate({
            description: 'The folder ID.',
            jsonSchemaExamples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Force delete. Required for deleting non-empty folders.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String.annotate({
            description: 'The folder ID.',
            jsonSchemaExamples: ['tfld_7301khxdkycse5f88fzjdtrterzm'],
          }),
          name: Schema.String.annotate({ description: 'The new name for the folder' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentTestFolderResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingBulkMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTestingTestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_id: Schema.String.annotate({
            description: 'The id of a chat response test. This is returned on test creation.',
            jsonSchemaExamples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = GetResponseUnitTestResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('llm') })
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
            const M0 = GetToolCallUnitTestResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('tool') })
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
            const M0 = GetSimulationTestResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('simulation') })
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
  putV1ConvaiAgentTestingTestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_id: Schema.String.annotate({
            description: 'The id of a chat response test. This is returned on test creation.',
            jsonSchemaExamples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
          body: Schema.Union([
            UpdateResponseUnitTestRequestSchema,
            UpdateToolCallUnitTestRequestSchema,
            UpdateSimulationTestRequestSchema,
          ]).annotate({ description: 'Agent test to update' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = GetResponseUnitTestResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('llm') })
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
            const M0 = GetToolCallUnitTestResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('tool') })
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
            const M0 = GetSimulationTestResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('simulation') })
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
  deleteV1ConvaiAgentTestingTestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_id: Schema.String.annotate({
            description: 'The id of a chat response test. This is returned on test creation.',
            jsonSchemaExamples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingSummaries: t.procedure
    .input(Schema.toStandardSchemaV1(ListTestsByIdsRequestModelSchema))
    .output(Schema.toStandardSchemaV1(GetTestsSummariesByIdsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTesting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search query to filter tests and folders by name.',
            }),
          ),
          parent_folder_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter by parent folder ID. Use 'root' to get items in the root folder.",
            }),
          ),
          types: Schema.optionalKey(
            Schema.Union([Schema.Array(TestTypeSchema), Schema.Null]).annotate({
              description:
                'If present, the endpoint will return only tests/folders of the given types.',
            }),
          ),
          include_folders: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Deprecated. Use the `types` query param and include `folder` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          sort_mode: Schema.Literals(['default', 'folders_first'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('default')))
            .annotate({
              description:
                "Sort mode for listing tests. Use 'folders_first' to place folders before tests.",
            }),
          sharing_mode: TestSharingModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ).annotate({
            description:
              'Filter test visibility. Use `shared_with_me` to return only tests/folders shared with the current user that they did not create.',
          }),
          created_by_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTestsPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTestInvocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by agent ID',
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by branch ID',
            }),
          ),
          created_by_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by test run creator user ID',
            }),
          ),
          test_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter to invocations that include a run of this test id',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Inclusive lower bound on created_at, in unix seconds',
            }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Inclusive upper bound on created_at, in unix seconds',
            }),
          ),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by the agent version the tests ran against',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search query to filter tests and folders by name.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTestInvocationsPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdRunTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          name: Schema.optionalKey(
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
            ]).annotate({ description: 'Optional name for the test invocation.' }),
          ),
          tests: Schema.Array(SingleTestRunRequestModelSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(5000))
            .annotate({ description: 'List of tests to run on the agent' }),
          agent_config_override: Schema.optionalKey(
            Schema.Union([AdhocAgentConfigOverrideForTestRequestModelSchema, Schema.Null]).annotate(
              {
                description:
                  "Configuration overrides to use for testing. If not provided, the agent's default configuration will be used.",
              },
            ),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch.",
            }),
          ),
          repeat_count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Number of times to run each test. When greater than 1, results are grouped and summarized.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTestSuiteInvocationResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTestInvocationsTestInvocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_invocation_id: Schema.String.annotate({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTestSuiteInvocationResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTestInvocationsTestInvocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_invocation_id: Schema.String.annotate({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
          name: Schema.Union([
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
              'New name for the test invocation. Set to null to restore the generated title.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTestSuiteInvocationResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTestInvocationsTestInvocationIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_invocation_id: Schema.String.annotate({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTestInvocationsTestInvocationIdResubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_invocation_id: Schema.String.annotate({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
          test_run_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(5000))
            .annotate({ description: 'List of test run IDs to resubmit' }),
          agent_config_override: Schema.optionalKey(
            Schema.Union([AdhocAgentConfigOverrideForTestRequestModelSchema, Schema.Null]).annotate(
              {
                description:
                  "Configuration overrides to use for testing. If not provided, the agent's default configuration will be used.",
              },
            ),
          ),
          agent_id: Schema.String.annotate({ description: 'Agent ID to resubmit tests for' }),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
              jsonSchemaExamples: [
                'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
                'seng_3701k3ttaq12ewp8b7qv5rfyszkz',
              ],
            }),
          ),
          visited_agent_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'Filter conversations where any of these agents participated. Can not exceed 50 values.',
            }),
          ),
          visited_agent_branch_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
            }),
          ),
          triggered_procedure_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
            }),
          ),
          call_successful: Schema.optionalKey(
            Schema.Union([EvaluationResultFilterSchema, Schema.Null]).annotate({
              description: 'The result of the success evaluation',
              jsonSchemaExamples: ['success'],
            }),
          ),
          call_start_before_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Unix timestamp (in seconds) to filter conversations up to this start date.',
            }),
          ),
          call_start_after_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Unix timestamp (in seconds) to filter conversations after to this start date.',
            }),
          ),
          call_duration_min_secs: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Minimum call duration in seconds.',
            }),
          ),
          call_duration_max_secs: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Maximum call duration in seconds.',
            }),
          ),
          rating_max: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(5),
              ),
              Schema.Null,
            ]).annotate({ description: 'Maximum overall rating (1-5).' }),
          ),
          rating_min: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(5),
              ),
              Schema.Null,
            ]).annotate({ description: 'Minimum overall rating (1-5).' }),
          ),
          has_feedback_comment: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Filter conversations with user feedback comments.',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations by the user ID who initiated them.',
            }),
          ),
          evaluation_params: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
            }),
          ),
          data_collection_params: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
            }),
          ),
          dynamic_variable_params: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
            }),
          ),
          data_collection_filter: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'A single data collection filter, for callers that can only send one scalar value per query param. Same format as data_collection_params (id:op:value); combined with it when both are given.',
            }),
          ),
          dynamic_variable_filter: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'A single dynamic variable filter, for callers that can only send one scalar value per query param. Same format as dynamic_variable_params (name:op:value); combined with it when both are given.',
            }),
          ),
          data_collection_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Data collection field IDs to include in each conversation summary. Repeat param. When omitted, data_collection_results is not returned.',
            }),
          ),
          evaluation_criteria_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Evaluation criteria IDs to include in each conversation summary. Repeat param. When omitted, evaluation_criteria_results is not returned.',
            }),
          ),
          tool_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by tool names used during the call.',
            }),
          ),
          tool_names_successful: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by tool names that had successful calls.',
            }),
          ),
          tool_names_errored: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by tool names that had errored calls.',
            }),
          ),
          tool_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
            }),
          ),
          tool_ids_successful: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by IDs of tools that had successful calls.',
            }),
          ),
          tool_ids_errored: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by IDs of tools that had errored calls.',
            }),
          ),
          include_invalid_tool_calls: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Also match tool calls that never ran.' }),
          main_languages: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by detected main language (language code).',
            }),
          ),
          phone_number_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by agent phone number IDs.',
            }),
          ),
          whatsapp_phone_number_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by agent WhatsApp number IDs.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many conversations to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          summary_mode: Schema.Literals(['exclude', 'include'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('exclude')))
            .annotate({ description: 'Whether to include transcript summaries in the response.' }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Full-text or fuzzy search over transcript messages',
              jsonSchemaDeprecated: true,
            }),
          ),
          conversation_initiation_source: Schema.optionalKey(
            Schema.Union([ConversationInitiationSourceSchema, Schema.Null]),
          ),
          text_only: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          conversation_product_type: Schema.optionalKey(
            Schema.Union([ConversationProductSchema, Schema.Null]).annotate({
              description: 'Restrict results to a single conversation product surface.',
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations by branch ID.',
            }),
          ),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations by version ID.',
            }),
          ),
          parent_conversation_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Filter conversations by parent conversation ID for subagent conversations.',
            }),
          ),
          topic_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by topic IDs assigned during topic discovery.',
            }),
          ),
          exclude_statuses: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals(['initiated', 'in-progress', 'processing', 'done', 'failed']),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
            }),
          ),
          tag_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Filter conversations by conversation tag IDs assigned via the conversation-tags endpoints.',
            }),
          ),
          workflow_node_entered_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations to only those that entered the given node.',
            }),
          ),
          termination_reasons: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
            }),
          ),
          guardrail_types: Schema.optionalKey(
            Schema.Union([Schema.Array(GuardrailTypeSchema), Schema.Null]).annotate({
              description:
                'Filter to conversations where a guardrail of any of these types triggered (metadata.triggered_guardrails.guardrail_type). Repeat param to match any of several.',
            }),
          ),
          custom_guardrail_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Filter to conversations where a custom guardrail with any of these names triggered (metadata.triggered_guardrails.guardrail_name). Only custom guardrails carry a name. Repeat param to match any of several.',
            }),
          ),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({
            description:
              'The direction to sort conversations by call start time. Defaults to descending (newest first).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConversationsPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAgentConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAgentConversationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
              jsonSchemaExamples: [
                'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
                'seng_3701k3ttaq12ewp8b7qv5rfyszkz',
              ],
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations by branch ID.',
            }),
          ),
          call_start_before_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Unix timestamp (in seconds) to filter conversations up to this start date.',
            }),
          ),
          call_start_after_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Unix timestamp (in seconds) to filter conversations after to this start date.',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search/filter by user ID (exact match).',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'How many users to return at maximum. Defaults to 30.' }),
          sort_by: UsersSortBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('last_contact_unix_secs')),
          ).annotate({
            description: 'The field to sort the results by. Defaults to last_contact_unix_secs.',
          }),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({ description: 'The direction to sort the results' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConversationUsersPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsResolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            jsonSchemaExamples: [
              'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
              'seng_3701k3ttaq12ewp8b7qv5rfyszkz',
            ],
          }),
          reference: Schema.String.annotate({
            description: 'A Slack message URL or a Zendesk ticket URL.',
            jsonSchemaExamples: [
              'https://your-domain.zendesk.com/agent/tickets/12345',
              'https://your-team.slack.com/archives/C0123ABCD/p1700000000123456',
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConversationResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: "The id of the conversation you're taking the action on.",
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          format: Schema.Literals(['json', 'opentelemetry'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('json')))
            .annotate({
              description:
                "Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConversationResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: "The id of the conversation you're taking the action on.",
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: "The id of the conversation you're taking the action on.",
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          max_messages: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(40)))
            .annotate({
              description:
                'Maximum number of chat message turns to include inline. When the conversation has more than this, the messages are omitted and messages_omitted is set.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConversationSummaryResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdSipMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: "The id of the conversation you're taking the action on.",
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSIPLogMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: "The id of the conversation you're taking the action on.",
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: "The id of the conversation you're taking the action on.",
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          file_id: Schema.String.annotate({
            description: 'The file ID returned when it was uploaded.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationIdFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, conversation_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConvAIFileUploadResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: "The id of the conversation you're taking the action on.",
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          feedback: Schema.optionalKey(
            Schema.Union([UserFeedbackScoreSchema, Schema.Null]).annotate({
              description:
                "Either 'like' or 'dislike' to indicate the feedback for the conversation.",
              jsonSchemaExamples: ['like'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsMessagesTextSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text_query: Schema.String.annotate({
            description: 'The search query text for full-text and fuzzy matching',
          }),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
              jsonSchemaExamples: [
                'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
                'seng_3701k3ttaq12ewp8b7qv5rfyszkz',
              ],
            }),
          ),
          visited_agent_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'Filter conversations where any of these agents participated. Can not exceed 50 values.',
            }),
          ),
          visited_agent_branch_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
            }),
          ),
          triggered_procedure_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(50)),
              Schema.Null,
            ]).annotate({
              description:
                'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
            }),
          ),
          call_successful: Schema.optionalKey(
            Schema.Union([EvaluationResultFilterSchema, Schema.Null]).annotate({
              description: 'The result of the success evaluation',
              jsonSchemaExamples: ['success'],
            }),
          ),
          call_start_before_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Unix timestamp (in seconds) to filter conversations up to this start date.',
            }),
          ),
          call_start_after_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Unix timestamp (in seconds) to filter conversations after to this start date.',
            }),
          ),
          call_duration_min_secs: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Minimum call duration in seconds.',
            }),
          ),
          call_duration_max_secs: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Maximum call duration in seconds.',
            }),
          ),
          rating_max: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(5),
              ),
              Schema.Null,
            ]).annotate({ description: 'Maximum overall rating (1-5).' }),
          ),
          rating_min: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(5),
              ),
              Schema.Null,
            ]).annotate({ description: 'Minimum overall rating (1-5).' }),
          ),
          has_feedback_comment: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Filter conversations with user feedback comments.',
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations by the user ID who initiated them.',
            }),
          ),
          evaluation_params: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
            }),
          ),
          data_collection_params: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
            }),
          ),
          dynamic_variable_params: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
            }),
          ),
          tool_names: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by tool names used during the call.',
            }),
          ),
          tool_names_successful: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by tool names that had successful calls.',
            }),
          ),
          tool_names_errored: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by tool names that had errored calls.',
            }),
          ),
          tool_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
            }),
          ),
          tool_ids_successful: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by IDs of tools that had successful calls.',
            }),
          ),
          tool_ids_errored: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by IDs of tools that had errored calls.',
            }),
          ),
          include_invalid_tool_calls: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Also match tool calls that never ran.' }),
          main_languages: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by detected main language (language code).',
            }),
          ),
          phone_number_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by agent phone number IDs.',
            }),
          ),
          whatsapp_phone_number_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by agent WhatsApp number IDs.',
            }),
          ),
          exclude_statuses: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.Literals(['initiated', 'in-progress', 'processing', 'done', 'failed']),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
            }),
          ),
          termination_reasons: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Number of results per page. Max 50.' }),
          summary_mode: Schema.Literals(['exclude', 'include'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('exclude')))
            .annotate({ description: 'Whether to include transcript summaries in the response.' }),
          conversation_initiation_source: Schema.optionalKey(
            Schema.Union([ConversationInitiationSourceSchema, Schema.Null]),
          ),
          text_only: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          conversation_product_type: Schema.optionalKey(
            Schema.Union([ConversationProductSchema, Schema.Null]).annotate({
              description: 'Restrict results to a single conversation product surface.',
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations by branch ID.',
            }),
          ),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations by version ID.',
            }),
          ),
          topic_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Filter conversations by topic IDs assigned during topic discovery.',
            }),
          ),
          sort_by: MessageSearchSortBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('search_score')),
          ).annotate({
            description:
              "Sort order for search results. 'search_score' sorts by search score, 'created_at' sorts by conversation start time.",
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessagesSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsMessagesSmartSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text_query: Schema.String.annotate({
            description: 'The search query text for semantic similarity matching',
          }),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
              jsonSchemaExamples: [
                'agent_3701k3ttaq12ewp8b7qv5rfyszkz',
                'seng_3701k3ttaq12ewp8b7qv5rfyszkz',
              ],
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter conversations by branch ID.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(50),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Number of results per page. Max 50.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessagesSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          tag_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'Tag IDs to add to the conversation. Re-assigning an existing tag is a no-op.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationIdTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, tag_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many conversation tags to return. Can not exceed 100.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConversationTagsPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateConversationTagRequestModelSchema.annotate({
          description: 'Conversation tag to create.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationTagResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTagsTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConversationTagResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiTagsTagId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tag_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.String,
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'If provided, replaces the tag title. Omit to leave unchanged.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'If provided, replaces the tag description. Omit to leave unchanged.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationTagResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTriageTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many agent issues to return. Can not exceed 100.' }),
          conversation_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter agent issues by conversation id.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([AgentConversationTicketStatusSchema, Schema.Null]).annotate({
              description: 'Filter agent issues by status.',
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Union([Schema.Array(AgentConversationTicketSourceSchema), Schema.Null]).annotate(
              {
                description:
                  'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
              },
            ),
          ),
          priorities: Schema.optionalKey(
            Schema.Union([
              Schema.Array(AgentConversationTicketPrioritySchema),
              Schema.Null,
            ]).annotate({
              description:
                'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
            }),
          ),
          sort_by: AgentConversationTicketSortBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at')),
          ).annotate({
            description:
              'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
          }),
          owner_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
            }),
          ),
          assignee_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
            }),
          ),
          label: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter agent issues by an exact label.',
            }),
          ),
          merged_into_ticket_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter agent issues merged into this issue.',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentConversationTicketsPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdTriageTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String,
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'One-line headline shown in the issues list. Defaults to one derived from qa_comment.',
            }),
          ),
          qa_comment: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({
            description: 'What the agent issue is about, e.g. a follow-up task for the agent.',
          }),
          priority: Schema.optionalKey(
            Schema.Union([AgentConversationTicketPrioritySchema, Schema.Null]).annotate({
              description: 'How urgently the agent issue needs attention.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConversationTicketResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTriageTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many agent issues to return. Can not exceed 100.' }),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only issues for this agent.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([AgentConversationTicketStatusSchema, Schema.Null]).annotate({
              description: 'Filter agent issues by status.',
            }),
          ),
          sources: Schema.optionalKey(
            Schema.Union([Schema.Array(AgentConversationTicketSourceSchema), Schema.Null]).annotate(
              {
                description:
                  'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
              },
            ),
          ),
          priorities: Schema.optionalKey(
            Schema.Union([
              Schema.Array(AgentConversationTicketPrioritySchema),
              Schema.Null,
            ]).annotate({
              description:
                'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
            }),
          ),
          sort_by: AgentConversationTicketSortBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('created_at')),
          ).annotate({
            description:
              'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
          }),
          owner_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
            }),
          ),
          assignee_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
            }),
          ),
          label: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter agent issues by an exact label.',
            }),
          ),
          merged_into_ticket_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter agent issues merged into this issue.',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentConversationTicketsPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        CreateAgentConversationTicketRequestModelSchema.annotate({
          description: 'Agent issue to create.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConversationTicketResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agent_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignableUserResponseModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agentqa_ticket_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AgentConversationTicketResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ agentqa_ticket_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentqa_ticket_id: Schema.String,
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: "If provided, updates the agent issue's title. Omit to leave unchanged.",
            }),
          ),
          qa_comment: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 10000, {
                  expected: 'a string of at most 10000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                "If provided, updates the agent issue's description. Omit to leave unchanged.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([AgentConversationTicketStatusSchema, Schema.Null]).annotate({
              description:
                "If provided, updates the agent issue's status. Omit to leave unchanged.",
            }),
          ),
          assignee_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'If provided, updates who is responsible for resolving this agent issue. Must be a workspace member with at least viewer access to the agent. Pass null to unassign. Omit to leave unchanged.',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Union([AgentConversationTicketPrioritySchema, Schema.Null]).annotate({
              description:
                'If provided, updates how urgently the agent issue needs attention. Pass null to clear it. Omit to leave unchanged.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConversationTicketResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentqa_ticket_id: Schema.String,
          comment: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({ description: 'A comment discussing how to resolve the agent issue.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConversationTicketResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentqa_ticket_id: Schema.String,
          source_ticket_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                "Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConversationTicketResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdTurnComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agentqa_ticket_id: Schema.String,
          turn_index: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description: 'Zero-based index of the transcript turn this comment refers to.',
          }),
          comment: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 10000, {
              expected: 'a string of at most 10000 characters',
            }),
          ).annotate({ description: 'What went wrong at this turn.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentConversationTicketResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.Union([TelephonyProviderSchema, Schema.Null]).annotate({
              description: 'Filter by telephony provider',
            }),
          ),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by assigned agent ID',
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by assigned branch ID',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([
            (() => {
              const M0 = GetPhoneNumberTwilioResponseModelSchema
              const M1 = Schema.Struct({ provider: Schema.Literal('twilio') })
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
              const M0 = GetPhoneNumberExotelResponseModelSchema
              const M1 = Schema.Struct({ provider: Schema.Literal('exotel') })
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
              const M0 = GetPhoneNumberSIPTrunkResponseModelSchema
              const M1 = Schema.Struct({ provider: Schema.Literal('sip_trunk') })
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          CreateTwilioPhoneNumberRequestSchema,
          CreateExotelPhoneNumberRequestSchema,
          CreateSIPTrunkPhoneNumberRequestV2Schema,
        ]).annotate({ description: 'Create Phone Request Information' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePhoneNumberResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.String.annotate({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            jsonSchemaExamples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = GetPhoneNumberTwilioResponseModelSchema
            const M1 = Schema.Struct({ provider: Schema.Literal('twilio') })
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
            const M0 = GetPhoneNumberExotelResponseModelSchema
            const M1 = Schema.Struct({ provider: Schema.Literal('exotel') })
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
            const M0 = GetPhoneNumberSIPTrunkResponseModelSchema
            const M1 = Schema.Struct({ provider: Schema.Literal('sip_trunk') })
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
  deleteV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.String.annotate({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            jsonSchemaExamples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.String.annotate({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            jsonSchemaExamples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
          agent_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          label: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          inbound_trunk_config: Schema.optionalKey(
            Schema.Union([InboundSIPTrunkConfigRequestModelSchema, Schema.Null]),
          ),
          outbound_trunk_config: Schema.optionalKey(
            Schema.Union([OutboundSIPTrunkConfigRequestModelSchema, Schema.Null]),
          ),
          livekit_stack: Schema.optionalKey(Schema.Union([LivekitStackTypeSchema, Schema.Null])),
          store_sip_messages: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          environment: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Environment to use for resolving environment variables on calls to this number.',
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Agent branch to use for calls to this number.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = GetPhoneNumberTwilioResponseModelSchema
            const M1 = Schema.Struct({ provider: Schema.Literal('twilio') })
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
            const M0 = GetPhoneNumberExotelResponseModelSchema
            const M1 = Schema.Struct({ provider: Schema.Literal('exotel') })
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
            const M0 = GetPhoneNumberSIPTrunkResponseModelSchema
            const M1 = Schema.Struct({ provider: Schema.Literal('sip_trunk') })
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
  getV1ConvaiV2PhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Number of phone numbers per page' }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring.',
            }),
          ),
          label: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Filter by label. Matching is a case-insensitive substring.',
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Filter by phone number' }),
          ),
          provider: Schema.optionalKey(
            Schema.Union([TelephonyProviderSchema, Schema.Null]).annotate({
              description: 'Filter by telephony provider',
            }),
          ),
          supports_outbound: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Filter by whether the phone number can place outbound calls',
            }),
          ),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by assigned agent ID',
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by assigned branch ID',
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Union([PhoneNumberSortBySchema, Schema.Null]).annotate({
              description: 'The field to sort the results by',
            }),
          ),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ).annotate({ description: 'The direction to sort the results' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPhoneNumbersPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbersPhoneNumberIdSipMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.String.annotate({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            jsonSchemaExamples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(20),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSIPLogMessagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiLlmUsageCalculate: t.procedure
    .input(Schema.toStandardSchemaV1(LLMUsageCalculatorPublicRequestModelSchema))
    .output(Schema.toStandardSchemaV1(LLMUsageCalculatorResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiLlmList: t.procedure
    .output(Schema.toStandardSchemaV1(LLMListResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConvAIFileUploadResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalyticsLiveCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The id of an agent to restrict the analytics to.',
              jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
            }),
          ),
          agent_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(25)),
              Schema.Null,
            ]).annotate({
              description:
                'Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied.',
              jsonSchemaExamples: [['21m00Tcm4TlvDq8ikWAM']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLiveCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description: 'The ids of knowledge base documents.',
              jsonSchemaExamples: [['21m00Tcm4TlvDq8ikWAM', '31n11Udm5UmwEr9jkXBN']],
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            (() => {
              const M0 = KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema
              const M1 = Schema.Struct({ status: Schema.Literal('success') })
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
              const M0 = BatchFailureResponseModelSchema
              const M1 = Schema.Struct({ status: Schema.Literal('failure') })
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'If specified, the endpoint returns only such knowledge base documents whose names start with this string.',
            }),
          ),
          show_only_owned_documents: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to true, the endpoint will return only documents owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
            jsonSchemaDeprecated: true,
          }),
          created_by_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter documents by creator user ID. When set, only documents created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
            }),
          ),
          types: Schema.optionalKey(
            Schema.Union([Schema.Array(KnowledgeBaseDocumentTypeSchema), Schema.Null]).annotate({
              description:
                'If present, the endpoint will return only documents of the given types.',
            }),
          ),
          parent_folder_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'If set, the endpoint will return only documents that are direct children of the given folder.',
            }),
          ),
          ancestor_folder_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'If set, the endpoint will return only documents that are descendants of the given folder.',
            }),
          ),
          folders_first: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether folders should be returned first in the list of documents.',
          }),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({ description: 'The direction to sort the results' }),
          sort_by: Schema.optionalKey(
            Schema.Union([KnowledgeBaseSortBySchema, Schema.Null]).annotate({
              description: 'The field to sort the results by',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetKnowledgeBaseListResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddKnowledgeBaseResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseUrl: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema))
    .output(Schema.toStandardSchemaV1(AddKnowledgeBaseResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseCrawl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_job_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Ids of additional crawl jobs to retrieve',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCrawlJobsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseCrawl: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema))
    .output(Schema.toStandardSchemaV1(CreateCrawlJobResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseCrawlCrawlJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crawl_job_id: Schema.String.annotate({
            description: 'The id of the crawl job to retrieve',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCrawlJobResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crawl_job_id: Schema.String.annotate({
            description: 'The id of the crawl job to retrieve',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseFile: t.procedure
    .output(Schema.toStandardSchemaV1(AddKnowledgeBaseResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseText: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema))
    .output(Schema.toStandardSchemaV1(AddKnowledgeBaseResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseFolder: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema))
    .output(Schema.toStandardSchemaV1(AddKnowledgeBaseResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          agent_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = GetKnowledgeBaseURLResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('url') })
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
            const M0 = GetKnowledgeBaseFileResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('file') })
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
            const M0 = GetKnowledgeBaseTextResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('text') })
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
            const M0 = GetKnowledgeBaseFolderResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('folder') })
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
  deleteV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If set to true, the document or folder will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents. For non-empty folders, this will also delete all child documents and folders.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'A custom, human-readable name for the document.' }),
          ),
          content: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Updated content for the document. Only supported for text documents, URL documents with auto-sync disabled, and file documents that are not synced from an external source.',
            }),
          ),
          enable_auto_sync: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether the document or folder is refreshed automatically. Only applicable to URL documents, folders, and externally-synced files. Leave unset to keep the current value.',
            }),
          ),
          auto_remove: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'Whether to automatically remove the document once its source is no longer available. Only applicable when auto-sync is enabled. Leave unset to keep the current value.',
            }),
          ),
          minimum_frequency_days: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(180),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Minimum frequency (in days) at which the document is refreshed. The actual interval may be shorter, never longer. Only applicable when auto-sync is enabled. Leave unset to keep the current value.',
            }),
          ),
          tighten_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Folders only. When true, items already in the folder are only tightened to stay at least as strict as the folder, and keep any setting that is stricter than the folder's. When false, they are set to exactly the folder's auto-sync settings. Ignored for externally synced folders, whose contents always follow the folder's schedule.",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = GetKnowledgeBaseURLResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('url') })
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
            const M0 = GetKnowledgeBaseFileResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('file') })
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
            const M0 = GetKnowledgeBaseTextResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('text') })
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
            const M0 = GetKnowledgeBaseFolderResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('folder') })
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
  getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDocumentChunkingOverrideResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chunking_override: Schema.Union([
            ChunkingOverrideRequestModelSchema,
            Schema.Null,
          ]).annotate({
            description:
              'RAG chunking override for a document or folder. Null clears the override so ancestors and embedding model defaults apply.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateDocumentChunkingOverrideResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = GetKnowledgeBaseURLResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('url') })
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
            const M0 = GetKnowledgeBaseFileResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('file') })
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
            const M0 = GetKnowledgeBaseTextResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('text') })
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
            const M0 = GetKnowledgeBaseFolderResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('folder') })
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
  getV1ConvaiKnowledgeBaseRagIndex: t.procedure
    .output(Schema.toStandardSchemaV1(RAGIndexOverviewResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseRagIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema,
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            (() => {
              const M0 = RAGIndexBatchSuccessfulResponseModelSchema
              const M1 = Schema.Struct({ status: Schema.Literal('success') })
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
              const M0 = BatchFailureResponseModelSchema
              const M1 = Schema.Struct({ status: Schema.Literal('failure') })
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentationIdRefresh: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = GetKnowledgeBaseURLResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('url') })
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
            const M0 = GetKnowledgeBaseFileResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('file') })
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
            const M0 = GetKnowledgeBaseTextResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('text') })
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
            const M0 = GetKnowledgeBaseFolderResponseModelSchema
            const M1 = Schema.Struct({ type: Schema.Literal('folder') })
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
  getV1ConvaiKnowledgeBaseDocumentationIdRagIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RAGDocumentIndexesResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentationIdRagIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          model: EmbeddingModelEnumSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RAGDocumentIndexResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          rag_index_id: Schema.String.annotate({
            description: 'The id of RAG index of document from the knowledge base.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RAGDocumentIndexResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ description: 'The search query text' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          types: Schema.optionalKey(
            Schema.Union([Schema.Array(KnowledgeBaseDocumentTypeSchema), Schema.Null]).annotate({
              description:
                'If present, the endpoint will return only documents of the given types.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KnowledgeBaseContentSearchResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdKnowledgeBaseRagQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The ID of the branch to use',
              jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
            }),
          ),
          strategy: SearchStrategySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('semantic')),
          ).annotate({
            description:
              "Retrieval strategy to run, as in the agent's knowledge_base tool: semantic or keyword search for a query, cat to read one document in full, or ls to list the entries of a folder. Any strategy runs, whether or not the agent has it enabled.",
          }),
          query: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Query to search the knowledge base for. Required for the semantic and keyword strategies.',
              jsonSchemaExamples: ['How do I reset my password?'],
            }),
          ),
          documents: Schema.optionalKey(
            Schema.Union([
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              ).check(Schema.isMaxLength(100)),
              Schema.Null,
            ]).annotate({
              description:
                'IDs or names of knowledge base documents or folders. Semantic and keyword search only search these entries; cat reads the single document given; ls lists the single folder given, or the top level of the knowledge base when omitted.',
              jsonSchemaExamples: [['Account FAQ']],
            }),
          ),
          use_agent_defaults: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "When true (the default), retrieval uses the agent's own RAG settings, reproducing exactly what the agent would retrieve. Set to false to retrieve with neutral default RAG settings instead (the agent's embedding model is always kept, since it determines which vector index exists). Useful for auditing the knowledge base independently of how a particular agent is tuned.",
          }),
          max_documents_length: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThan(0),
                Schema.isLessThanOrEqualTo(50000),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional maximum total character length of document chunks returned. Overrides the selected RAG settings for this query only.',
            }),
          ),
          max_retrieved_rag_chunks_count: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThan(0),
                Schema.isLessThanOrEqualTo(20),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Optional maximum number of document chunks retrieved. Overrides the selected RAG settings for this query only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentKnowledgeBaseRagQueryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdDependentAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          dependent_type: KnowledgeBaseDependentTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ).annotate({ description: 'Type of dependent agents to return.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetKnowledgeBaseDependentAgentsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDependentAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dependent_type: KnowledgeBaseDependentTypeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ).annotate({ description: 'Type of dependent agents to return.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
          document_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique())
            .annotate({
              description: 'The ids of documents or folders from the knowledge base.',
              jsonSchemaExamples: [['21m00Tcm4TlvDq8ikWAM', '31m00Tcm4TlvDq8ikWBM']],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetKnowledgeBaseDependentAgentsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KnowledgeBaseSourceFileUrlResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          chunk_id: Schema.String.annotate({
            description: 'The id of a document RAG chunk from the knowledge base.',
            jsonSchemaExamples: [1],
          }),
          embedding_model: Schema.optionalKey(
            Schema.Union([EmbeddingModelEnumSchema, Schema.Null]).annotate({
              description: 'The embedding model used to retrieve the chunk.',
              jsonSchemaExamples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KnowledgeBaseDocumentChunkResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentation_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          embedding_model: EmbeddingModelEnumSchema.annotate({
            description: 'The embedding model used to retrieve the chunk.',
            jsonSchemaExamples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
          }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KnowledgeBaseDocumentChunksResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document_id: Schema.String.annotate({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          move_to: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The folder to move the entities to. If not set, the entities will be moved to the root folder.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseBulkMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseBulkDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema,
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Union([
            (() => {
              const M0 = KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema
              const M1 = Schema.Struct({ status: Schema.Literal('success') })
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
              const M0 = BatchFailureResponseModelSchema
              const M1 = Schema.Struct({ status: Schema.Literal('failure') })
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({ description: 'ID of the agent' }),
          page_size: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
              Schema.Null,
            ]).annotate({ description: 'Number of top-level topic groups to return.' }),
          ),
          sort_by: TopicSortBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('conversations')),
          ).annotate({
            description:
              'Column to rank topics by. Use conversations for volume, sentiment with sort_direction=asc for the most negative topics, and frustration with sort_direction=desc for the most frustrated ones. Topics with no score are always ranked last.',
          }),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({ description: 'Direction to sort topics.' }),
          from_unix_secs: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run.',
            }),
          ),
          to_unix_secs: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'End of the window to view topics for.',
            }),
          ),
          include_evaluation_criteria: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              "Include the per-criteria evaluation breakdown on each topic's metrics. Pass false to drop it: it dominates the payload and the weighted success_rate is returned either way.",
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAgentTopicsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'If specified, the endpoint returns only tools whose names start with this string.',
            }),
          ),
          page_size: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          ),
          show_only_owned_documents: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
            jsonSchemaDeprecated: true,
          }),
          created_by_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
            }),
          ),
          types: Schema.optionalKey(
            Schema.Union([Schema.Array(ToolTypeFilterSchema), Schema.Null]).annotate({
              description: 'If present, the endpoint will return only tools of the given types.',
            }),
          ),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({ description: 'The direction to sort the results' }),
          sort_by: Schema.optionalKey(
            Schema.Union([ToolSortBySchema, Schema.Null]).annotate({
              description: 'The field to sort the results by',
            }),
          ),
          used_by_agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.",
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ToolsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        ToolRequestModelSchema.annotate({
          description: 'A tool that an agent can provide to LLM.',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ToolResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tool_id: Schema.String.annotate({ description: 'ID of the requested tool.' }),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('production')),
          ).annotate({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ToolResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiToolsToolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tool_id: Schema.String.annotate({ description: 'ID of the requested tool.' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If set to true, the tool will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiToolsToolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tool_id: Schema.String.annotate({ description: 'ID of the requested tool.' }),
          tool_config: Schema.Union([
            (() => {
              const M0 = WebhookToolConfigInputSchema
              const M1 = Schema.Struct({ type: Schema.Literal('webhook') })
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
              const M0 = ClientToolConfigInputSchema
              const M1 = Schema.Struct({ type: Schema.Literal('client') })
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
              const M0 = SystemToolConfigInputSchema
              const M1 = Schema.Struct({ type: Schema.Literal('system') })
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
              const M0 = MCPToolConfigInputSchema
              const M1 = Schema.Struct({ type: Schema.Literal('mcp') })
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
          ]).annotate({ description: 'Configuration for the tool' }),
          response_mocks: Schema.optionalKey(
            Schema.Union([Schema.Array(ToolResponseMockConfigInputSchema), Schema.Null]).annotate({
              description:
                'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ToolResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolIdDependentAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tool_id: Schema.String.annotate({ description: 'ID of the requested tool.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetToolDependentAgentsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolIdExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tool_id: Schema.String.annotate({ description: 'ID of the requested tool.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          is_error: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Filter by error status. If not provided, returns all executions.',
            }),
          ),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by agent ID.',
            }),
          ),
          branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by agent branch ID.',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description: 'Filter executions from this Unix timestamp (inclusive).',
            }),
          ),
          end_time: Schema.optionalKey(
            Schema.Union([Schema.Number, Schema.Null]).annotate({
              description: 'Filter executions until this Unix timestamp (inclusive).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetToolExecutionsPageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.',
            }),
          ),
          page_size: Schema.Union([
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
            Schema.Null,
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          kind: Schema.optionalKey(
            Schema.Union([AnalysisItemKindSchema, Schema.Null]).annotate({
              description: 'If specified, only analysis items of this kind are returned.',
            }),
          ),
          analysis_item_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
              Schema.Null,
            ]).annotate({
              description: 'If specified, only analysis items with these IDs are returned.',
            }),
          ),
          created_by_user_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Filter by creator user ID. Use '@me' to refer to the authenticated user.",
            }),
          ),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({ description: 'The direction to sort the results' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisItemsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAnalysisItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          UserEvaluationAnalysisItemSchema,
          UserDataCollectionAnalysisItemInputSchema,
        ]).annotate({
          description: 'Definition of the analysis item (evaluation or data collection).',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisItemResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAnalysisItemsAnalysisItemIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analysis_item_id: Schema.String.annotate({
            description: 'ID of the requested analysis item.',
          }),
          source: AnalysisItemSourceSchema,
          attach: Schema.optionalKey(Schema.Array(AnalysisItemAttachmentDestinationSchema)),
          detach: Schema.optionalKey(Schema.Array(AnalysisItemAttachmentDestinationSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAnalysisItemAttachmentsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analysis_item_id: Schema.String.annotate({
            description: 'ID of the requested analysis item.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisItemResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analysis_item_id: Schema.String.annotate({
            description: 'ID of the requested analysis item.',
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If set to true, the analysis item will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analysis_item_id: Schema.String.annotate({
            description: 'ID of the requested analysis item.',
          }),
          body: Schema.Union([
            UserEvaluationAnalysisItemSchema,
            UserDataCollectionAnalysisItemInputSchema,
          ]).annotate({
            description: 'Definition of the analysis item (evaluation or data collection).',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisItemResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analysis_item_id: Schema.String.annotate({
            description: 'ID of the requested analysis item.',
          }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisItemVersionsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAnalysisItemsAnalysisItemIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analysis_item_id: Schema.String.annotate({
            description: 'ID of the requested analysis item.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalysisItemResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analysis_item_id: Schema.String.annotate({
            description: 'ID of the requested analysis item.',
          }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAnalysisItemDependentAgentsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSettings: t.procedure
    .output(Schema.toStandardSchemaV1(GetConvAISettingsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PatchConvAISettingsRequestSchema.annotate({ description: 'Convai settings to update' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConvAISettingsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSettingsDashboard: t.procedure
    .output(Schema.toStandardSchemaV1(GetConvAIDashboardSettingsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiSettingsDashboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PatchConvAIDashboardSettingsRequestSchema.annotate({
          description: 'Convai dashboard settings to update',
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConvAIDashboardSettingsResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets.',
            }),
          ),
          dependency_limit: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100.',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'If specified, returns only secrets whose names start with this string.',
            }),
          ),
          include_dependencies: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether to return the resources that use each secret. If false, used_by is empty and the list returns much faster for workspaces with many secrets.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkspaceSecretsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PostWorkspaceSecretRequestSchema.annotate({ description: 'Secret to create' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostWorkspaceSecretResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecretsSecretId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ secret_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConvAIWorkspaceStoredSecretConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiSecretsSecretId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ secret_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiSecretsSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret_id: Schema.String,
          type: Schema.Literal('update'),
          name: Schema.String,
          value: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PostWorkspaceSecretResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecretsSecretIdDependenciesResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secret_id: Schema.String,
          resource_type: SecretDependencyResourceTypeSchema,
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'How many dependency items to return per page.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSecretDependenciesResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema),
    )
    .output(Schema.toStandardSchemaV1(BatchCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          last_doc: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter batch calls to a single agent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceBatchCallsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BatchCallDetailedResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiBatchCallingBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingBatchIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BatchCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingBatchIdRetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BatchCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingBatchIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
              Schema.Null,
            ]).annotate({
              description:
                'Only export the first N recipients; used to preview the columns. Omit to export every recipient.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiSipTrunkOutboundCall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(SIPTrunkOutboundCallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServers: t.procedure
    .output(Schema.toStandardSchemaV1(MCPServersResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        MCPServerRequestModelSchema.annotate({ description: 'Configuration for an MCP Server.' }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          approval_policy: Schema.optionalKey(
            Schema.Union([MCPApprovalPolicySchema, Schema.Null]).annotate({
              description: 'The approval mode to set for the MCP server',
            }),
          ),
          force_pre_tool_speech: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
              jsonSchemaDeprecated: true,
            }),
          ),
          pre_tool_speech: Schema.optionalKey(
            Schema.Union([PreToolSpeechModeSchema, Schema.Null]).annotate({
              description: "If set, overrides the server's pre_tool_speech setting for this tool.",
            }),
          ),
          disable_interruptions: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
              jsonSchemaDeprecated: true,
            }),
          ),
          interruption_mode: Schema.optionalKey(
            Schema.Union([ToolInterruptionModeSchema, Schema.Null]).annotate({
              description:
                "If set, overrides the server's interruption_mode setting for this tool.",
            }),
          ),
          tool_call_sound: Schema.optionalKey(
            Schema.Union([ToolCallSoundTypeSchema, Schema.Null]).annotate({
              description:
                'Predefined tool call sound type to play during tool execution for all tools from this MCP server',
            }),
          ),
          tool_call_sound_behavior: Schema.optionalKey(
            Schema.Union([ToolCallSoundBehaviorSchema, Schema.Null]).annotate({
              description:
                'Determines when the tool call sound should play for all tools from this MCP server',
            }),
          ),
          execution_mode: Schema.optionalKey(
            Schema.Union([ToolExecutionModeSchema, Schema.Null]).annotate({
              description: "If set, overrides the server's execution_mode setting for this tool",
            }),
          ),
          response_timeout_secs: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(300),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The maximum time in seconds to wait for each MCP tool call to complete.',
            }),
          ),
          request_headers: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.String,
                  ConvAISecretLocatorSchema,
                  ConvAIDynamicVariableSchema,
                  ConvAIEnvVarLocatorSchema,
                ]),
              ),
              Schema.Null,
            ]).annotate({ description: 'The headers to include in requests to the MCP server' }),
          ),
          request_meta: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.String,
                  Schema.Number.check(Schema.isInt()),
                  Schema.Number,
                  Schema.Boolean,
                  ConvAISecretLocatorSchema,
                  ConvAIDynamicVariableSchema,
                  ConvAIEnvVarLocatorSchema,
                ]),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Entries sent in the MCP `_meta` field of tools/call requests. Values may be JSON scalars, or references to a workspace secret, dynamic variable, or environment variable resolved per call.',
            }),
          ),
          disable_compression: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Whether to disable HTTP compression for this MCP server',
            }),
          ),
          secret_token: Schema.optionalKey(
            Schema.Union([ConvAISecretLocatorSchema, Schema.Null]).annotate({
              description: 'Optional secret token for authentication with this MCP server',
            }),
          ),
          auth_connection: Schema.optionalKey(
            Schema.Union([
              AuthConnectionLocatorSchema,
              EnvironmentAuthConnectionLocatorSchema,
              Schema.Null,
            ]).annotate({
              description:
                'Optional auth connection to use for authentication with this MCP server',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerIdTools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('production')),
          ).annotate({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListMCPToolsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerIdApprovalPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          approval_policy: MCPApprovalPolicySchema.annotate({
            description: 'The approval mode to set for the MCP server',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServersMcpServerIdToolApprovals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          tool_name: Schema.String.annotate({ description: 'The name of the MCP tool' }),
          tool_description: Schema.String.annotate({
            description: 'The description of the MCP tool',
          }),
          input_schema: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'The input schema of the MCP tool (the schema defined on the MCP server before ElevenLabs does any extra processing)',
            }),
          ),
          approval_policy: MCPToolApprovalPolicySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('requires_approval')),
          ).annotate({ description: 'The tool-level approval policy' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          tool_name: Schema.String.annotate({
            description: 'Name of the MCP tool to remove approval for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServersMcpServerIdToolConfigs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('production')),
          ).annotate({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          }),
          force_pre_tool_speech: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
              jsonSchemaDeprecated: true,
            }),
          ),
          pre_tool_speech: Schema.optionalKey(
            Schema.Union([PreToolSpeechModeSchema, Schema.Null]).annotate({
              description: "If set, overrides the server's pre_tool_speech setting for this tool.",
            }),
          ),
          disable_interruptions: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
              jsonSchemaDeprecated: true,
            }),
          ),
          interruption_mode: Schema.optionalKey(
            Schema.Union([ToolInterruptionModeSchema, Schema.Null]).annotate({
              description:
                "If set, overrides the server's interruption_mode setting for this tool.",
            }),
          ),
          tool_call_sound: Schema.optionalKey(
            Schema.Union([ToolCallSoundTypeSchema, Schema.Literal('off'), Schema.Null]).annotate({
              description:
                "Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).",
            }),
          ),
          tool_call_sound_behavior: Schema.optionalKey(
            Schema.Union([ToolCallSoundBehaviorSchema, Schema.Null]).annotate({
              description:
                "If set, overrides the server's tool_call_sound_behavior setting for this tool",
            }),
          ),
          execution_mode: Schema.optionalKey(
            Schema.Union([ToolExecutionModeSchema, Schema.Null]).annotate({
              description: "If set, overrides the server's execution_mode setting for this tool",
            }),
          ),
          response_timeout_secs: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(300),
              ),
              Schema.Null,
            ]).annotate({
              description: "If set, overrides the server's response timeout for this MCP tool.",
            }),
          ),
          assignments: Schema.optionalKey(
            Schema.Union([Schema.Array(DynamicVariableAssignmentSchema), Schema.Null]).annotate({
              description: 'Dynamic variable assignments for this MCP tool',
            }),
          ),
          input_overrides: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  (() => {
                    const M0 = ConstantSchemaOverrideSchema
                    const M1 = Schema.Struct({ source: Schema.Literal('constant') })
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
                    const M0 = DynamicVariableSchemaOverrideSchema
                    const M1 = Schema.Struct({ source: Schema.Literal('dynamic_variable') })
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
                    const M0 = LLMSchemaOverrideSchema
                    const M1 = Schema.Struct({ source: Schema.Literal('llm') })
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
                    const M0 = OmitSchemaOverrideSchema
                    const M1 = Schema.Struct({ source: Schema.Literal('omit') })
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
              ),
              Schema.Null,
            ]).annotate({ description: 'Mapping of json path to input override configuration' }),
          ),
          response_mocks: Schema.optionalKey(
            Schema.Union([Schema.Array(ToolResponseMockConfigInputSchema), Schema.Null]).annotate({
              description:
                'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
            }),
          ),
          tool_name: Schema.String.annotate({ description: 'The name of the MCP tool' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          tool_name: Schema.String.annotate({
            description: 'Name of the MCP tool to retrieve config overrides for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPToolConfigOverrideOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          tool_name: Schema.String.annotate({
            description: 'Name of the MCP tool to remove config overrides for.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mcp_server_id: Schema.String.annotate({ description: 'ID of the MCP Server.' }),
          tool_name: Schema.String.annotate({
            description: 'Name of the MCP tool to update config overrides for.',
          }),
          environment: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('production')),
          ).annotate({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          }),
          force_pre_tool_speech: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
              jsonSchemaDeprecated: true,
            }),
          ),
          pre_tool_speech: Schema.optionalKey(
            Schema.Union([PreToolSpeechModeSchema, Schema.Null]).annotate({
              description: "If set, overrides the server's pre_tool_speech setting for this tool.",
            }),
          ),
          disable_interruptions: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
              jsonSchemaDeprecated: true,
            }),
          ),
          interruption_mode: Schema.optionalKey(
            Schema.Union([ToolInterruptionModeSchema, Schema.Null]).annotate({
              description:
                "If set, overrides the server's interruption_mode setting for this tool.",
            }),
          ),
          tool_call_sound: Schema.optionalKey(
            Schema.Union([ToolCallSoundTypeSchema, Schema.Literal('off'), Schema.Null]).annotate({
              description:
                "Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).",
            }),
          ),
          tool_call_sound_behavior: Schema.optionalKey(
            Schema.Union([ToolCallSoundBehaviorSchema, Schema.Null]).annotate({
              description:
                "If set, overrides the server's tool_call_sound_behavior setting for this tool",
            }),
          ),
          execution_mode: Schema.optionalKey(
            Schema.Union([ToolExecutionModeSchema, Schema.Null]).annotate({
              description: "If set, overrides the server's execution_mode setting for this tool",
            }),
          ),
          response_timeout_secs: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(300),
              ),
              Schema.Null,
            ]).annotate({
              description: "If set, overrides the server's response timeout for this MCP tool.",
            }),
          ),
          assignments: Schema.optionalKey(
            Schema.Union([Schema.Array(DynamicVariableAssignmentSchema), Schema.Null]).annotate({
              description: 'Dynamic variable assignments for this MCP tool',
            }),
          ),
          input_overrides: Schema.optionalKey(
            Schema.Union([
              Schema.Record(
                Schema.String,
                Schema.Union([
                  (() => {
                    const M0 = ConstantSchemaOverrideSchema
                    const M1 = Schema.Struct({ source: Schema.Literal('constant') })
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
                    const M0 = DynamicVariableSchemaOverrideSchema
                    const M1 = Schema.Struct({ source: Schema.Literal('dynamic_variable') })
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
                    const M0 = LLMSchemaOverrideSchema
                    const M1 = Schema.Struct({ source: Schema.Literal('llm') })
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
                    const M0 = OmitSchemaOverrideSchema
                    const M1 = Schema.Struct({ source: Schema.Literal('omit') })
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
              ),
              Schema.Null,
            ]).annotate({ description: 'Mapping of json path to input override configuration' }),
          ),
          response_mocks: Schema.optionalKey(
            Schema.Union([Schema.Array(ToolResponseMockConfigInputSchema), Schema.Null]).annotate({
              description:
                'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MCPServerResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetWhatsAppAccountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ phone_number_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_number_id: Schema.String,
          assigned_agent_id: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          enable_messaging: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
          enable_audio_message_response: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]),
          ),
          enable_typing_indicator: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiWhatsappAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by assigned agent ID',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWhatsAppAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          include_archived: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether archived branches should be included' }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThan(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many results at most should be returned' }),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000000),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Page number, starting at 1. Each page holds up to `limit` branches, and `meta.total` in the response is the number of branches across all pages.',
            }),
          include_commit_status: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to compute how far each branch has diverged from its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (commits_ahead/commits_behind). This walks the version DAG of every branch, so it is slow on agents with long histories and is off by default, leaving those fields null.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseAgentBranchSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          parent_version_id: Schema.String.annotate({
            description: 'ID of the version to branch from',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({ description: 'Name of the branch. It is unique within the agent.' }),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({ description: 'Description for the branch' }),
          conversation_config: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description: 'Changes to apply to conversation config',
            }),
          ),
          platform_settings: Schema.optionalKey(
            Schema.Union([Schema.Unknown, Schema.Null]).annotate({
              description: 'Changes to apply to platform settings',
            }),
          ),
          workflow: Schema.optionalKey(
            Schema.Union([AgentWorkflowRequestModelSchema, Schema.Null]).annotate({
              description: 'Updated workflow definition',
            }),
          ),
          include_draft: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "When true, the new branch uses the caller's draft procedure set instead of the branch tip. Requires parent_version_id to be the branch tip.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAgentBranchResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Unique identifier for the branch.',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBranchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Unique identifier for the branch.',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'New name for the branch. Must be unique within the agent.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'New description for the branch. Pass an empty string to clear it.',
            }),
          ),
          is_archived: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Whether the branch should be archived',
            }),
          ),
          protection_status: Schema.optionalKey(
            Schema.Union([BranchProtectionStatusSchema, Schema.Null]).annotate({
              description: 'The protection level for the branch',
            }),
          ),
          auto_rebase: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                'When true, rebase this branch automatically after each new version of the branch it is kept in sync with (`sync_branch_id`, main by default). Cannot be enabled on the main branch, or while this branch is more protected than a non-main branch it is kept in sync with.',
            }),
          ),
          sync_branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "ID of the branch to keep this branch in sync with: while `auto_rebase` is on, its new versions are pulled in automatically and commit counts compare against it. Pass the main branch's ID to sync with main again. Must be the main branch or the active branch this branch was created from (`parent_branch_id`). At most 10 branches can be kept in sync with one another in a row. Cannot be set on the main branch.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBranchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          version_id: Schema.String.annotate({
            description: 'Unique identifier for the version.',
            jsonSchemaExamples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentVersionMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          source_branch_id: Schema.String.annotate({
            description: 'Unique identifier for the source branch to merge from.',
            jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          target_branch_id: Schema.String.annotate({
            description: 'The ID of the target branch to merge into.',
            jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              "When true, the preview keeps the source branch's value for every conflict, as a merge with `force` does. Without it, a merge with conflicts needs `conflict_resolutions`.",
          }),
          include_procedure_generated_workflow_elements: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MergePreviewResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          source_branch_id: Schema.String.annotate({
            description: 'Unique identifier for the source branch to merge from.',
            jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          target_branch_id: Schema.String.annotate({
            description: 'The ID of the target branch to merge into.',
            jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          archive_source_branch: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to archive the source branch after merging' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              "Keep the source branch's value for every conflict instead of sending `conflict_resolutions`",
          }),
          conflict_resolutions: Schema.optionalKey(
            Schema.Union([Schema.Array(ConflictResolutionSchema), Schema.Null]).annotate({
              description:
                "Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead.",
              jsonSchemaExamples: [
                [{ choice: 'source', conflict_id: 'conversation_config:agent.first_message' }],
              ],
            }),
          ),
          source_tip_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Source branch tip version the conflicts were resolved against (`source_tip_version_id` of the preview). The request fails with 409 if the branch moved since.',
              jsonSchemaExamples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
            }),
          ),
          target_tip_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Target branch tip version the conflicts were resolved against (`target_tip_version_id` of the preview). The request fails with 409 if the branch moved since.',
              jsonSchemaExamples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Unique identifier for the source branch to merge from.',
            jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          source_branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
              jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
            }),
          ),
          include_procedure_generated_workflow_elements: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MergePreviewResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdRebase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Unique identifier for the source branch to merge from.',
            jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          source_branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
              jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
            }),
          ),
          conflict_resolutions: Schema.optionalKey(
            Schema.Union([Schema.Array(ConflictResolutionSchema), Schema.Null]).annotate({
              description:
                "Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead.",
              jsonSchemaExamples: [
                [{ choice: 'source', conflict_id: 'conversation_config:agent.first_message' }],
              ],
            }),
          ),
          branch_tip_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Tip version of the branch being rebased (`source_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since.',
              jsonSchemaExamples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
            }),
          ),
          source_tip_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Tip version of the branch the changes are pulled from (`source_branch_id`, the main branch by default; `target_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since.',
              jsonSchemaExamples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'Page number, starting at 1' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'How many results at most should be returned' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListResponseAgentDeploymentHistoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          deployment_request: AgentDeploymentRequestSchema.annotate({
            description: 'Request to create a new deployment',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentDeploymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDrafts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'The ID of the agent branch to use',
            jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          conversation_config: Schema.Unknown.annotate({
            description: 'Conversation config for the draft',
          }),
          platform_settings: Schema.Unknown.annotate({
            description: 'Platform settings for the draft',
          }),
          workflow: AgentWorkflowRequestModelSchema.annotate({
            description: 'Workflow for the draft',
          }),
          name: Schema.String.annotate({ description: 'Name for the draft' }),
          tags: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Tags to help classify and filter the agent',
              jsonSchemaExamples: [['Customer Support', 'Technical Help', 'Eleven']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdDrafts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'The ID of the agent branch to use',
            jsonSchemaExamples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdMergeProposals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          status: Schema.optionalKey(
            Schema.Union([MergeProposalStatusSchema, Schema.Null]).annotate({
              description: 'Only return proposals with this status.',
            }),
          ),
          source_branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only return proposals with this source branch.',
            }),
          ),
          target_branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only return proposals with this target branch.',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Case-insensitive substring match over title and description.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many results at most should be returned' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResultAgentMergeProposalResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          source_branch_id: Schema.String.annotate({
            description: 'Branch whose changes should be merged.',
          }),
          target_branch_id: Schema.String.annotate({
            description: 'Branch that should receive the changes.',
          }),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 140, {
              expected: 'a string of at most 140 characters',
            }),
          ).annotate({ description: 'Short title for the merge_proposal.' }),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({ description: 'Optional longer description for reviewers.' }),
          requested_reviewer_user_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(100)),
              Schema.Null,
            ]).annotate({ description: 'User IDs to request a review from.' }),
          ),
          triage_ticket_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Issue of this agent that the merge_proposal resolves. Merging it resolves the issue if still open.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateAgentMergeProposalResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          merge_proposal_id: Schema.String.annotate({
            description: 'Unique identifier for the merge_proposal.',
            jsonSchemaExamples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentMergeProposalResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          merge_proposal_id: Schema.String.annotate({
            description: 'Unique identifier for the merge_proposal.',
            jsonSchemaExamples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          title: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 140, {
                  expected: 'a string of at most 140 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'New title for the merge_proposal.' }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4096, {
                  expected: 'a string of at most 4096 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'New description for the merge_proposal.' }),
          ),
          requested_reviewer_user_ids: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(100)),
              Schema.Null,
            ]).annotate({ description: 'Replacement list of user IDs to request a review from.' }),
          ),
          close: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'When true, close the merge_proposal without merging.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentMergeProposalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          merge_proposal_id: Schema.String.annotate({
            description: 'Unique identifier for the merge_proposal.',
            jsonSchemaExamples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          state: MergeProposalReviewStateSchema.annotate({ description: 'The review verdict.' }),
          comment: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({ description: 'Optional comment to leave with the review.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentMergeProposalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          merge_proposal_id: Schema.String.annotate({
            description: 'Unique identifier for the merge_proposal.',
            jsonSchemaExamples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          body: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({ description: 'The comment text. Markdown is supported.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentMergeProposalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent. This is returned on agent creation.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          merge_proposal_id: Schema.String.annotate({
            description: 'Unique identifier for the merge_proposal.',
            jsonSchemaExamples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
          archive_source_branch: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to archive the source branch after merging.' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: "Keep the source branch's value for every conflict.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentMergeProposalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsConfig: t.procedure
    .output(Schema.toStandardSchemaV1(WorkspaceConfigResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiOutboundCampaignsConfig: t.procedure
    .input(Schema.toStandardSchemaV1(ReplaceWorkspaceConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many items to return at most.' }),
          status: Schema.optionalKey(
            Schema.Union([Schema.Array(CampaignStatusSchema), Schema.Null]).annotate({
              description: 'Only campaigns in one of these statuses.',
            }),
          ),
          agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only campaigns run by this agent.',
            }),
          ),
          channel: Schema.optionalKey(
            Schema.Union([OutboundChannelSchema, Schema.Null]).annotate({
              description: 'Only campaigns on this channel.',
            }),
          ),
          mode: Schema.optionalKey(
            Schema.Union([Schema.Literals(['voice', 'message']), Schema.Null]).annotate({
              description: 'Only voice or only message campaigns.',
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Only campaigns whose name contains this text, or whose ID is exactly this text.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignPageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsPauseAll: t.procedure
    .output(Schema.toStandardSchemaV1(PauseAllCampaignsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsStopAll: t.procedure
    .output(Schema.toStandardSchemaV1(StopAllCampaignsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsSubmit: t.procedure
    .input(Schema.toStandardSchemaV1(SubmitCampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(SubmitCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String,
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many items to return at most.' }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Only leads whose ID, user ID or phone number contains this text.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([Schema.Literals(['in_progress', 'finished']), Schema.Null]).annotate({
              description:
                "`in_progress` for leads still being called, `finished` for leads that won't be called again.",
            }),
          ),
          disposition: Schema.optionalKey(
            Schema.Union([Schema.Array(TerminalDispositionSchema), Schema.Null]).annotate({
              description: 'Only leads that finished in one of these ways.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignLeadsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String,
          recipients: Schema.Array(SubmitCampaignRecipientSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10000))
            .annotate({
              description:
                'Who to add. A recipient whose `id` the campaign already has is skipped, so retrying a request with ids is safe. Recipients without an `id` are always added.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddLeadsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CampaignProgressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdCalls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String,
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many items to return at most.' }),
          lead_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Only this lead's calls.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.Union([CallStatusSchema, Schema.Null]).annotate({
              description: 'Only calls in this status.',
            }),
          ),
          call_result: Schema.optionalKey(
            Schema.Union([Schema.Array(CallResultSchema), Schema.Null]).annotate({
              description: 'Only calls that ended in one of these results.',
            }),
          ),
          stage: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['queued', 'sent', 'delivered', 'read', 'replied', 'failed']),
              Schema.Null,
            ]).annotate({
              description: 'Only messages at this delivery stage. Message campaigns only.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignCallsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequests: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CampaignFollowUpRequestsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.String,
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
              Schema.Null,
            ]).annotate({
              description:
                'Only export the first N calls; used to preview the columns. Omit to export every call.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.String, lead_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeadDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.String, lead_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuppressLeadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdPause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsAttention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: "Only this campaign's items.",
            }),
          ),
          include_resolved: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Include items that are already resolved.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'How many items to return at most.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttentionPageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdRetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ attention_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AttentionViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdResolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attention_id: Schema.String,
          resolution: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({ description: 'How the item was handled.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttentionViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechEngine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30.',
            }),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Search term to filter Speech Engines by name',
            }),
          ),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({ description: 'The direction to sort the results' }),
          sort_by: Schema.optionalKey(
            Schema.Union([AgentSortBySchema, Schema.Null]).annotate({
              description: 'The field to sort the results by',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSpeechEnginesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechEngine: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSpeechEngineRequestSchema))
    .output(Schema.toStandardSchemaV1(SpeechEngineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speech_engine_id: Schema.String.annotate({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            jsonSchemaExamples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeechEngineResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speech_engine_id: Schema.String.annotate({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            jsonSchemaExamples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speech_engine_id: Schema.String.annotate({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            jsonSchemaExamples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          name: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          speech_engine: Schema.optionalKey(Schema.Union([SpeechEngineConfigSchema, Schema.Null])),
          asr: Schema.optionalKey(Schema.Union([ASRConversationalConfigSchema, Schema.Null])),
          tts: Schema.optionalKey(Schema.Union([TTSConversationalConfigInputSchema, Schema.Null])),
          turn: Schema.optionalKey(Schema.Union([BaseTurnConfigSchema, Schema.Null])),
          vad: Schema.optionalKey(Schema.Union([VADConfigSchema, Schema.Null])),
          conversation: Schema.optionalKey(
            Schema.Union([ConversationConfigInputSchema, Schema.Null]),
          ),
          privacy: Schema.optionalKey(Schema.Union([PrivacyConfigInputSchema, Schema.Null])),
          call_limits: Schema.optionalKey(Schema.Union([AgentCallLimitsSchema, Schema.Null])),
          auth: Schema.optionalKey(
            Schema.Union([SpeechEngineAuthConfigSchema, Schema.Null]).annotate({
              description: 'Who may start a conversation with this speech engine',
            }),
          ),
          language: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          cascade_timeout_seconds: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(15)),
              Schema.Null,
            ]).annotate({
              description:
                'Time in seconds to wait for the upstream speech engine endpoint to respond before the attempt is abandoned and retried. Must be between 2 and 15 seconds.',
            }),
          ),
          tags: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          overrides: Schema.optionalKey(
            Schema.Union([SpeechEngineConversationInitiationClientDataConfigSchema, Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeechEngineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechEngineSpeechEngineIdDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          speech_engine_id: Schema.String.annotate({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            jsonSchemaExamples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          body: Schema.Union([DuplicateSpeechEngineRequestSchema, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeechEngineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({ description: 'The Conversation ID' }),
          input: Schema.Array(
            Schema.Union([
              (() => {
                const M0 = UserMessageInputItemSchema
                const M1 = Schema.Struct({ type: Schema.Literal('user_message') })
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
                const M0 = ClientToolResultItemSchema
                const M1 = Schema.Struct({ type: Schema.Literal('client_tool_result') })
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
                const M0 = ContextualUpdateInputItemSchema
                const M1 = Schema.Struct({ type: Schema.Literal('contextual_update') })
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
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.',
            }),
          background: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, return a 202 handle after the turn is admitted instead of waiting for generation to finish.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationTurnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdMessagesStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({ description: 'The Conversation ID' }),
          input: Schema.Array(
            Schema.Union([
              (() => {
                const M0 = UserMessageInputItemSchema
                const M1 = Schema.Struct({ type: Schema.Literal('user_message') })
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
                const M0 = ClientToolResultItemSchema
                const M1 = Schema.Struct({ type: Schema.Literal('client_tool_result') })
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
                const M0 = ContextualUpdateInputItemSchema
                const M1 = Schema.Struct({ type: Schema.Literal('contextual_update') })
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
          )
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamEnvelopeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdTurnsTurnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({ description: 'The Conversation ID' }),
          turn_id: Schema.String.check(
            Schema.isPattern(/^[1-9][0-9]*$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ description: 'The Turn ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationTurnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({ description: 'The Conversation ID' }),
          body: Schema.Union([StopConversationTurnRequestSchema, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationTurnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdTurnsTurnIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({ description: 'The Conversation ID' }),
          turn_id: Schema.String.check(
            Schema.isPattern(/^[1-9][0-9]*$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({ description: 'The Turn ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StreamEnvelopeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          agent_version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The agent version ID to retrieve the procedure for.',
              jsonSchemaExamples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProceduresResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          body: Schema.Union([CreateProcedureRequestModelSchema, Schema.Null]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateProcedureResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompileProceduresResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          procedure_id: Schema.String.annotate({
            description: 'The procedure ID',
            jsonSchemaExamples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'The version ID to retrieve. If omitted, returns the version at branch HEAD.',
              jsonSchemaExamples: ['agtprcv_7rbqxer9o12cyxi55ckw6sgz1dl4'],
            }),
          ),
          agent_version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The agent version ID to retrieve the procedure for.',
              jsonSchemaExamples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcedureAtVersionResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          procedure_id: Schema.String.annotate({
            description: 'The procedure ID',
            jsonSchemaExamples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          procedure_id: Schema.String.annotate({
            description: 'The procedure ID',
            jsonSchemaExamples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcedureDraftResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          procedure_id: Schema.String.annotate({
            description: 'The procedure ID',
            jsonSchemaExamples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          procedure_id: Schema.String.annotate({
            description: 'The procedure ID',
            jsonSchemaExamples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({ description: 'Procedure name' }),
          content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50000, {
              expected: 'a string of at most 50000 characters',
            }),
          ).annotate({ description: 'Procedure content' }),
          type: ProcedureTypeSchema.annotate({ description: 'Procedure type' }),
          trigger: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'When the agent should use this procedure. Empty string means this is a sub-procedure that should only start when another procedure references it. Omit this field (or send null) to keep the stored trigger, which is empty on create. Send `""` to clear it. `description` is accepted as an alias.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcedureDraftResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'Agent ID to get the procedure draft from',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          branch_id: Schema.String.annotate({
            description: 'Branch ID to get the procedure draft from',
            jsonSchemaExamples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
          procedure_id: Schema.String.annotate({
            description: 'The procedure ID',
            jsonSchemaExamples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
          visibility: Schema.Union([ProcedureVisibilityInputSchema, Schema.Null]).annotate({
            description:
              'The condition that controls if the procedure is visible to the agent in its procedure menu. Null clears it, so the procedure is always visible.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProcedureDraftResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdAnalysisRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({ description: 'ID of the conversation' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConversationResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdAnalysisEvaluationsRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({ description: 'ID of the conversation' }),
          evaluation_id: Schema.String.annotate({
            description: 'ID of the single evaluation criterion to rerun.',
          }),
          scope: AnalysisScopeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('conversation')),
          ),
          evaluated_agent_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'ID of the agent whose evaluation result to rerun, for conversations that transferred between agents. If omitted, a conversation-scoped evaluation reruns for the agent that started the conversation.',
            }),
          ),
          evaluated_branch_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Branch of `evaluated_agent_id` whose evaluation result to rerun, for conversations that visited the agent on more than one branch. If omitted, the result reruns for every branch of that agent.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetConversationResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdUserMemoryErase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          user_id: Schema.String.annotate({
            description:
              'ID of the end user whose memory the agent is to erase. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity.',
          }),
          opt_out: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description:
                "True turns the agent's memory off for this user in future conversations, false turns it back on. Left out, the user's current setting is kept.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EraseUserMemoryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          fact_id: Schema.String.annotate({
            description: 'ID of the fact, as listed by Export User Memory.',
            jsonSchemaExamples: ['umfa_01k6m3w9xq4f2c8t7n5b0r1d2e'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          entity_id: Schema.String.annotate({
            description: 'ID of the entity, as listed by Export User Memory.',
            jsonSchemaExamples: ['umen_01k6m3w9xq4f2c8t7n5b0r1d2e'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdUserMemoryExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description: 'The id of an agent.',
            jsonSchemaExamples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
          user_id: Schema.String.annotate({
            description:
              'ID of the end user whose memory the agent is to export. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExportUserMemoryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiUsersFindByIdentity: t.procedure
    .input(Schema.toStandardSchemaV1(FindAgentsUserByIdentityRequestModelSchema))
    .output(Schema.toStandardSchemaV1(FindAgentsUserByIdentityResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironmentVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Pagination cursor from previous response',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Number of items to return (1-100)' }),
          label: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by exact label match',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['string', 'secret', 'auth_connection']),
              Schema.Null,
            ]).annotate({ description: 'Filter by variable type' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentVariablesListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiEnvironmentVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = CreateStringEnvironmentVariableRequestSchema
            const M1 = Schema.Struct({ type: Schema.Literal('string') })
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
            const M0 = CreateSecretEnvironmentVariableRequestSchema
            const M1 = Schema.Struct({ type: Schema.Literal('secret') })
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
            const M0 = CreateAuthConnectionEnvironmentVariableRequestSchema
            const M1 = Schema.Struct({ type: Schema.Literal('auth_connection') })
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
    .output(Schema.toStandardSchemaV1(EnvironmentVariableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ env_var_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EnvironmentVariableResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ env_var_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          env_var_id: Schema.String,
          values: Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              EnvironmentVariableSecretValueRequestSchema,
              EnvironmentVariableAuthConnectionValueRequestSchema,
              Schema.Null,
            ]),
          ).annotate({
            description:
              "Values to replace. Set to null to remove the value for an environment (except 'production').",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentVariableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironments: t.procedure
    .output(Schema.toStandardSchemaV1(EnvironmentsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiEnvironments: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEnvironmentRequestSchema))
    .output(Schema.toStandardSchemaV1(EnvironmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiEnvironmentsEnvironment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.String.annotate({
            description: "Name of the environment to delete, e.g. 'staging'.",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportRequesters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Only return requesters with these IDs.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Number of requesters to return.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResultTicketRequesterResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportRequestersSyncSlack: t.procedure
    .input(Schema.toStandardSchemaV1(SyncSlackRequestersRequestSchema))
    .output(Schema.toStandardSchemaV1(SyncSlackRequestersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Only return ticket tags with these IDs.',
            }),
          ),
          include_archived: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to include archived ticket tags.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Number of ticket tags to return.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResultTicketTagResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTags: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTicketTagRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketTagResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tag_id: Schema.String,
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          archived: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketTagResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportSlaPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_archived: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to include archived SLA policies.' }),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({ description: 'Number of ticket SLA policies to return.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResultTicketSLAPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportSlaPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTicketSLAPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketSLAPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportSlaPoliciesPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ policy_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TicketSLAPolicyResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportSlaPoliciesPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy_id: Schema.String,
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          targets: Schema.optionalKey(
            Schema.Union([
              Schema.Array(TicketSLAPolicyTargetInputSchema).check(Schema.isMinLength(1)),
              Schema.Null,
            ]),
          ),
          archived: Schema.optionalKey(Schema.Union([Schema.Boolean, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSLAPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTickets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
          search: Schema.optionalKey(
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
          status: Schema.optionalKey(Schema.Union([Schema.Array(TicketStatusSchema), Schema.Null])),
          priority: Schema.optionalKey(
            Schema.Union([Schema.Array(TicketPrioritySchema), Schema.Null]),
          ),
          sla_status: Schema.optionalKey(
            Schema.Union([Schema.Array(TicketSLAStatusSchema), Schema.Null]),
          ),
          deadline_status: Schema.optionalKey(
            Schema.Union([Schema.Array(TicketDeadlineStatusSchema), Schema.Null]),
          ),
          requester_user_id: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]),
          ),
          assignee_id: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          tag_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description: 'Only return tickets with any of these tag IDs.',
            }),
          ),
          unassigned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_by: TicketSortBySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('updated_at')),
          ).annotate({ description: 'The field to sort the results by' }),
          sort_direction: SortDirectionSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ).annotate({ description: 'The direction to sort the results' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResultTicketListItemResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTickets: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTicketRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTicketsTicketIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          author: Schema.Union([
            (() => {
              const M0 = TicketRequesterAuthorRequestSchema
              const M1 = Schema.Struct({ type: Schema.Literal('requester') })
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
              const M0 = TicketHumanAgentAuthorRequestSchema
              const M1 = Schema.Struct({ type: Schema.Literal('human_agent') })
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
          body: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          visibility: TicketEventVisibilitySchema,
          status: Schema.optionalKey(Schema.Union([TicketStatusSchema, Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTicketMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTicketsTicketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTicketResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SupportTicketsTicketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportTicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          subject: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          status: Schema.optionalKey(Schema.Union([TicketStatusSchema, Schema.Null])),
          priority: Schema.optionalKey(Schema.Union([TicketPrioritySchema, Schema.Null])),
          deadline_at_unix_secs: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]),
          ),
          tag_ids: Schema.optionalKey(Schema.Union([Schema.Array(Schema.String), Schema.Null])),
          assignee: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                (() => {
                  const M0 = TicketAIAgentAssigneeRequestSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('ai_agent') })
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
                  const M0 = TicketHumanAgentAssigneeRequestSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('human_agent') })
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
              Schema.Null,
            ]),
          ),
          secondary_assignee: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                (() => {
                  const M0 = TicketAIAgentAssigneeRequestSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('ai_agent') })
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
                  const M0 = TicketHumanAgentAssigneeRequestSchema
                  const M1 = Schema.Struct({ type: Schema.Literal('human_agent') })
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
              Schema.Null,
            ]),
          ),
          subscribers: Schema.optionalKey(
            Schema.Union([Schema.Array(TicketSubscriberRequestSchema), Schema.Null]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTicketResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiRealtimeConversationGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description: 'How many conversation groups to return. Can not exceed 100.',
            }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned.',
            }),
          ),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching next page. Cursor is returned in the response.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RealtimeConversationGroupsResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiRealtimeConversationGroups: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRealtimeConversationGroupRequestModelSchema))
    .output(Schema.toStandardSchemaV1(RealtimeConversationGroupResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_group_id: Schema.String.annotate({
            description: 'The id of a realtime conversation group.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RealtimeConversationGroupResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_group_id: Schema.String.annotate({
            description: 'The id of a realtime conversation group.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_group_id: Schema.String.annotate({
            description: 'The id of a realtime conversation group.',
          }),
          title: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Name of the conversation group. Names are unique per workspace, ignoring case and extra whitespace, and at most 64 characters.',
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
            ]).annotate({ description: 'New description of the conversation group.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RealtimeConversationGroupResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiRealtimeConversationsConversationIdConversationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The id of a realtime conversation.',
          }),
          conversation_group_id: Schema.String.annotate({
            description:
              'The conversation group to place the conversation in. A conversation belongs to at most one group, so this moves it out of any current group.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiRealtimeConversationsConversationIdConversationGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The id of a realtime conversation.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiRealtimeClientSecrets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([CreateClientSecretRequestSchema, Schema.Null])))
    .output(Schema.toStandardSchemaV1(ClientSecretResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicPlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          }),
          prompt: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4100, {
              expected: 'a string of at most 4100 characters',
            }),
          ).annotate({ description: 'A simple text prompt to compose a plan from.' }),
          music_length_ms: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(3000),
                Schema.isLessThanOrEqualTo(600000),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The length of the composition plan to generate in milliseconds. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            }),
          ),
          source_composition_plan: Schema.optionalKey(
            Schema.Union([MusicPromptSchema, CompositionPlanSchema, Schema.Null]).annotate({
              description:
                'An optional composition plan to use as a source for the new composition plan.',
            }),
          ),
          model_id: MusicModelIDSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('music_v1')),
          ).annotate({ description: 'The model to use for the generation.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MusicPromptSchema, CompositionPlanSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Music: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals([
            'auto',
            'mp3_48000_128',
            'mp3_48000_192',
            'mp3_48000_240',
            'mp3_48000_320',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('auto'))),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          }),
          prompt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4100, {
                  expected: 'a string of at most 4100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
            }),
          ),
          generation_mode: Schema.optionalKey(
            Schema.Union([MusicGenerationModeSchema, Schema.Null]).annotate({
              description:
                'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
            }),
          ),
          music_prompt: Schema.optionalKey(
            Schema.Union([MusicPromptSchema, Schema.Null]).annotate({
              description: 'A music prompt. Deprecated. Use `composition_plan` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          lyrics_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4000, {
                  expected: 'a string of at most 4000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'The lyrics text to use for the generation.' }),
          ),
          composition_plan: Schema.optionalKey(
            Schema.Union([
              Schema.Union([MusicPromptSchema, CompositionPlanSchema]),
              Schema.Null,
            ]).annotate({
              description:
                'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
            }),
          ),
          music_length_ms: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(3000),
                Schema.isLessThanOrEqualTo(600000),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            }),
          ),
          model_id: MusicModelIDSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('music_v1')),
          ).annotate({ description: 'The model to use for the generation.' }),
          seed: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
            }),
          ),
          force_instrumental: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          }),
          finetune_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'The ID of the finetune to use for the generation' }),
          ),
          finetune_strength: Schema.Number.check(
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(2),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
            }),
          use_phonetic_names: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          }),
          respect_sections_durations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
          }),
          store_for_inpainting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to store the generated song for inpainting.' }),
          sign_with_c2pa: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicDetailed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals([
            'auto',
            'mp3_48000_128',
            'mp3_48000_192',
            'mp3_48000_240',
            'mp3_48000_320',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('auto'))),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          }),
          prompt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4100, {
                  expected: 'a string of at most 4100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
            }),
          ),
          generation_mode: Schema.optionalKey(
            Schema.Union([MusicGenerationModeSchema, Schema.Null]).annotate({
              description:
                'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
            }),
          ),
          music_prompt: Schema.optionalKey(
            Schema.Union([MusicPromptSchema, Schema.Null]).annotate({
              description: 'A music prompt. Deprecated. Use `composition_plan` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          lyrics_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4000, {
                  expected: 'a string of at most 4000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'The lyrics text to use for the generation.' }),
          ),
          composition_plan: Schema.optionalKey(
            Schema.Union([
              Schema.Union([MusicPromptSchema, CompositionPlanSchema]),
              Schema.Null,
            ]).annotate({
              description:
                'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
            }),
          ),
          music_length_ms: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(3000),
                Schema.isLessThanOrEqualTo(600000),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            }),
          ),
          model_id: MusicModelIDSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('music_v1')),
          ).annotate({ description: 'The model to use for the generation.' }),
          seed: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
            }),
          ),
          force_instrumental: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          }),
          finetune_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'The ID of the finetune to use for the generation' }),
          ),
          finetune_strength: Schema.Number.check(
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(2),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
            }),
          use_phonetic_names: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          }),
          respect_sections_durations: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
          }),
          store_for_inpainting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to store the generated song for inpainting.' }),
          with_timestamps: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to return the timestamps of the words in the generated song.',
          }),
          with_waveform_visual: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to return the visual waveform of the generated song.',
          }),
          sign_with_c2pa: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          }),
          model_style_prefix: Schema.Literals(['music', 'sfx']).pipe(
            Schema.withDecodingDefault(Effect.succeed('music')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicDetailedStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals([
            'auto',
            'mp3_48000_128',
            'mp3_48000_192',
            'mp3_48000_240',
            'mp3_48000_320',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('auto'))),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          }),
          prompt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4100, {
                  expected: 'a string of at most 4100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
            }),
          ),
          generation_mode: Schema.optionalKey(
            Schema.Union([MusicGenerationModeSchema, Schema.Null]).annotate({
              description:
                'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
            }),
          ),
          music_prompt: Schema.optionalKey(
            Schema.Union([MusicPromptSchema, Schema.Null]).annotate({
              description: 'A music prompt. Deprecated. Use `composition_plan` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          lyrics_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4000, {
                  expected: 'a string of at most 4000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'The lyrics text to use for the generation.' }),
          ),
          composition_plan: Schema.optionalKey(
            Schema.Union([
              Schema.Union([MusicPromptSchema, CompositionPlanSchema]),
              Schema.Null,
            ]).annotate({
              description:
                'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
            }),
          ),
          music_length_ms: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(3000),
                Schema.isLessThanOrEqualTo(600000),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            }),
          ),
          model_id: MusicModelIDSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('music_v1')),
          ).annotate({ description: 'The model to use for the generation.' }),
          seed: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
            }),
          ),
          force_instrumental: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          }),
          finetune_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'The ID of the finetune to use for the generation' }),
          ),
          finetune_strength: Schema.Number.check(
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(2),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
            }),
          use_phonetic_names: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          }),
          store_for_inpainting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to store the generated song for inpainting.' }),
          with_timestamps: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to return the timestamps of the words in the generated song.',
          }),
          with_waveform_visual: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to return the visual waveform of the generated song.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicStream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: Schema.Literals([
            'auto',
            'mp3_48000_128',
            'mp3_48000_192',
            'mp3_48000_240',
            'mp3_48000_320',
            'mp3_22050_32',
            'mp3_24000_48',
            'mp3_44100_32',
            'mp3_44100_64',
            'mp3_44100_96',
            'mp3_44100_128',
            'mp3_44100_192',
            'pcm_8000',
            'pcm_16000',
            'pcm_22050',
            'pcm_24000',
            'pcm_32000',
            'pcm_44100',
            'pcm_48000',
            'ulaw_8000',
            'alaw_8000',
            'opus_48000_32',
            'opus_48000_64',
            'opus_48000_96',
            'opus_48000_128',
            'opus_48000_192',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('auto'))),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          }),
          prompt: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4100, {
                  expected: 'a string of at most 4100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
            }),
          ),
          generation_mode: Schema.optionalKey(
            Schema.Union([MusicGenerationModeSchema, Schema.Null]).annotate({
              description:
                'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
            }),
          ),
          music_prompt: Schema.optionalKey(
            Schema.Union([MusicPromptSchema, Schema.Null]).annotate({
              description: 'A music prompt. Deprecated. Use `composition_plan` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          lyrics_text: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 4000, {
                  expected: 'a string of at most 4000 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'The lyrics text to use for the generation.' }),
          ),
          composition_plan: Schema.optionalKey(
            Schema.Union([
              Schema.Union([MusicPromptSchema, CompositionPlanSchema]),
              Schema.Null,
            ]).annotate({
              description:
                'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
            }),
          ),
          music_length_ms: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(3000),
                Schema.isLessThanOrEqualTo(600000),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            }),
          ),
          model_id: MusicModelIDSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('music_v1')),
          ).annotate({ description: 'The model to use for the generation.' }),
          seed: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2147483647),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
            }),
          ),
          force_instrumental: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          }),
          finetune_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'The ID of the finetune to use for the generation' }),
          ),
          finetune_strength: Schema.Number.check(
            Schema.isGreaterThan(0),
            Schema.isLessThanOrEqualTo(2),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
            }),
          use_phonetic_names: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          }),
          store_for_inpainting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to store the generated song for inpainting.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicUpload: t.procedure
    .output(Schema.toStandardSchemaV1(MusicUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicStemSeparation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          output_format: AllowedOutputFormatsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('mp3_44100_128')),
          ).annotate({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          }),
          enable_logging: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MusicFinetunes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Used for fetching the next page. Cursor is returned in the response.',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'How many finetunes to return. Max 150, default 50.' }),
          visibility: Schema.optionalKey(
            Schema.Union([FinetuneVisibilitySchema, Schema.Null]).annotate({
              description:
                "Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes.",
            }),
          ),
          created_by: Schema.optionalKey(
            Schema.Union([FinetuneCreatedBySchema, Schema.Null]).annotate({
              description:
                "Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators.",
            }),
          ),
          sort: Schema.Literals(['created_at', 'name'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('created_at')))
            .annotate({ description: 'Sort by field (created_at or name)' }),
          sort_direction: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ description: 'Sort direction (asc or desc)' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MusicFinetunePageResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicFinetunes: t.procedure
    .output(Schema.toStandardSchemaV1(MusicFinetuneResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MusicFinetunesFinetuneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ finetune_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MusicFinetuneResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MusicFinetunesFinetuneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ finetune_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MusicFinetuneResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1MusicFinetunesFinetuneId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          finetune_id: Schema.String,
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 5, {
                  expected: 'a string of at least 5 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Updated name for the finetune.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.String).check(Schema.isMaxLength(5)),
              Schema.Null,
            ]).annotate({ description: 'Replacement set of tags.' }),
          ),
          primary_genre: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Updated primary musical genre.',
            }),
          ),
          visibility: Schema.optionalKey(
            Schema.Union([Schema.Literals(['private', 'workspace']), Schema.Null]).annotate({
              description: "Finetune visibility. Only 'private' and 'workspace' can be set.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MusicFinetuneResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ description: 'Maximum number of orders to return per page.' }),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'Number of orders to skip for pagination.' }),
          status: Schema.optionalKey(
            Schema.Union([Schema.Array(OrderStateSchema), Schema.Null]).annotate({
              description: 'Filter orders by one or more statuses.',
            }),
          ),
          start_date: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Filter orders created on or after this date.' }),
          ),
          end_date: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Schema.Null,
            ]).annotate({ description: 'Filter orders created on or before this date.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrdersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([CreateOrderRequestSchema, Schema.Null])))
    .output(Schema.toStandardSchemaV1(CreateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: OrderIdSchema.annotate({ description: 'The ID of the order.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProductionsOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: OrderIdSchema.annotate({ description: 'The ID of the order.' }),
          request: UpdateOrderRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: OrderIdSchema.annotate({
            description: 'The ID of the order to which this media will be attached.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterMediaResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderIdMediaMediaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: OrderIdSchema.annotate({ description: 'The ID of the order.' }),
          media_id: MediaIdSchema.annotate({ description: 'The ID of the media file.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderMediaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: OrderIdSchema.annotate({ description: 'The ID of the order.' }),
          request: UpsertOrderItemRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpsertOrderItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductionsOrdersOrderIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: OrderIdSchema.annotate({ description: 'The ID of the order.' }),
          item_id: ItemIdSchema.annotate({ description: 'The ID of the order item.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveOrderItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: OrderIdSchema.annotate({ description: 'The ID of the order.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubmitOrderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderIdDeliverables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: OrderIdSchema.annotate({ description: 'The ID of the order.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderDeliverablesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersLanguagesOrderItemKind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_item_kind: OrderItemKindSchema.annotate({ description: 'The kind of order item.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LanguagesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvc: t.procedure
    .input(Schema.toStandardSchemaV1(BodyCreatePVCVoiceV1VoicesPvcPostSchema))
    .output(Schema.toStandardSchemaV1(AddVoiceResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The name that identifies this voice. This will be displayed in the dropdown of the website.',
              jsonSchemaExamples: ['John Smith'],
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Language used in the samples.',
              jsonSchemaExamples: ['en'],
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
            ]).annotate({
              description: 'Description to use for the created voice.',
              jsonSchemaExamples: [
                'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
              ],
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]).annotate({
              description: 'Labels for the voice. Keys can be language, accent, gender, or age.',
              jsonSchemaExamples: [
                '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddVoiceResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamples: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SampleResponseModelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamplesSampleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description: 'Sample ID to be used',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
          remove_background_noise: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            jsonSchemaExamples: [true],
          }),
          selected_speaker_ids: Schema.optionalKey(
            Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
              description:
                'Speaker IDs to be used for PVC training. Make sure you send all the speaker IDs you want to use for PVC training in one request because the last request will override the previous ones.',
              jsonSchemaExamples: ['speaker_0'],
            }),
          ),
          trim_start_time: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'The start time of the audio to be used for PVC training. Time should be in milliseconds',
              jsonSchemaExamples: [0],
            }),
          ),
          trim_end_time: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'The end time of the audio to be used for PVC training. Time should be in milliseconds',
              jsonSchemaExamples: [10],
            }),
          ),
          file_name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The name of the audio file to be used for PVC training.',
              jsonSchemaExamples: ['sample.mp3'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddVoiceResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesPvcVoiceIdSamplesSampleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description: 'Sample ID to be used',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteVoiceSampleResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description: 'Sample ID to be used',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
          remove_background_noise: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceSamplePreviewResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdWaveform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description: 'Sample ID to be used',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VoiceSampleVisualWaveformResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description: 'Sample ID to be used',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeakerSeparationResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description: 'Sample ID to be used',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartSpeakerSeparationResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          sample_id: Schema.String.annotate({
            description: 'Sample ID to be used',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
          speaker_id: Schema.String.annotate({
            description:
              'Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.',
            jsonSchemaExamples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpeakerAudioResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdCaptcha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdCaptcha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyPVCVoiceCaptchaResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdTrain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
          model_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'The model ID to use for the conversion.',
              jsonSchemaExamples: ['eleven_turbo_v2'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartPVCVoiceTrainingResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          voice_id: Schema.String.annotate({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            jsonSchemaExamples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestPVCManualVerificationResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsVideo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'How many generations to return per page.' }),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['pending', 'generating', 'completed', 'failed']),
              Schema.Null,
            ]).annotate({ description: 'Only return generations with this lifecycle status.' }),
          ),
          model_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only return generations of this model.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaGenerationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsVideo: t.procedure
    .input(Schema.toStandardSchemaV1(VideoGenerationRequestSchema))
    .output(Schema.toStandardSchemaV1(MediaGenerationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsVideoGenerationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ generation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MediaGenerationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'How many generations to return per page.' }),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['pending', 'generating', 'completed', 'failed']),
              Schema.Null,
            ]).annotate({ description: 'Only return generations with this lifecycle status.' }),
          ),
          model_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only return generations of this model.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaGenerationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsImage: t.procedure
    .input(Schema.toStandardSchemaV1(ImageGenerationRequestSchema))
    .output(Schema.toStandardSchemaV1(MediaGenerationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsImageGenerationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ generation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MediaGenerationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTextToSpeech: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'How many generations to return per page.' }),
          status: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['pending', 'generating', 'completed', 'failed']),
              Schema.Null,
            ]).annotate({ description: 'Only return generations with this lifecycle status.' }),
          ),
          model_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only return generations of this model.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MediaGenerationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsTextToSpeech: t.procedure
    .input(Schema.toStandardSchemaV1(TextToSpeechGenerationRequestSchema))
    .output(Schema.toStandardSchemaV1(MediaGenerationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTextToSpeechGenerationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ generation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MediaGenerationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.annotate({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'How many runs to return per page.' }),
          version_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only return runs of this template version id.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateRunListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsTemplatesTemplateIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.annotate({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
          inputs: Schema.Record(Schema.String, TemplateRunInputSchema).annotate({
            description:
              'Input values keyed by input port id. Every input port of the version being run must be given; a missing or unknown id is rejected. Pass `{}` for a template with no inputs.',
          }),
          version_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                "The template snapshot to run. Pass a specific version id to pin that snapshot, or `latest` (the default when omitted) to run the template's most recently published version. Only published versions can be pinned, except by the template's owner, who may also pin an unpublished saved snapshot to try it out before publishing. The live draft is never run through this API.",
              jsonSchemaExamples: ['latest', 'ver_01hxyz'],
            }),
          ),
          webhook: Schema.optionalKey(
            Schema.Union([WebhookTargetSchema, Schema.Null]).annotate({
              description:
                "Include to send the run's result to the workspace's configured flows webhooks once the run's `status` reaches `completed` or `failed`. One event for the whole run: the `flows_template_run` event's `data` matches the terminal response of `GET /v1/flows/templates/{template_id}/runs/{run_id}`.",
              jsonSchemaExamples: [{ type: 'all' }, { ids: ['Q8mVr2LpXcT4nB6yJdKw'], type: 'ids' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateRunResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateIdRunsRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.annotate({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
          run_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateRunResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(25),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description:
                "How many templates to return per page. Lower than the run list's ceiling because each row expands its versions' input and output schemas.",
            }),
          versions_per_template: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(3)))
            .annotate({
              description:
                "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
            }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'Only return templates whose name or description contains this text.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String.annotate({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
          versions_per_template: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({
              description:
                "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'Number of assets to return.' }),
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "Token from a previous response's `next_cursor`. Omit to fetch the first page.",
            }),
          ),
          search: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Optional free-text search filter over asset names.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Assets: t.procedure.output(Schema.toStandardSchemaV1(AssetResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String.annotate({
            description: 'ID of the asset.',
            jsonSchemaExamples: ['5xM2KqOnZyce22SPZ9d4'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String.annotate({
            description: 'ID of the asset.',
            jsonSchemaExamples: ['5xM2KqOnZyce22SPZ9d4'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsQueryUsageByProductOverTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema,
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceAnalyticsQueryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsUsage: t.procedure
    .input(Schema.toStandardSchemaV1(BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceAnalyticsQueryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsRequests: t.procedure
    .input(Schema.toStandardSchemaV1(BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema))
    .output(Schema.toStandardSchemaV1(WorkspaceAnalyticsQueryResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooksWebhookIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.annotate({ description: 'The ID of the webhook.' }),
          webhook_type: WebhookTypesSchema.annotate({
            description: 'The event type to send a sample of.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSendResultResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliver: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.annotate({ description: 'The ID of the webhook.' }),
          delivery_id: Schema.String.annotate({
            description: 'The ID of the delivery to send again.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSendResultResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          staff_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only services this staff member performs.',
              jsonSchemaExamples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
            }),
          ),
          asset_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only services that book this asset.',
              jsonSchemaExamples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Only active (`true`) or inactive (`false`) services.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.Union([ReceptionServiceKindSchema, Schema.Null]).annotate({
              description: 'Only services of this kind.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionServiceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionServices: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionCreateServiceRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionServiceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String.annotate({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            jsonSchemaExamples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String.annotate({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            jsonSchemaExamples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          pricing_mode: Schema.optionalKey(
            PricingModeSchema.annotate({
              description:
                "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
            }),
          ),
          intake_questions: Schema.optionalKey(
            Schema.Array(ReceptionIntakeQuestionSchema).annotate({
              description:
                "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
            }),
          ),
          groups: Schema.optionalKey(
            Schema.Array(ReceptionGroupMembershipSchema).annotate({
              description:
                "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            }),
          ),
          ungrouped_rank: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            }),
          ),
          name: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description: 'Service name shown to customers and the receptionist.',
              jsonSchemaExamples: ['Haircut'],
            }),
          ),
          description: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description:
                'Details about the service for customers and the receptionist; empty string means none.',
              jsonSchemaExamples: ['A classic cut, finished with a wash and style.'],
            }),
          ),
          variants: Schema.optionalKey(
            Schema.Array(ReceptionServiceVariantSchema).annotate({
              description:
                "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
            }),
          ),
          kind: Schema.optionalKey(
            ReceptionServiceKindSchema.annotate({
              description:
                'Classic = staff-delivered; rental = asset-based; group = multi-participant session.',
            }),
          ),
          buffer_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
              jsonSchemaExamples: [15],
            }),
          ),
          service_location: Schema.optionalKey(
            ServiceLocationTypeSchema.annotate({
              description:
                "Where the service is delivered. `business` = client visits the business location (default); `customer` = staff travels to the client. Only meaningful for `kind='classic'`.",
            }),
          ),
          add_ons: Schema.optionalKey(
            Schema.Array(ReceptionAddOnSchema).annotate({
              description: 'Optional extras that can be added to a booking of this service.',
            }),
          ),
          max_participants: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(200),
              ),
              Schema.Null,
            ]).annotate({
              description:
                "Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking).",
              jsonSchemaExamples: [12],
            }),
          ),
          capacity: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
              Schema.Null,
            ]).annotate({
              description:
                'Not used to limit bookings; set `max_participants` on group services instead.',
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the service is offered; inactive services can't be booked.",
            }),
          ),
          any_staff_member: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals.',
            }),
          ),
          staff_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "Staff assigned to this service; must be empty for kind='rental'.",
              jsonSchemaExamples: [['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
            }),
          ),
          asset_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Assets, such as rooms or equipment, this service can be booked on.',
              jsonSchemaExamples: [['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
            }),
          ),
          advance_booking_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind.',
              jsonSchemaExamples: [10080],
            }),
          ),
          location_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Locations where this service is offered; empty list means all locations.',
              jsonSchemaExamples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
            }),
          ),
          display_on_booking_page: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the service is listed on the public booking page.',
            }),
          ),
          travel_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`.",
              jsonSchemaExamples: [15],
            }),
          ),
          travel_before: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Add travel time before the appointment (outbound trip).',
            }),
          ),
          travel_after: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Add travel time after the appointment (return trip).',
            }),
          ),
          promotions: Schema.optionalKey(
            Schema.Array(ReceptionServicePromotionSchema).annotate({
              description: 'Time-bound discounts applicable to this service or specific variants.',
            }),
          ),
          duration_minutes: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThan(0),
                Schema.isLessThanOrEqualTo(43200),
              ),
              Schema.Null,
            ]).annotate({
              description: "Sets the first variant's duration. Ignored when `variants` is sent.",
              jsonSchemaExamples: [60],
            }),
          ),
          price: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              Schema.Null,
            ]).annotate({
              description: "Sets the first variant's price. Ignored when `variants` is sent.",
              jsonSchemaExamples: [45],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionServiceUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionServicesServiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String.annotate({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            jsonSchemaExamples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionServicesServiceIdConfirmUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String.annotate({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            jsonSchemaExamples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          reprice: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: "Also update the price on the service's future bookings.",
          }),
          pricing_mode: Schema.optionalKey(
            PricingModeSchema.annotate({
              description:
                "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
            }),
          ),
          intake_questions: Schema.optionalKey(
            Schema.Array(ReceptionIntakeQuestionSchema).annotate({
              description:
                "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
            }),
          ),
          groups: Schema.optionalKey(
            Schema.Array(ReceptionGroupMembershipSchema).annotate({
              description:
                "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            }),
          ),
          ungrouped_rank: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            }),
          ),
          name: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description: 'Service name shown to customers and the receptionist.',
              jsonSchemaExamples: ['Haircut'],
            }),
          ),
          description: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description:
                'Details about the service for customers and the receptionist; empty string means none.',
              jsonSchemaExamples: ['A classic cut, finished with a wash and style.'],
            }),
          ),
          variants: Schema.optionalKey(
            Schema.Array(ReceptionServiceVariantSchema).annotate({
              description:
                "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
            }),
          ),
          kind: Schema.optionalKey(
            ReceptionServiceKindSchema.annotate({
              description:
                'Classic = staff-delivered; rental = asset-based; group = multi-participant session.',
            }),
          ),
          buffer_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
              jsonSchemaExamples: [15],
            }),
          ),
          service_location: Schema.optionalKey(
            ServiceLocationTypeSchema.annotate({
              description:
                "Where the service is delivered. `business` = client visits the business location (default); `customer` = staff travels to the client. Only meaningful for `kind='classic'`.",
            }),
          ),
          add_ons: Schema.optionalKey(
            Schema.Array(ReceptionAddOnSchema).annotate({
              description: 'Optional extras that can be added to a booking of this service.',
            }),
          ),
          max_participants: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(2),
                Schema.isLessThanOrEqualTo(200),
              ),
              Schema.Null,
            ]).annotate({
              description:
                "Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking).",
              jsonSchemaExamples: [12],
            }),
          ),
          capacity: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)),
              Schema.Null,
            ]).annotate({
              description:
                'Not used to limit bookings; set `max_participants` on group services instead.',
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Whether the service is offered; inactive services can't be booked.",
            }),
          ),
          any_staff_member: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals.',
            }),
          ),
          staff_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "Staff assigned to this service; must be empty for kind='rental'.",
              jsonSchemaExamples: [['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
            }),
          ),
          asset_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Assets, such as rooms or equipment, this service can be booked on.',
              jsonSchemaExamples: [['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
            }),
          ),
          advance_booking_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind.',
              jsonSchemaExamples: [10080],
            }),
          ),
          location_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Locations where this service is offered; empty list means all locations.',
              jsonSchemaExamples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
            }),
          ),
          display_on_booking_page: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the service is listed on the public booking page.',
            }),
          ),
          travel_minutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`.",
              jsonSchemaExamples: [15],
            }),
          ),
          travel_before: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Add travel time before the appointment (outbound trip).',
            }),
          ),
          travel_after: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Add travel time after the appointment (return trip).',
            }),
          ),
          promotions: Schema.optionalKey(
            Schema.Array(ReceptionServicePromotionSchema).annotate({
              description: 'Time-bound discounts applicable to this service or specific variants.',
            }),
          ),
          duration_minutes: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThan(0),
                Schema.isLessThanOrEqualTo(43200),
              ),
              Schema.Null,
            ]).annotate({
              description: "Sets the first variant's duration. Ignored when `variants` is sent.",
              jsonSchemaExamples: [60],
            }),
          ),
          price: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              Schema.Null,
            ]).annotate({
              description: "Sets the first variant's price. Ignored when `variants` is sent.",
              jsonSchemaExamples: [45],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionServiceUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAssets: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionAssetResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionAssets: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionCreateAssetRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionAssetResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String.annotate({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            jsonSchemaExamples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionAssetResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String.annotate({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            jsonSchemaExamples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          groups: Schema.optionalKey(
            Schema.Array(ReceptionGroupMembershipSchema).annotate({
              description:
                "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            }),
          ),
          ungrouped_rank: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            }),
          ),
          name: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description:
                'Internal/admin name of the asset, shown in the dashboard and owner notifications.',
            }),
          ),
          description: Schema.optionalKey(
            StrippedStrSchema.annotate({ description: 'Description of the asset.' }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the asset can be booked. Inactive assets keep their booking history.',
            }),
          ),
          available_hours: Schema.optionalKey(
            Schema.Union([WorkingHoursSchema, Schema.Null]).annotate({
              description:
                "Custom availability hours for this asset. Null means follow the assigned location's operating_hours (requires location_id).",
            }),
          ),
          photo_url: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2083, {
                  expected: 'a string of at most 2083 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'URL of a photo of the asset.',
              jsonSchemaExamples: ['https://example.com/photos/court-1.jpg'],
            }),
          ),
          location_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Location this asset belongs to; empty means available at all locations.',
              jsonSchemaExamples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
            }),
          ),
          customer_facing_name: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description:
                'Optional public-facing label. When empty, `name` is shown to customers too. `name` stays the internal/admin label used in the dashboard and business-owner notifications.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionAssetResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionAssetsAssetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          asset_id: Schema.String.annotate({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            jsonSchemaExamples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Only products filed under the group with this label.',
              jsonSchemaExamples: ['Drinks'],
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Union([Schema.Boolean, Schema.Null]).annotate({
              description: 'Only active (`true`) or inactive (`false`) products.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionProductSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionProducts: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionCreateProductRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String.annotate({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            jsonSchemaExamples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String.annotate({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            jsonSchemaExamples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          pricing_mode: Schema.optionalKey(
            PricingModeSchema.annotate({
              description:
                "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
            }),
          ),
          intake_questions: Schema.optionalKey(
            Schema.Array(ReceptionIntakeQuestionSchema).annotate({
              description:
                "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
            }),
          ),
          groups: Schema.optionalKey(
            Schema.Array(ReceptionGroupMembershipSchema).annotate({
              description:
                "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            }),
          ),
          ungrouped_rank: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            }),
          ),
          name: Schema.optionalKey(
            StrippedStrSchema.annotate({ description: 'Name of the product.' }),
          ),
          description: Schema.optionalKey(
            StrippedStrSchema.annotate({ description: 'Description of the product.' }),
          ),
          price: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
              Schema.Null,
            ]).annotate({
              description: 'Price of the product; null for no listed price.',
              jsonSchemaExamples: [4.5],
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'False hides the product without deleting it.',
            }),
          ),
          orderable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'False keeps the product listed (callers can ask about it) but not orderable.',
            }),
          ),
          allowed_fulfillment_types: Schema.optionalKey(
            Schema.Array(OrderFulfillmentTypeSchema).annotate({
              description: 'Fulfillment options customers may choose when ordering this product.',
            }),
          ),
          location_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Locations where this product is sold; empty list means all locations.',
              jsonSchemaExamples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
            }),
          ),
          track_quantity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this product is counted. Switching it only changes the mode: turning it on keeps whatever is already on hand, turning it off drops the counts. Use the stock endpoints to change the amounts themselves.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionProductsProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String.annotate({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            jsonSchemaExamples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionProductsProductIdStock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String.annotate({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            jsonSchemaExamples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          location_id: Schema.String.annotate({
            description: 'Location whose count is set.',
            jsonSchemaExamples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          on_hand: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The new on-hand quantity.',
            jsonSchemaExamples: [24],
          }),
          expected_on_hand: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'On-hand value the caller last saw. The write is rejected with a 409 if it no longer matches, so a sale made while the caller was editing is never overwritten.',
            jsonSchemaExamples: [25],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionProductsProductIdStockAdjust: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.String.annotate({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            jsonSchemaExamples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          location_id: Schema.String.annotate({
            description: 'Location whose count changes.',
            jsonSchemaExamples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          delta: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Signed change to apply to on-hand. Prefer this over an absolute write whenever the intent is 'a few more/fewer'.",
            jsonSchemaExamples: [-2],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionProductSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionStaff: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionStaffResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionStaff: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionCreateStaffRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionStaffResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionStaffStaffId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          staff_id: Schema.String.annotate({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            jsonSchemaExamples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionStaffResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionStaffStaffId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          staff_id: Schema.String.annotate({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            jsonSchemaExamples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          groups: Schema.optionalKey(
            Schema.Array(ReceptionGroupMembershipSchema).annotate({
              description:
                "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            }),
          ),
          ungrouped_rank: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            }),
          ),
          name: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description:
                'Internal/admin name of the staff member, shown in the dashboard and owner notifications.',
            }),
          ),
          description: Schema.optionalKey(
            StrippedStrSchema.annotate({ description: 'Description or bio of the staff member.' }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the staff member can be booked. Inactive staff keep their booking history.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email address of the staff member.',
              jsonSchemaExamples: ['jane@example.com'],
            }),
          ),
          phone: Schema.optionalKey(
            PhoneNumberOptionalSchema.annotate({
              description:
                'Phone number of the staff member. Without a country code, +1 (US) is assumed.',
            }),
          ),
          sms_notifications_opted_in: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this staff member currently receives SMS booking notifications. Defaults to opted out — a staff member must be explicitly opted in; flipped to False automatically when they reply STOP to the workspace number.',
            }),
          ),
          photo_url: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2083, {
                  expected: 'a string of at most 2083 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description: 'URL of a photo of the staff member.',
              jsonSchemaExamples: ['https://example.com/photos/jane.jpg'],
            }),
          ),
          location_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Location this staff member is assigned to; empty means available at all locations.',
              jsonSchemaExamples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
            }),
          ),
          working_hours: Schema.optionalKey(
            Schema.Union([WorkingHoursSchema, Schema.Null]).annotate({
              description:
                "Custom working hours for this staff member. Null means follow the assigned location's operating_hours (requires location_id).",
            }),
          ),
          display_on_booking_page: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether customers can see and pick this staff member by name on the booking page. False keeps them bookable, just not shown by name.',
            }),
          ),
          customer_facing_name: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description:
                'Optional public-facing label. When empty, `name` is shown to customers too. `name` stays the internal/admin label used in the dashboard and business-owner notifications.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionStaffResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionStaffStaffId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          staff_id: Schema.String.annotate({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            jsonSchemaExamples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionCustomerFacingAgents: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionCustomerFacingAgentResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionCustomerFacingAgentsAgentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          config: Schema.optionalKey(
            Schema.Union([ReceptionCustomerFacingConfigPatchSchema, Schema.Null]).annotate({
              description: 'Receptionist settings to change; omitted settings keep their value.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'New display name for the receptionist.',
              jsonSchemaExamples: ['Front Desk'],
            }),
          ),
          widget: Schema.optionalKey(
            Schema.Union([ReceptionWidgetAppearanceSchema, Schema.Null]).annotate({
              description: 'New website widget appearance.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionCustomerFacingAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionCustomerFacingAgentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          title: StrippedStrSchema.annotate({ description: 'Title of the rule.' }),
          description: StrippedStrSchema.annotate({
            description: 'What the agent should do, in detail.',
          }),
          priority: RulePrioritySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('strict')),
          ).annotate({
            description: 'strict: the agent must always follow the rule; suggestion: a guideline.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          rule_id: Schema.String.annotate({
            description:
              "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
            jsonSchemaExamples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          title: StrippedStrSchema.annotate({ description: 'Title of the rule.' }),
          description: StrippedStrSchema.annotate({
            description: 'What the agent should do, in detail.',
          }),
          priority: RulePrioritySchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('strict')),
          ).annotate({
            description: 'strict: the agent must always follow the rule; suggestion: a guideline.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          rule_id: Schema.String.annotate({
            description:
              "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
            jsonSchemaExamples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionCustomerFacingAgentsAgentIdProcedures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionProcedureResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdProcedures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          name: StrippedStrSchema.annotate({ description: 'Name of the procedure.' }),
          trigger: StrippedStrSchema.annotate({
            description:
              "When the receptionist should run the procedure, in natural language. The receptionist matches caller requests against it, e.g. 'When the caller wants to book an appointment'.",
          }),
          body: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 40000, {
              expected: 'a string of at most 40000 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({
              description: 'Step-by-step instructions, as markdown.',
              jsonSchemaExamples: [
                "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
              ],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionProcedureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          procedure_id: Schema.String.annotate({
            description:
              'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
            jsonSchemaExamples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          name: StrippedStrSchema.annotate({ description: 'Name of the procedure.' }),
          trigger: StrippedStrSchema.annotate({
            description:
              "When the receptionist should run the procedure, in natural language. The receptionist matches caller requests against it, e.g. 'When the caller wants to book an appointment'.",
          }),
          body: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 40000, {
              expected: 'a string of at most 40000 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('')))
            .annotate({
              description: 'Step-by-step instructions, as markdown.',
              jsonSchemaExamples: [
                "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
              ],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionProcedureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          procedure_id: Schema.String.annotate({
            description:
              'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
            jsonSchemaExamples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdTransferRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          label: StrippedStrSchema.annotate({
            description: "Name of the transfer destination, e.g. 'Alvin' or 'Billing team'.",
          }),
          phone_number: PhoneNumberSchema.annotate({
            description:
              "Number to transfer to. Without a country code it is dialed locally in the business's country, so include the country code for a number abroad.",
          }),
          condition: StrippedStrSchema.annotate({
            description:
              "What the caller does that triggers the transfer, e.g. 'The caller asks to speak to a human or to Alvin'. Describe only the trigger; do not restate the phone number or the word 'transfer'.",
          }),
          post_dial_digits: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^[0-9*#wW]*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                "DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only.",
              jsonSchemaExamples: ['www1234'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionTransferRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          rule_id: Schema.String.annotate({
            description:
              "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
            jsonSchemaExamples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          label: StrippedStrSchema.annotate({
            description: "Name of the transfer destination, e.g. 'Alvin' or 'Billing team'.",
          }),
          phone_number: PhoneNumberSchema.annotate({
            description:
              "Number to transfer to. Without a country code it is dialed locally in the business's country, so include the country code for a number abroad.",
          }),
          condition: StrippedStrSchema.annotate({
            description:
              "What the caller does that triggers the transfer, e.g. 'The caller asks to speak to a human or to Alvin'. Describe only the trigger; do not restate the phone number or the word 'transfer'.",
          }),
          post_dial_digits: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^[0-9*#wW]*$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                "DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only.",
              jsonSchemaExamples: ['www1234'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionTransferRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent_id: Schema.String.annotate({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          rule_id: Schema.String.annotate({
            description:
              "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
            jsonSchemaExamples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionPronunciationRules: t.procedure
    .output(Schema.toStandardSchemaV1(ReceptionPronunciationRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionPronunciationRules: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionSetPronunciationRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionPronunciationRulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionPhoneNumbersAssignments: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionPhoneAssignmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionPhoneNumbersAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePhoneAssignmentRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionPhoneAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_assignment_id: Schema.String.annotate({
            description:
              'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
            jsonSchemaExamples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phone_assignment_id: Schema.String.annotate({
            description:
              'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
            jsonSchemaExamples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          customer_facing_agent_id: Schema.String.annotate({
            description: 'The receptionist that answers calls to the number from now on.',
            jsonSchemaExamples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionPhoneAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionHolidays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Filter entries overlapping from this timestamp',
            }),
          ),
          end_unix: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description: 'Filter entries overlapping before this timestamp',
            }),
          ),
          time_off_type: Schema.optionalKey(
            Schema.Union([TimeOffTypeSchema, Schema.Null]).annotate({
              description: 'Filter by type: location, staff, or asset',
            }),
          ),
          resource_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by associated resource ID (staff/asset)',
            }),
          ),
          location_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Filter by location ID',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HolidayResponseModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionHolidays: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionCreateHolidayRequestSchema))
    .output(Schema.toStandardSchemaV1(HolidayResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          holiday_id: Schema.String.annotate({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            jsonSchemaExamples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HolidayResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          holiday_id: Schema.String.annotate({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            jsonSchemaExamples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Display name of the closure or time off.',
              jsonSchemaExamples: ['Christmas Eve'],
            }),
          ),
          start_date: Schema.optionalKey(
            DateModelSchema.annotate({
              description: 'First day of the closure or time off, inclusive.',
              jsonSchemaExamples: [{ day: 24, month: 12, year: 2026 }],
            }),
          ),
          end_date: Schema.optionalKey(
            DateModelSchema.annotate({
              description: 'Last day of the closure or time off, inclusive.',
              jsonSchemaExamples: [{ day: 26, month: 12, year: 2026 }],
            }),
          ),
          holiday_type: Schema.optionalKey(
            HolidayTypeSchema.annotate({
              description:
                "'closed' for no availability, or 'override' to use override_hours instead of the regular hours.",
            }),
          ),
          override_hours: Schema.optionalKey(
            Schema.Union([Schema.Array(TimeRangeModelSchema), Schema.Null]).annotate({
              description: "Replacement working hours when holiday_type is 'override'.",
            }),
          ),
          time_off_type: Schema.optionalKey(
            TimeOffTypeSchema.annotate({
              description: 'What the entry applies to: a location, a staff member, or an asset.',
            }),
          ),
          resource_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                "The staff member or asset ID; required when time_off_type is 'staff' or 'asset'.",
              jsonSchemaExamples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
            }),
          ),
          location_id: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'For LOCATION type: the location this closure applies to.',
              jsonSchemaExamples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
            }),
          ),
          reason: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Optional note on why the closure or time off happens, up to 500 characters.',
              jsonSchemaExamples: ['Closed for the holidays'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HolidayResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          holiday_id: Schema.String.annotate({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            jsonSchemaExamples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionLocations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionLocationResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionLocations: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionLocationRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.annotate({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            jsonSchemaExamples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionLocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.annotate({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            jsonSchemaExamples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
          name: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description:
                "Internal name, e.g. 'Main Office' or 'Downtown Branch', shown in the dashboard and owner notifications.",
            }),
          ),
          address: Schema.optionalKey(
            StrippedStrSchema.annotate({ description: 'Street address.' }),
          ),
          notes: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description:
                "Directions or other notes for customers, e.g. 'Free parking behind the building'.",
            }),
          ),
          operating_hours: Schema.optionalKey(
            Schema.Union([WorkingHoursSchema, Schema.Null]).annotate({
              description:
                'Per-location operating hours. On create, omit to have the server prefill from the most recently added active location.',
            }),
          ),
          customer_facing_name: Schema.optionalKey(
            StrippedStrSchema.annotate({
              description: 'Name shown to customers; empty reuses name.',
            }),
          ),
          max_concurrent_appointments: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Maximum number of appointments that may overlap at this location at a single instant. Only enforced while the booking page setting concurrent_limit_enabled is on.',
              jsonSchemaExamples: [3],
            }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the location is active. Inactive locations take no bookings.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.annotate({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            jsonSchemaExamples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAgentInfo: t.procedure
    .output(Schema.toStandardSchemaV1(ReceptionAgentInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionAgentInfo: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionUpdateAgentInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionAgentInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionKnowledgeSources: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionKnowledgeSourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionKnowledgeSources: t.procedure
    .output(Schema.toStandardSchemaV1(ReceptionKnowledgeSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionKnowledgeSourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_id: Schema.String.annotate({
            description:
              'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
            jsonSchemaExamples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceptionKnowledgeSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionKnowledgeSourcesSourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_id: Schema.String.annotate({
            description:
              'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
            jsonSchemaExamples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionKnowledgeSourcesUrls: t.procedure
    .input(Schema.toStandardSchemaV1(AddUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(ReceptionKnowledgeSourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Pagination cursor from previous response',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ description: 'Number of workspaces per page' }),
          search: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'Case-insensitive substring of the business name' }),
          ),
          sort: ResellerWorkspaceSortSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('newest')),
          ).annotate({ description: 'Order of the workspaces, newest first by default' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResellerWorkspacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(ReceptionProvisionResellerWorkspaceRequestSchema))
    .output(Schema.toStandardSchemaV1(ProvisionResellerWorkspaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionResellerWorkspacesWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.annotate({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            jsonSchemaExamples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
          metadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ).annotate({
              description:
                "Replaces the workspace's whole metadata map; send `{}` to clear it. Omitted leaves it unchanged.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResellerWorkspaceSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboarding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.annotate({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            jsonSchemaExamples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResellerWorkspaceOnboardingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.annotate({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            jsonSchemaExamples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
          tier_id: Schema.String,
          billing_period: Schema.Literals(['monthly_period', 'annual_period']).pipe(
            Schema.withDecodingDefault(Effect.succeed('monthly_period')),
          ),
          idempotency_key: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key.',
              jsonSchemaExamples: ['3c1d2b7e-8f4a-4e5b-9c6d-1a2b3c4d5e6f'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.annotate({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            jsonSchemaExamples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.annotate({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            jsonSchemaExamples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
          tier_id: Schema.String,
          billing_period: Schema.Literals(['monthly_period', 'annual_period']).pipe(
            Schema.withDecodingDefault(Effect.succeed('monthly_period')),
          ),
          idempotency_key: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({
              description:
                'Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key.',
              jsonSchemaExamples: ['3c1d2b7e-8f4a-4e5b-9c6d-1a2b3c4d5e6f'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.annotate({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            jsonSchemaExamples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String.annotate({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            jsonSchemaExamples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerTierLadder: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ResellerTierResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingInvoices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description: 'Pagination cursor from previous response',
            }),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'Number of invoices per page' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResellerInvoicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoice_id: Schema.String.annotate({
            description:
              'ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.',
            jsonSchemaExamples: ['in_1QzX8vLkdIwHu7ix3Bv0Wy2d'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResellerInvoiceDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingUpcoming: t.procedure
    .output(Schema.toStandardSchemaV1(ResellerUpcomingPaymentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionTeamMembers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionTeamMemberResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionTeamInvites: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceptionTeamInviteResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionTeamInvites: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTeamInviteRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionTeamInvites: t.procedure
    .input(Schema.toStandardSchemaV1(BodySmbCancelTeamInviteSchema))
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionTeamMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'User ID of the member to remove' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionTeamMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'User ID of the member to update' }),
          role: Schema.Literals(['workspace_admin', 'workspace_member']).annotate({
            description: "The member's new role.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
