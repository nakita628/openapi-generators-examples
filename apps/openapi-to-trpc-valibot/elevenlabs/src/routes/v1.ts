import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 100),
          v.description(
            'How many history items to return at maximum. Can not exceed 1000, defaults to 100.',
          ),
        ),
        start_after_history_item_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date.',
            ),
          ),
        ),
        voice_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Voice ID to be filtered for, you can use GET https://api.elevenlabs.io/v1/voices to receive a list of voices and their IDs.',
            ),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Model ID to filter history items by.'),
            v.metadata({ examples: ['eleven_turbo_v2', 'eleven_multilingual_v2'] }),
          ),
        ),
        date_before_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Unix timestamp to filter history items before this date (exclusive).'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        date_after_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Unix timestamp to filter history items after this date (inclusive).'),
            v.metadata({ examples: [1640995200] }),
          ),
        ),
        sort_direction: v.pipe(
          v.optional(v.union([v.picklist(['asc', 'desc']), v.null()]), 'desc'),
          v.description('Sort direction for the results.'),
          v.metadata({ examples: ['desc', 'asc'] }),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('search term used for filtering'),
            v.metadata({ examples: ['In the land far far away'] }),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.union([v.picklist(['TTS', 'STS', 'Flows']), v.null()]),
            v.description('Source of the generated history item'),
            v.metadata({ examples: ['TTS'] }),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.union([v.array(v.picklist(['TTS', 'STS', 'Flows'])), v.null()]),
            v.description(
              'Sources of the generated history items, matching any of them. Cannot be combined with source.',
            ),
            v.metadata({ examples: [['TTS', 'STS']] }),
          ),
        ),
      }),
    )
    .output(GetSpeechHistoryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemId: t.procedure
    .input(
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description(
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          ),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .output(SpeechHistoryItemResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1HistoryHistoryItemId: t.procedure
    .input(
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description(
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          ),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .output(DeleteHistoryItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemIdAudio: t.procedure
    .input(
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description(
            'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
          ),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HistoryDownload: t.procedure
    .input(BodyDownloadHistoryItemsV1HistoryDownloadPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SoundGeneration: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(
            v.union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into a sound effect.'),
          v.metadata({
            examples: [
              'A large, ancient wooden door slowly opening in an eerie, abandoned castle..',
            ],
          }),
        ),
        loop: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to create a sound effect that loops smoothly.'),
        ),
        duration_seconds: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description(
              'The duration of the sound which will be generated in seconds. Must be at least 0.5 and at most 30. If set to None we will guess the optimal duration using the prompt. Defaults to None.',
            ),
          ),
        ),
        prompt_influence: v.pipe(
          v.optional(v.union([v.number(), v.null()]), 0.3),
          v.description(
            'A higher prompt influence makes your generation follow the prompt more closely while also making generations less variable. Must be a value between 0 and 1. Defaults to 0.3.',
          ),
        ),
        model_id: v.pipe(
          v.optional(SFXModelIdSchema, 'eleven_text_to_sound_v2'),
          v.description('The model ID to use for the sound generation.'),
          v.metadata({ examples: ['eleven_text_to_sound_v2'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioIsolation: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudioIsolationHistory: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
          v.description('How many history items to return at maximum. Defaults to 100.'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description(
            'Page number for search pagination (1-based). Only used when search is provided.',
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Optional search term used for filtering audio isolation history (title/text).',
            ),
            v.metadata({ examples: ['podcast', 'lecture'] }),
          ),
        ),
      }),
    )
    .output(GetAudioIsolationHistoryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioIsolationHistoryHistoryItemId: t.procedure
    .input(
      v.object({
        history_item_id: v.pipe(
          v.string(),
          v.description('Identifier of the audio isolation history item.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioIsolationStream: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AudioEffectsCatalog: t.procedure.output(AudioEffectsCatalogResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1VoicesVoiceIdSamplesSampleId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description(
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          ),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .output(DeleteSampleResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description(
            'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
          ),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into speech.'),
          v.metadata({ examples: ['This is a test for the API of ElevenLabs.'] }),
        ),
        model_id: v.pipe(
          v.optional(v.string(), 'eleven_multilingual_v2'),
          v.description(
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          ),
        ),
        language_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        voice_settings: v.optional(
          v.pipe(
            v.union([VoiceSettingsResponseModelSchema, v.null()]),
            v.description(
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
            ),
          ),
        ),
        pronunciation_dictionary_locators: v.optional(
          v.pipe(
            v.union([v.array(PronunciationDictionaryVersionLocatorRequestModelSchema), v.null()]),
            v.description(
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            ),
            v.metadata({
              examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
        previous_text: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            ),
            v.metadata({
              examples: [
                'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
              ],
            }),
          ),
        ),
        next_text: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            ),
            v.metadata({
              examples: [
                'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
              ],
            }),
          ),
        ),
        previous_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
            ),
            v.metadata({
              examples: [['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB']],
            }),
          ),
        ),
        next_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
            ),
            v.metadata({
              examples: [['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj']],
            }),
          ),
        ),
        use_pvc_as_ivc: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        apply_text_normalization: v.pipe(
          v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
          v.description(
            "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
          ),
          v.metadata({ examples: [true] }),
        ),
        apply_language_text_normalization: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
          ),
          v.metadata({ examples: [true], deprecated: true }),
        ),
        audio_effects: v.optional(
          v.pipe(
            v.union([EffectsSpecInputSchema, v.null()]),
            v.description(
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdWithTimestamps: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into speech.'),
          v.metadata({ examples: ['This is a test for the API of ElevenLabs.'] }),
        ),
        model_id: v.pipe(
          v.optional(v.string(), 'eleven_multilingual_v2'),
          v.description(
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          ),
        ),
        language_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        voice_settings: v.optional(
          v.pipe(
            v.union([VoiceSettingsResponseModelSchema, v.null()]),
            v.description(
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
            ),
          ),
        ),
        pronunciation_dictionary_locators: v.optional(
          v.pipe(
            v.array(PronunciationDictionaryVersionLocatorRequestModelSchema),
            v.description(
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            ),
            v.metadata({
              examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
        previous_text: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            ),
            v.metadata({
              examples: [
                'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
              ],
            }),
          ),
        ),
        next_text: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            ),
            v.metadata({
              examples: [
                'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
              ],
            }),
          ),
        ),
        previous_request_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
            ),
            v.metadata({
              examples: [['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB']],
            }),
          ),
        ),
        next_request_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
            ),
            v.metadata({
              examples: [['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj']],
            }),
          ),
        ),
        use_pvc_as_ivc: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        apply_text_normalization: v.pipe(
          v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
          v.description(
            "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
          ),
          v.metadata({ examples: [true] }),
        ),
        apply_language_text_normalization: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
          ),
          v.metadata({ examples: [true], deprecated: true }),
        ),
        audio_effects: v.optional(
          v.pipe(
            v.union([EffectsSpecInputSchema, v.null()]),
            v.description(
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            ),
          ),
        ),
      }),
    )
    .output(AudioWithTimestampsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStream: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into speech.'),
          v.metadata({ examples: ['This is a test for the API of ElevenLabs.'] }),
        ),
        model_id: v.pipe(
          v.optional(v.string(), 'eleven_multilingual_v2'),
          v.description(
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          ),
        ),
        language_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        voice_settings: v.optional(
          v.pipe(
            v.union([VoiceSettingsResponseModelSchema, v.null()]),
            v.description(
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
            ),
          ),
        ),
        pronunciation_dictionary_locators: v.optional(
          v.pipe(
            v.union([v.array(PronunciationDictionaryVersionLocatorRequestModelSchema), v.null()]),
            v.description(
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            ),
            v.metadata({
              examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
        previous_text: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            ),
            v.metadata({
              examples: [
                'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
              ],
            }),
          ),
        ),
        next_text: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            ),
            v.metadata({
              examples: [
                'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
              ],
            }),
          ),
        ),
        previous_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
            ),
            v.metadata({
              examples: [['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB']],
            }),
          ),
        ),
        next_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
            ),
            v.metadata({
              examples: [['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj']],
            }),
          ),
        ),
        use_pvc_as_ivc: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        apply_text_normalization: v.pipe(
          v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
          v.description(
            "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
          ),
          v.metadata({ examples: [true] }),
        ),
        apply_language_text_normalization: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
          ),
          v.metadata({ examples: [true], deprecated: true }),
        ),
        audio_effects: v.optional(
          v.pipe(
            v.union([EffectsSpecInputSchema, v.null()]),
            v.description(
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStreamWithTimestamps: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        text: v.pipe(
          v.string(),
          v.description('The text that will get converted into speech.'),
          v.metadata({ examples: ['This is a test for the API of ElevenLabs.'] }),
        ),
        model_id: v.pipe(
          v.optional(v.string(), 'eleven_multilingual_v2'),
          v.description(
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          ),
        ),
        language_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        voice_settings: v.optional(
          v.pipe(
            v.union([VoiceSettingsResponseModelSchema, v.null()]),
            v.description(
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
            ),
          ),
        ),
        pronunciation_dictionary_locators: v.optional(
          v.pipe(
            v.union([v.array(PronunciationDictionaryVersionLocatorRequestModelSchema), v.null()]),
            v.description(
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            ),
            v.metadata({
              examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
        previous_text: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            ),
            v.metadata({
              examples: [
                'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
              ],
            }),
          ),
        ),
        next_text: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            ),
            v.metadata({
              examples: [
                'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
              ],
            }),
          ),
        ),
        previous_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
            ),
            v.metadata({
              examples: [['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB']],
            }),
          ),
        ),
        next_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
            ),
            v.metadata({
              examples: [['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj']],
            }),
          ),
        ),
        use_pvc_as_ivc: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        apply_text_normalization: v.pipe(
          v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
          v.description(
            "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
          ),
          v.metadata({ examples: [true] }),
        ),
        apply_language_text_normalization: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
          ),
          v.metadata({ examples: [true], deprecated: true }),
        ),
        audio_effects: v.optional(
          v.pipe(
            v.union([EffectsSpecInputSchema, v.null()]),
            v.description(
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            ),
          ),
        ),
      }),
    )
    .output(StreamingAudioChunkWithTimestampsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogue: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(
            v.union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        inputs: v.pipe(
          v.array(DialogueInputSchema),
          v.description(
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          ),
          v.metadata({
            examples: [
              [
                { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
                { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
              ],
            ],
          }),
        ),
        model_id: v.pipe(
          v.optional(v.string(), 'eleven_v3'),
          v.description(
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          ),
        ),
        language_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.union([ToDialogueSettingsResponseModelSchema, v.null()]),
            v.description('Settings controlling the dialogue generation.'),
            v.metadata({ examples: [{ stability: 0.5 }] }),
          ),
        ),
        previous_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            ),
          ),
        ),
        future_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            ),
          ),
        ),
        pronunciation_dictionary_locators: v.optional(
          v.pipe(
            v.union([v.array(PronunciationDictionaryVersionLocatorRequestModelSchema), v.null()]),
            v.description(
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            ),
            v.metadata({
              examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
        apply_text_normalization: v.pipe(
          v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
          v.description(
            "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
          ),
          v.metadata({ examples: [true] }),
        ),
        use_pvc_as_ivc: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
          ),
        ),
        previous_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
            ),
          ),
        ),
        next_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
            ),
          ),
        ),
        audio_effects: v.optional(
          v.pipe(
            v.union([EffectsSpecInputSchema, v.null()]),
            v.description(
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueStream: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(AllowedOutputFormatsSchema, 'mp3_44100_128'),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        inputs: v.pipe(
          v.array(DialogueInputSchema),
          v.description(
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          ),
          v.metadata({
            examples: [
              [
                { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
                { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
              ],
            ],
          }),
        ),
        model_id: v.pipe(
          v.optional(v.string(), 'eleven_v3'),
          v.description(
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          ),
        ),
        language_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.union([ToDialogueSettingsResponseModelSchema, v.null()]),
            v.description('Settings controlling the dialogue generation.'),
            v.metadata({ examples: [{ stability: 0.5 }] }),
          ),
        ),
        previous_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            ),
          ),
        ),
        future_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            ),
          ),
        ),
        pronunciation_dictionary_locators: v.optional(
          v.pipe(
            v.union([v.array(PronunciationDictionaryVersionLocatorRequestModelSchema), v.null()]),
            v.description(
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            ),
            v.metadata({
              examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
        apply_text_normalization: v.pipe(
          v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
          v.description(
            "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
          ),
          v.metadata({ examples: [true] }),
        ),
        use_pvc_as_ivc: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
          ),
        ),
        previous_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
            ),
          ),
        ),
        next_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
            ),
          ),
        ),
        audio_effects: v.optional(
          v.pipe(
            v.union([EffectsSpecInputSchema, v.null()]),
            v.description(
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueStreamWithTimestamps: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(AllowedOutputFormatsSchema, 'mp3_44100_128'),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        inputs: v.pipe(
          v.array(DialogueInputSchema),
          v.description(
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          ),
          v.metadata({
            examples: [
              [
                { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
                { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
              ],
            ],
          }),
        ),
        model_id: v.pipe(
          v.optional(v.string(), 'eleven_v3'),
          v.description(
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          ),
        ),
        language_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.union([ToDialogueSettingsResponseModelSchema, v.null()]),
            v.description('Settings controlling the dialogue generation.'),
            v.metadata({ examples: [{ stability: 0.5 }] }),
          ),
        ),
        pronunciation_dictionary_locators: v.optional(
          v.pipe(
            v.union([v.array(PronunciationDictionaryVersionLocatorRequestModelSchema), v.null()]),
            v.description(
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            ),
            v.metadata({
              examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
        apply_text_normalization: v.pipe(
          v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
          v.description(
            "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
          ),
          v.metadata({ examples: [true] }),
        ),
        use_pvc_as_ivc: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
          ),
        ),
        previous_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
            ),
          ),
        ),
        next_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
            ),
          ),
        ),
        previous_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            ),
          ),
        ),
        future_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            ),
          ),
        ),
        audio_effects: v.optional(
          v.pipe(
            v.union([EffectsSpecInputSchema, v.null()]),
            v.description(
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            ),
          ),
        ),
      }),
    )
    .output(StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueWithTimestamps: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(
            v.union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        inputs: v.pipe(
          v.array(DialogueInputSchema),
          v.description(
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          ),
          v.metadata({
            examples: [
              [
                { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
                { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
              ],
            ],
          }),
        ),
        model_id: v.pipe(
          v.optional(v.string(), 'eleven_v3'),
          v.description(
            'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          ),
        ),
        language_code: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            ),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.union([ToDialogueSettingsResponseModelSchema, v.null()]),
            v.description('Settings controlling the dialogue generation.'),
            v.metadata({ examples: [{ stability: 0.5 }] }),
          ),
        ),
        pronunciation_dictionary_locators: v.optional(
          v.pipe(
            v.union([v.array(PronunciationDictionaryVersionLocatorRequestModelSchema), v.null()]),
            v.description(
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            ),
            v.metadata({
              examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
            }),
          ),
        ),
        seed: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
        apply_text_normalization: v.pipe(
          v.optional(v.picklist(['auto', 'on', 'off']), 'auto'),
          v.description(
            "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
          ),
          v.metadata({ examples: [true] }),
        ),
        use_pvc_as_ivc: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            ),
            v.metadata({ examples: [true], deprecated: true }),
          ),
        ),
        previous_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
            ),
          ),
        ),
        next_request_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
            ),
          ),
        ),
        previous_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            ),
          ),
        ),
        future_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
            ),
          ),
        ),
        audio_effects: v.optional(
          v.pipe(
            v.union([EffectsSpecInputSchema, v.null()]),
            v.description(
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
            ),
          ),
        ),
      }),
    )
    .output(AudioWithTimestampsAndVoiceSegmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoiceChangerVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoiceChangerVoiceIdStream: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        optimize_streaming_latency: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        output_format: v.pipe(
          v.optional(
            v.picklist([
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
            ]),
            'mp3_44100_128',
          ),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceCreatePreviews: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(AllowedOutputFormatsSchema, 'mp3_44100_192'),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        voice_description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1000)),
          v.description('Description to use for the created voice.'),
          v.metadata({ examples: ['A sassy squeaky mouse'] }),
        ),
        text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(100), v.maxCodePoints(1000)), v.null()]),
            v.description('Text to generate, text length has to be between 100 and 1000.'),
            v.metadata({
              examples: [
                'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
              ],
            }),
          ),
        ),
        auto_generate_text: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to automatically generate a text suitable for the voice description.',
          ),
        ),
        loudness: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), 0.5),
          v.description(
            'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
          ),
          v.metadata({ examples: [0.5] }),
        ),
        quality: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), 0.9),
          v.description('Higher quality results in better voice output but less variety.'),
          v.metadata({ examples: [0.9] }),
        ),
        seed: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.null(),
            ]),
            v.description(
              'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
            ),
            v.metadata({ examples: [11] }),
          ),
        ),
        guidance_scale: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100)), 5),
          v.description(
            'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
          ),
          v.metadata({ examples: [5] }),
        ),
        should_enhance: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(VoicePreviewsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoice: t.procedure
    .input(BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostSchema)
    .output(VoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceDesign: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(AllowedOutputFormatsSchema, 'mp3_44100_192'),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        voice_description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1000)),
          v.description('Description to use for the created voice.'),
          v.metadata({ examples: ['A sassy squeaky mouse'] }),
        ),
        model_id: v.pipe(
          v.optional(
            v.picklist(['eleven_multilingual_ttv_v2', 'eleven_ttv_v3']),
            'eleven_multilingual_ttv_v2',
          ),
          v.description(
            'Model to use for the voice generation. Possible values: eleven_multilingual_ttv_v2, eleven_ttv_v3.',
          ),
          v.metadata({ examples: ['eleven_multilingual_ttv_v2'] }),
        ),
        text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(100), v.maxCodePoints(1000)), v.null()]),
            v.description('Text to generate, text length has to be between 100 and 1000.'),
            v.metadata({
              examples: [
                'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
              ],
            }),
          ),
        ),
        auto_generate_text: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to automatically generate a text suitable for the voice description.',
          ),
        ),
        loudness: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), 0.5),
          v.description(
            'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
          ),
          v.metadata({ examples: [0.5] }),
        ),
        seed: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.null(),
            ]),
            v.description(
              'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
            ),
            v.metadata({ examples: [11] }),
          ),
        ),
        guidance_scale: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100)), 5),
          v.description(
            'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
          ),
          v.metadata({ examples: [5] }),
        ),
        stream_previews: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
          ),
          v.metadata({ examples: [true] }),
        ),
        should_enhance: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
          ),
          v.metadata({ examples: [true] }),
        ),
        remixing_session_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The remixing session id.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        remixing_session_iteration_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), v.null()]),
            v.description('Higher quality results in better voice output but less variety.'),
            v.metadata({ examples: [0.9] }),
          ),
        ),
        reference_audio_base64: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Reference audio to use for the voice generation. The audio should be base64 encoded. Only supported when using the  eleven_ttv_v3 model.',
            ),
          ),
        ),
        prompt_strength: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
            v.description(
              'Controls the balance of prompt versus reference audio when generating voice samples. 0 means almost no prompt influence, 1 means almost no reference audio influence. Only supported when using the eleven_ttv_v3 model.',
            ),
            v.metadata({ examples: [0.25] }),
          ),
        ),
      }),
    )
    .output(VoicePreviewsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceVoiceIdRemix: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        output_format: v.pipe(
          v.optional(AllowedOutputFormatsSchema, 'mp3_44100_192'),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        voice_description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(1000)),
          v.description('Description of the changes to make to the voice.'),
          v.metadata({ examples: ['Make the voice have a higher pitch.'] }),
        ),
        text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(100), v.maxCodePoints(1000)), v.null()]),
            v.description('Text to generate, text length has to be between 100 and 1000.'),
            v.metadata({
              examples: [
                'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
              ],
            }),
          ),
        ),
        auto_generate_text: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to automatically generate a text suitable for the voice description.',
          ),
        ),
        loudness: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(-1), v.maxValue(1)), 0.5),
          v.description(
            'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
          ),
          v.metadata({ examples: [0.5] }),
        ),
        seed: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.null(),
            ]),
            v.description(
              'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
            ),
            v.metadata({ examples: [11] }),
          ),
        ),
        guidance_scale: v.pipe(
          v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100)), 2),
          v.description(
            'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
          ),
          v.metadata({ examples: [5] }),
        ),
        stream_previews: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
          ),
          v.metadata({ examples: [true] }),
        ),
        remixing_session_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The remixing session id.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        remixing_session_iteration_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        prompt_strength: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
            v.description(
              'Controls the balance of prompt versus reference audio when generating voice samples. 0 means almost no prompt influence, 1 means almost no reference audio influence. Only supported when using the eleven_ttv_v3 model.',
            ),
            v.metadata({ examples: [0.25] }),
          ),
        ),
      }),
    )
    .output(VoicePreviewsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TextToVoiceGeneratedVoiceIdStream: t.procedure
    .input(
      v.object({
        generated_voice_id: v.pipe(
          v.string(),
          v.description('The generated_voice_id to stream.'),
          v.metadata({ examples: ['37HceQefKmEi3bGovXjL'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1User: t.procedure.output(UserResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UserSubscription: t.procedure.output(ExtendedSubscriptionResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VoicesCollections: t.procedure
    .output(GetUserVoiceCollectionsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesCollections: t.procedure
    .input(BodyCreateVoiceCollectionV1VoicesCollectionsPostSchema)
    .output(UserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesCollectionsCollectionId: t.procedure
    .input(v.object({ collection_id: v.pipe(v.string(), v.description('Collection ID.')) }))
    .output(UserVoiceCollectionResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesCollectionsCollectionId: t.procedure
    .input(v.object({ collection_id: v.pipe(v.string(), v.description('Collection ID.')) }))
    .output(DeleteUserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1VoicesCollectionsCollectionId: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.description('Collection ID.')),
        title: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()]),
            v.description('Title of the collection to create/update.'),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()]),
            v.description('Icon of the collection to create/update.'),
          ),
        ),
      }),
    )
    .output(UserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesCollectionsCollectionIdVoiceVoiceId: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.description('Collection ID.')),
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(AddVoiceToUserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesCollectionsCollectionIdVoiceVoiceId: t.procedure
    .input(
      v.object({
        collection_id: v.pipe(v.string(), v.description('Collection ID.')),
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(RemoveVoiceFromUserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesSettingsDefault: t.procedure.output(VoiceSettingsResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1VoicesVoiceIdSettings: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(VoiceSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdSettingsEdit: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        stability: v.pipe(
          v.optional(v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]), 0.5),
          v.description(
            'Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion.',
          ),
        ),
        use_speaker_boost: v.pipe(
          v.optional(v.union([v.boolean(), v.null()]), true),
          v.description(
            'This setting boosts the similarity to the original speaker. Using this setting requires a slightly higher computational load, which in turn increases latency.',
          ),
        ),
        similarity_boost: v.pipe(
          v.optional(v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]), 0.75),
          v.description(
            'Determines how closely the AI should adhere to the original voice when attempting to replicate it.',
          ),
        ),
        style: v.pipe(
          v.optional(v.union([v.number(), v.null()]), 0),
          v.description(
            'Determines the style exaggeration of the voice. This setting attempts to amplify the style of the original speaker. It does consume additional computational resources and might increase latency if set to anything other than 0.',
          ),
        ),
        speed: v.pipe(
          v.optional(v.union([v.number(), v.null()]), 1),
          v.description(
            'Adjusts the speed of the voice. A value of 1.0 is the default speed, while values less than 1.0 slow down the speech, and values greater than 1.0 speed it up.',
          ),
        ),
        clone_strength: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(0), v.maxValue(1)), v.null()]),
            v.description(
              'Controls how closely the output matches your professional voice clone samples (0–1). Lower values sound more versatile, while higher values preserve more of the original voice characteristics. We recommend 0 for most use cases, but if you do run into issues 0.5 could be a good fallback. Applies only to professional voice clones fine-tuned for the selected v4 model.',
            ),
          ),
        ),
      }),
    )
    .output(EditVoiceSettingsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesAccents: t.procedure
    .input(
      v.partial(
        v.object({
          language: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('If provided, only accents for this language code are returned.'),
            v.metadata({ examples: ['en'] }),
          ),
          model_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.',
            ),
            v.metadata({ examples: ['eleven_v3'] }),
          ),
        }),
      ),
    )
    .output(GetVoiceAccentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Voices: t.procedure
    .input(
      v.object({
        show_legacy: v.pipe(
          v.optional(v.union([v.boolean(), v.null()]), false),
          v.description(
            'If set to true, legacy premade voices will be included in responses from /v1/voices',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(GetVoicesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        with_settings: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'This parameter is now deprecated. It is ignored and will be removed in a future version.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
    )
    .output(VoiceResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(DeleteVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdEdit: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(EditVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdReplicateToIsolatedEnvironment: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        target_workspace_id: v.pipe(
          v.string(),
          v.description(
            "ID of the workspace to replicate the voice into. It must belong to the same consolidated billing group as the calling workspace; the target's data residency is derived from that link.",
          ),
        ),
        preserve_voice_id: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When true (default) the replicated voice keeps the same voice ID in the target residency; set to false to assign a new voice ID.',
          ),
        ),
      }),
    )
    .output(ReplicateVoiceToIsolatedEnvironmentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesAdd: t.procedure.output(AddVoiceIVCResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1VoicesAddPublicUserIdVoiceId: t.procedure
    .input(
      v.object({
        public_user_id: v.pipe(
          v.string(),
          v.description('Public user ID used to publicly identify ElevenLabs users.'),
          v.metadata({
            examples: ['63e06b7e7cafdc46be4d2e0b3f045940231ae058d508589653d74d1265a574ca'],
          }),
        ),
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        new_name: v.pipe(
          v.string(),
          v.description(
            'The name that identifies this voice. This will be displayed in the dropdown of the website.',
          ),
          v.metadata({ examples: ['John Smith'] }),
        ),
        bookmarked: v.optional(v.boolean(), true),
      }),
    )
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioPodcasts: t.procedure
    .input(BodyCreatePodcastV1StudioPodcastsPostSchema)
    .output(PodcastProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdPronunciationDictionaries: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        pronunciation_dictionary_locators: v.pipe(
          v.array(PronunciationDictionaryVersionLocatorDBModelSchema),
          v.description(
            'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
          ),
          v.metadata({
            examples: [
              [
                '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
              ],
            ],
          }),
        ),
        invalidate_affected_text: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'This will automatically mark text in this project for reconversion when the new dictionary applies or the old one no longer does.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(CreatePronunciationDictionaryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjects: t.procedure.output(GetProjectsResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1StudioProjects: t.procedure.output(AddProjectResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1StudioProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        share_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The share ID of the project')),
        ),
      }),
    )
    .output(ProjectExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the Studio project, used for identification only.'),
          v.metadata({ examples: ['Project 1'] }),
        ),
        default_title_voice_id: v.pipe(
          v.string(),
          v.description('The voice_id that corresponds to the default voice used for new titles.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        default_paragraph_voice_id: v.pipe(
          v.string(),
          v.description(
            'The voice_id that corresponds to the default voice used for new paragraphs.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        title: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            ),
            v.metadata({ examples: ['Romeo and Juliet'] }),
          ),
        ),
        author: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            ),
            v.metadata({ examples: ['William Shakespeare'] }),
          ),
        ),
        isbn_number: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            ),
            v.metadata({ examples: ['0-306-40615-2'] }),
          ),
        ),
        volume_normalization: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(EditProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StudioProjectsProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(DeleteProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdContent: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(EditProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdConvert: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ConvertProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdSnapshots: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ProjectSnapshotsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdSnapshotsProjectSnapshotId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        project_snapshot_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project snapshot.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ProjectSnapshotExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStream: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        project_snapshot_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project snapshot.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        convert_to_mpeg: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to convert the audio to mpeg format.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchive: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        project_snapshot_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project snapshot.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChapters: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(GetChaptersResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChapters: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the chapter, used for identification only.'),
          v.metadata({ examples: ['Chapter 1'] }),
        ),
        from_url: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
            ),
            v.metadata({ examples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'] }),
          ),
        ),
      }),
    )
    .output(AddChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ChapterWithContentResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The name of the chapter, used for identification only.'),
            v.metadata({ examples: ['Chapter 1'] }),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.union([ChapterContentInputModelSchema, v.null()]),
            v.description('The chapter content to use.'),
          ),
        ),
      }),
    )
    .output(EditChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(DeleteChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterIdConvert: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ConvertChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshots: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ChapterSnapshotsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_snapshot_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter snapshot.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ChapterSnapshotExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStream: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chapter_snapshot_id: v.pipe(
          v.string(),
          v.description('The ID of the chapter snapshot.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        convert_to_mpeg: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to convert the audio to mpeg format.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdMutedTracks: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(ProjectMutedTracksResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNative: t.procedure
    .output(AudioNativeCreateProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AudioNativeProjectIdSettings: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(GetAudioNativeProjectSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNativeProjectIdContent: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('The ID of the Studio project.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(AudioNativeEditContentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNativeContent: t.procedure
    .input(BodyUpdateAudioNativeContentFromURLV1AudioNativeContentPostSchema)
    .output(AudioNativeEditContentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProject: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.description(
            'Number of projects per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status.',
            ),
          ),
        ),
        sort_direction: v.pipe(
          v.optional(v.picklist(['ASCENDING', 'DESCENDING']), 'DESCENDING'),
          v.description('Sort by creation time; newest first by default.'),
        ),
      }),
    )
    .output(DubbingProjectListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProject: t.procedure.output(DubbingProjectResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DubbingProjectProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('Identifier of the dubbing project to fetch.'),
        ),
      }),
    )
    .output(DubbingProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(
          v.string(),
          v.description('Identifier of the dubbing project to delete.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguage: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the parent dubbing project.')),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.description(
            'Number of language targets per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Filter to targets in this status: `queued`, `processing`, `completed`, `stale`, or `failed`. Omit to return every status.',
            ),
          ),
        ),
      }),
    )
    .output(DubbingLanguageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdLanguage: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the parent dubbing project.')),
        target_language: v.pipe(
          v.string(),
          v.description(
            "BCP-47 language tag to dub the project into (for example, `fr` or `es-MX`). Must be one of the [languages the project's dubbing model supports](https://elevenlabs.io/docs/help-center/product/dubbing/which-languages-are-supported-in-dubbing), and a region-qualified tag must be one of the supported dialects.",
          ),
        ),
        voice_settings: v.optional(
          v.pipe(
            v.union([VoiceSettingsSchema, v.null()]),
            v.description(
              'Voice settings applied to every speaker in this language. Omit to use the defaults.',
            ),
          ),
        ),
        translations: v.optional(
          v.pipe(
            v.union([v.record(v.string(), v.string()), v.null()]),
            v.description(
              "Enterprise only. Optional translations to use instead of machine translation. A map from each source segment's `external_id` (or its `id`, if you supplied none) to the translated text; every source segment must be covered exactly once. At most 20,000 entries, totaling at most 4 MiB of text. See [Bring your own transcript](https://elevenlabs.io/docs/eleven-api/guides/how-to/dubbing/bring-your-own-transcript).",
            ),
          ),
        ),
      }),
    )
    .output(DubbingLanguageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguageLanguageId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the parent dubbing project.')),
        language_id: v.pipe(
          v.string(),
          v.description('Identifier of the language target to fetch.'),
        ),
      }),
    )
    .output(DubbingLanguageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectIdLanguageLanguageId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the parent dubbing project.')),
        language_id: v.pipe(
          v.string(),
          v.description('Identifier of the language target to delete.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdTranscript: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
      }),
    )
    .output(DubbingSourceTranscriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        segment_id: v.pipe(v.string(), v.description('Identifier of the segment to remove.')),
      }),
    )
    .output(DubbingTranscriptRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdTranscriptSegmentSegmentId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        segment_id: v.pipe(v.string(), v.description('Identifier of the segment to edit.')),
        text: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('New text for the segment.')),
        ),
        speaker_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('New speaker ID for the segment.')),
        ),
        start_s: v.optional(
          v.pipe(v.union([v.number(), v.null()]), v.description('New start time, in seconds.')),
        ),
        end_s: v.optional(
          v.pipe(v.union([v.number(), v.null()]), v.description('New end time, in seconds.')),
        ),
      }),
    )
    .output(DubbingSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdTranscriptSegments: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        segments: v.pipe(
          v.record(v.string(), DubbingSegmentUpdateRequestSchema),
          v.description(
            'Map of segment ID to the partial update to apply to that segment. At least one entry and at most 500.',
          ),
        ),
      }),
    )
    .output(DubbingBulkSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdTranscriptSegment: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        text: v.pipe(v.string(), v.description('The text of the new segment.')),
        speaker_id: v.pipe(v.string(), v.description("Identifier of the segment's speaker.")),
        start_s: v.pipe(v.number(), v.description('Start time of the segment, in seconds.')),
        end_s: v.pipe(v.number(), v.description('End time of the segment, in seconds.')),
      }),
    )
    .output(DubbingSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguageLanguageIdTranscript: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        language_id: v.pipe(v.string(), v.description('Identifier of the language target.')),
      }),
    )
    .output(DubbingTargetTranscriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        language_id: v.pipe(v.string(), v.description('Identifier of the language target.')),
        segment_id: v.pipe(v.string(), v.description('Identifier of the segment to edit.')),
        translation: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('New translated text, or null to mark the segment for re-translation.'),
          ),
        ),
      }),
    )
    .output(DubbingTargetSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegments: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        language_id: v.pipe(v.string(), v.description('Identifier of the language target.')),
        segments: v.pipe(
          v.record(v.string(), DubbingTargetSegmentUpdateRequestSchema),
          v.description(
            'Map of segment ID to the translation edit to apply to that segment. At least one entry and at most 500.',
          ),
        ),
      }),
    )
    .output(DubbingBulkTargetSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerate: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.description('Identifier of the dubbing project.')),
        language_id: v.pipe(v.string(), v.description('Identifier of the language target.')),
      }),
    )
    .output(DubbingRegenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingResourceDubbingId: t.procedure
    .input(
      v.object({ dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')) }),
    )
    .output(DubbingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdLanguage: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        language: v.pipe(v.union([v.string(), v.null()]), v.description('The Target language.')),
      }),
    )
    .output(LanguageAddedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegment: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        speaker_id: v.pipe(v.string(), v.description('ID of the speaker.')),
        start_time: v.number(),
        end_time: v.number(),
        text: v.optional(v.union([v.string(), v.null()])),
        translations: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
      }),
    )
    .output(SegmentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguage: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segment_id: v.pipe(v.string(), v.description('ID of the segment')),
        language: v.pipe(v.string(), v.description('ID of the language.')),
        start_time: v.optional(v.union([v.number(), v.null()])),
        end_time: v.optional(v.union([v.number(), v.null()])),
        text: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(SegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdMigrateSegments: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segment_ids: v.array(v.string()),
        speaker_id: v.string(),
      }),
    )
    .output(SegmentMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingResourceDubbingIdSegmentSegmentId: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segment_id: v.pipe(v.string(), v.description('ID of the segment')),
      }),
    )
    .output(SegmentDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdTranscribe: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segments: v.pipe(
          v.array(v.string()),
          v.description('Transcribe this specific list of segments.'),
        ),
      }),
    )
    .output(SegmentTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdTranslate: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segments: v.pipe(
          v.array(v.string()),
          v.description('Translate only this list of segments.'),
        ),
        languages: v.pipe(
          v.union([v.array(v.string()), v.null()]),
          v.description('Translate only these languages for each segment.'),
        ),
      }),
    )
    .output(SegmentTranslationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdDub: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        segments: v.pipe(v.array(v.string()), v.description('Dub only this list of segments.')),
        languages: v.pipe(
          v.union([v.array(v.string()), v.null()]),
          v.description('Dub only these languages for each segment.'),
        ),
      }),
    )
    .output(SegmentDubResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingResourceDubbingIdSpeakerSpeakerId: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        speaker_id: v.pipe(v.string(), v.description('ID of the speaker.')),
        speaker_name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Name to attribute to this speaker.'),
          ),
        ),
        voice_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone'].",
            ),
          ),
        ),
        voice_stability: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description(
              'For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0].',
            ),
          ),
        ),
        voice_similarity: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description(
              'For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
            ),
          ),
        ),
        voice_style: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description(
              'For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
            ),
          ),
        ),
        languages: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Languages to apply these changes to. If empty, will apply to all languages.',
            ),
          ),
        ),
      }),
    )
    .output(SpeakerUpdatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdSpeaker: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        speaker_name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Name to attribute to this speaker.'),
          ),
        ),
        voice_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone'].",
            ),
          ),
        ),
        voice_stability: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description(
              'For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0].',
            ),
          ),
        ),
        voice_similarity: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description(
              'For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
            ),
          ),
        ),
        voice_style: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description(
              'For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
            ),
          ),
        ),
      }),
    )
    .output(SpeakerCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoices: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        speaker_id: v.pipe(v.string(), v.description('ID of the speaker.')),
      }),
    )
    .output(SimilarVoicesForSpeakerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdRenderLanguage: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        language: v.pipe(
          v.string(),
          v.description(
            "The target language code to render, eg. 'es'. To render the source track use 'original'.",
          ),
        ),
        render_type: v.pipe(
          RenderTypeSchema,
          v.description(
            "The type of the render. One of ['mp4', 'aac', 'mp3', 'wav', 'aaf', 'tracks_zip', 'clips_zip']",
          ),
        ),
        normalize_volume: v.pipe(
          v.optional(v.union([v.boolean(), v.null()]), false),
          v.description('Whether to normalize the volume of the rendered audio.'),
        ),
      }),
    )
    .output(DubbingRenderResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Dubbing: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 100),
          v.description('How many dubs to return at maximum. Can not exceed 200, defaults to 100.'),
        ),
        dubbing_status: v.optional(
          v.pipe(
            v.picklist(['dubbing', 'dubbed', 'failed']),
            v.description('What state the dub is currently in.'),
          ),
        ),
        dubbing_statuses: v.optional(
          v.pipe(
            v.union([
              v.array(v.picklist(['queued', 'preparing', 'dubbing', 'dubbed', 'failed'])),
              v.null(),
            ]),
            v.description('Filter by dubbing status.'),
          ),
        ),
        dubbing_models: v.optional(
          v.pipe(
            v.union([v.array(v.picklist(['dubbing_v1', 'dubbing_v2'])), v.null()]),
            v.description('Filter by dubbing model generation.'),
          ),
        ),
        target_language_codes: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter by target language code.'),
          ),
        ),
        creation_sources: v.optional(
          v.pipe(
            v.union([v.array(v.picklist(['flow_node', 'dubbing_ui', 'dubbing_api'])), v.null()]),
            v.description('Filter by dubbing creation source.'),
          ),
        ),
        filter_by_creator: v.pipe(
          v.optional(v.picklist(['personal', 'others', 'all']), 'all'),
          v.description(
            'Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.',
          ),
          v.metadata({ examples: ['all'] }),
        ),
        order_by: v.pipe(
          v.optional(v.picklist(['created_at', 'name']), 'created_at'),
          v.description('The field to use for ordering results from this query.'),
        ),
        order_direction: v.pipe(
          v.optional(v.picklist(['DESCENDING', 'ASCENDING']), 'DESCENDING'),
          v.description('The order direction to use for results from this query.'),
        ),
      }),
    )
    .output(DubbingMetadataPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Dubbing: t.procedure.output(DoDubbingResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DubbingDubbingId: t.procedure
    .input(
      v.object({ dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')) }),
    )
    .output(DubbingMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingDubbingId: t.procedure
    .input(
      v.object({ dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')) }),
    )
    .output(DeleteDubbingResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdAudioLanguageCode: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        language_code: v.pipe(v.string(), v.description('ID of the language.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdTranscriptLanguageCode: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        language_code: v.pipe(
          v.string(),
          v.description(
            "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
          ),
          v.metadata({ examples: ['source', 'en', 'fra'] }),
        ),
        format_type: v.pipe(
          v.optional(v.picklist(['srt', 'webvtt', 'json']), 'srt'),
          v.description(
            "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
          ),
        ),
      }),
    )
    .output(v.union([DubbingTranscriptResponseModelSchema, v.string()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatType: t.procedure
    .input(
      v.object({
        dubbing_id: v.pipe(v.string(), v.description('ID of the dubbing project.')),
        language_code: v.pipe(
          v.string(),
          v.description(
            "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
          ),
          v.metadata({ examples: ['source', 'en', 'fra'] }),
        ),
        format_type: v.pipe(
          v.picklist(['srt', 'webvtt', 'json']),
          v.description(
            "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
          ),
          v.metadata({ examples: ['srt', 'webvtt', 'json'] }),
        ),
      }),
    )
    .output(DubbingTranscriptsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure.output(v.array(ModelResponseModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ContentProvenanceWatermark: t.procedure.output(WatermarkCheckSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SimilarVoices: t.procedure
    .input(
      v.partial(
        v.object({
          category: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Voice category used for filtering'),
            v.metadata({ examples: ['professional'] }),
          ),
          gender: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Gender used for filtering'),
            v.metadata({ examples: ['male'] }),
          ),
          age: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Age used for filtering'),
            v.metadata({ examples: ['young'] }),
          ),
          use_cases: v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Use-case used for filtering'),
            v.metadata({ examples: ['audiobook'] }),
          ),
          min_notice_period_days: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Filter voices with a minimum notice period of the given number of days.',
            ),
            v.metadata({ examples: [30] }),
          ),
          include_custom_rates: v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Include/exclude voices with custom rates'),
            v.metadata({ examples: [true] }),
          ),
          include_live_moderated: v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Include/exclude voices that are live moderated'),
            v.metadata({ examples: [true] }),
          ),
          owner_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter voices by public owner ID'),
            v.metadata({
              examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
            }),
          ),
        }),
      ),
    )
    .output(GetLibraryVoicesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedVoices: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 30),
          v.description(
            'How many shared voices to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        category: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Voice category used for filtering'),
            v.metadata({ examples: ['professional'] }),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Gender used for filtering'),
            v.metadata({ examples: ['male'] }),
          ),
        ),
        age: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Age used for filtering'),
            v.metadata({ examples: ['young'] }),
          ),
        ),
        accent: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Accent used for filtering'),
            v.metadata({ examples: ['american'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Language used for filtering'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Locale used for filtering'),
            v.metadata({ examples: ['en-US'] }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Search term used for filtering'),
            v.metadata({ examples: ['tiktok'] }),
          ),
        ),
        use_cases: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Use-case used for filtering'),
            v.metadata({ examples: ['audiobook'] }),
          ),
        ),
        descriptives: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Search term used for filtering'),
            v.metadata({ examples: ['tiktok'] }),
          ),
        ),
        featured: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Filter featured voices'),
          v.metadata({ examples: [true] }),
        ),
        min_notice_period_days: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Filter voices with a minimum notice period of the given number of days.',
            ),
            v.metadata({ examples: [30] }),
          ),
        ),
        include_custom_rates: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Include/exclude voices with custom rates'),
            v.metadata({ examples: [true] }),
          ),
        ),
        include_live_moderated: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Include/exclude voices that are live moderated'),
            v.metadata({ examples: [true] }),
          ),
        ),
        reader_app_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Filter voices that are enabled for the reader app'),
          v.metadata({ examples: [true] }),
        ),
        owner_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter voices by public owner ID'),
            v.metadata({
              examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
            }),
          ),
        ),
        sort: v.pipe(
          v.optional(v.union([v.string(), v.null()]), 'created_date'),
          v.description(
            'Sort criteria. Must be one of: created_date, usage_character_count_1y, trending, cloned_by_count.',
          ),
          v.metadata({ examples: ['created_date'] }),
        ),
        page: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(GetLibraryVoicesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsageCharacterStats: t.procedure
    .input(
      v.object({
        start_unix: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'UTC Unix timestamp for the start of the usage window, in milliseconds. To include the first day of the window, the timestamp should be at 00:00:00 of that day.',
          ),
          v.metadata({ examples: ['1685574000'] }),
        ),
        end_unix: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'UTC Unix timestamp for the end of the usage window, in milliseconds. To include the last day of the window, the timestamp should be at 23:59:59 of that day.',
          ),
          v.metadata({ examples: ['1688165999'] }),
        ),
        include_workspace_metrics: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether or not to include the statistics of the entire workspace.'),
        ),
        breakdown_type: v.pipe(
          v.optional(BreakdownTypesSchema, 'none'),
          v.description(
            'How to break down the information. Cannot be "user" if include_workspace_metrics is False.',
          ),
        ),
        aggregation_interval: v.pipe(
          v.optional(UsageAggregationIntervalSchema, 'day'),
          v.description(
            'How to aggregate usage data over time. Can be "hour", "day", "week", "month", or "cumulative".',
          ),
        ),
        aggregation_bucket_size: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Aggregation bucket size in seconds. Overrides the aggregation interval.',
            ),
          ),
        ),
        metric: v.pipe(
          v.optional(MetricTypeSchema, 'credits'),
          v.description('Which metric to aggregate.'),
        ),
      }),
    )
    .output(UsageCharactersResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesAddFromFile: t.procedure
    .output(AddPronunciationDictionaryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesAddFromRules: t.procedure
    .input(BodyAddAPronunciationDictionaryV1PronunciationDictionariesAddFromRulesPostSchema)
    .output(AddPronunciationDictionaryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionariesPronunciationDictionaryId: t.procedure
    .input(
      v.object({
        pronunciation_dictionary_id: v.pipe(
          v.string(),
          v.description('The id of the pronunciation dictionary'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(GetPronunciationDictionaryWithRulesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PronunciationDictionariesPronunciationDictionaryId: t.procedure
    .input(
      v.object({
        pronunciation_dictionary_id: v.pipe(
          v.string(),
          v.description('The id of the pronunciation dictionary'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to archive the pronunciation dictionary.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the pronunciation dictionary, used for identification only.',
            ),
            v.metadata({ examples: ['My Dictionary'] }),
          ),
        ),
      }),
    )
    .output(GetPronunciationDictionaryMetadataResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdSetRules: t.procedure
    .input(
      v.object({
        pronunciation_dictionary_id: v.pipe(
          v.string(),
          v.description('The id of the pronunciation dictionary'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        rules: v.pipe(
          v.array(
            v.union([
              PronunciationDictionaryAliasRuleRequestModelSchema,
              PronunciationDictionaryPhonemeRuleRequestModelSchema,
            ]),
          ),
          v.description(
            "List of pronunciation rules. Rule can be either:\n    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }\n    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }",
          ),
          v.metadata({
            examples: [
              "\n    [\n        {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b' },\n        {'string_to_replace': 'c', 'type': 'phoneme', 'phoneme': 'd', 'alphabet': 'ipa' }\n    ]",
            ],
          }),
        ),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdAddRules: t.procedure
    .input(
      v.object({
        pronunciation_dictionary_id: v.pipe(
          v.string(),
          v.description('The id of the pronunciation dictionary'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        rules: v.pipe(
          v.array(
            v.union([
              PronunciationDictionaryAliasRuleRequestModelSchema,
              PronunciationDictionaryPhonemeRuleRequestModelSchema,
            ]),
          ),
          v.description(
            "List of pronunciation rules. Rule can be either:\n    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }\n    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }",
          ),
          v.metadata({
            examples: [
              "\n    [\n        {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b' },\n        {'string_to_replace': 'c', 'type': 'phoneme', 'phoneme': 'd', 'alphabet': 'ipa' }\n    ]",
            ],
          }),
        ),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRules: t.procedure
    .input(
      v.object({
        pronunciation_dictionary_id: v.pipe(
          v.string(),
          v.description('The id of the pronunciation dictionary'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        rule_strings: v.pipe(
          v.array(v.string()),
          v.description('List of strings to remove from the pronunciation dictionary.'),
          v.metadata({ examples: ["['a', 'b']"] }),
        ),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionariesDictionaryIdVersionIdDownload: t.procedure
    .input(
      v.object({
        dictionary_id: v.pipe(
          v.string(),
          v.description('The id of the pronunciation dictionary'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        version_id: v.pipe(
          v.string(),
          v.description('The id of the pronunciation dictionary version'),
          v.metadata({ examples: ['BdF0s0aZ3oFoKnDYdTox'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionaries: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many pronunciation dictionaries to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        sort: v.pipe(
          v.optional(
            v.union([v.picklist(['creation_time_unix', 'name']), v.null()]),
            'creation_time_unix',
          ),
          v.description("Which field to sort by, one of 'created_at_unix' or 'name'."),
          v.metadata({ examples: ['creation_time_unix'] }),
        ),
        sort_direction: v.pipe(
          v.optional(v.union([v.string(), v.null()]), 'DESCENDING'),
          v.description("Which direction to sort the voices in. 'ascending' or 'descending'."),
          v.metadata({ examples: ['descending'] }),
        ),
        include_archived: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to include archived pronunciation dictionaries in the response.'),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(GetPronunciationDictionariesMetadataResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesApiKeysDisable: t.procedure
    .input(
      v.object({
        api_key_name: v.pipe(
          v.string(),
          v.description(
            'Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesApiKeysThirdPartyDisabling: t.procedure
    .input(
      BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountUserIdApiKeys: t.procedure
    .input(v.object({ service_account_user_id: v.string() }))
    .output(WorkspaceApiKeyListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsServiceAccountUserIdApiKeys: t.procedure
    .input(
      v.object({
        service_account_user_id: v.string(),
        name: v.string(),
        permissions: v.pipe(
          v.union([v.array(PermissionTypeSchema), v.literal('all')]),
          v.description('The permissions of the XI API.'),
        ),
        character_limit: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit.',
            ),
          ),
        ),
        allowed_ips: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)), v.null()]),
            v.description(
              'List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. \'10.0.0.0/24\') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it.',
            ),
          ),
        ),
        third_party_disable_allowed: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
            ),
          ),
        ),
        tts_concurrency_limit: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers.',
            ),
          ),
        ),
        dubbing_concurrency_limit: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.',
            ),
          ),
        ),
        music_concurrency_limit: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Maximum concurrent music generation requests for this API key. Only available for enterprise customers.',
            ),
          ),
        ),
        expires_at_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
            ),
            v.metadata({ examples: [1735689600] }),
          ),
        ),
      }),
    )
    .output(WorkspaceCreateApiKeyResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: t.procedure
    .input(v.object({ service_account_user_id: v.string(), api_key_id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: t.procedure
    .input(
      v.object({
        service_account_user_id: v.string(),
        api_key_id: v.string(),
        is_enabled: v.pipe(
          v.optional(v.union([v.boolean(), v.literal('no_update')]), 'no_update'),
          v.description('Whether to enable or disable the API key.'),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The name of the XI API key to use (used for identification purposes only).',
            ),
            v.metadata({ examples: ['Sneaky Fox'] }),
          ),
        ),
        permissions: v.pipe(
          v.optional(
            v.union([v.array(PermissionTypeSchema), v.picklist(['all', 'no_update'])]),
            'no_update',
          ),
          v.description('The permissions of the XI API.'),
        ),
        character_limit: v.pipe(
          v.optional(
            v.union([
              v.pipe(v.number(), v.integer()),
              v.picklist(['clear', 'no_update']),
              v.null(),
            ]),
            'no_update',
          ),
          v.description(
            'The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit.',
          ),
        ),
        allowed_ips: v.pipe(
          v.optional(
            v.union([
              v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
              v.picklist(['clear', 'no_update']),
            ]),
            'no_update',
          ),
          v.description(
            'List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. \'10.0.0.0/24\') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it.',
          ),
        ),
        third_party_disable_allowed: v.pipe(
          v.optional(v.union([v.boolean(), v.picklist(['clear', 'no_update'])]), 'no_update'),
          v.description(
            'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
          ),
        ),
        tts_concurrency_limit: v.pipe(
          v.optional(
            v.union([
              v.pipe(v.number(), v.integer()),
              v.picklist(['clear', 'no_update']),
              v.null(),
            ]),
            'no_update',
          ),
          v.description(
            'Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers.',
          ),
        ),
        dubbing_concurrency_limit: v.pipe(
          v.optional(
            v.union([
              v.pipe(v.number(), v.integer()),
              v.picklist(['clear', 'no_update']),
              v.null(),
            ]),
            'no_update',
          ),
          v.description(
            'Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.',
          ),
        ),
        music_concurrency_limit: v.pipe(
          v.optional(
            v.union([
              v.pipe(v.number(), v.integer()),
              v.picklist(['clear', 'no_update']),
              v.null(),
            ]),
            'no_update',
          ),
          v.description(
            'Maximum concurrent music generation requests for this API key. Only available for enterprise customers.',
          ),
        ),
        expires_at_unix: v.pipe(
          v.optional(
            v.union([v.pipe(v.number(), v.integer()), v.picklist(['clear', 'no_update'])]),
            'no_update',
          ),
          v.description(
            'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
          ),
          v.metadata({ examples: [1735689600] }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisable: t.procedure
    .input(v.object({ service_account_user_id: v.string(), api_key_id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceAuditLogs: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
          v.description('Maximum number of entries per page'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Cursor for the next page (from previous response)'),
          ),
        ),
        time_from_unix_ms: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Only include entries at or after this time (ms since epoch)'),
          ),
        ),
        time_to_unix_ms: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Only include entries at or before this time (ms since epoch)'),
          ),
        ),
        actor_uid: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by actor user ID')),
        ),
        class_name: v.optional(
          v.pipe(
            v.union([AuditClassNameSchema, v.null()]),
            v.description('Filter by OCSF event class name'),
          ),
        ),
        activity_name: v.optional(
          v.pipe(
            v.union([AuditActivityNameSchema, v.null()]),
            v.description('Filter by audit activity name'),
          ),
        ),
      }),
    )
    .output(WorkspaceAuditLogsPageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceAuthConnections: t.procedure.output(ListAuthConnectionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1WorkspaceAuthConnections: t.procedure
    .input(
      v.pipe(
        v.union([
          CreateOAuth2ClientCredsRequestSchema,
          CreateCustomHeaderAuthRequestSchema,
          CreateBasicAuthRequestSchema,
          CreateBearerAuthRequestSchema,
          CreateOAuth2JWTRequestSchema,
          CreatePrivateKeyJWTRequestSchema,
          CreateMTLSAuthRequestSchema,
        ]),
        v.description('Auth connection to create'),
      ),
    )
    .output(
      v.pipe(
        v.union([
          v.intersect([
            OAuth2ClientCredsResponseSchema,
            v.object({ auth_type: v.literal('oauth2_client_credentials') }),
          ]),
          v.intersect([
            RefreshTokenAuthResponseSchema,
            v.object({ auth_type: v.literal('refresh_token_auth') }),
          ]),
          v.intersect([BasicAuthResponseSchema, v.object({ auth_type: v.literal('basic_auth') })]),
          v.intersect([
            BearerAuthResponseSchema,
            v.object({ auth_type: v.literal('bearer_auth') }),
          ]),
          v.intersect([OAuth2JWTResponseSchema, v.object({ auth_type: v.literal('oauth2_jwt') })]),
          v.intersect([
            PrivateKeyJWTResponseSchema,
            v.object({ auth_type: v.literal('private_key_jwt') }),
          ]),
          v.intersect([MTLSAuthResponseSchema, v.object({ auth_type: v.literal('mtls') })]),
          v.intersect([
            CustomHeaderAuthResponseSchema,
            v.object({ auth_type: v.literal('custom_header_auth') }),
          ]),
          v.intersect([
            ApiIntegrationOAuth2AuthCodeResponseSchema,
            v.object({ auth_type: v.literal('api_integration_oauth2_auth_code') }),
          ]),
          v.intersect([
            ApiIntegrationOAuth2CustomAppResponseSchema,
            v.object({ auth_type: v.literal('api_integration_oauth2_custom_app') }),
          ]),
          v.intersect([
            WhatsAppAuthResponseSchema,
            v.object({ auth_type: v.literal('whatsapp_auth') }),
          ]),
          v.intersect([
            SlackBotAuthResponseSchema,
            v.object({ auth_type: v.literal('slack_bot_auth') }),
          ]),
          v.intersect([
            UrlSecretAuthResponseSchema,
            v.object({ auth_type: v.literal('url_secret') }),
          ]),
        ]),
        v.description('The type of auth connection config'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceAuthConnectionsAuthConnectionId: t.procedure
    .input(v.object({ auth_connection_id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspaceAuthConnectionsAuthConnectionId: t.procedure
    .input(
      v.object({
        auth_connection_id: v.string(),
        body: v.pipe(
          v.union([
            UpdateOAuth2ClientCredsRequestSchema,
            UpdateBasicAuthRequestSchema,
            UpdateBearerAuthRequestSchema,
            UpdateOAuth2JWTRequestSchema,
          ]),
          v.description('Updated auth connection fields'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.union([
          v.intersect([
            OAuth2ClientCredsResponseSchema,
            v.object({ auth_type: v.literal('oauth2_client_credentials') }),
          ]),
          v.intersect([
            RefreshTokenAuthResponseSchema,
            v.object({ auth_type: v.literal('refresh_token_auth') }),
          ]),
          v.intersect([BasicAuthResponseSchema, v.object({ auth_type: v.literal('basic_auth') })]),
          v.intersect([
            BearerAuthResponseSchema,
            v.object({ auth_type: v.literal('bearer_auth') }),
          ]),
          v.intersect([OAuth2JWTResponseSchema, v.object({ auth_type: v.literal('oauth2_jwt') })]),
          v.intersect([
            PrivateKeyJWTResponseSchema,
            v.object({ auth_type: v.literal('private_key_jwt') }),
          ]),
          v.intersect([MTLSAuthResponseSchema, v.object({ auth_type: v.literal('mtls') })]),
          v.intersect([
            CustomHeaderAuthResponseSchema,
            v.object({ auth_type: v.literal('custom_header_auth') }),
          ]),
          v.intersect([
            ApiIntegrationOAuth2AuthCodeResponseSchema,
            v.object({ auth_type: v.literal('api_integration_oauth2_auth_code') }),
          ]),
          v.intersect([
            ApiIntegrationOAuth2CustomAppResponseSchema,
            v.object({ auth_type: v.literal('api_integration_oauth2_custom_app') }),
          ]),
          v.intersect([
            WhatsAppAuthResponseSchema,
            v.object({ auth_type: v.literal('whatsapp_auth') }),
          ]),
          v.intersect([
            SlackBotAuthResponseSchema,
            v.object({ auth_type: v.literal('slack_bot_auth') }),
          ]),
          v.intersect([
            UrlSecretAuthResponseSchema,
            v.object({ auth_type: v.literal('url_secret') }),
          ]),
        ]),
        v.description('The type of auth connection config'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccounts: t.procedure
    .output(WorkspaceServiceAccountListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccounts: t.procedure
    .input(BodyCreateServiceAccountV1ServiceAccountsPostSchema)
    .output(WorkspaceCreateServiceAccountResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceGroups: t.procedure
    .output(v.record(v.string(), WorkspaceGroupResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceGroupsSearch: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.description('Name of the target group.')) }))
    .output(v.array(WorkspaceGroupByNameResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkspaceGroupsGroupIdUsageLimit: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.string(), v.description('The ID of the target group.')),
        usage_limit: v.pipe(
          v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.literal('unlimited')]),
          v.description(
            'Monthly credit usage limit shared by the billing group. Use `unlimited` to remove the limit.',
          ),
        ),
      }),
    )
    .output(UpdateWorkspaceGroupUsageLimitResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceGroupsGroupIdMembersRemove: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.string(), v.description('The ID of the target group.')),
        email: v.pipe(v.string(), v.description('The email of the target workspace member.')),
      }),
    )
    .output(DeleteWorkspaceGroupMemberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceGroupsGroupIdMembers: t.procedure
    .input(
      v.object({
        group_id: v.pipe(v.string(), v.description('The ID of the target group.')),
        email: v.pipe(v.string(), v.description('The email of the target workspace member.')),
      }),
    )
    .output(AddWorkspaceGroupMemberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceInvitesAdd: t.procedure
    .input(BodyInviteUserV1WorkspaceInvitesAddPostSchema)
    .output(AddWorkspaceInviteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceInvitesAddBulk: t.procedure
    .input(BodyInviteMultipleUsersV1WorkspaceInvitesAddBulkPostSchema)
    .output(AddWorkspaceInviteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceInvites: t.procedure
    .input(BodyDeleteExistingInvitationV1WorkspaceInvitesDeleteSchema)
    .output(DeleteWorkspaceInviteResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceMembers: t.procedure
    .output(v.array(WorkspaceMemberResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceMembers: t.procedure
    .input(BodyUpdateMemberV1WorkspaceMembersPostSchema)
    .output(UpdateWorkspaceMemberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceMembersUserIdUsageLimit: t.procedure
    .input(v.object({ user_id: v.pipe(v.string(), v.description('User ID of the target user.')) }))
    .output(GetMemberUsageLimitResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkspaceMembersUserIdUsageLimit: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.description('User ID of the target user.')),
        usage_limit: v.pipe(
          v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), v.null()]),
          v.description(
            'Monthly credit usage limit for the member. Set to null to remove the limit.',
          ),
        ),
      }),
    )
    .output(UpdateMemberUsageLimitResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceResourcesResourceId: t.procedure
    .input(
      v.object({
        resource_id: v.pipe(v.string(), v.description('The ID of the target resource.')),
        resource_type: v.pipe(
          WorkspaceResourceTypeSchema,
          v.description('Resource type of the target resource.'),
        ),
      }),
    )
    .output(ResourceMetadataResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceResourcesResourceIdShare: t.procedure
    .input(
      v.object({
        resource_id: v.pipe(v.string(), v.description('The ID of the target resource.')),
        role: v.pipe(
          v.picklist(['admin', 'editor', 'commenter', 'viewer']),
          v.description(
            "Role to grant to the target: one of 'admin', 'editor', 'commenter', or 'viewer'.",
          ),
        ),
        resource_type: v.pipe(
          WorkspaceResourceTypeSchema,
          v.description('Resource type of the target resource.'),
        ),
        user_email: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The email of the user or service account.'),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key.",
            ),
          ),
        ),
        workspace_api_key_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts.",
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceResourcesResourceIdUnshare: t.procedure
    .input(
      v.object({
        resource_id: v.pipe(v.string(), v.description('The ID of the target resource.')),
        resource_type: v.pipe(
          WorkspaceResourceTypeSchema,
          v.description('Resource type of the target resource.'),
        ),
        user_email: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The email of the user or service account.'),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key.",
            ),
          ),
        ),
        workspace_api_key_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts.",
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceWebhooks: t.procedure
    .input(
      v.object({
        include_usages: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include active usages of the webhook, only usable by admins'),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(WorkspaceWebhookListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooks: t.procedure
    .input(BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostSchema)
    .output(WorkspaceCreateWebhookResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.description('The unique ID for the webhook'),
          v.metadata({ examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'] }),
        ),
      }),
    )
    .output(DeleteWorkspaceWebhookResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspaceWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.description('The unique ID for the webhook'),
          v.metadata({ examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'] }),
        ),
        is_disabled: v.pipe(
          v.boolean(),
          v.description('Whether to disable or enable the webhook'),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The display name of the webhook (used for display purposes only).'),
          v.metadata({ examples: ['My Callback Webhook'] }),
        ),
        retry_enabled: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to enable automatic retries for transient failures (5xx, 429, timeout)',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        request_headers: v.optional(
          v.pipe(
            v.union([v.record(v.string(), v.string()), v.null()]),
            v.description(
              'A list of request headers to include with the webhook delivery (optional)',
            ),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.union([v.array(WorkspaceWebhookEventTypeSchema), v.null()]),
            v.description(
              'The complete set of workspace-level events this webhook should be subscribed to. The webhook is added to the events in the list and removed from any not in the list. Omit to leave the current event subscriptions unchanged.',
            ),
            v.metadata({ examples: [['voice_library_removal_notice', 'speech_to_text']] }),
          ),
        ),
        log_redacted_fields: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Field names whose values the delivery log hides when it shows the request payload, matched at any depth, ignoring case and punctuation such as _ or -. Fields with secret-looking names, such as tokens and passwords, are always hidden. The stored log and redeliveries keep the original values. At most 50 names, each 1 to 128 characters, with no whitespace, dots or wildcards.',
            ),
            v.metadata({ examples: [['email', 'phone_number']] }),
          ),
        ),
      }),
    )
    .output(PatchWorkspaceWebhookResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicVideoToMusic: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(AllowedOutputFormatsSchema, 'mp3_44100_128'),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechToText: t.procedure
    .input(
      v.object({
        token: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients.',
            ),
          ),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. This will mean log and transcript storage features are unavailable for this request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
      }),
    )
    .output(
      v.union([SpeechToTextChunkResponseModelSchema, MultichannelSpeechToTextResponseModelSchema]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechToTextTranscriptsTranscriptionId: t.procedure
    .input(
      v.object({
        transcription_id: v.pipe(
          v.string(),
          v.description('The unique ID of the transcript to retrieve'),
        ),
      }),
    )
    .output(
      v.union([SpeechToTextChunkResponseModelSchema, MultichannelSpeechToTextResponseModelSchema]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpeechToTextTranscriptsTranscriptionId: t.procedure
    .input(
      v.object({
        transcription_id: v.pipe(
          v.string(),
          v.description('The unique ID of the transcript to delete'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SingleUseTokenTokenType: t.procedure
    .input(
      v.object({
        token_type: SingleUseTokenTypeSchema,
        max_session_duration_seconds: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
            v.description(
              'Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.',
            ),
          ),
        ),
      }),
    )
    .output(SingleUseTokenResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ForcedAlignment: t.procedure.output(ForcedAlignmentResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ConvaiConversationGetSignedUrl: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
          ),
          v.metadata({
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        ),
        include_conversation_id: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
          ),
        ),
        branch_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the branch to use')),
        ),
        version_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the version to use')),
        ),
        environment: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            ),
          ),
        ),
        debug_events_request: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to enable debug events. Only available for users with editor access to the agent.',
          ),
        ),
      }),
    )
    .output(ConversationSignedUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationGetSignedUrl: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
          ),
          v.metadata({
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        ),
        include_conversation_id: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
          ),
        ),
        branch_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the branch to use')),
        ),
        version_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the version to use')),
        ),
        environment: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            ),
          ),
        ),
        debug_events_request: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to enable debug events. Only available for users with editor access to the agent.',
          ),
        ),
      }),
    )
    .output(ConversationSignedUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationToken: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
          ),
          v.metadata({
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        ),
        participant_name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Optional custom participant name. If not provided, user ID will be used',
            ),
          ),
        ),
        branch_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the branch to use')),
        ),
        version_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('The ID of the version to use')),
        ),
        environment: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
            ),
          ),
        ),
        debug_events_request: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to enable debug events. Only available for users with editor access to the agent.',
          ),
        ),
      }),
    )
    .output(TokenResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTwilioOutboundCall: t.procedure
    .input(BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostSchema)
    .output(TwilioOutboundCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTwilioRegisterCall: t.procedure
    .input(BodyRegisterATwilioCallAndReturnTwiMLV1ConvaiTwilioRegisterCallPostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiExotelOutboundCall: t.procedure
    .input(BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostSchema)
    .output(ExotelOutboundCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiWhatsappOutboundCall: t.procedure
    .input(BodyMakeAnOutboundCallViaWhatsAppV1ConvaiWhatsappOutboundCallPostSchema)
    .output(WhatsAppOutboundCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiWhatsappOutboundMessage: t.procedure
    .input(BodySendAnOutboundMessageViaWhatsAppV1ConvaiWhatsappOutboundMessagePostSchema)
    .output(WhatsAppOutboundMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsCreate: t.procedure
    .input(
      v.object({
        enable_versioning: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Deprecated: all agents are versioned. This parameter is ignored.'),
          v.metadata({ deprecated: true }),
        ),
        conversation_config: v.pipe(
          ConversationalConfigAPIModelInputSchema,
          v.description('Conversation configuration for an agent'),
        ),
        platform_settings: v.optional(
          v.pipe(
            v.union([AgentPlatformSettingsRequestModelSchema, v.null()]),
            v.description(
              "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
            ),
          ),
        ),
        workflow: v.optional(
          v.pipe(
            AgentWorkflowRequestModelSchema,
            v.description(
              'Workflow for the agent. This is used to define the flow of the conversation and how the agent interacts with tools.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('A name to make the agent easier to find'),
            v.metadata({ examples: ['My agent'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Tags to help classify and filter the agent'),
            v.metadata({ examples: [['Customer Support', 'Technical Help', 'Eleven']] }),
          ),
        ),
      }),
    )
    .output(CreateAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsSummaries: t.procedure
    .input(
      v.object({
        agent_ids: v.pipe(
          v.array(v.string()),
          v.description('List of agent IDs to fetch summaries for'),
          v.metadata({ examples: ['J3Pbu5gP6NNKBscdCdwB', 'K4Qcu6hQ7OOLCtdeDeXC'] }),
        ),
      }),
    )
    .output(
      v.record(
        v.string(),
        v.union([
          v.intersect([
            AgentSummaryBatchSuccessfulResponseModelSchema,
            v.object({ status: v.literal('success') }),
          ]),
          v.intersect([
            BatchFailureResponseModelSchema,
            v.object({ status: v.literal('failure') }),
          ]),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The ID of the agent version to use'),
            v.metadata({ examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The ID of the branch to use'),
            v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
        include_procedure_generated_workflow_elements: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          ),
        ),
      }),
    )
    .output(GetAgentResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the agent is deleted even if other agents use it as a subagent, and it is removed from those agents and their branches.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        enable_versioning_if_not_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Deprecated: all agents are versioned. This parameter is ignored.'),
          v.metadata({ deprecated: true }),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The ID of the branch to use'),
            v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
        include_procedure_generated_workflow_elements: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          ),
        ),
        conversation_config: v.optional(
          v.pipe(
            v.union([v.any(), v.null()]),
            v.description('Conversation configuration for an agent'),
          ),
        ),
        platform_settings: v.optional(
          v.pipe(
            v.union([v.any(), v.null()]),
            v.description(
              "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
            ),
          ),
        ),
        workflow: v.optional(
          v.pipe(
            AgentWorkflowRequestModelSchema,
            v.description(
              'Workflow for the agent. This is used to define the flow of the conversation and how the agent interacts with tools.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('A name to make the agent easier to find'),
            v.metadata({ examples: ['My agent'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Tags to help classify and filter the agent'),
            v.metadata({ examples: [['Customer Support', 'Technical Help', 'Eleven']] }),
          ),
        ),
        version_description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Description for this version when publishing changes (only applicable for versioned agents)',
            ),
          ),
        ),
        procedures: v.optional(
          v.pipe(
            v.union([v.record(v.string(), ProcedureVersionRefSchema), v.null()]),
            v.description(
              "Procedure versions to publish, keyed by procedure_id. When provided, this map replaces the procedures from the current draft or branch tip. When omitted or null, unpublished procedure edits are used if present; otherwise, the branch tip's procedures are retained. Pass an empty object to remove all procedures.",
            ),
          ),
        ),
      }),
    )
    .output(GetAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdSubagentDependents: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentSubagentDependentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdWidget: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        conversation_signature: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint',
            ),
          ),
        ),
      }),
    )
    .output(GetAgentEmbedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdLink: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(GetAgentLinkResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdAvatar: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(PostAgentAvatarResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdHoldAudio: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(PostAgentHoldAudioResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdHoldAudio: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(DeleteAgentHoldAudioResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgents: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        search: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Search by agents name.')),
        ),
        archived: v.pipe(
          v.optional(v.union([v.boolean(), v.null()]), false),
          v.description('Filter agents by archived status'),
          v.metadata({ examples: [false] }),
        ),
        show_only_owned_agents: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the endpoint will omit any agents that were shared with you by someone else and include only the ones you own. Deprecated: use created_by_user_id instead.',
          ),
          v.metadata({ deprecated: true }),
        ),
        created_by_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter agents by creator user ID. When set, only agents created by this user are returned. Takes precedence over show_only_owned_agents. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Filter agents by tag. Repeat the parameter to match any of several tags.',
            ),
            v.metadata({ examples: [['Customer Support']] }),
          ),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description('The direction to sort the results'),
        ),
        sort_by: v.optional(
          v.pipe(
            v.union([AgentSortBySchema, v.null()]),
            v.description('The field to sort the results by'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentAgentIdKnowledgeBaseSize: t.procedure
    .input(v.object({ agent_id: v.string() }))
    .output(GetAgentKnowledgebaseSizeResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentAgentIdLlmUsageCalculate: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        prompt_length: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Length of the prompt in characters.'),
          ),
        ),
        number_of_pages: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description("Pages of content in pdf documents OR urls in agent's Knowledge Base."),
          ),
        ),
        rag_enabled: v.optional(
          v.pipe(v.union([v.boolean(), v.null()]), v.description('Whether RAG is enabled.')),
        ),
        service_tier: v.optional(
          v.pipe(
            v.union([LLMServiceTierSchema, v.null()]),
            v.description(
              'Service tier to price against. Only affects models that offer the tier; others fall back to their standard price.',
            ),
          ),
        ),
      }),
    )
    .output(LLMUsageCalculatorResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDuplicate: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('A name to make the agent easier to find'),
            v.metadata({ examples: ['My agent'] }),
          ),
        ),
      }),
    )
    .output(CreateAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdSimulateConversation: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        simulation_specification: v.pipe(
          ConversationSimulationSpecificationSchema,
          v.description('A specification detailing how the conversation should be simulated'),
        ),
        extra_evaluation_criteria: v.optional(
          v.pipe(
            v.union([v.array(PromptEvaluationCriteriaSchema), v.null()]),
            v.description('A list of evaluation criteria to test'),
          ),
        ),
        new_turns_limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
          v.description('Maximum number of new turns to generate in the conversation simulation'),
        ),
      }),
    )
    .output(AgentSimulatedChatTestResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdSimulateConversationStream: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        simulation_specification: v.pipe(
          ConversationSimulationSpecificationSchema,
          v.description('A specification detailing how the conversation should be simulated'),
        ),
        extra_evaluation_criteria: v.optional(
          v.pipe(
            v.union([v.array(PromptEvaluationCriteriaSchema), v.null()]),
            v.description('A list of evaluation criteria to test'),
          ),
        ),
        new_turns_limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 100),
          v.description('Maximum number of new turns to generate in the conversation simulation'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingCreate: t.procedure
    .input(
      v.pipe(
        v.union([
          CreateResponseUnitTestRequestSchema,
          CreateToolCallUnitTestRequestSchema,
          CreateSimulationTestRequestSchema,
        ]),
        v.description('Create Chat Response Test Request Information'),
      ),
    )
    .output(CreateAgentTestResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingFolders: t.procedure
    .input(BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostSchema)
    .output(CreateAgentTestFolderResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The folder ID.'),
          v.metadata({ examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
        ),
      }),
    )
    .output(GetAgentTestFolderResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The folder ID.'),
          v.metadata({ examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Force delete. Required for deleting non-empty folders.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The folder ID.'),
          v.metadata({ examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
        ),
        name: v.pipe(v.string(), v.description('The new name for the folder')),
      }),
    )
    .output(GetAgentTestFolderResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingBulkMove: t.procedure
    .input(BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTestingTestId: t.procedure
    .input(
      v.object({
        test_id: v.pipe(
          v.string(),
          v.description('The id of a chat response test. This is returned on test creation.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([GetResponseUnitTestResponseModelSchema, v.object({ type: v.literal('llm') })]),
        v.intersect([
          GetToolCallUnitTestResponseModelSchema,
          v.object({ type: v.literal('tool') }),
        ]),
        v.intersect([
          GetSimulationTestResponseModelSchema,
          v.object({ type: v.literal('simulation') }),
        ]),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiAgentTestingTestId: t.procedure
    .input(
      v.object({
        test_id: v.pipe(
          v.string(),
          v.description('The id of a chat response test. This is returned on test creation.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
        body: v.pipe(
          v.union([
            UpdateResponseUnitTestRequestSchema,
            UpdateToolCallUnitTestRequestSchema,
            UpdateSimulationTestRequestSchema,
          ]),
          v.description('Agent test to update'),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([GetResponseUnitTestResponseModelSchema, v.object({ type: v.literal('llm') })]),
        v.intersect([
          GetToolCallUnitTestResponseModelSchema,
          v.object({ type: v.literal('tool') }),
        ]),
        v.intersect([
          GetSimulationTestResponseModelSchema,
          v.object({ type: v.literal('simulation') }),
        ]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentTestingTestId: t.procedure
    .input(
      v.object({
        test_id: v.pipe(
          v.string(),
          v.description('The id of a chat response test. This is returned on test creation.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingSummaries: t.procedure
    .input(ListTestsByIdsRequestModelSchema)
    .output(GetTestsSummariesByIdsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTesting: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('How many Tests to return at maximum. Can not exceed 100, defaults to 30.'),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Search query to filter tests and folders by name.'),
          ),
        ),
        parent_folder_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter by parent folder ID. Use 'root' to get items in the root folder.",
            ),
          ),
        ),
        types: v.optional(
          v.pipe(
            v.union([v.array(TestTypeSchema), v.null()]),
            v.description(
              'If present, the endpoint will return only tests/folders of the given types.',
            ),
          ),
        ),
        include_folders: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Deprecated. Use the `types` query param and include `folder` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        sort_mode: v.pipe(
          v.optional(v.picklist(['default', 'folders_first']), 'default'),
          v.description(
            "Sort mode for listing tests. Use 'folders_first' to place folders before tests.",
          ),
        ),
        sharing_mode: v.pipe(
          v.optional(TestSharingModeSchema, 'all'),
          v.description(
            'Filter test visibility. Use `shared_with_me` to return only tests/folders shared with the current user that they did not create.',
          ),
        ),
        created_by_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
      }),
    )
    .output(GetTestsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTestInvocations: t.procedure
    .input(
      v.object({
        agent_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by agent ID')),
        ),
        branch_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by branch ID')),
        ),
        created_by_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by test run creator user ID'),
          ),
        ),
        test_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter to invocations that include a run of this test id'),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Inclusive lower bound on created_at, in unix seconds'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Inclusive upper bound on created_at, in unix seconds'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by the agent version the tests ran against'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('How many Tests to return at maximum. Can not exceed 100, defaults to 30.'),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Search query to filter tests and folders by name.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetTestInvocationsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdRunTests: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)), v.null()]),
            v.description('Optional name for the test invocation.'),
          ),
        ),
        tests: v.pipe(
          v.pipe(v.array(SingleTestRunRequestModelSchema), v.minLength(1), v.maxLength(5000)),
          v.description('List of tests to run on the agent'),
        ),
        agent_config_override: v.optional(
          v.pipe(
            v.union([AdhocAgentConfigOverrideForTestRequestModelSchema, v.null()]),
            v.description(
              "Configuration overrides to use for testing. If not provided, the agent's default configuration will be used.",
            ),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch.",
            ),
          ),
        ),
        repeat_count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 1),
          v.description(
            'Number of times to run each test. When greater than 1, results are grouped and summarized.',
          ),
        ),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTestInvocationsTestInvocationId: t.procedure
    .input(
      v.object({
        test_invocation_id: v.pipe(
          v.string(),
          v.description('The id of a test invocation. This is returned when tests are run.'),
        ),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTestInvocationsTestInvocationId: t.procedure
    .input(
      v.object({
        test_invocation_id: v.pipe(
          v.string(),
          v.description('The id of a test invocation. This is returned when tests are run.'),
        ),
        name: v.pipe(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)), v.null()]),
          v.description(
            'New name for the test invocation. Set to null to restore the generated title.',
          ),
        ),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTestInvocationsTestInvocationIdCancel: t.procedure
    .input(
      v.object({
        test_invocation_id: v.pipe(
          v.string(),
          v.description('The id of a test invocation. This is returned when tests are run.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTestInvocationsTestInvocationIdResubmit: t.procedure
    .input(
      v.object({
        test_invocation_id: v.pipe(
          v.string(),
          v.description('The id of a test invocation. This is returned when tests are run.'),
        ),
        test_run_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5000)),
          v.description('List of test run IDs to resubmit'),
        ),
        agent_config_override: v.optional(
          v.pipe(
            v.union([AdhocAgentConfigOverrideForTestRequestModelSchema, v.null()]),
            v.description(
              "Configuration overrides to use for testing. If not provided, the agent's default configuration will be used.",
            ),
          ),
        ),
        agent_id: v.pipe(v.string(), v.description('Agent ID to resubmit tests for')),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch.",
            ),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversations: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            ),
            v.metadata({
              examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
            }),
          ),
        ),
        visited_agent_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'Filter conversations where any of these agents participated. Can not exceed 50 values.',
            ),
          ),
        ),
        visited_agent_branch_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
            ),
          ),
        ),
        triggered_procedure_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
            ),
          ),
        ),
        call_successful: v.optional(
          v.pipe(
            v.union([EvaluationResultFilterSchema, v.null()]),
            v.description('The result of the success evaluation'),
            v.metadata({ examples: ['success'] }),
          ),
        ),
        call_start_before_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
            ),
          ),
        ),
        call_start_after_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
            ),
          ),
        ),
        call_duration_min_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Minimum call duration in seconds.'),
          ),
        ),
        call_duration_max_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Maximum call duration in seconds.'),
          ),
        ),
        rating_max: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), v.null()]),
            v.description('Maximum overall rating (1-5).'),
          ),
        ),
        rating_min: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), v.null()]),
            v.description('Minimum overall rating (1-5).'),
          ),
        ),
        has_feedback_comment: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Filter conversations with user feedback comments.'),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations by the user ID who initiated them.'),
          ),
        ),
        evaluation_params: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
            ),
          ),
        ),
        data_collection_params: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
            ),
          ),
        ),
        dynamic_variable_params: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
            ),
          ),
        ),
        data_collection_filter: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'A single data collection filter, for callers that can only send one scalar value per query param. Same format as data_collection_params (id:op:value); combined with it when both are given.',
            ),
          ),
        ),
        dynamic_variable_filter: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'A single dynamic variable filter, for callers that can only send one scalar value per query param. Same format as dynamic_variable_params (name:op:value); combined with it when both are given.',
            ),
          ),
        ),
        data_collection_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Data collection field IDs to include in each conversation summary. Repeat param. When omitted, data_collection_results is not returned.',
            ),
          ),
        ),
        evaluation_criteria_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Evaluation criteria IDs to include in each conversation summary. Repeat param. When omitted, evaluation_criteria_results is not returned.',
            ),
          ),
        ),
        tool_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by tool names used during the call.'),
          ),
        ),
        tool_names_successful: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by tool names that had successful calls.'),
          ),
        ),
        tool_names_errored: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by tool names that had errored calls.'),
          ),
        ),
        tool_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
            ),
          ),
        ),
        tool_ids_successful: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by IDs of tools that had successful calls.'),
          ),
        ),
        tool_ids_errored: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by IDs of tools that had errored calls.'),
          ),
        ),
        include_invalid_tool_calls: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Also match tool calls that never ran.'),
        ),
        main_languages: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by detected main language (language code).'),
          ),
        ),
        phone_number_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by agent phone number IDs.'),
          ),
        ),
        whatsapp_phone_number_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by agent WhatsApp number IDs.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many conversations to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        summary_mode: v.pipe(
          v.optional(v.picklist(['exclude', 'include']), 'exclude'),
          v.description('Whether to include transcript summaries in the response.'),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Full-text or fuzzy search over transcript messages'),
            v.metadata({ deprecated: true }),
          ),
        ),
        conversation_initiation_source: v.optional(
          v.union([ConversationInitiationSourceSchema, v.null()]),
        ),
        text_only: v.optional(v.union([v.boolean(), v.null()])),
        conversation_product_type: v.optional(
          v.pipe(
            v.union([ConversationProductSchema, v.null()]),
            v.description('Restrict results to a single conversation product surface.'),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations by branch ID.'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations by version ID.'),
          ),
        ),
        parent_conversation_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Filter conversations by parent conversation ID for subagent conversations.',
            ),
          ),
        ),
        topic_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by topic IDs assigned during topic discovery.'),
          ),
        ),
        exclude_statuses: v.optional(
          v.pipe(
            v.union([
              v.array(v.picklist(['initiated', 'in-progress', 'processing', 'done', 'failed'])),
              v.null(),
            ]),
            v.description(
              'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
            ),
          ),
        ),
        tag_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Filter conversations by conversation tag IDs assigned via the conversation-tags endpoints.',
            ),
          ),
        ),
        workflow_node_entered_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations to only those that entered the given node.'),
          ),
        ),
        termination_reasons: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
            ),
          ),
        ),
        guardrail_types: v.optional(
          v.pipe(
            v.union([v.array(GuardrailTypeSchema), v.null()]),
            v.description(
              'Filter to conversations where a guardrail of any of these types triggered (metadata.triggered_guardrails.guardrail_type). Repeat param to match any of several.',
            ),
          ),
        ),
        custom_guardrail_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Filter to conversations where a custom guardrail with any of these names triggered (metadata.triggered_guardrails.guardrail_name). Only custom guardrails carry a name. Repeat param to match any of several.',
            ),
          ),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description(
            'The direction to sort conversations by call start time. Defaults to descending (newest first).',
          ),
        ),
      }),
    )
    .output(GetConversationsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversations: t.procedure
    .input(CreateAgentConversationRequestSchema)
    .output(CreateAgentConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiUsers: t.procedure
    .input(
      v.object({
        agent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            ),
            v.metadata({
              examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
            }),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations by branch ID.'),
          ),
        ),
        call_start_before_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
            ),
          ),
        ),
        call_start_after_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
            ),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Search/filter by user ID (exact match).'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('How many users to return at maximum. Defaults to 30.'),
        ),
        sort_by: v.pipe(
          v.optional(UsersSortBySchema, 'last_contact_unix_secs'),
          v.description('The field to sort the results by. Defaults to last_contact_unix_secs.'),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description('The direction to sort the results'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetConversationUsersPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsResolve: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
          ),
          v.metadata({
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        ),
        reference: v.pipe(
          v.string(),
          v.description('A Slack message URL or a Zendesk ticket URL.'),
          v.metadata({
            examples: [
              'https://your-domain.zendesk.com/agent/tickets/12345',
              'https://your-team.slack.com/archives/C0123ABCD/p1700000000123456',
            ],
          }),
        ),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        format: v.pipe(
          v.optional(v.picklist(['json', 'opentelemetry']), 'json'),
          v.description(
            "Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.",
          ),
        ),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdSummary: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        max_messages: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 40),
          v.description(
            'Maximum number of chat message turns to include inline. When the conversation has more than this, the messages are omitted and messages_omitted is set.',
          ),
        ),
      }),
    )
    .output(GetConversationSummaryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdSipMessages: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 20),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetSIPLogMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdAudio: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdFilesFileId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        file_id: v.pipe(v.string(), v.description('The file ID returned when it was uploaded.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationIdFilesFileId: t.procedure
    .input(v.object({ file_id: v.string(), conversation_id: v.string() }))
    .output(ConvAIFileUploadResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdFeedback: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description("The id of the conversation you're taking the action on."),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        feedback: v.optional(
          v.pipe(
            v.union([UserFeedbackScoreSchema, v.null()]),
            v.description(
              "Either 'like' or 'dislike' to indicate the feedback for the conversation.",
            ),
            v.metadata({ examples: ['like'] }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsMessagesTextSearch: t.procedure
    .input(
      v.object({
        text_query: v.pipe(
          v.string(),
          v.description('The search query text for full-text and fuzzy matching'),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            ),
            v.metadata({
              examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
            }),
          ),
        ),
        visited_agent_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'Filter conversations where any of these agents participated. Can not exceed 50 values.',
            ),
          ),
        ),
        visited_agent_branch_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
            ),
          ),
        ),
        triggered_procedure_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(50)), v.null()]),
            v.description(
              'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
            ),
          ),
        ),
        call_successful: v.optional(
          v.pipe(
            v.union([EvaluationResultFilterSchema, v.null()]),
            v.description('The result of the success evaluation'),
            v.metadata({ examples: ['success'] }),
          ),
        ),
        call_start_before_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
            ),
          ),
        ),
        call_start_after_unix: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
            ),
          ),
        ),
        call_duration_min_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Minimum call duration in seconds.'),
          ),
        ),
        call_duration_max_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Maximum call duration in seconds.'),
          ),
        ),
        rating_max: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), v.null()]),
            v.description('Maximum overall rating (1-5).'),
          ),
        ),
        rating_min: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), v.null()]),
            v.description('Minimum overall rating (1-5).'),
          ),
        ),
        has_feedback_comment: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Filter conversations with user feedback comments.'),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations by the user ID who initiated them.'),
          ),
        ),
        evaluation_params: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
            ),
          ),
        ),
        data_collection_params: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
            ),
          ),
        ),
        dynamic_variable_params: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
            ),
          ),
        ),
        tool_names: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by tool names used during the call.'),
          ),
        ),
        tool_names_successful: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by tool names that had successful calls.'),
          ),
        ),
        tool_names_errored: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by tool names that had errored calls.'),
          ),
        ),
        tool_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
            ),
          ),
        ),
        tool_ids_successful: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by IDs of tools that had successful calls.'),
          ),
        ),
        tool_ids_errored: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by IDs of tools that had errored calls.'),
          ),
        ),
        include_invalid_tool_calls: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Also match tool calls that never ran.'),
        ),
        main_languages: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by detected main language (language code).'),
          ),
        ),
        phone_number_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by agent phone number IDs.'),
          ),
        ),
        whatsapp_phone_number_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by agent WhatsApp number IDs.'),
          ),
        ),
        exclude_statuses: v.optional(
          v.pipe(
            v.union([
              v.array(v.picklist(['initiated', 'in-progress', 'processing', 'done', 'failed'])),
              v.null(),
            ]),
            v.description(
              'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
            ),
          ),
        ),
        termination_reasons: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
          v.description('Number of results per page. Max 50.'),
        ),
        summary_mode: v.pipe(
          v.optional(v.picklist(['exclude', 'include']), 'exclude'),
          v.description('Whether to include transcript summaries in the response.'),
        ),
        conversation_initiation_source: v.optional(
          v.union([ConversationInitiationSourceSchema, v.null()]),
        ),
        text_only: v.optional(v.union([v.boolean(), v.null()])),
        conversation_product_type: v.optional(
          v.pipe(
            v.union([ConversationProductSchema, v.null()]),
            v.description('Restrict results to a single conversation product surface.'),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations by branch ID.'),
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations by version ID.'),
          ),
        ),
        topic_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Filter conversations by topic IDs assigned during topic discovery.'),
          ),
        ),
        sort_by: v.pipe(
          v.optional(MessageSearchSortBySchema, 'search_score'),
          v.description(
            "Sort order for search results. 'search_score' sorts by search score, 'created_at' sorts by conversation start time.",
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(MessagesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsMessagesSmartSearch: t.procedure
    .input(
      v.object({
        text_query: v.pipe(
          v.string(),
          v.description('The search query text for semantic similarity matching'),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            ),
            v.metadata({
              examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
            }),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter conversations by branch ID.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 20),
          v.description('Number of results per page. Max 50.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(MessagesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdTags: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        tag_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
          v.description(
            'Tag IDs to add to the conversation. Re-assigning an existing tag is a no-op.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationIdTagsTagId: t.procedure
    .input(v.object({ conversation_id: v.string(), tag_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTags: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('How many conversation tags to return. Can not exceed 100.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetConversationTagsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTags: t.procedure
    .input(
      v.pipe(CreateConversationTagRequestModelSchema, v.description('Conversation tag to create.')),
    )
    .output(ConversationTagResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTagsTagId: t.procedure
    .input(v.object({ tag_id: v.string() }))
    .output(ConversationTagResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiTagsTagId: t.procedure.input(v.object({ tag_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ConvaiTagsTagId: t.procedure
    .input(
      v.object({
        tag_id: v.string(),
        title: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)), v.null()]),
            v.description('If provided, replaces the tag title. Omit to leave unchanged.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()]),
            v.description('If provided, replaces the tag description. Omit to leave unchanged.'),
          ),
        ),
      }),
    )
    .output(ConversationTagResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTriageTickets: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('How many agent issues to return. Can not exceed 100.'),
        ),
        conversation_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter agent issues by conversation id.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([AgentConversationTicketStatusSchema, v.null()]),
            v.description('Filter agent issues by status.'),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.union([v.array(AgentConversationTicketSourceSchema), v.null()]),
            v.description(
              'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
            ),
          ),
        ),
        priorities: v.optional(
          v.pipe(
            v.union([v.array(AgentConversationTicketPrioritySchema), v.null()]),
            v.description(
              'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
            ),
          ),
        ),
        sort_by: v.pipe(
          v.optional(AgentConversationTicketSortBySchema, 'created_at'),
          v.description(
            'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
          ),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description("Filter agent issues by creator. Use 'agent' for agent-raised issues."),
          ),
        ),
        assignee_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter agent issues by an exact label.'),
          ),
        ),
        merged_into_ticket_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter agent issues merged into this issue.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(200)), v.null()]),
            v.description(
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentConversationTicketsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdTriageTickets: t.procedure
    .input(
      v.object({
        agent_id: v.string(),
        title: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)), v.null()]),
            v.description(
              'One-line headline shown in the issues list. Defaults to one derived from qa_comment.',
            ),
          ),
        ),
        qa_comment: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
          v.description('What the agent issue is about, e.g. a follow-up task for the agent.'),
        ),
        priority: v.optional(
          v.pipe(
            v.union([AgentConversationTicketPrioritySchema, v.null()]),
            v.description('How urgently the agent issue needs attention.'),
          ),
        ),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTriageTickets: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('How many agent issues to return. Can not exceed 100.'),
        ),
        agent_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Only issues for this agent.')),
        ),
        status: v.optional(
          v.pipe(
            v.union([AgentConversationTicketStatusSchema, v.null()]),
            v.description('Filter agent issues by status.'),
          ),
        ),
        sources: v.optional(
          v.pipe(
            v.union([v.array(AgentConversationTicketSourceSchema), v.null()]),
            v.description(
              'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
            ),
          ),
        ),
        priorities: v.optional(
          v.pipe(
            v.union([v.array(AgentConversationTicketPrioritySchema), v.null()]),
            v.description(
              'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
            ),
          ),
        ),
        sort_by: v.pipe(
          v.optional(AgentConversationTicketSortBySchema, 'created_at'),
          v.description(
            'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
          ),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description("Filter agent issues by creator. Use 'agent' for agent-raised issues."),
          ),
        ),
        assignee_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter agent issues by an exact label.'),
          ),
        ),
        merged_into_ticket_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter agent issues merged into this issue.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(200)), v.null()]),
            v.description(
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentConversationTicketsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTickets: t.procedure
    .input(
      v.pipe(
        CreateAgentConversationTicketRequestModelSchema,
        v.description('Agent issue to create.'),
      ),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsers: t.procedure
    .input(v.object({ agent_id: v.string() }))
    .output(v.array(AssignableUserResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(v.object({ agentqa_ticket_id: v.string() }))
    .output(AgentConversationTicketResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(v.object({ agentqa_ticket_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(
      v.object({
        agentqa_ticket_id: v.string(),
        title: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)), v.null()]),
            v.description("If provided, updates the agent issue's title. Omit to leave unchanged."),
          ),
        ),
        qa_comment: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)), v.null()]),
            v.description(
              "If provided, updates the agent issue's description. Omit to leave unchanged.",
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([AgentConversationTicketStatusSchema, v.null()]),
            v.description(
              "If provided, updates the agent issue's status. Omit to leave unchanged.",
            ),
          ),
        ),
        assignee_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'If provided, updates who is responsible for resolving this agent issue. Must be a workspace member with at least viewer access to the agent. Pass null to unassign. Omit to leave unchanged.',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.union([AgentConversationTicketPrioritySchema, v.null()]),
            v.description(
              'If provided, updates how urgently the agent issue needs attention. Pass null to clear it. Omit to leave unchanged.',
            ),
          ),
        ),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdComments: t.procedure
    .input(
      v.object({
        agentqa_ticket_id: v.string(),
        comment: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
          v.description('A comment discussing how to resolve the agent issue.'),
        ),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdMerge: t.procedure
    .input(
      v.object({
        agentqa_ticket_id: v.string(),
        source_ticket_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
          v.description(
            "Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue.",
          ),
        ),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdTurnComments: t.procedure
    .input(
      v.object({
        agentqa_ticket_id: v.string(),
        turn_index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Zero-based index of the transcript turn this comment refers to.'),
        ),
        comment: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
          v.description('What went wrong at this turn.'),
        ),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbers: t.procedure
    .input(
      v.partial(
        v.object({
          provider: v.pipe(
            v.union([TelephonyProviderSchema, v.null()]),
            v.description('Filter by telephony provider'),
          ),
          agent_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by assigned agent ID'),
          ),
          branch_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by assigned branch ID'),
          ),
        }),
      ),
    )
    .output(
      v.array(
        v.union([
          v.intersect([
            GetPhoneNumberTwilioResponseModelSchema,
            v.object({ provider: v.literal('twilio') }),
          ]),
          v.intersect([
            GetPhoneNumberExotelResponseModelSchema,
            v.object({ provider: v.literal('exotel') }),
          ]),
          v.intersect([
            GetPhoneNumberSIPTrunkResponseModelSchema,
            v.object({ provider: v.literal('sip_trunk') }),
          ]),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiPhoneNumbers: t.procedure
    .input(
      v.pipe(
        v.union([
          CreateTwilioPhoneNumberRequestSchema,
          CreateExotelPhoneNumberRequestSchema,
          CreateSIPTrunkPhoneNumberRequestV2Schema,
        ]),
        v.description('Create Phone Request Information'),
      ),
    )
    .output(CreatePhoneNumberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      v.object({
        phone_number_id: v.pipe(
          v.string(),
          v.description('The phone number ID. This is returned when a phone number is imported.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([
          GetPhoneNumberTwilioResponseModelSchema,
          v.object({ provider: v.literal('twilio') }),
        ]),
        v.intersect([
          GetPhoneNumberExotelResponseModelSchema,
          v.object({ provider: v.literal('exotel') }),
        ]),
        v.intersect([
          GetPhoneNumberSIPTrunkResponseModelSchema,
          v.object({ provider: v.literal('sip_trunk') }),
        ]),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      v.object({
        phone_number_id: v.pipe(
          v.string(),
          v.description('The phone number ID. This is returned when a phone number is imported.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      v.object({
        phone_number_id: v.pipe(
          v.string(),
          v.description('The phone number ID. This is returned when a phone number is imported.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
        agent_id: v.optional(v.union([v.string(), v.null()])),
        label: v.optional(v.union([v.string(), v.null()])),
        inbound_trunk_config: v.optional(
          v.union([InboundSIPTrunkConfigRequestModelSchema, v.null()]),
        ),
        outbound_trunk_config: v.optional(
          v.union([OutboundSIPTrunkConfigRequestModelSchema, v.null()]),
        ),
        livekit_stack: v.optional(v.union([LivekitStackTypeSchema, v.null()])),
        store_sip_messages: v.optional(v.union([v.boolean(), v.null()])),
        environment: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Environment to use for resolving environment variables on calls to this number.',
            ),
          ),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Agent branch to use for calls to this number.'),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([
          GetPhoneNumberTwilioResponseModelSchema,
          v.object({ provider: v.literal('twilio') }),
        ]),
        v.intersect([
          GetPhoneNumberExotelResponseModelSchema,
          v.object({ provider: v.literal('exotel') }),
        ]),
        v.intersect([
          GetPhoneNumberSIPTrunkResponseModelSchema,
          v.object({ provider: v.literal('sip_trunk') }),
        ]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiV2PhoneNumbers: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
          v.description('Number of phone numbers per page'),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring.',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('Filter by label. Matching is a case-insensitive substring.'),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('Filter by phone number'),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.union([TelephonyProviderSchema, v.null()]),
            v.description('Filter by telephony provider'),
          ),
        ),
        supports_outbound: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Filter by whether the phone number can place outbound calls'),
          ),
        ),
        agent_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by assigned agent ID')),
        ),
        branch_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by assigned branch ID')),
        ),
        sort_by: v.optional(
          v.pipe(
            v.union([PhoneNumberSortBySchema, v.null()]),
            v.description('The field to sort the results by'),
          ),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'asc'),
          v.description('The direction to sort the results'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetPhoneNumbersPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbersPhoneNumberIdSipMessages: t.procedure
    .input(
      v.object({
        phone_number_id: v.pipe(
          v.string(),
          v.description('The phone number ID. This is returned when a phone number is imported.'),
          v.metadata({ examples: ['TeaqRRdTcIfIu2i7BYfT'] }),
        ),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20)), 20),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetSIPLogMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiLlmUsageCalculate: t.procedure
    .input(LLMUsageCalculatorPublicRequestModelSchema)
    .output(LLMUsageCalculatorResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiLlmList: t.procedure.output(LLMListResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConvaiConversationsConversationIdFiles: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .output(ConvAIFileUploadResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalyticsLiveCount: t.procedure
    .input(
      v.partial(
        v.object({
          agent_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The id of an agent to restrict the analytics to.'),
            v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
          ),
          agent_ids: v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(25)), v.null()]),
            v.description(
              'Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied.',
            ),
            v.metadata({ examples: [['21m00Tcm4TlvDq8ikWAM']] }),
          ),
        }),
      ),
    )
    .output(GetLiveCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseSummaries: t.procedure
    .input(
      v.object({
        document_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)),
          v.description('The ids of knowledge base documents.'),
          v.metadata({ examples: [['21m00Tcm4TlvDq8ikWAM', '31n11Udm5UmwEr9jkXBN']] }),
        ),
      }),
    )
    .output(
      v.record(
        v.string(),
        v.union([
          v.intersect([
            KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema,
            v.object({ status: v.literal('success') }),
          ]),
          v.intersect([
            BatchFailureResponseModelSchema,
            v.object({ status: v.literal('failure') }),
          ]),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBase: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'If specified, the endpoint returns only such knowledge base documents whose names start with this string.',
            ),
          ),
        ),
        show_only_owned_documents: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the endpoint will return only documents owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
          ),
          v.metadata({ deprecated: true }),
        ),
        created_by_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter documents by creator user ID. When set, only documents created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
        types: v.optional(
          v.pipe(
            v.union([v.array(KnowledgeBaseDocumentTypeSchema), v.null()]),
            v.description(
              'If present, the endpoint will return only documents of the given types.',
            ),
          ),
        ),
        parent_folder_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'If set, the endpoint will return only documents that are direct children of the given folder.',
            ),
          ),
        ),
        ancestor_folder_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'If set, the endpoint will return only documents that are descendants of the given folder.',
            ),
          ),
        ),
        folders_first: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether folders should be returned first in the list of documents.'),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description('The direction to sort the results'),
        ),
        sort_by: v.optional(
          v.pipe(
            v.union([KnowledgeBaseSortBySchema, v.null()]),
            v.description('The field to sort the results by'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetKnowledgeBaseListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBase: t.procedure
    .input(v.object({ agent_id: v.optional(v.string(), '') }))
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseUrl: t.procedure
    .input(BodyCreateURLDocumentV1ConvaiKnowledgeBaseUrlPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseCrawl: t.procedure
    .input(
      v.object({
        include_job_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Ids of additional crawl jobs to retrieve'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(ListCrawlJobsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseCrawl: t.procedure
    .input(BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostSchema)
    .output(CreateCrawlJobResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseCrawlCrawlJobId: t.procedure
    .input(
      v.object({
        crawl_job_id: v.pipe(v.string(), v.description('The id of the crawl job to retrieve')),
      }),
    )
    .output(GetCrawlJobResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancel: t.procedure
    .input(
      v.object({
        crawl_job_id: v.pipe(v.string(), v.description('The id of the crawl job to retrieve')),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseFile: t.procedure
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseText: t.procedure
    .input(BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseFolder: t.procedure
    .input(BodyCreateFolderV1ConvaiKnowledgeBaseFolderPostSchema)
    .output(AddKnowledgeBaseResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        agent_id: v.optional(v.string(), ''),
      }),
    )
    .output(
      v.union([
        v.intersect([GetKnowledgeBaseURLResponseModelSchema, v.object({ type: v.literal('url') })]),
        v.intersect([
          GetKnowledgeBaseFileResponseModelSchema,
          v.object({ type: v.literal('file') }),
        ]),
        v.intersect([
          GetKnowledgeBaseTextResponseModelSchema,
          v.object({ type: v.literal('text') }),
        ]),
        v.intersect([
          GetKnowledgeBaseFolderResponseModelSchema,
          v.object({ type: v.literal('folder') }),
        ]),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the document or folder will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents. For non-empty folders, this will also delete all child documents and folders.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description('A custom, human-readable name for the document.'),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Updated content for the document. Only supported for text documents, URL documents with auto-sync disabled, and file documents that are not synced from an external source.',
            ),
          ),
        ),
        enable_auto_sync: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether the document or folder is refreshed automatically. Only applicable to URL documents, folders, and externally-synced files. Leave unset to keep the current value.',
            ),
          ),
        ),
        auto_remove: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether to automatically remove the document once its source is no longer available. Only applicable when auto-sync is enabled. Leave unset to keep the current value.',
            ),
          ),
        ),
        minimum_frequency_days: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(180)), v.null()]),
            v.description(
              'Minimum frequency (in days) at which the document is refreshed. The actual interval may be shorter, never longer. Only applicable when auto-sync is enabled. Leave unset to keep the current value.',
            ),
          ),
        ),
        tighten_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Folders only. When true, items already in the folder are only tightened to stay at least as strict as the folder, and keep any setting that is stricter than the folder's. When false, they are set to exactly the folder's auto-sync settings. Ignored for externally synced folders, whose contents always follow the folder's schedule.",
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([GetKnowledgeBaseURLResponseModelSchema, v.object({ type: v.literal('url') })]),
        v.intersect([
          GetKnowledgeBaseFileResponseModelSchema,
          v.object({ type: v.literal('file') }),
        ]),
        v.intersect([
          GetKnowledgeBaseTextResponseModelSchema,
          v.object({ type: v.literal('text') }),
        ]),
        v.intersect([
          GetKnowledgeBaseFolderResponseModelSchema,
          v.object({ type: v.literal('folder') }),
        ]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(GetDocumentChunkingOverrideResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chunking_override: v.pipe(
          v.union([ChunkingOverrideRequestModelSchema, v.null()]),
          v.description(
            'RAG chunking override for a document or folder. Null clears the override so ancestors and embedding model defaults apply.',
          ),
        ),
      }),
    )
    .output(UpdateDocumentChunkingOverrideResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFile: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([GetKnowledgeBaseURLResponseModelSchema, v.object({ type: v.literal('url') })]),
        v.intersect([
          GetKnowledgeBaseFileResponseModelSchema,
          v.object({ type: v.literal('file') }),
        ]),
        v.intersect([
          GetKnowledgeBaseTextResponseModelSchema,
          v.object({ type: v.literal('text') }),
        ]),
        v.intersect([
          GetKnowledgeBaseFolderResponseModelSchema,
          v.object({ type: v.literal('folder') }),
        ]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseRagIndex: t.procedure
    .output(RAGIndexOverviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseRagIndex: t.procedure
    .input(BodyComputeRAGIndexesInBatchV1ConvaiKnowledgeBaseRagIndexPostSchema)
    .output(
      v.record(
        v.string(),
        v.union([
          v.intersect([
            RAGIndexBatchSuccessfulResponseModelSchema,
            v.object({ status: v.literal('success') }),
          ]),
          v.intersect([
            BatchFailureResponseModelSchema,
            v.object({ status: v.literal('failure') }),
          ]),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentationIdRefresh: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(
      v.union([
        v.intersect([GetKnowledgeBaseURLResponseModelSchema, v.object({ type: v.literal('url') })]),
        v.intersect([
          GetKnowledgeBaseFileResponseModelSchema,
          v.object({ type: v.literal('file') }),
        ]),
        v.intersect([
          GetKnowledgeBaseTextResponseModelSchema,
          v.object({ type: v.literal('text') }),
        ]),
        v.intersect([
          GetKnowledgeBaseFolderResponseModelSchema,
          v.object({ type: v.literal('folder') }),
        ]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdRagIndex: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(RAGDocumentIndexesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentationIdRagIndex: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        model: EmbeddingModelEnumSchema,
      }),
    )
    .output(RAGDocumentIndexResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexId: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        rag_index_id: v.pipe(
          v.string(),
          v.description('The id of RAG index of document from the knowledge base.'),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(RAGDocumentIndexResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseSearch: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.description('The search query text')),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        types: v.optional(
          v.pipe(
            v.union([v.array(KnowledgeBaseDocumentTypeSchema), v.null()]),
            v.description(
              'If present, the endpoint will return only documents of the given types.',
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(KnowledgeBaseContentSearchResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdKnowledgeBaseRagQuery: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The ID of the branch to use'),
            v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
        strategy: v.pipe(
          v.optional(SearchStrategySchema, 'semantic'),
          v.description(
            "Retrieval strategy to run, as in the agent's knowledge_base tool: semantic or keyword search for a query, cat to read one document in full, or ls to list the entries of a folder. Any strategy runs, whether or not the agent has it enabled.",
          ),
        ),
        query: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description(
              'Query to search the knowledge base for. Required for the semantic and keyword strategies.',
            ),
            v.metadata({ examples: ['How do I reset my password?'] }),
          ),
        ),
        documents: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.maxLength(100)),
              v.null(),
            ]),
            v.description(
              'IDs or names of knowledge base documents or folders. Semantic and keyword search only search these entries; cat reads the single document given; ls lists the single folder given, or the top level of the knowledge base when omitted.',
            ),
            v.metadata({ examples: [['Account FAQ']] }),
          ),
        ),
        use_agent_defaults: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "When true (the default), retrieval uses the agent's own RAG settings, reproducing exactly what the agent would retrieve. Set to false to retrieve with neutral default RAG settings instead (the agent's embedding model is always kept, since it determines which vector index exists). Useful for auditing the knowledge base independently of how a particular agent is tuned.",
          ),
        ),
        max_documents_length: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(50000)), v.null()]),
            v.description(
              'Optional maximum total character length of document chunks returned. Overrides the selected RAG settings for this query only.',
            ),
          ),
        ),
        max_retrieved_rag_chunks_count: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(20)), v.null()]),
            v.description(
              'Optional maximum number of document chunks retrieved. Overrides the selected RAG settings for this query only.',
            ),
          ),
        ),
      }),
    )
    .output(AgentKnowledgeBaseRagQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdDependentAgents: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        dependent_type: v.pipe(
          v.optional(KnowledgeBaseDependentTypeSchema, 'all'),
          v.description('Type of dependent agents to return.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetKnowledgeBaseDependentAgentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDependentAgents: t.procedure
    .input(
      v.object({
        dependent_type: v.pipe(
          v.optional(KnowledgeBaseDependentTypeSchema, 'all'),
          v.description('Type of dependent agents to return.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        document_ids: v.pipe(
          v.pipe(
            v.array(v.string()),
            v.minLength(1),
            v.maxLength(20),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The ids of documents or folders from the knowledge base.'),
          v.metadata({ examples: [['21m00Tcm4TlvDq8ikWAM', '31m00Tcm4TlvDq8ikWBM']] }),
        ),
      }),
    )
    .output(GetKnowledgeBaseDependentAgentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdContent: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrl: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(KnowledgeBaseSourceFileUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkId: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        chunk_id: v.pipe(
          v.string(),
          v.description('The id of a document RAG chunk from the knowledge base.'),
          v.metadata({ examples: [1] }),
        ),
        embedding_model: v.optional(
          v.pipe(
            v.union([EmbeddingModelEnumSchema, v.null()]),
            v.description('The embedding model used to retrieve the chunk.'),
            v.metadata({ examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'] }),
          ),
        ),
      }),
    )
    .output(KnowledgeBaseDocumentChunkResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunks: t.procedure
    .input(
      v.object({
        documentation_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        embedding_model: v.pipe(
          EmbeddingModelEnumSchema,
          v.description('The embedding model used to retrieve the chunk.'),
          v.metadata({ examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(KnowledgeBaseDocumentChunksResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentIdMove: t.procedure
    .input(
      v.object({
        document_id: v.pipe(
          v.string(),
          v.description(
            'The id of a document from the knowledge base. This is returned on document addition.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        move_to: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The folder to move the entities to. If not set, the entities will be moved to the root folder.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseBulkMove: t.procedure
    .input(BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseBulkDelete: t.procedure
    .input(BodyBulkDeleteKnowledgeBaseDocumentsV1ConvaiKnowledgeBaseBulkDeletePostSchema)
    .output(
      v.record(
        v.string(),
        v.union([
          v.intersect([
            KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema,
            v.object({ status: v.literal('success') }),
          ]),
          v.intersect([
            BatchFailureResponseModelSchema,
            v.object({ status: v.literal('failure') }),
          ]),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTopics: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(v.string(), v.description('ID of the agent')),
        page_size: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), v.null()]),
            v.description('Number of top-level topic groups to return.'),
          ),
        ),
        sort_by: v.pipe(
          v.optional(TopicSortBySchema, 'conversations'),
          v.description(
            'Column to rank topics by. Use conversations for volume, sentiment with sort_direction=asc for the most negative topics, and frustration with sort_direction=desc for the most frustrated ones. Topics with no score are always ranked last.',
          ),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description('Direction to sort topics.'),
        ),
        from_unix_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run.',
            ),
          ),
        ),
        to_unix_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('End of the window to view topics for.'),
          ),
        ),
        include_evaluation_criteria: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Include the per-criteria evaluation breakdown on each topic's metrics. Pass false to drop it: it dominates the payload and the weighted success_rate is returned either way.",
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAgentTopicsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTools: t.procedure
    .input(
      v.object({
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'If specified, the endpoint returns only tools whose names start with this string.',
            ),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), v.null()]),
            v.description(
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
            ),
          ),
        ),
        show_only_owned_documents: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
          ),
          v.metadata({ deprecated: true }),
        ),
        created_by_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
        types: v.optional(
          v.pipe(
            v.union([v.array(ToolTypeFilterSchema), v.null()]),
            v.description('If present, the endpoint will return only tools of the given types.'),
          ),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description('The direction to sort the results'),
        ),
        sort_by: v.optional(
          v.pipe(
            v.union([ToolSortBySchema, v.null()]),
            v.description('The field to sort the results by'),
          ),
        ),
        used_by_agent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(ToolsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTools: t.procedure
    .input(
      v.pipe(ToolRequestModelSchema, v.description('A tool that an agent can provide to LLM.')),
    )
    .output(ToolResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolId: t.procedure
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
        environment: v.pipe(
          v.optional(v.string(), 'production'),
          v.description(
            'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          ),
        ),
      }),
    )
    .output(ToolResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiToolsToolId: t.procedure
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the tool will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiToolsToolId: t.procedure
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
        tool_config: v.pipe(
          v.union([
            v.intersect([WebhookToolConfigInputSchema, v.object({ type: v.literal('webhook') })]),
            v.intersect([ClientToolConfigInputSchema, v.object({ type: v.literal('client') })]),
            v.intersect([SystemToolConfigInputSchema, v.object({ type: v.literal('system') })]),
            v.intersect([MCPToolConfigInputSchema, v.object({ type: v.literal('mcp') })]),
          ]),
          v.description('Configuration for the tool'),
        ),
        response_mocks: v.optional(
          v.pipe(
            v.union([v.array(ToolResponseMockConfigInputSchema), v.null()]),
            v.description(
              'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
            ),
          ),
        ),
      }),
    )
    .output(ToolResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolIdDependentAgents: t.procedure
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
      }),
    )
    .output(GetToolDependentAgentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolIdExecutions: t.procedure
    .input(
      v.object({
        tool_id: v.pipe(v.string(), v.description('ID of the requested tool.')),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        is_error: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Filter by error status. If not provided, returns all executions.'),
          ),
        ),
        agent_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by agent ID.')),
        ),
        branch_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by agent branch ID.')),
        ),
        start_time: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description('Filter executions from this Unix timestamp (inclusive).'),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.union([v.number(), v.null()]),
            v.description('Filter executions until this Unix timestamp (inclusive).'),
          ),
        ),
      }),
    )
    .output(GetToolExecutionsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItems: t.procedure
    .input(
      v.object({
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description(
              'If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.',
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), v.null()]),
            30,
          ),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.union([AnalysisItemKindSchema, v.null()]),
            v.description('If specified, only analysis items of this kind are returned.'),
          ),
        ),
        analysis_item_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(100)), v.null()]),
            v.description('If specified, only analysis items with these IDs are returned.'),
          ),
        ),
        created_by_user_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Filter by creator user ID. Use '@me' to refer to the authenticated user.",
            ),
          ),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description('The direction to sort the results'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(AnalysisItemsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAnalysisItems: t.procedure
    .input(
      v.pipe(
        v.union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema]),
        v.description('Definition of the analysis item (evaluation or data collection).'),
      ),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAnalysisItemsAnalysisItemIdAttachments: t.procedure
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
        source: AnalysisItemSourceSchema,
        attach: v.optional(v.array(AnalysisItemAttachmentDestinationSchema)),
        detach: v.optional(v.array(AnalysisItemAttachmentDestinationSchema)),
      }),
    )
    .output(UpdateAnalysisItemAttachmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
      }),
    )
    .output(AnalysisItemResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set to true, the analysis item will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
        body: v.pipe(
          v.union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema]),
          v.description('Definition of the analysis item (evaluation or data collection).'),
        ),
      }),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemIdVersions: t.procedure
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(AnalysisItemVersionsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAnalysisItemsAnalysisItemIdCopy: t.procedure
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
      }),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgents: t.procedure
    .input(
      v.object({
        analysis_item_id: v.pipe(v.string(), v.description('ID of the requested analysis item.')),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description(
            'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetAnalysisItemDependentAgentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSettings: t.procedure.output(GetConvAISettingsResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ConvaiSettings: t.procedure
    .input(v.pipe(PatchConvAISettingsRequestSchema, v.description('Convai settings to update')))
    .output(GetConvAISettingsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSettingsDashboard: t.procedure
    .output(GetConvAIDashboardSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiSettingsDashboard: t.procedure
    .input(
      v.pipe(
        PatchConvAIDashboardSettingsRequestSchema,
        v.description('Convai dashboard settings to update'),
      ),
    )
    .output(GetConvAIDashboardSettingsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecrets: t.procedure
    .input(
      v.object({
        page_size: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), v.null()]),
            v.description(
              'How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets.',
            ),
          ),
        ),
        dependency_limit: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), v.null()]),
            v.description(
              'Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100.',
            ),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('If specified, returns only secrets whose names start with this string.'),
          ),
        ),
        include_dependencies: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether to return the resources that use each secret. If false, used_by is empty and the list returns much faster for workspaces with many secrets.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetWorkspaceSecretsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiSecrets: t.procedure
    .input(v.pipe(PostWorkspaceSecretRequestSchema, v.description('Secret to create')))
    .output(PostWorkspaceSecretResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecretsSecretId: t.procedure
    .input(v.object({ secret_id: v.string() }))
    .output(ConvAIWorkspaceStoredSecretConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiSecretsSecretId: t.procedure
    .input(v.object({ secret_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiSecretsSecretId: t.procedure
    .input(
      v.object({
        secret_id: v.string(),
        type: v.literal('update'),
        name: v.string(),
        value: v.string(),
      }),
    )
    .output(PostWorkspaceSecretResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecretsSecretIdDependenciesResourceType: t.procedure
    .input(
      v.object({
        secret_id: v.string(),
        resource_type: SecretDependencyResourceTypeSchema,
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
          v.description('How many dependency items to return per page.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(GetSecretDependenciesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingSubmit: t.procedure
    .input(BodySubmitABatchCallRequestV1ConvaiBatchCallingSubmitPostSchema)
    .output(BatchCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingWorkspace: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        last_doc: v.optional(v.union([v.string(), v.null()])),
        agent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter batch calls to a single agent.'),
          ),
        ),
      }),
    )
    .output(WorkspaceBatchCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingBatchId: t.procedure
    .input(v.object({ batch_id: v.string() }))
    .output(BatchCallDetailedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiBatchCallingBatchId: t.procedure
    .input(v.object({ batch_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingBatchIdCancel: t.procedure
    .input(v.object({ batch_id: v.string() }))
    .output(BatchCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingBatchIdRetry: t.procedure
    .input(v.object({ batch_id: v.string() }))
    .output(BatchCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingBatchIdExport: t.procedure
    .input(
      v.object({
        batch_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
            v.description(
              'Only export the first N recipients; used to preview the columns. Omit to export every recipient.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiSipTrunkOutboundCall: t.procedure
    .input(BodyHandleAnOutboundCallViaSIPTrunkV1ConvaiSipTrunkOutboundCallPostSchema)
    .output(SIPTrunkOutboundCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServers: t.procedure.output(MCPServersResponseModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConvaiMcpServers: t.procedure
    .input(v.pipe(MCPServerRequestModelSchema, v.description('Configuration for an MCP Server.')))
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerId: t.procedure
    .input(v.object({ mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')) }))
    .output(MCPServerResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerId: t.procedure
    .input(v.object({ mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerId: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        approval_policy: v.optional(
          v.pipe(
            v.union([MCPApprovalPolicySchema, v.null()]),
            v.description('The approval mode to set for the MCP server'),
          ),
        ),
        force_pre_tool_speech: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        pre_tool_speech: v.optional(
          v.pipe(
            v.union([PreToolSpeechModeSchema, v.null()]),
            v.description("If set, overrides the server's pre_tool_speech setting for this tool."),
          ),
        ),
        disable_interruptions: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        interruption_mode: v.optional(
          v.pipe(
            v.union([ToolInterruptionModeSchema, v.null()]),
            v.description(
              "If set, overrides the server's interruption_mode setting for this tool.",
            ),
          ),
        ),
        tool_call_sound: v.optional(
          v.pipe(
            v.union([ToolCallSoundTypeSchema, v.null()]),
            v.description(
              'Predefined tool call sound type to play during tool execution for all tools from this MCP server',
            ),
          ),
        ),
        tool_call_sound_behavior: v.optional(
          v.pipe(
            v.union([ToolCallSoundBehaviorSchema, v.null()]),
            v.description(
              'Determines when the tool call sound should play for all tools from this MCP server',
            ),
          ),
        ),
        execution_mode: v.optional(
          v.pipe(
            v.union([ToolExecutionModeSchema, v.null()]),
            v.description("If set, overrides the server's execution_mode setting for this tool"),
          ),
        ),
        response_timeout_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(300)), v.null()]),
            v.description(
              'The maximum time in seconds to wait for each MCP tool call to complete.',
            ),
          ),
        ),
        request_headers: v.optional(
          v.pipe(
            v.union([
              v.record(
                v.string(),
                v.union([
                  v.string(),
                  ConvAISecretLocatorSchema,
                  ConvAIDynamicVariableSchema,
                  ConvAIEnvVarLocatorSchema,
                ]),
              ),
              v.null(),
            ]),
            v.description('The headers to include in requests to the MCP server'),
          ),
        ),
        request_meta: v.optional(
          v.pipe(
            v.union([
              v.record(
                v.string(),
                v.union([
                  v.string(),
                  v.pipe(v.number(), v.integer()),
                  v.number(),
                  v.boolean(),
                  ConvAISecretLocatorSchema,
                  ConvAIDynamicVariableSchema,
                  ConvAIEnvVarLocatorSchema,
                ]),
              ),
              v.null(),
            ]),
            v.description(
              'Entries sent in the MCP `_meta` field of tools/call requests. Values may be JSON scalars, or references to a workspace secret, dynamic variable, or environment variable resolved per call.',
            ),
          ),
        ),
        disable_compression: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Whether to disable HTTP compression for this MCP server'),
          ),
        ),
        secret_token: v.optional(
          v.pipe(
            v.union([ConvAISecretLocatorSchema, v.null()]),
            v.description('Optional secret token for authentication with this MCP server'),
          ),
        ),
        auth_connection: v.optional(
          v.pipe(
            v.union([
              AuthConnectionLocatorSchema,
              EnvironmentAuthConnectionLocatorSchema,
              v.null(),
            ]),
            v.description(
              'Optional auth connection to use for authentication with this MCP server',
            ),
          ),
        ),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerIdTools: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        environment: v.pipe(
          v.optional(v.string(), 'production'),
          v.description(
            'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          ),
        ),
      }),
    )
    .output(ListMCPToolsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerIdApprovalPolicy: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        approval_policy: v.pipe(
          MCPApprovalPolicySchema,
          v.description('The approval mode to set for the MCP server'),
        ),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServersMcpServerIdToolApprovals: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(v.string(), v.description('The name of the MCP tool')),
        tool_description: v.pipe(v.string(), v.description('The description of the MCP tool')),
        input_schema: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'The input schema of the MCP tool (the schema defined on the MCP server before ElevenLabs does any extra processing)',
            ),
          ),
        ),
        approval_policy: v.pipe(
          v.optional(MCPToolApprovalPolicySchema, 'requires_approval'),
          v.description('The tool-level approval policy'),
        ),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolName: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(
          v.string(),
          v.description('Name of the MCP tool to remove approval for.'),
        ),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServersMcpServerIdToolConfigs: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        environment: v.pipe(
          v.optional(v.string(), 'production'),
          v.description(
            'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          ),
        ),
        force_pre_tool_speech: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        pre_tool_speech: v.optional(
          v.pipe(
            v.union([PreToolSpeechModeSchema, v.null()]),
            v.description("If set, overrides the server's pre_tool_speech setting for this tool."),
          ),
        ),
        disable_interruptions: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        interruption_mode: v.optional(
          v.pipe(
            v.union([ToolInterruptionModeSchema, v.null()]),
            v.description(
              "If set, overrides the server's interruption_mode setting for this tool.",
            ),
          ),
        ),
        tool_call_sound: v.optional(
          v.pipe(
            v.union([ToolCallSoundTypeSchema, v.literal('off'), v.null()]),
            v.description(
              "Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).",
            ),
          ),
        ),
        tool_call_sound_behavior: v.optional(
          v.pipe(
            v.union([ToolCallSoundBehaviorSchema, v.null()]),
            v.description(
              "If set, overrides the server's tool_call_sound_behavior setting for this tool",
            ),
          ),
        ),
        execution_mode: v.optional(
          v.pipe(
            v.union([ToolExecutionModeSchema, v.null()]),
            v.description("If set, overrides the server's execution_mode setting for this tool"),
          ),
        ),
        response_timeout_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(300)), v.null()]),
            v.description("If set, overrides the server's response timeout for this MCP tool."),
          ),
        ),
        assignments: v.optional(
          v.pipe(
            v.union([v.array(DynamicVariableAssignmentSchema), v.null()]),
            v.description('Dynamic variable assignments for this MCP tool'),
          ),
        ),
        input_overrides: v.optional(
          v.pipe(
            v.union([
              v.record(
                v.string(),
                v.union([
                  v.intersect([
                    ConstantSchemaOverrideSchema,
                    v.object({ source: v.literal('constant') }),
                  ]),
                  v.intersect([
                    DynamicVariableSchemaOverrideSchema,
                    v.object({ source: v.literal('dynamic_variable') }),
                  ]),
                  v.intersect([LLMSchemaOverrideSchema, v.object({ source: v.literal('llm') })]),
                  v.intersect([OmitSchemaOverrideSchema, v.object({ source: v.literal('omit') })]),
                ]),
              ),
              v.null(),
            ]),
            v.description('Mapping of json path to input override configuration'),
          ),
        ),
        response_mocks: v.optional(
          v.pipe(
            v.union([v.array(ToolResponseMockConfigInputSchema), v.null()]),
            v.description(
              'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
            ),
          ),
        ),
        tool_name: v.pipe(v.string(), v.description('The name of the MCP tool')),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(
          v.string(),
          v.description('Name of the MCP tool to retrieve config overrides for.'),
        ),
      }),
    )
    .output(MCPToolConfigOverrideOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(
          v.string(),
          v.description('Name of the MCP tool to remove config overrides for.'),
        ),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      v.object({
        mcp_server_id: v.pipe(v.string(), v.description('ID of the MCP Server.')),
        tool_name: v.pipe(
          v.string(),
          v.description('Name of the MCP tool to update config overrides for.'),
        ),
        environment: v.pipe(
          v.optional(v.string(), 'production'),
          v.description(
            'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          ),
        ),
        force_pre_tool_speech: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        pre_tool_speech: v.optional(
          v.pipe(
            v.union([PreToolSpeechModeSchema, v.null()]),
            v.description("If set, overrides the server's pre_tool_speech setting for this tool."),
          ),
        ),
        disable_interruptions: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        interruption_mode: v.optional(
          v.pipe(
            v.union([ToolInterruptionModeSchema, v.null()]),
            v.description(
              "If set, overrides the server's interruption_mode setting for this tool.",
            ),
          ),
        ),
        tool_call_sound: v.optional(
          v.pipe(
            v.union([ToolCallSoundTypeSchema, v.literal('off'), v.null()]),
            v.description(
              "Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).",
            ),
          ),
        ),
        tool_call_sound_behavior: v.optional(
          v.pipe(
            v.union([ToolCallSoundBehaviorSchema, v.null()]),
            v.description(
              "If set, overrides the server's tool_call_sound_behavior setting for this tool",
            ),
          ),
        ),
        execution_mode: v.optional(
          v.pipe(
            v.union([ToolExecutionModeSchema, v.null()]),
            v.description("If set, overrides the server's execution_mode setting for this tool"),
          ),
        ),
        response_timeout_secs: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(300)), v.null()]),
            v.description("If set, overrides the server's response timeout for this MCP tool."),
          ),
        ),
        assignments: v.optional(
          v.pipe(
            v.union([v.array(DynamicVariableAssignmentSchema), v.null()]),
            v.description('Dynamic variable assignments for this MCP tool'),
          ),
        ),
        input_overrides: v.optional(
          v.pipe(
            v.union([
              v.record(
                v.string(),
                v.union([
                  v.intersect([
                    ConstantSchemaOverrideSchema,
                    v.object({ source: v.literal('constant') }),
                  ]),
                  v.intersect([
                    DynamicVariableSchemaOverrideSchema,
                    v.object({ source: v.literal('dynamic_variable') }),
                  ]),
                  v.intersect([LLMSchemaOverrideSchema, v.object({ source: v.literal('llm') })]),
                  v.intersect([OmitSchemaOverrideSchema, v.object({ source: v.literal('omit') })]),
                ]),
              ),
              v.null(),
            ]),
            v.description('Mapping of json path to input override configuration'),
          ),
        ),
        response_mocks: v.optional(
          v.pipe(
            v.union([v.array(ToolResponseMockConfigInputSchema), v.null()]),
            v.description(
              'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
            ),
          ),
        ),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(v.object({ phone_number_id: v.string() }))
    .output(GetWhatsAppAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(v.object({ phone_number_id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(
      v.object({
        phone_number_id: v.string(),
        assigned_agent_id: v.optional(v.union([v.string(), v.null()])),
        enable_messaging: v.optional(v.union([v.boolean(), v.null()])),
        enable_audio_message_response: v.optional(v.union([v.boolean(), v.null()])),
        enable_typing_indicator: v.optional(v.union([v.boolean(), v.null()])),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiWhatsappAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          agent_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by assigned agent ID'),
          ),
        }),
      ),
    )
    .output(ListWhatsAppAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranches: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        include_archived: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether archived branches should be included'),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.gtValue(1), v.maxValue(100)), 100),
          v.description('How many results at most should be returned'),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000000)), 1),
          v.description(
            'Page number, starting at 1. Each page holds up to `limit` branches, and `meta.total` in the response is the number of branches across all pages.',
          ),
        ),
        include_commit_status: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to compute how far each branch has diverged from its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (commits_ahead/commits_behind). This walks the version DAG of every branch, so it is slow on agents with long histories and is off by default, leaving those fields null.',
          ),
        ),
      }),
    )
    .output(ListResponseAgentBranchSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranches: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        parent_version_id: v.pipe(v.string(), v.description('ID of the version to branch from')),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description('Name of the branch. It is unique within the agent.'),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('Description for the branch'),
        ),
        conversation_config: v.optional(
          v.pipe(
            v.union([v.any(), v.null()]),
            v.description('Changes to apply to conversation config'),
          ),
        ),
        platform_settings: v.optional(
          v.pipe(
            v.union([v.any(), v.null()]),
            v.description('Changes to apply to platform settings'),
          ),
        ),
        workflow: v.optional(
          v.pipe(
            v.union([AgentWorkflowRequestModelSchema, v.null()]),
            v.description('Updated workflow definition'),
          ),
        ),
        include_draft: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When true, the new branch uses the caller's draft procedure set instead of the branch tip. Requires parent_version_id to be the branch tip.",
          ),
        ),
      }),
    )
    .output(CreateAgentBranchResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the branch.'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
      }),
    )
    .output(AgentBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the branch.'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)), v.null()]),
            v.description('New name for the branch. Must be unique within the agent.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4096)), v.null()]),
            v.description('New description for the branch. Pass an empty string to clear it.'),
          ),
        ),
        is_archived: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Whether the branch should be archived'),
          ),
        ),
        protection_status: v.optional(
          v.pipe(
            v.union([BranchProtectionStatusSchema, v.null()]),
            v.description('The protection level for the branch'),
          ),
        ),
        auto_rebase: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'When true, rebase this branch automatically after each new version of the branch it is kept in sync with (`sync_branch_id`, main by default). Cannot be enabled on the main branch, or while this branch is more protected than a non-main branch it is kept in sync with.',
            ),
          ),
        ),
        sync_branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "ID of the branch to keep this branch in sync with: while `auto_rebase` is on, its new versions are pulled in automatically and commit counts compare against it. Pass the main branch's ID to sync with main again. Must be the main branch or the active branch this branch was created from (`parent_branch_id`). At most 10 branches can be kept in sync with one another in a row. Cannot be set on the main branch.",
            ),
          ),
        ),
      }),
    )
    .output(AgentBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdVersionsVersionId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        version_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the version.'),
          v.metadata({ examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
      }),
    )
    .output(AgentVersionMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreview: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        source_branch_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the source branch to merge from.'),
          v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        target_branch_id: v.pipe(
          v.string(),
          v.description('The ID of the target branch to merge into.'),
          v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When true, the preview keeps the source branch's value for every conflict, as a merge with `force` does. Without it, a merge with conflicts needs `conflict_resolutions`.",
          ),
        ),
        include_procedure_generated_workflow_elements: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          ),
        ),
      }),
    )
    .output(MergePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMerge: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        source_branch_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the source branch to merge from.'),
          v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        target_branch_id: v.pipe(
          v.string(),
          v.description('The ID of the target branch to merge into.'),
          v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        archive_source_branch: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to archive the source branch after merging'),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Keep the source branch's value for every conflict instead of sending `conflict_resolutions`",
          ),
        ),
        conflict_resolutions: v.optional(
          v.pipe(
            v.union([v.array(ConflictResolutionSchema), v.null()]),
            v.description(
              "Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead.",
            ),
            v.metadata({
              examples: [
                [{ choice: 'source', conflict_id: 'conversation_config:agent.first_message' }],
              ],
            }),
          ),
        ),
        source_tip_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Source branch tip version the conflicts were resolved against (`source_tip_version_id` of the preview). The request fails with 409 if the branch moved since.',
            ),
            v.metadata({ examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
        target_tip_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Target branch tip version the conflicts were resolved against (`target_tip_version_id` of the preview). The request fails with 409 if the branch moved since.',
            ),
            v.metadata({ examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreview: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the source branch to merge from.'),
          v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        source_branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            ),
            v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
        include_procedure_generated_workflow_elements: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          ),
        ),
      }),
    )
    .output(MergePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdRebase: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the source branch to merge from.'),
          v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        source_branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            ),
            v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
        conflict_resolutions: v.optional(
          v.pipe(
            v.union([v.array(ConflictResolutionSchema), v.null()]),
            v.description(
              "Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead.",
            ),
            v.metadata({
              examples: [
                [{ choice: 'source', conflict_id: 'conversation_config:agent.first_message' }],
              ],
            }),
          ),
        ),
        branch_tip_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Tip version of the branch being rebased (`source_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since.',
            ),
            v.metadata({ examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
        source_tip_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Tip version of the branch the changes are pulled from (`source_branch_id`, the main branch by default; `target_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since.',
            ),
            v.metadata({ examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'] }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdDeployments: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
          v.description('Page number, starting at 1'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('How many results at most should be returned'),
        ),
      }),
    )
    .output(ListResponseAgentDeploymentHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDeployments: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        deployment_request: v.pipe(
          AgentDeploymentRequestSchema,
          v.description('Request to create a new deployment'),
        ),
      }),
    )
    .output(AgentDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDrafts: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('The ID of the agent branch to use'),
          v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        conversation_config: v.pipe(v.any(), v.description('Conversation config for the draft')),
        platform_settings: v.pipe(v.any(), v.description('Platform settings for the draft')),
        workflow: v.pipe(AgentWorkflowRequestModelSchema, v.description('Workflow for the draft')),
        name: v.pipe(v.string(), v.description('Name for the draft')),
        tags: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Tags to help classify and filter the agent'),
            v.metadata({ examples: [['Customer Support', 'Technical Help', 'Eleven']] }),
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdDrafts: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('The ID of the agent branch to use'),
          v.metadata({ examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdMergeProposals: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        status: v.optional(
          v.pipe(
            v.union([MergeProposalStatusSchema, v.null()]),
            v.description('Only return proposals with this status.'),
          ),
        ),
        source_branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only return proposals with this source branch.'),
          ),
        ),
        target_branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only return proposals with this target branch.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(140)), v.null()]),
            v.description('Case-insensitive substring match over title and description.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('How many results at most should be returned'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(PaginatedResultAgentMergeProposalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposals: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        source_branch_id: v.pipe(
          v.string(),
          v.description('Branch whose changes should be merged.'),
        ),
        target_branch_id: v.pipe(
          v.string(),
          v.description('Branch that should receive the changes.'),
        ),
        title: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description('Short title for the merge_proposal.'),
        ),
        description: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(4096)), ''),
          v.description('Optional longer description for reviewers.'),
        ),
        requested_reviewer_user_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(100)), v.null()]),
            v.description('User IDs to request a review from.'),
          ),
        ),
        triage_ticket_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Issue of this agent that the merge_proposal resolves. Merging it resolves the issue if still open.',
            ),
          ),
        ),
      }),
    )
    .output(CreateAgentMergeProposalResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        merge_proposal_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the merge_proposal.'),
          v.metadata({ examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        merge_proposal_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the merge_proposal.'),
          v.metadata({ examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        title: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)), v.null()]),
            v.description('New title for the merge_proposal.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4096)), v.null()]),
            v.description('New description for the merge_proposal.'),
          ),
        ),
        requested_reviewer_user_ids: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(100)), v.null()]),
            v.description('Replacement list of user IDs to request a review from.'),
          ),
        ),
        close: v.pipe(
          v.optional(v.boolean(), false),
          v.description('When true, close the merge_proposal without merging.'),
        ),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviews: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        merge_proposal_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the merge_proposal.'),
          v.metadata({ examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        state: v.pipe(MergeProposalReviewStateSchema, v.description('The review verdict.')),
        comment: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(4096)), ''),
          v.description('Optional comment to leave with the review.'),
        ),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdComments: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        merge_proposal_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the merge_proposal.'),
          v.metadata({ examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        body: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description('The comment text. Markdown is supported.'),
        ),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMerge: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent. This is returned on agent creation.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        merge_proposal_id: v.pipe(
          v.string(),
          v.description('Unique identifier for the merge_proposal.'),
          v.metadata({ examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'] }),
        ),
        archive_source_branch: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to archive the source branch after merging.'),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description("Keep the source branch's value for every conflict."),
        ),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsConfig: t.procedure
    .output(WorkspaceConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiOutboundCampaignsConfig: t.procedure
    .input(ReplaceWorkspaceConfigRequestSchema)
    .output(WorkspaceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaigns: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
          v.description('How many items to return at most.'),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.array(CampaignStatusSchema), v.null()]),
            v.description('Only campaigns in one of these statuses.'),
          ),
        ),
        agent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only campaigns run by this agent.'),
          ),
        ),
        channel: v.optional(
          v.pipe(
            v.union([OutboundChannelSchema, v.null()]),
            v.description('Only campaigns on this channel.'),
          ),
        ),
        mode: v.optional(
          v.pipe(
            v.union([v.picklist(['voice', 'message']), v.null()]),
            v.description('Only voice or only message campaigns.'),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()]),
            v.description(
              'Only campaigns whose name contains this text, or whose ID is exactly this text.',
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(CampaignPageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsPauseAll: t.procedure
    .output(PauseAllCampaignsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsStopAll: t.procedure
    .output(StopAllCampaignsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsSubmit: t.procedure
    .input(SubmitCampaignRequestSchema)
    .output(SubmitCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
          v.description('How many items to return at most.'),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('Only leads whose ID, user ID or phone number contains this text.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.picklist(['in_progress', 'finished']), v.null()]),
            v.description(
              "`in_progress` for leads still being called, `finished` for leads that won't be called again.",
            ),
          ),
        ),
        disposition: v.optional(
          v.pipe(
            v.union([v.array(TerminalDispositionSchema), v.null()]),
            v.description('Only leads that finished in one of these ways.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(CampaignLeadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        recipients: v.pipe(
          v.pipe(v.array(SubmitCampaignRecipientSchema), v.minLength(1), v.maxLength(10000)),
          v.description(
            'Who to add. A recipient whose `id` the campaign already has is skipped, so retrying a request with ids is safe. Recipients without an `id` are always added.',
          ),
        ),
      }),
    )
    .output(AddLeadsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignId: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgress: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdCalls: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
          v.description('How many items to return at most.'),
        ),
        lead_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description("Only this lead's calls.")),
        ),
        status: v.optional(
          v.pipe(
            v.union([CallStatusSchema, v.null()]),
            v.description('Only calls in this status.'),
          ),
        ),
        call_result: v.optional(
          v.pipe(
            v.union([v.array(CallResultSchema), v.null()]),
            v.description('Only calls that ended in one of these results.'),
          ),
        ),
        stage: v.optional(
          v.pipe(
            v.union([
              v.picklist(['queued', 'sent', 'delivered', 'read', 'replied', 'failed']),
              v.null(),
            ]),
            v.description('Only messages at this delivery stage. Message campaigns only.'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(CampaignCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequests: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignFollowUpRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdExport: t.procedure
    .input(
      v.object({
        campaign_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(1)), v.null()]),
            v.description(
              'Only export the first N calls; used to preview the columns. Omit to export every call.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: t.procedure
    .input(v.object({ campaign_id: v.string(), lead_id: v.string() }))
    .output(LeadDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: t.procedure
    .input(v.object({ campaign_id: v.string(), lead_id: v.string() }))
    .output(SuppressLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdPause: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdResume: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdStop: t.procedure
    .input(v.object({ campaign_id: v.string() }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsAttention: t.procedure
    .input(
      v.object({
        campaign_id: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description("Only this campaign's items.")),
        ),
        include_resolved: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Include items that are already resolved.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 100),
          v.description('How many items to return at most.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(AttentionPageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdRetry: t.procedure
    .input(v.object({ attention_id: v.string() }))
    .output(AttentionViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdResolve: t.procedure
    .input(
      v.object({
        attention_id: v.string(),
        resolution: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('How the item was handled.'),
        ),
      }),
    )
    .output(AttentionViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechEngine: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 30),
          v.description(
            'How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30.',
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Search term to filter Speech Engines by name'),
          ),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description('The direction to sort the results'),
        ),
        sort_by: v.optional(
          v.pipe(
            v.union([AgentSortBySchema, v.null()]),
            v.description('The field to sort the results by'),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(ListSpeechEnginesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechEngine: t.procedure
    .input(CreateSpeechEngineRequestSchema)
    .output(SpeechEngineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      v.object({
        speech_engine_id: v.pipe(
          v.string(),
          v.description('The speech engine ID (accepts seng_ or agent_ prefix)'),
          v.metadata({ examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      v.object({
        speech_engine_id: v.pipe(
          v.string(),
          v.description('The speech engine ID (accepts seng_ or agent_ prefix)'),
          v.metadata({ examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      v.object({
        speech_engine_id: v.pipe(
          v.string(),
          v.description('The speech engine ID (accepts seng_ or agent_ prefix)'),
          v.metadata({ examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        name: v.optional(v.union([v.string(), v.null()])),
        speech_engine: v.optional(v.union([SpeechEngineConfigSchema, v.null()])),
        asr: v.optional(v.union([ASRConversationalConfigSchema, v.null()])),
        tts: v.optional(v.union([TTSConversationalConfigInputSchema, v.null()])),
        turn: v.optional(v.union([BaseTurnConfigSchema, v.null()])),
        vad: v.optional(v.union([VADConfigSchema, v.null()])),
        conversation: v.optional(v.union([ConversationConfigInputSchema, v.null()])),
        privacy: v.optional(v.union([PrivacyConfigInputSchema, v.null()])),
        call_limits: v.optional(v.union([AgentCallLimitsSchema, v.null()])),
        auth: v.optional(
          v.pipe(
            v.union([SpeechEngineAuthConfigSchema, v.null()]),
            v.description('Who may start a conversation with this speech engine'),
          ),
        ),
        language: v.optional(v.union([v.string(), v.null()])),
        cascade_timeout_seconds: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(2), v.maxValue(15)), v.null()]),
            v.description(
              'Time in seconds to wait for the upstream speech engine endpoint to respond before the attempt is abandoned and retried. Must be between 2 and 15 seconds.',
            ),
          ),
        ),
        tags: v.optional(v.union([v.array(v.string()), v.null()])),
        overrides: v.optional(
          v.union([SpeechEngineConversationInitiationClientDataConfigSchema, v.null()]),
        ),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechEngineSpeechEngineIdDuplicate: t.procedure
    .input(
      v.object({
        speech_engine_id: v.pipe(
          v.string(),
          v.description('The speech engine ID (accepts seng_ or agent_ prefix)'),
          v.metadata({ examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        body: v.union([DuplicateSpeechEngineRequestSchema, v.null()]),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdMessages: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The Conversation ID')),
        input: v.pipe(
          v.pipe(
            v.array(
              v.union([
                v.intersect([
                  UserMessageInputItemSchema,
                  v.object({ type: v.literal('user_message') }),
                ]),
                v.intersect([
                  ClientToolResultItemSchema,
                  v.object({ type: v.literal('client_tool_result') }),
                ]),
                v.intersect([
                  ContextualUpdateInputItemSchema,
                  v.object({ type: v.literal('contextual_update') }),
                ]),
              ]),
            ),
            v.minLength(1),
          ),
          v.description(
            'Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.',
          ),
        ),
        background: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, return a 202 handle after the turn is admitted instead of waiting for generation to finish.',
          ),
        ),
      }),
    )
    .output(ConversationTurnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdMessagesStream: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The Conversation ID')),
        input: v.pipe(
          v.pipe(
            v.array(
              v.union([
                v.intersect([
                  UserMessageInputItemSchema,
                  v.object({ type: v.literal('user_message') }),
                ]),
                v.intersect([
                  ClientToolResultItemSchema,
                  v.object({ type: v.literal('client_tool_result') }),
                ]),
                v.intersect([
                  ContextualUpdateInputItemSchema,
                  v.object({ type: v.literal('contextual_update') }),
                ]),
              ]),
            ),
            v.minLength(1),
          ),
          v.description(
            'Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.',
          ),
        ),
      }),
    )
    .output(StreamEnvelopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdTurnsTurnId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The Conversation ID')),
        turn_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9][0-9]*$/), v.maxCodePoints(20)),
          v.description('The Turn ID'),
        ),
      }),
    )
    .output(ConversationTurnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdStop: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The Conversation ID')),
        body: v.union([StopConversationTurnRequestSchema, v.null()]),
      }),
    )
    .output(ConversationTurnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdTurnsTurnIdEvents: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The Conversation ID')),
        turn_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9][0-9]*$/), v.maxCodePoints(20)),
          v.description('The Turn ID'),
        ),
      }),
    )
    .output(StreamEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        agent_version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The agent version ID to retrieve the procedure for.'),
            v.metadata({ examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
      }),
    )
    .output(ListProceduresResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        body: v.union([CreateProcedureRequestModelSchema, v.null()]),
      }),
    )
    .output(CreateProcedureResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompile: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
      }),
    )
    .output(CompileProceduresResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        procedure_id: v.pipe(
          v.string(),
          v.description('The procedure ID'),
          v.metadata({ examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'] }),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'The version ID to retrieve. If omitted, returns the version at branch HEAD.',
            ),
            v.metadata({ examples: ['agtprcv_7rbqxer9o12cyxi55ckw6sgz1dl4'] }),
          ),
        ),
        agent_version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The agent version ID to retrieve the procedure for.'),
            v.metadata({ examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'] }),
          ),
        ),
      }),
    )
    .output(ProcedureAtVersionResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        procedure_id: v.pipe(
          v.string(),
          v.description('The procedure ID'),
          v.metadata({ examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'] }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        procedure_id: v.pipe(
          v.string(),
          v.description('The procedure ID'),
          v.metadata({ examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'] }),
        ),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        procedure_id: v.pipe(
          v.string(),
          v.description('The procedure ID'),
          v.metadata({ examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'] }),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        procedure_id: v.pipe(
          v.string(),
          v.description('The procedure ID'),
          v.metadata({ examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'] }),
        ),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(200)), v.description('Procedure name')),
        content: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50000)),
          v.description('Procedure content'),
        ),
        type: v.pipe(ProcedureTypeSchema, v.description('Procedure type')),
        trigger: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'When the agent should use this procedure. Empty string means this is a sub-procedure that should only start when another procedure references it. Omit this field (or send null) to keep the stored trigger, which is empty on create. Send `""` to clear it. `description` is accepted as an alias.',
            ),
          ),
        ),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibility: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('Agent ID to get the procedure draft from'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        branch_id: v.pipe(
          v.string(),
          v.description('Branch ID to get the procedure draft from'),
          v.metadata({ examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'] }),
        ),
        procedure_id: v.pipe(
          v.string(),
          v.description('The procedure ID'),
          v.metadata({ examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'] }),
        ),
        visibility: v.pipe(
          v.union([ProcedureVisibilityInputSchema, v.null()]),
          v.description(
            'The condition that controls if the procedure is visible to the agent in its procedure menu. Null clears it, so the procedure is always visible.',
          ),
        ),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdAnalysisRun: t.procedure
    .input(
      v.object({ conversation_id: v.pipe(v.string(), v.description('ID of the conversation')) }),
    )
    .output(GetConversationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdAnalysisEvaluationsRun: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('ID of the conversation')),
        evaluation_id: v.pipe(
          v.string(),
          v.description('ID of the single evaluation criterion to rerun.'),
        ),
        scope: v.optional(AnalysisScopeSchema, 'conversation'),
        evaluated_agent_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'ID of the agent whose evaluation result to rerun, for conversations that transferred between agents. If omitted, a conversation-scoped evaluation reruns for the agent that started the conversation.',
            ),
          ),
        ),
        evaluated_branch_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Branch of `evaluated_agent_id` whose evaluation result to rerun, for conversations that visited the agent on more than one branch. If omitted, the result reruns for every branch of that agent.',
            ),
          ),
        ),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdUserMemoryErase: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        user_id: v.pipe(
          v.string(),
          v.description(
            'ID of the end user whose memory the agent is to erase. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity.',
          ),
        ),
        opt_out: v.optional(
          v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              "True turns the agent's memory off for this user in future conversations, false turns it back on. Left out, the user's current setting is kept.",
            ),
          ),
        ),
      }),
    )
    .output(EraseUserMemoryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        fact_id: v.pipe(
          v.string(),
          v.description('ID of the fact, as listed by Export User Memory.'),
          v.metadata({ examples: ['umfa_01k6m3w9xq4f2c8t7n5b0r1d2e'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        entity_id: v.pipe(
          v.string(),
          v.description('ID of the entity, as listed by Export User Memory.'),
          v.metadata({ examples: ['umen_01k6m3w9xq4f2c8t7n5b0r1d2e'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdUserMemoryExport: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description('The id of an agent.'),
          v.metadata({ examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'] }),
        ),
        user_id: v.pipe(
          v.string(),
          v.description(
            'ID of the end user whose memory the agent is to export. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity.',
          ),
        ),
      }),
    )
    .output(ExportUserMemoryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiUsersFindByIdentity: t.procedure
    .input(FindAgentsUserByIdentityRequestModelSchema)
    .output(FindAgentsUserByIdentityResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironmentVariables: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Pagination cursor from previous response'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('Number of items to return (1-100)'),
        ),
        label: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Filter by exact label match')),
        ),
        environment: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.union([v.picklist(['string', 'secret', 'auth_connection']), v.null()]),
            v.description('Filter by variable type'),
          ),
        ),
      }),
    )
    .output(EnvironmentVariablesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiEnvironmentVariables: t.procedure
    .input(
      v.union([
        v.intersect([
          CreateStringEnvironmentVariableRequestSchema,
          v.object({ type: v.literal('string') }),
        ]),
        v.intersect([
          CreateSecretEnvironmentVariableRequestSchema,
          v.object({ type: v.literal('secret') }),
        ]),
        v.intersect([
          CreateAuthConnectionEnvironmentVariableRequestSchema,
          v.object({ type: v.literal('auth_connection') }),
        ]),
      ]),
    )
    .output(EnvironmentVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(v.object({ env_var_id: v.string() }))
    .output(EnvironmentVariableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(v.object({ env_var_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(
      v.object({
        env_var_id: v.string(),
        values: v.pipe(
          v.record(
            v.string(),
            v.union([
              v.pipe(v.string(), v.minCodePoints(1)),
              EnvironmentVariableSecretValueRequestSchema,
              EnvironmentVariableAuthConnectionValueRequestSchema,
              v.null(),
            ]),
          ),
          v.description(
            "Values to replace. Set to null to remove the value for an environment (except 'production').",
          ),
        ),
      }),
    )
    .output(EnvironmentVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironments: t.procedure.output(EnvironmentsListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ConvaiEnvironments: t.procedure
    .input(CreateEnvironmentRequestSchema)
    .output(EnvironmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiEnvironmentsEnvironment: t.procedure
    .input(
      v.object({
        environment: v.pipe(
          v.string(),
          v.description("Name of the environment to delete, e.g. 'staging'."),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportRequesters: t.procedure
    .input(
      v.object({
        ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Only return requesters with these IDs.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('Number of requesters to return.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(PaginatedResultTicketRequesterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportRequestersSyncSlack: t.procedure
    .input(SyncSlackRequestersRequestSchema)
    .output(SyncSlackRequestersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTags: t.procedure
    .input(
      v.object({
        ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Only return ticket tags with these IDs.'),
          ),
        ),
        include_archived: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include archived ticket tags.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('Number of ticket tags to return.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(PaginatedResultTicketTagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTags: t.procedure
    .input(CreateTicketTagRequestSchema)
    .output(TicketTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportTagsTagId: t.procedure
    .input(
      v.object({
        tag_id: v.string(),
        name: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)), v.null()]),
        ),
        archived: v.optional(v.union([v.boolean(), v.null()])),
      }),
    )
    .output(TicketTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportSlaPolicies: t.procedure
    .input(
      v.object({
        include_archived: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to include archived SLA policies.'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('Number of ticket SLA policies to return.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(PaginatedResultTicketSLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportSlaPolicies: t.procedure
    .input(CreateTicketSLAPolicyRequestSchema)
    .output(TicketSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportSlaPoliciesPolicyId: t.procedure
    .input(v.object({ policy_id: v.string() }))
    .output(TicketSLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportSlaPoliciesPolicyId: t.procedure
    .input(
      v.object({
        policy_id: v.string(),
        name: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(120)), v.null()]),
        ),
        description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(1000)), v.null()])),
        targets: v.optional(
          v.union([v.pipe(v.array(TicketSLAPolicyTargetInputSchema), v.minLength(1)), v.null()]),
        ),
        archived: v.optional(v.union([v.boolean(), v.null()])),
      }),
    )
    .output(TicketSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTickets: t.procedure
    .input(
      v.object({
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
        search: v.optional(
          v.union([v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)), v.null()]),
        ),
        status: v.optional(v.union([v.array(TicketStatusSchema), v.null()])),
        priority: v.optional(v.union([v.array(TicketPrioritySchema), v.null()])),
        sla_status: v.optional(v.union([v.array(TicketSLAStatusSchema), v.null()])),
        deadline_status: v.optional(v.union([v.array(TicketDeadlineStatusSchema), v.null()])),
        requester_user_id: v.optional(v.union([v.array(v.string()), v.null()])),
        assignee_id: v.optional(v.union([v.array(v.string()), v.null()])),
        tag_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description('Only return tickets with any of these tag IDs.'),
          ),
        ),
        unassigned: v.optional(v.boolean(), false),
        sort_by: v.pipe(
          v.optional(TicketSortBySchema, 'updated_at'),
          v.description('The field to sort the results by'),
        ),
        sort_direction: v.pipe(
          v.optional(SortDirectionSchema, 'desc'),
          v.description('The direction to sort the results'),
        ),
      }),
    )
    .output(PaginatedResultTicketListItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTickets: t.procedure
    .input(CreateTicketRequestSchema)
    .output(GetTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SupportTicketsTicketIdMessages: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        author: v.union([
          v.intersect([
            TicketRequesterAuthorRequestSchema,
            v.object({ type: v.literal('requester') }),
          ]),
          v.intersect([
            TicketHumanAgentAuthorRequestSchema,
            v.object({ type: v.literal('human_agent') }),
          ]),
        ]),
        body: v.pipe(v.string(), v.minCodePoints(1)),
        visibility: TicketEventVisibilitySchema,
        status: v.optional(v.union([TicketStatusSchema, v.null()])),
      }),
    )
    .output(CreateTicketMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTicketsTicketId: t.procedure
    .input(v.object({ ticket_id: v.string() }))
    .output(GetTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SupportTicketsTicketId: t.procedure
    .input(v.object({ ticket_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportTicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        subject: v.optional(v.union([v.string(), v.null()])),
        status: v.optional(v.union([TicketStatusSchema, v.null()])),
        priority: v.optional(v.union([TicketPrioritySchema, v.null()])),
        deadline_at_unix_secs: v.optional(v.union([v.pipe(v.number(), v.integer()), v.null()])),
        tag_ids: v.optional(v.union([v.array(v.string()), v.null()])),
        assignee: v.optional(
          v.union([
            v.union([
              v.intersect([
                TicketAIAgentAssigneeRequestSchema,
                v.object({ type: v.literal('ai_agent') }),
              ]),
              v.intersect([
                TicketHumanAgentAssigneeRequestSchema,
                v.object({ type: v.literal('human_agent') }),
              ]),
            ]),
            v.null(),
          ]),
        ),
        secondary_assignee: v.optional(
          v.union([
            v.union([
              v.intersect([
                TicketAIAgentAssigneeRequestSchema,
                v.object({ type: v.literal('ai_agent') }),
              ]),
              v.intersect([
                TicketHumanAgentAssigneeRequestSchema,
                v.object({ type: v.literal('human_agent') }),
              ]),
            ]),
            v.null(),
          ]),
        ),
        subscribers: v.optional(v.union([v.array(TicketSubscriberRequestSchema), v.null()])),
      }),
    )
    .output(GetTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiRealtimeConversationGroups: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
          v.description('How many conversation groups to return. Can not exceed 100.'),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(64)), v.null()]),
            v.description(
              'If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned.',
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching next page. Cursor is returned in the response.'),
          ),
        ),
      }),
    )
    .output(RealtimeConversationGroupsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiRealtimeConversationGroups: t.procedure
    .input(CreateRealtimeConversationGroupRequestModelSchema)
    .output(RealtimeConversationGroupResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      v.object({
        conversation_group_id: v.pipe(
          v.string(),
          v.description('The id of a realtime conversation group.'),
        ),
      }),
    )
    .output(RealtimeConversationGroupResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      v.object({
        conversation_group_id: v.pipe(
          v.string(),
          v.description('The id of a realtime conversation group.'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      v.object({
        conversation_group_id: v.pipe(
          v.string(),
          v.description('The id of a realtime conversation group.'),
        ),
        title: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Name of the conversation group. Names are unique per workspace, ignoring case and extra whitespace, and at most 64 characters.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
            v.description('New description of the conversation group.'),
          ),
        ),
      }),
    )
    .output(RealtimeConversationGroupResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiRealtimeConversationsConversationIdConversationGroup: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The id of a realtime conversation.')),
        conversation_group_id: v.pipe(
          v.string(),
          v.description(
            'The conversation group to place the conversation in. A conversation belongs to at most one group, so this moves it out of any current group.',
          ),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiRealtimeConversationsConversationIdConversationGroup: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.string(), v.description('The id of a realtime conversation.')),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiRealtimeClientSecrets: t.procedure
    .input(v.union([CreateClientSecretRequestSchema, v.null()]))
    .output(ClientSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicPlan: t.procedure
    .input(
      v.object({
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        prompt: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4100)),
          v.description('A simple text prompt to compose a plan from.'),
        ),
        music_length_ms: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(600000)),
              v.null(),
            ]),
            v.description(
              'The length of the composition plan to generate in milliseconds. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            ),
          ),
        ),
        source_composition_plan: v.optional(
          v.pipe(
            v.union([MusicPromptSchema, CompositionPlanSchema, v.null()]),
            v.description(
              'An optional composition plan to use as a source for the new composition plan.',
            ),
          ),
        ),
        model_id: v.pipe(
          v.optional(MusicModelIDSchema, 'music_v1'),
          v.description('The model to use for the generation.'),
        ),
      }),
    )
    .output(v.union([MusicPromptSchema, CompositionPlanSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Music: t.procedure
    .input(
      v.object({
        output_format: v.optional(
          v.picklist([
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
          ]),
          'auto',
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        prompt: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4100)), v.null()]),
            v.description(
              'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
            ),
          ),
        ),
        generation_mode: v.optional(
          v.pipe(
            v.union([MusicGenerationModeSchema, v.null()]),
            v.description(
              'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
            ),
          ),
        ),
        music_prompt: v.optional(
          v.pipe(
            v.union([MusicPromptSchema, v.null()]),
            v.description('A music prompt. Deprecated. Use `composition_plan` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        lyrics_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4000)), v.null()]),
            v.description('The lyrics text to use for the generation.'),
          ),
        ),
        composition_plan: v.optional(
          v.pipe(
            v.union([v.union([MusicPromptSchema, CompositionPlanSchema]), v.null()]),
            v.description(
              'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
            ),
          ),
        ),
        music_length_ms: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(600000)),
              v.null(),
            ]),
            v.description(
              'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            ),
          ),
        ),
        model_id: v.pipe(
          v.optional(MusicModelIDSchema, 'music_v1'),
          v.description('The model to use for the generation.'),
        ),
        seed: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.null(),
            ]),
            v.description(
              'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
            ),
          ),
        ),
        force_instrumental: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          ),
        ),
        finetune_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('The ID of the finetune to use for the generation'),
          ),
        ),
        finetune_strength: v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), 1),
          v.description(
            'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
          ),
        ),
        use_phonetic_names: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          ),
        ),
        respect_sections_durations: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
          ),
        ),
        store_for_inpainting: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to store the generated song for inpainting.'),
        ),
        sign_with_c2pa: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicDetailed: t.procedure
    .input(
      v.object({
        output_format: v.optional(
          v.picklist([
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
          ]),
          'auto',
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        prompt: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4100)), v.null()]),
            v.description(
              'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
            ),
          ),
        ),
        generation_mode: v.optional(
          v.pipe(
            v.union([MusicGenerationModeSchema, v.null()]),
            v.description(
              'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
            ),
          ),
        ),
        music_prompt: v.optional(
          v.pipe(
            v.union([MusicPromptSchema, v.null()]),
            v.description('A music prompt. Deprecated. Use `composition_plan` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        lyrics_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4000)), v.null()]),
            v.description('The lyrics text to use for the generation.'),
          ),
        ),
        composition_plan: v.optional(
          v.pipe(
            v.union([v.union([MusicPromptSchema, CompositionPlanSchema]), v.null()]),
            v.description(
              'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
            ),
          ),
        ),
        music_length_ms: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(600000)),
              v.null(),
            ]),
            v.description(
              'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            ),
          ),
        ),
        model_id: v.pipe(
          v.optional(MusicModelIDSchema, 'music_v1'),
          v.description('The model to use for the generation.'),
        ),
        seed: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.null(),
            ]),
            v.description(
              'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
            ),
          ),
        ),
        force_instrumental: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          ),
        ),
        finetune_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('The ID of the finetune to use for the generation'),
          ),
        ),
        finetune_strength: v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), 1),
          v.description(
            'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
          ),
        ),
        use_phonetic_names: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          ),
        ),
        respect_sections_durations: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
          ),
        ),
        store_for_inpainting: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to store the generated song for inpainting.'),
        ),
        with_timestamps: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to return the timestamps of the words in the generated song.'),
        ),
        with_waveform_visual: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to return the visual waveform of the generated song.'),
        ),
        sign_with_c2pa: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          ),
        ),
        model_style_prefix: v.optional(v.picklist(['music', 'sfx']), 'music'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicDetailedStream: t.procedure
    .input(
      v.object({
        output_format: v.optional(
          v.picklist([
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
          ]),
          'auto',
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        prompt: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4100)), v.null()]),
            v.description(
              'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
            ),
          ),
        ),
        generation_mode: v.optional(
          v.pipe(
            v.union([MusicGenerationModeSchema, v.null()]),
            v.description(
              'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
            ),
          ),
        ),
        music_prompt: v.optional(
          v.pipe(
            v.union([MusicPromptSchema, v.null()]),
            v.description('A music prompt. Deprecated. Use `composition_plan` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        lyrics_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4000)), v.null()]),
            v.description('The lyrics text to use for the generation.'),
          ),
        ),
        composition_plan: v.optional(
          v.pipe(
            v.union([v.union([MusicPromptSchema, CompositionPlanSchema]), v.null()]),
            v.description(
              'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
            ),
          ),
        ),
        music_length_ms: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(600000)),
              v.null(),
            ]),
            v.description(
              'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            ),
          ),
        ),
        model_id: v.pipe(
          v.optional(MusicModelIDSchema, 'music_v1'),
          v.description('The model to use for the generation.'),
        ),
        seed: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.null(),
            ]),
            v.description(
              'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
            ),
          ),
        ),
        force_instrumental: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          ),
        ),
        finetune_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('The ID of the finetune to use for the generation'),
          ),
        ),
        finetune_strength: v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), 1),
          v.description(
            'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
          ),
        ),
        use_phonetic_names: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          ),
        ),
        store_for_inpainting: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to store the generated song for inpainting.'),
        ),
        with_timestamps: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to return the timestamps of the words in the generated song.'),
        ),
        with_waveform_visual: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to return the visual waveform of the generated song.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicStream: t.procedure
    .input(
      v.object({
        output_format: v.optional(
          v.picklist([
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
          ]),
          'auto',
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
        prompt: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4100)), v.null()]),
            v.description(
              'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
            ),
          ),
        ),
        generation_mode: v.optional(
          v.pipe(
            v.union([MusicGenerationModeSchema, v.null()]),
            v.description(
              'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
            ),
          ),
        ),
        music_prompt: v.optional(
          v.pipe(
            v.union([MusicPromptSchema, v.null()]),
            v.description('A music prompt. Deprecated. Use `composition_plan` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        lyrics_text: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(4000)), v.null()]),
            v.description('The lyrics text to use for the generation.'),
          ),
        ),
        composition_plan: v.optional(
          v.pipe(
            v.union([v.union([MusicPromptSchema, CompositionPlanSchema]), v.null()]),
            v.description(
              'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
            ),
          ),
        ),
        music_length_ms: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(600000)),
              v.null(),
            ]),
            v.description(
              'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
            ),
          ),
        ),
        model_id: v.pipe(
          v.optional(MusicModelIDSchema, 'music_v1'),
          v.description('The model to use for the generation.'),
        ),
        seed: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
              v.null(),
            ]),
            v.description(
              'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
            ),
          ),
        ),
        force_instrumental: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          ),
        ),
        finetune_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('The ID of the finetune to use for the generation'),
          ),
        ),
        finetune_strength: v.pipe(
          v.optional(v.pipe(v.number(), v.gtValue(0), v.maxValue(2)), 1),
          v.description(
            'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
          ),
        ),
        use_phonetic_names: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          ),
        ),
        store_for_inpainting: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to store the generated song for inpainting.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicUpload: t.procedure.output(MusicUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1MusicStemSeparation: t.procedure
    .input(
      v.object({
        output_format: v.pipe(
          v.optional(AllowedOutputFormatsSchema, 'mp3_44100_128'),
          v.description(
            'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          ),
        ),
        enable_logging: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MusicFinetunes: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Used for fetching the next page. Cursor is returned in the response.'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 50),
          v.description('How many finetunes to return. Max 150, default 50.'),
        ),
        visibility: v.optional(
          v.pipe(
            v.union([FinetuneVisibilitySchema, v.null()]),
            v.description(
              "Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes.",
            ),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.union([FinetuneCreatedBySchema, v.null()]),
            v.description(
              "Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators.",
            ),
          ),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'name']), 'created_at'),
          v.description('Sort by field (created_at or name)'),
        ),
        sort_direction: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.description('Sort direction (asc or desc)'),
        ),
      }),
    )
    .output(MusicFinetunePageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicFinetunes: t.procedure.output(MusicFinetuneResponseModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1MusicFinetunesFinetuneId: t.procedure
    .input(v.object({ finetune_id: v.string() }))
    .output(MusicFinetuneResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MusicFinetunesFinetuneId: t.procedure
    .input(v.object({ finetune_id: v.string() }))
    .output(MusicFinetuneResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1MusicFinetunesFinetuneId: t.procedure
    .input(
      v.object({
        finetune_id: v.string(),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(200)), v.null()]),
            v.description('Updated name for the finetune.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.union([v.pipe(v.array(v.string()), v.maxLength(5)), v.null()]),
            v.description('Replacement set of tags.'),
          ),
        ),
        primary_genre: v.optional(
          v.pipe(v.union([v.string(), v.null()]), v.description('Updated primary musical genre.')),
        ),
        visibility: v.optional(
          v.pipe(
            v.union([v.picklist(['private', 'workspace']), v.null()]),
            v.description("Finetune visibility. Only 'private' and 'workspace' can be set."),
          ),
        ),
      }),
    )
    .output(MusicFinetuneResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrders: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 20),
          v.description('Maximum number of orders to return per page.'),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.description('Number of orders to skip for pagination.'),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.array(OrderStateSchema), v.null()]),
            v.description('Filter orders by one or more statuses.'),
          ),
        ),
        start_date: v.optional(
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
            v.description('Filter orders created on or after this date.'),
          ),
        ),
        end_date: v.optional(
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
            v.description('Filter orders created on or before this date.'),
          ),
        ),
      }),
    )
    .output(ListOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrders: t.procedure
    .input(v.union([CreateOrderRequestSchema, v.null()]))
    .output(CreateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderId: t.procedure
    .input(v.object({ order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')) }))
    .output(OrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProductionsOrdersOrderId: t.procedure
    .input(
      v.object({
        order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')),
        request: UpdateOrderRequestSchema,
      }),
    )
    .output(UpdateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdMedia: t.procedure
    .input(
      v.object({
        order_id: v.pipe(
          OrderIdSchema,
          v.description('The ID of the order to which this media will be attached.'),
        ),
      }),
    )
    .output(RegisterMediaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderIdMediaMediaId: t.procedure
    .input(
      v.object({
        order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')),
        media_id: v.pipe(MediaIdSchema, v.description('The ID of the media file.')),
      }),
    )
    .output(OrderMediaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdItems: t.procedure
    .input(
      v.object({
        order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')),
        request: UpsertOrderItemRequestSchema,
      }),
    )
    .output(UpsertOrderItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductionsOrdersOrderIdItemsItemId: t.procedure
    .input(
      v.object({
        order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')),
        item_id: v.pipe(ItemIdSchema, v.description('The ID of the order item.')),
      }),
    )
    .output(RemoveOrderItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdSubmit: t.procedure
    .input(v.object({ order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')) }))
    .output(SubmitOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderIdDeliverables: t.procedure
    .input(v.object({ order_id: v.pipe(OrderIdSchema, v.description('The ID of the order.')) }))
    .output(OrderDeliverablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersLanguagesOrderItemKind: t.procedure
    .input(
      v.object({
        order_item_kind: v.pipe(OrderItemKindSchema, v.description('The kind of order item.')),
      }),
    )
    .output(LanguagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvc: t.procedure
    .input(BodyCreatePVCVoiceV1VoicesPvcPostSchema)
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
            ),
            v.metadata({ examples: ['John Smith'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description('Language used in the samples.'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(500)), v.null()]),
            v.description('Description to use for the created voice.'),
            v.metadata({
              examples: [
                'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
              ],
            }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.union([v.record(v.string(), v.string()), v.null()]),
            v.description('Labels for the voice. Keys can be language, accent, gender, or age.'),
            v.metadata({
              examples: [
                '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
              ],
            }),
          ),
        ),
      }),
    )
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamples: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(v.array(SampleResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamplesSampleId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description('Sample ID to be used'),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
        remove_background_noise: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
          ),
          v.metadata({ examples: [true] }),
        ),
        selected_speaker_ids: v.optional(
          v.pipe(
            v.union([v.array(v.string()), v.null()]),
            v.description(
              'Speaker IDs to be used for PVC training. Make sure you send all the speaker IDs you want to use for PVC training in one request because the last request will override the previous ones.',
            ),
            v.metadata({ examples: ['speaker_0'] }),
          ),
        ),
        trim_start_time: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'The start time of the audio to be used for PVC training. Time should be in milliseconds',
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        trim_end_time: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'The end time of the audio to be used for PVC training. Time should be in milliseconds',
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        file_name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The name of the audio file to be used for PVC training.'),
            v.metadata({ examples: ['sample.mp3'] }),
          ),
        ),
      }),
    )
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesPvcVoiceIdSamplesSampleId: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description('Sample ID to be used'),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .output(DeleteVoiceSampleResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description('Sample ID to be used'),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
        remove_background_noise: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(VoiceSamplePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdWaveform: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description('Sample ID to be used'),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .output(VoiceSampleVisualWaveformResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakers: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description('Sample ID to be used'),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .output(SpeakerSeparationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakers: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description('Sample ID to be used'),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .output(StartSpeakerSeparationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudio: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        sample_id: v.pipe(
          v.string(),
          v.description('Sample ID to be used'),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
        speaker_id: v.pipe(
          v.string(),
          v.description(
            'Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.',
          ),
          v.metadata({ examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        ),
      }),
    )
    .output(SpeakerAudioResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdCaptcha: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdCaptcha: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(VerifyPVCVoiceCaptchaResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdTrain: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('The model ID to use for the conversion.'),
            v.metadata({ examples: ['eleven_turbo_v2'] }),
          ),
        ),
      }),
    )
    .output(StartPVCVoiceTrainingResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdVerification: t.procedure
    .input(
      v.object({
        voice_id: v.pipe(
          v.string(),
          v.description(
            'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
          ),
          v.metadata({ examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        ),
      }),
    )
    .output(RequestPVCManualVerificationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsVideo: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('How many generations to return per page.'),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.picklist(['pending', 'generating', 'completed', 'failed']), v.null()]),
            v.description('Only return generations with this lifecycle status.'),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only return generations of this model.'),
          ),
        ),
      }),
    )
    .output(MediaGenerationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsVideo: t.procedure
    .input(VideoGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsVideoGenerationId: t.procedure
    .input(v.object({ generation_id: v.string() }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsImage: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('How many generations to return per page.'),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.picklist(['pending', 'generating', 'completed', 'failed']), v.null()]),
            v.description('Only return generations with this lifecycle status.'),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only return generations of this model.'),
          ),
        ),
      }),
    )
    .output(MediaGenerationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsImage: t.procedure
    .input(ImageGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsImageGenerationId: t.procedure
    .input(v.object({ generation_id: v.string() }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTextToSpeech: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('How many generations to return per page.'),
        ),
        status: v.optional(
          v.pipe(
            v.union([v.picklist(['pending', 'generating', 'completed', 'failed']), v.null()]),
            v.description('Only return generations with this lifecycle status.'),
          ),
        ),
        model_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only return generations of this model.'),
          ),
        ),
      }),
    )
    .output(MediaGenerationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsTextToSpeech: t.procedure
    .input(TextToSpeechGenerationRequestSchema)
    .output(MediaGenerationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTextToSpeechGenerationId: t.procedure
    .input(v.object({ generation_id: v.string() }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateIdRuns: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('How many runs to return per page.'),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only return runs of this template version id.'),
          ),
        ),
      }),
    )
    .output(TemplateRunListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsTemplatesTemplateIdRuns: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          ),
        ),
        inputs: v.pipe(
          v.record(v.string(), TemplateRunInputSchema),
          v.description(
            'Input values keyed by input port id. Every input port of the version being run must be given; a missing or unknown id is rejected. Pass `{}` for a template with no inputs.',
          ),
        ),
        version_id: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.minCodePoints(1)), v.null()]),
            v.description(
              "The template snapshot to run. Pass a specific version id to pin that snapshot, or `latest` (the default when omitted) to run the template's most recently published version. Only published versions can be pinned, except by the template's owner, who may also pin an unpublished saved snapshot to try it out before publishing. The live draft is never run through this API.",
            ),
            v.metadata({ examples: ['latest', 'ver_01hxyz'] }),
          ),
        ),
        webhook: v.optional(
          v.pipe(
            v.union([WebhookTargetSchema, v.null()]),
            v.description(
              "Include to send the run's result to the workspace's configured flows webhooks once the run's `status` reaches `completed` or `failed`. One event for the whole run: the `flows_template_run` event's `data` matches the terminal response of `GET /v1/flows/templates/{template_id}/runs/{run_id}`.",
            ),
            v.metadata({
              examples: [{ type: 'all' }, { ids: ['Q8mVr2LpXcT4nB6yJdKw'], type: 'ids' }],
            }),
          ),
        ),
      }),
    )
    .output(TemplateRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateIdRunsRunId: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          ),
        ),
        run_id: v.string(),
      }),
    )
    .output(TemplateRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplates: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
            ),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)), 10),
          v.description(
            "How many templates to return per page. Lower than the run list's ceiling because each row expands its versions' input and output schemas.",
          ),
        ),
        versions_per_template: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 3),
          v.description(
            "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('Only return templates whose name or description contains this text.'),
          ),
        ),
      }),
    )
    .output(TemplateListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateId: t.procedure
    .input(
      v.object({
        template_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          ),
        ),
        versions_per_template: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 10),
          v.description(
            "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
          ),
        ),
      }),
    )
    .output(TemplateSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      v.object({
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 30),
          v.description('Number of assets to return.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "Token from a previous response's `next_cursor`. Omit to fetch the first page.",
            ),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Optional free-text search filter over asset names.'),
          ),
        ),
      }),
    )
    .output(AssetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Assets: t.procedure.output(AssetResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AssetsAssetId: t.procedure
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.description('ID of the asset.'),
          v.metadata({ examples: ['5xM2KqOnZyce22SPZ9d4'] }),
        ),
      }),
    )
    .output(AssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.description('ID of the asset.'),
          v.metadata({ examples: ['5xM2KqOnZyce22SPZ9d4'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsQueryUsageByProductOverTime: t.procedure
    .input(BodyGetWorkspaceUsageV1WorkspaceAnalyticsQueryUsageByProductOverTimePostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsUsage: t.procedure
    .input(BodyGetWorkspaceCostUsageV1WorkspaceAnalyticsUsagePostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceAnalyticsRequests: t.procedure
    .input(BodyListAPIRequestsV1WorkspaceAnalyticsRequestsPostSchema)
    .output(WorkspaceAnalyticsQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooksWebhookIdTest: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(v.string(), v.description('The ID of the webhook.')),
        webhook_type: v.pipe(
          WebhookTypesSchema,
          v.description('The event type to send a sample of.'),
        ),
      }),
    )
    .output(WebhookSendResultResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliver: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(v.string(), v.description('The ID of the webhook.')),
        delivery_id: v.pipe(v.string(), v.description('The ID of the delivery to send again.')),
      }),
    )
    .output(WebhookSendResultResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionServices: t.procedure
    .input(
      v.partial(
        v.object({
          staff_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only services this staff member performs.'),
            v.metadata({ examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
          ),
          asset_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only services that book this asset.'),
            v.metadata({ examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
          ),
          is_active: v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Only active (`true`) or inactive (`false`) services.'),
          ),
          kind: v.pipe(
            v.union([ReceptionServiceKindSchema, v.null()]),
            v.description('Only services of this kind.'),
          ),
        }),
      ),
    )
    .output(v.array(ReceptionServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionServices: t.procedure
    .input(ReceptionCreateServiceRequestSchema)
    .output(ReceptionServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionServicesServiceId: t.procedure
    .input(
      v.object({
        service_id: v.pipe(
          v.string(),
          v.description(
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          ),
          v.metadata({ examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(ReceptionServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionServicesServiceId: t.procedure
    .input(
      v.object({
        service_id: v.pipe(
          v.string(),
          v.description(
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          ),
          v.metadata({ examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        pricing_mode: v.optional(
          v.pipe(
            PricingModeSchema,
            v.description(
              "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
            ),
          ),
        ),
        intake_questions: v.optional(
          v.pipe(
            v.array(ReceptionIntakeQuestionSchema),
            v.description(
              "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
            ),
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.array(ReceptionGroupMembershipSchema),
            v.description(
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            ),
          ),
        ),
        ungrouped_rank: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description('Service name shown to customers and the receptionist.'),
            v.metadata({ examples: ['Haircut'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description(
              'Details about the service for customers and the receptionist; empty string means none.',
            ),
            v.metadata({ examples: ['A classic cut, finished with a wash and style.'] }),
          ),
        ),
        variants: v.optional(
          v.pipe(
            v.array(ReceptionServiceVariantSchema),
            v.description(
              "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            ReceptionServiceKindSchema,
            v.description(
              'Classic = staff-delivered; rental = asset-based; group = multi-participant session.',
            ),
          ),
        ),
        buffer_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
            ),
            v.metadata({ examples: [15] }),
          ),
        ),
        service_location: v.optional(
          v.pipe(
            ServiceLocationTypeSchema,
            v.description(
              "Where the service is delivered. `business` = client visits the business location (default); `customer` = staff travels to the client. Only meaningful for `kind='classic'`.",
            ),
          ),
        ),
        add_ons: v.optional(
          v.pipe(
            v.array(ReceptionAddOnSchema),
            v.description('Optional extras that can be added to a booking of this service.'),
          ),
        ),
        max_participants: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(200)), v.null()]),
            v.description(
              "Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking).",
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        capacity: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
            v.description(
              'Not used to limit bookings; set `max_participants` on group services instead.',
            ),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether the service is offered; inactive services can't be booked."),
          ),
        ),
        any_staff_member: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals.',
            ),
          ),
        ),
        staff_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("Staff assigned to this service; must be empty for kind='rental'."),
            v.metadata({ examples: [['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y']] }),
          ),
        ),
        asset_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Assets, such as rooms or equipment, this service can be booked on.'),
            v.metadata({ examples: [['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y']] }),
          ),
        ),
        advance_booking_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind.',
            ),
            v.metadata({ examples: [10080] }),
          ),
        ),
        location_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Locations where this service is offered; empty list means all locations.',
            ),
            v.metadata({ examples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']] }),
          ),
        ),
        display_on_booking_page: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the service is listed on the public booking page.'),
          ),
        ),
        travel_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`.",
            ),
            v.metadata({ examples: [15] }),
          ),
        ),
        travel_before: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Add travel time before the appointment (outbound trip).'),
          ),
        ),
        travel_after: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Add travel time after the appointment (return trip).'),
          ),
        ),
        promotions: v.optional(
          v.pipe(
            v.array(ReceptionServicePromotionSchema),
            v.description('Time-bound discounts applicable to this service or specific variants.'),
          ),
        ),
        duration_minutes: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(43200)), v.null()]),
            v.description("Sets the first variant's duration. Ignored when `variants` is sent."),
            v.metadata({ examples: [60] }),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(0)), v.null()]),
            v.description("Sets the first variant's price. Ignored when `variants` is sent."),
            v.metadata({ examples: [45] }),
          ),
        ),
      }),
    )
    .output(ReceptionServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionServicesServiceId: t.procedure
    .input(
      v.object({
        service_id: v.pipe(
          v.string(),
          v.description(
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          ),
          v.metadata({ examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionServicesServiceIdConfirmUpdate: t.procedure
    .input(
      v.object({
        service_id: v.pipe(
          v.string(),
          v.description(
            'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
          ),
          v.metadata({ examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        reprice: v.pipe(
          v.optional(v.boolean(), false),
          v.description("Also update the price on the service's future bookings."),
        ),
        pricing_mode: v.optional(
          v.pipe(
            PricingModeSchema,
            v.description(
              "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
            ),
          ),
        ),
        intake_questions: v.optional(
          v.pipe(
            v.array(ReceptionIntakeQuestionSchema),
            v.description(
              "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
            ),
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.array(ReceptionGroupMembershipSchema),
            v.description(
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            ),
          ),
        ),
        ungrouped_rank: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description('Service name shown to customers and the receptionist.'),
            v.metadata({ examples: ['Haircut'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description(
              'Details about the service for customers and the receptionist; empty string means none.',
            ),
            v.metadata({ examples: ['A classic cut, finished with a wash and style.'] }),
          ),
        ),
        variants: v.optional(
          v.pipe(
            v.array(ReceptionServiceVariantSchema),
            v.description(
              "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
            ),
          ),
        ),
        kind: v.optional(
          v.pipe(
            ReceptionServiceKindSchema,
            v.description(
              'Classic = staff-delivered; rental = asset-based; group = multi-participant session.',
            ),
          ),
        ),
        buffer_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
            ),
            v.metadata({ examples: [15] }),
          ),
        ),
        service_location: v.optional(
          v.pipe(
            ServiceLocationTypeSchema,
            v.description(
              "Where the service is delivered. `business` = client visits the business location (default); `customer` = staff travels to the client. Only meaningful for `kind='classic'`.",
            ),
          ),
        ),
        add_ons: v.optional(
          v.pipe(
            v.array(ReceptionAddOnSchema),
            v.description('Optional extras that can be added to a booking of this service.'),
          ),
        ),
        max_participants: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(200)), v.null()]),
            v.description(
              "Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking).",
            ),
            v.metadata({ examples: [12] }),
          ),
        ),
        capacity: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.gtValue(0)), v.null()]),
            v.description(
              'Not used to limit bookings; set `max_participants` on group services instead.',
            ),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether the service is offered; inactive services can't be booked."),
          ),
        ),
        any_staff_member: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals.',
            ),
          ),
        ),
        staff_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("Staff assigned to this service; must be empty for kind='rental'."),
            v.metadata({ examples: [['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y']] }),
          ),
        ),
        asset_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Assets, such as rooms or equipment, this service can be booked on.'),
            v.metadata({ examples: [['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y']] }),
          ),
        ),
        advance_booking_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind.',
            ),
            v.metadata({ examples: [10080] }),
          ),
        ),
        location_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Locations where this service is offered; empty list means all locations.',
            ),
            v.metadata({ examples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']] }),
          ),
        ),
        display_on_booking_page: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the service is listed on the public booking page.'),
          ),
        ),
        travel_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`.",
            ),
            v.metadata({ examples: [15] }),
          ),
        ),
        travel_before: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Add travel time before the appointment (outbound trip).'),
          ),
        ),
        travel_after: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Add travel time after the appointment (return trip).'),
          ),
        ),
        promotions: v.optional(
          v.pipe(
            v.array(ReceptionServicePromotionSchema),
            v.description('Time-bound discounts applicable to this service or specific variants.'),
          ),
        ),
        duration_minutes: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(43200)), v.null()]),
            v.description("Sets the first variant's duration. Ignored when `variants` is sent."),
            v.metadata({ examples: [60] }),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(0)), v.null()]),
            v.description("Sets the first variant's price. Ignored when `variants` is sent."),
            v.metadata({ examples: [45] }),
          ),
        ),
      }),
    )
    .output(ReceptionServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAssets: t.procedure.output(v.array(ReceptionAssetResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ReceptionAssets: t.procedure
    .input(ReceptionCreateAssetRequestSchema)
    .output(ReceptionAssetResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAssetsAssetId: t.procedure
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.description(
            'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
          ),
          v.metadata({ examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(ReceptionAssetResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionAssetsAssetId: t.procedure
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.description(
            'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
          ),
          v.metadata({ examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        groups: v.optional(
          v.pipe(
            v.array(ReceptionGroupMembershipSchema),
            v.description(
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            ),
          ),
        ),
        ungrouped_rank: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description(
              'Internal/admin name of the asset, shown in the dashboard and owner notifications.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(StrippedStrSchema, v.description('Description of the asset.')),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the asset can be booked. Inactive assets keep their booking history.',
            ),
          ),
        ),
        available_hours: v.optional(
          v.pipe(
            v.union([WorkingHoursSchema, v.null()]),
            v.description(
              "Custom availability hours for this asset. Null means follow the assigned location's operating_hours (requires location_id).",
            ),
          ),
        ),
        photo_url: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
              v.null(),
            ]),
            v.description('URL of a photo of the asset.'),
            v.metadata({ examples: ['https://example.com/photos/court-1.jpg'] }),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Location this asset belongs to; empty means available at all locations.',
            ),
            v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
          ),
        ),
        customer_facing_name: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description(
              'Optional public-facing label. When empty, `name` is shown to customers too. `name` stays the internal/admin label used in the dashboard and business-owner notifications.',
            ),
          ),
        ),
      }),
    )
    .output(ReceptionAssetResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionAssetsAssetId: t.procedure
    .input(
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.description(
            'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
          ),
          v.metadata({ examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionProducts: t.procedure
    .input(
      v.partial(
        v.object({
          group: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Only products filed under the group with this label.'),
            v.metadata({ examples: ['Drinks'] }),
          ),
          is_active: v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description('Only active (`true`) or inactive (`false`) products.'),
          ),
        }),
      ),
    )
    .output(v.array(ReceptionProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionProducts: t.procedure
    .input(ReceptionCreateProductRequestSchema)
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionProductsProductId: t.procedure
    .input(
      v.object({
        product_id: v.pipe(
          v.string(),
          v.description(
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          ),
          v.metadata({ examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(ReceptionProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionProductsProductId: t.procedure
    .input(
      v.object({
        product_id: v.pipe(
          v.string(),
          v.description(
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          ),
          v.metadata({ examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        pricing_mode: v.optional(
          v.pipe(
            PricingModeSchema,
            v.description(
              "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
            ),
          ),
        ),
        intake_questions: v.optional(
          v.pipe(
            v.array(ReceptionIntakeQuestionSchema),
            v.description(
              "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
            ),
          ),
        ),
        groups: v.optional(
          v.pipe(
            v.array(ReceptionGroupMembershipSchema),
            v.description(
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            ),
          ),
        ),
        ungrouped_rank: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            ),
          ),
        ),
        name: v.optional(v.pipe(StrippedStrSchema, v.description('Name of the product.'))),
        description: v.optional(
          v.pipe(StrippedStrSchema, v.description('Description of the product.')),
        ),
        price: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.minValue(0)), v.null()]),
            v.description('Price of the product; null for no listed price.'),
            v.metadata({ examples: [4.5] }),
          ),
        ),
        is_active: v.optional(
          v.pipe(v.boolean(), v.description('False hides the product without deleting it.')),
        ),
        orderable: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'False keeps the product listed (callers can ask about it) but not orderable.',
            ),
          ),
        ),
        allowed_fulfillment_types: v.optional(
          v.pipe(
            v.array(OrderFulfillmentTypeSchema),
            v.description('Fulfillment options customers may choose when ordering this product.'),
          ),
        ),
        location_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Locations where this product is sold; empty list means all locations.'),
            v.metadata({ examples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']] }),
          ),
        ),
        track_quantity: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this product is counted. Switching it only changes the mode: turning it on keeps whatever is already on hand, turning it off drops the counts. Use the stock endpoints to change the amounts themselves.',
            ),
          ),
        ),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionProductsProductId: t.procedure
    .input(
      v.object({
        product_id: v.pipe(
          v.string(),
          v.description(
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          ),
          v.metadata({ examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionProductsProductIdStock: t.procedure
    .input(
      v.object({
        product_id: v.pipe(
          v.string(),
          v.description(
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          ),
          v.metadata({ examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        location_id: v.pipe(
          v.string(),
          v.description('Location whose count is set.'),
          v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        on_hand: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The new on-hand quantity.'),
          v.metadata({ examples: [24] }),
        ),
        expected_on_hand: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'On-hand value the caller last saw. The write is rejected with a 409 if it no longer matches, so a sale made while the caller was editing is never overwritten.',
          ),
          v.metadata({ examples: [25] }),
        ),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionProductsProductIdStockAdjust: t.procedure
    .input(
      v.object({
        product_id: v.pipe(
          v.string(),
          v.description(
            'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
          ),
          v.metadata({ examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        location_id: v.pipe(
          v.string(),
          v.description('Location whose count changes.'),
          v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        delta: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Signed change to apply to on-hand. Prefer this over an absolute write whenever the intent is 'a few more/fewer'.",
          ),
          v.metadata({ examples: [-2] }),
        ),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionStaff: t.procedure.output(v.array(ReceptionStaffResourceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ReceptionStaff: t.procedure
    .input(ReceptionCreateStaffRequestSchema)
    .output(ReceptionStaffResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionStaffStaffId: t.procedure
    .input(
      v.object({
        staff_id: v.pipe(
          v.string(),
          v.description(
            'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
          ),
          v.metadata({ examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(ReceptionStaffResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionStaffStaffId: t.procedure
    .input(
      v.object({
        staff_id: v.pipe(
          v.string(),
          v.description(
            'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
          ),
          v.metadata({ examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        groups: v.optional(
          v.pipe(
            v.array(ReceptionGroupMembershipSchema),
            v.description(
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
            ),
          ),
        ),
        ungrouped_rank: v.optional(
          v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description(
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description(
              'Internal/admin name of the staff member, shown in the dashboard and owner notifications.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(StrippedStrSchema, v.description('Description or bio of the staff member.')),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the staff member can be booked. Inactive staff keep their booking history.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email address of the staff member.'),
            v.metadata({ examples: ['jane@example.com'] }),
          ),
        ),
        phone: v.optional(
          v.pipe(
            PhoneNumberOptionalSchema,
            v.description(
              'Phone number of the staff member. Without a country code, +1 (US) is assumed.',
            ),
          ),
        ),
        sms_notifications_opted_in: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this staff member currently receives SMS booking notifications. Defaults to opted out — a staff member must be explicitly opted in; flipped to False automatically when they reply STOP to the workspace number.',
            ),
          ),
        ),
        photo_url: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
              v.null(),
            ]),
            v.description('URL of a photo of the staff member.'),
            v.metadata({ examples: ['https://example.com/photos/jane.jpg'] }),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Location this staff member is assigned to; empty means available at all locations.',
            ),
            v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
          ),
        ),
        working_hours: v.optional(
          v.pipe(
            v.union([WorkingHoursSchema, v.null()]),
            v.description(
              "Custom working hours for this staff member. Null means follow the assigned location's operating_hours (requires location_id).",
            ),
          ),
        ),
        display_on_booking_page: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether customers can see and pick this staff member by name on the booking page. False keeps them bookable, just not shown by name.',
            ),
          ),
        ),
        customer_facing_name: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description(
              'Optional public-facing label. When empty, `name` is shown to customers too. `name` stays the internal/admin label used in the dashboard and business-owner notifications.',
            ),
          ),
        ),
      }),
    )
    .output(ReceptionStaffResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionStaffStaffId: t.procedure
    .input(
      v.object({
        staff_id: v.pipe(
          v.string(),
          v.description(
            'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
          ),
          v.metadata({ examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionCustomerFacingAgents: t.procedure
    .output(v.array(ReceptionCustomerFacingAgentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionCustomerFacingAgentsAgentId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        config: v.optional(
          v.pipe(
            v.union([ReceptionCustomerFacingConfigPatchSchema, v.null()]),
            v.description('Receptionist settings to change; omitted settings keep their value.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('New display name for the receptionist.'),
            v.metadata({ examples: ['Front Desk'] }),
          ),
        ),
        widget: v.optional(
          v.pipe(
            v.union([ReceptionWidgetAppearanceSchema, v.null()]),
            v.description('New website widget appearance.'),
          ),
        ),
      }),
    )
    .output(ReceptionCustomerFacingAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdActivate: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(ReceptionCustomerFacingAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdRules: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        title: v.pipe(StrippedStrSchema, v.description('Title of the rule.')),
        description: v.pipe(
          StrippedStrSchema,
          v.description('What the agent should do, in detail.'),
        ),
        priority: v.pipe(
          v.optional(RulePrioritySchema, 'strict'),
          v.description('strict: the agent must always follow the rule; suggestion: a guideline.'),
        ),
      }),
    )
    .output(AgentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        rule_id: v.pipe(
          v.string(),
          v.description(
            "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
          ),
          v.metadata({ examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        title: v.pipe(StrippedStrSchema, v.description('Title of the rule.')),
        description: v.pipe(
          StrippedStrSchema,
          v.description('What the agent should do, in detail.'),
        ),
        priority: v.pipe(
          v.optional(RulePrioritySchema, 'strict'),
          v.description('strict: the agent must always follow the rule; suggestion: a guideline.'),
        ),
      }),
    )
    .output(AgentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        rule_id: v.pipe(
          v.string(),
          v.description(
            "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
          ),
          v.metadata({ examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionCustomerFacingAgentsAgentIdProcedures: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.array(ReceptionProcedureResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdProcedures: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        name: v.pipe(StrippedStrSchema, v.description('Name of the procedure.')),
        trigger: v.pipe(
          StrippedStrSchema,
          v.description(
            "When the receptionist should run the procedure, in natural language. The receptionist matches caller requests against it, e.g. 'When the caller wants to book an appointment'.",
          ),
        ),
        body: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(40000)), ''),
          v.description('Step-by-step instructions, as markdown.'),
          v.metadata({
            examples: [
              "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
            ],
          }),
        ),
      }),
    )
    .output(ReceptionProcedureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        procedure_id: v.pipe(
          v.string(),
          v.description(
            'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
          ),
          v.metadata({ examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        name: v.pipe(StrippedStrSchema, v.description('Name of the procedure.')),
        trigger: v.pipe(
          StrippedStrSchema,
          v.description(
            "When the receptionist should run the procedure, in natural language. The receptionist matches caller requests against it, e.g. 'When the caller wants to book an appointment'.",
          ),
        ),
        body: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(40000)), ''),
          v.description('Step-by-step instructions, as markdown.'),
          v.metadata({
            examples: [
              "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
            ],
          }),
        ),
      }),
    )
    .output(ReceptionProcedureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        procedure_id: v.pipe(
          v.string(),
          v.description(
            'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
          ),
          v.metadata({ examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdTransferRules: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        label: v.pipe(
          StrippedStrSchema,
          v.description("Name of the transfer destination, e.g. 'Alvin' or 'Billing team'."),
        ),
        phone_number: v.pipe(
          PhoneNumberSchema,
          v.description(
            "Number to transfer to. Without a country code it is dialed locally in the business's country, so include the country code for a number abroad.",
          ),
        ),
        condition: v.pipe(
          StrippedStrSchema,
          v.description(
            "What the caller does that triggers the transfer, e.g. 'The caller asks to speak to a human or to Alvin'. Describe only the trigger; do not restate the phone number or the word 'transfer'.",
          ),
        ),
        post_dial_digits: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.regex(/^[0-9*#wW]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
              v.null(),
            ]),
            v.description(
              "DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only.",
            ),
            v.metadata({ examples: ['www1234'] }),
          ),
        ),
      }),
    )
    .output(ReceptionTransferRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        rule_id: v.pipe(
          v.string(),
          v.description(
            "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
          ),
          v.metadata({ examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        label: v.pipe(
          StrippedStrSchema,
          v.description("Name of the transfer destination, e.g. 'Alvin' or 'Billing team'."),
        ),
        phone_number: v.pipe(
          PhoneNumberSchema,
          v.description(
            "Number to transfer to. Without a country code it is dialed locally in the business's country, so include the country code for a number abroad.",
          ),
        ),
        condition: v.pipe(
          StrippedStrSchema,
          v.description(
            "What the caller does that triggers the transfer, e.g. 'The caller asks to speak to a human or to Alvin'. Describe only the trigger; do not restate the phone number or the word 'transfer'.",
          ),
        ),
        post_dial_digits: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.regex(/^[0-9*#wW]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
              v.null(),
            ]),
            v.description(
              "DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only.",
            ),
            v.metadata({ examples: ['www1234'] }),
          ),
        ),
      }),
    )
    .output(ReceptionTransferRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: t.procedure
    .input(
      v.object({
        agent_id: v.pipe(
          v.string(),
          v.description(
            'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
          ),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        rule_id: v.pipe(
          v.string(),
          v.description(
            "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
          ),
          v.metadata({ examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionPronunciationRules: t.procedure
    .output(ReceptionPronunciationRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionPronunciationRules: t.procedure
    .input(ReceptionSetPronunciationRulesRequestSchema)
    .output(ReceptionPronunciationRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionPhoneNumbersAssignments: t.procedure
    .output(v.array(ReceptionPhoneAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionPhoneNumbersAssignments: t.procedure
    .input(CreatePhoneAssignmentRequestSchema)
    .output(ReceptionPhoneAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: t.procedure
    .input(
      v.object({
        phone_assignment_id: v.pipe(
          v.string(),
          v.description(
            'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
          ),
          v.metadata({ examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: t.procedure
    .input(
      v.object({
        phone_assignment_id: v.pipe(
          v.string(),
          v.description(
            'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
          ),
          v.metadata({ examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        customer_facing_agent_id: v.pipe(
          v.string(),
          v.description('The receptionist that answers calls to the number from now on.'),
          v.metadata({ examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(ReceptionPhoneAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionHolidays: t.procedure
    .input(
      v.partial(
        v.object({
          start_unix: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Filter entries overlapping from this timestamp'),
          ),
          end_unix: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.null()]),
            v.description('Filter entries overlapping before this timestamp'),
          ),
          time_off_type: v.pipe(
            v.union([TimeOffTypeSchema, v.null()]),
            v.description('Filter by type: location, staff, or asset'),
          ),
          resource_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by associated resource ID (staff/asset)'),
          ),
          location_id: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Filter by location ID'),
          ),
        }),
      ),
    )
    .output(v.array(HolidayResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionHolidays: t.procedure
    .input(ReceptionCreateHolidayRequestSchema)
    .output(HolidayResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      v.object({
        holiday_id: v.pipe(
          v.string(),
          v.description(
            'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
          ),
          v.metadata({ examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(HolidayResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      v.object({
        holiday_id: v.pipe(
          v.string(),
          v.description(
            'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
          ),
          v.metadata({ examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Display name of the closure or time off.'),
            v.metadata({ examples: ['Christmas Eve'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            DateModelSchema,
            v.description('First day of the closure or time off, inclusive.'),
            v.metadata({ examples: [{ day: 24, month: 12, year: 2026 }] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            DateModelSchema,
            v.description('Last day of the closure or time off, inclusive.'),
            v.metadata({ examples: [{ day: 26, month: 12, year: 2026 }] }),
          ),
        ),
        holiday_type: v.optional(
          v.pipe(
            HolidayTypeSchema,
            v.description(
              "'closed' for no availability, or 'override' to use override_hours instead of the regular hours.",
            ),
          ),
        ),
        override_hours: v.optional(
          v.pipe(
            v.union([v.array(TimeRangeModelSchema), v.null()]),
            v.description("Replacement working hours when holiday_type is 'override'."),
          ),
        ),
        time_off_type: v.optional(
          v.pipe(
            TimeOffTypeSchema,
            v.description('What the entry applies to: a location, a staff member, or an asset.'),
          ),
        ),
        resource_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              "The staff member or asset ID; required when time_off_type is 'staff' or 'asset'.",
            ),
            v.metadata({ examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
          ),
        ),
        location_id: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('For LOCATION type: the location this closure applies to.'),
            v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description(
              'Optional note on why the closure or time off happens, up to 500 characters.',
            ),
            v.metadata({ examples: ['Closed for the holidays'] }),
          ),
        ),
      }),
    )
    .output(HolidayResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      v.object({
        holiday_id: v.pipe(
          v.string(),
          v.description(
            'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
          ),
          v.metadata({ examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionLocations: t.procedure
    .output(v.array(ReceptionLocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionLocations: t.procedure
    .input(ReceptionLocationRequestSchema)
    .output(ReceptionLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionLocationsLocationId: t.procedure
    .input(
      v.object({
        location_id: v.pipe(
          v.string(),
          v.description(
            'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
          ),
          v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(ReceptionLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionLocationsLocationId: t.procedure
    .input(
      v.object({
        location_id: v.pipe(
          v.string(),
          v.description(
            'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
          ),
          v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
        name: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description(
              "Internal name, e.g. 'Main Office' or 'Downtown Branch', shown in the dashboard and owner notifications.",
            ),
          ),
        ),
        address: v.optional(v.pipe(StrippedStrSchema, v.description('Street address.'))),
        notes: v.optional(
          v.pipe(
            StrippedStrSchema,
            v.description(
              "Directions or other notes for customers, e.g. 'Free parking behind the building'.",
            ),
          ),
        ),
        operating_hours: v.optional(
          v.pipe(
            v.union([WorkingHoursSchema, v.null()]),
            v.description(
              'Per-location operating hours. On create, omit to have the server prefill from the most recently added active location.',
            ),
          ),
        ),
        customer_facing_name: v.optional(
          v.pipe(StrippedStrSchema, v.description('Name shown to customers; empty reuses name.')),
        ),
        max_concurrent_appointments: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Maximum number of appointments that may overlap at this location at a single instant. Only enforced while the booking page setting concurrent_limit_enabled is on.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the location is active. Inactive locations take no bookings.'),
          ),
        ),
      }),
    )
    .output(ReceptionLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionLocationsLocationId: t.procedure
    .input(
      v.object({
        location_id: v.pipe(
          v.string(),
          v.description(
            'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
          ),
          v.metadata({ examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAgentInfo: t.procedure.output(ReceptionAgentInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ReceptionAgentInfo: t.procedure
    .input(ReceptionUpdateAgentInfoRequestSchema)
    .output(ReceptionAgentInfoResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionKnowledgeSources: t.procedure
    .output(v.array(ReceptionKnowledgeSourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionKnowledgeSources: t.procedure
    .output(ReceptionKnowledgeSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionKnowledgeSourcesSourceId: t.procedure
    .input(
      v.object({
        source_id: v.pipe(
          v.string(),
          v.description(
            'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
          ),
          v.metadata({ examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(ReceptionKnowledgeSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionKnowledgeSourcesSourceId: t.procedure
    .input(
      v.object({
        source_id: v.pipe(
          v.string(),
          v.description(
            'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
          ),
          v.metadata({ examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionKnowledgeSourcesUrls: t.procedure
    .input(AddUrlRequestSchema)
    .output(ReceptionKnowledgeSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerWorkspaces: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Pagination cursor from previous response'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 50),
          v.description('Number of workspaces per page'),
        ),
        search: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('Case-insensitive substring of the business name'),
          ),
        ),
        sort: v.pipe(
          v.optional(ResellerWorkspaceSortSchema, 'newest'),
          v.description('Order of the workspaces, newest first by default'),
        ),
      }),
    )
    .output(ResellerWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspaces: t.procedure
    .input(ReceptionProvisionResellerWorkspaceRequestSchema)
    .output(ProvisionResellerWorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionResellerWorkspacesWorkspaceId: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.description(
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          ),
          v.metadata({ examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'] }),
        ),
        metadata: v.optional(
          v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(500))),
            v.description(
              "Replaces the workspace's whole metadata map; send `{}` to clear it. Omitted leaves it unchanged.",
            ),
          ),
        ),
      }),
    )
    .output(ResellerWorkspaceSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboarding: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.description(
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          ),
          v.metadata({ examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'] }),
        ),
      }),
    )
    .output(ResellerWorkspaceOnboardingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.description(
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          ),
          v.metadata({ examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'] }),
        ),
        tier_id: v.string(),
        billing_period: v.optional(
          v.picklist(['monthly_period', 'annual_period']),
          'monthly_period',
        ),
        idempotency_key: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
            v.description(
              'Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key.',
            ),
            v.metadata({ examples: ['3c1d2b7e-8f4a-4e5b-9c6d-1a2b3c4d5e6f'] }),
          ),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.description(
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          ),
          v.metadata({ examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.description(
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          ),
          v.metadata({ examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'] }),
        ),
        tier_id: v.string(),
        billing_period: v.optional(
          v.picklist(['monthly_period', 'annual_period']),
          'monthly_period',
        ),
        idempotency_key: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(255)), v.null()]),
            v.description(
              'Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key.',
            ),
            v.metadata({ examples: ['3c1d2b7e-8f4a-4e5b-9c6d-1a2b3c4d5e6f'] }),
          ),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestore: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.description(
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          ),
          v.metadata({ examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngrade: t.procedure
    .input(
      v.object({
        workspace_id: v.pipe(
          v.string(),
          v.description(
            'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
          ),
          v.metadata({ examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'] }),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerTierLadder: t.procedure
    .output(v.array(ResellerTierResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingInvoices: t.procedure
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Pagination cursor from previous response'),
          ),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
          v.description('Number of invoices per page'),
        ),
      }),
    )
    .output(ResellerInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingInvoicesInvoiceId: t.procedure
    .input(
      v.object({
        invoice_id: v.pipe(
          v.string(),
          v.description(
            'ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.',
          ),
          v.metadata({ examples: ['in_1QzX8vLkdIwHu7ix3Bv0Wy2d'] }),
        ),
      }),
    )
    .output(ResellerInvoiceDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingUpcoming: t.procedure
    .output(ResellerUpcomingPaymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionTeamMembers: t.procedure
    .output(v.array(ReceptionTeamMemberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionTeamInvites: t.procedure
    .output(v.array(ReceptionTeamInviteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionTeamInvites: t.procedure
    .input(CreateTeamInviteRequestSchema)
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionTeamInvites: t.procedure
    .input(BodySmbCancelTeamInviteSchema)
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionTeamMembersUserId: t.procedure
    .input(
      v.object({ user_id: v.pipe(v.string(), v.description('User ID of the member to remove')) }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionTeamMembersUserId: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.description('User ID of the member to update')),
        role: v.pipe(
          v.picklist(['workspace_admin', 'workspace_member']),
          v.description("The member's new role."),
        ),
      }),
    )
    .output(v.record(v.string(), v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
