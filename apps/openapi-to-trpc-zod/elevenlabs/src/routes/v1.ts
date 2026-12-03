import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        page_size: z
          .int()
          .default(100)
          .meta({
            description:
              'How many history items to return at maximum. Can not exceed 1000, defaults to 100.',
          })
          .exactOptional(),
        start_after_history_item_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'After which ID to start fetching, use this parameter to paginate across a large collection of history items. In case this parameter is not provided history items will be fetched starting from the most recently created one ordered descending by their creation date.',
          })
          .exactOptional(),
        voice_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Voice ID to be filtered for, you can use GET https://api.elevenlabs.io/v1/voices to receive a list of voices and their IDs.',
          })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Model ID to filter history items by.',
            examples: ['eleven_turbo_v2', 'eleven_multilingual_v2'],
          })
          .exactOptional(),
        date_before_unix: z
          .union([z.int(), z.null()])
          .meta({
            description: 'Unix timestamp to filter history items before this date (exclusive).',
            examples: [1640995200],
          })
          .exactOptional(),
        date_after_unix: z
          .union([z.int(), z.null()])
          .meta({
            description: 'Unix timestamp to filter history items after this date (inclusive).',
            examples: [1640995200],
          })
          .exactOptional(),
        sort_direction: z
          .union([z.enum(['asc', 'desc']), z.null()])
          .default('desc')
          .meta({ description: 'Sort direction for the results.', examples: ['desc', 'asc'] })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({
            description: 'search term used for filtering',
            examples: ['In the land far far away'],
          })
          .exactOptional(),
        source: z
          .union([z.enum(['TTS', 'STS', 'Flows']), z.null()])
          .meta({ description: 'Source of the generated history item', examples: ['TTS'] })
          .exactOptional(),
        sources: z
          .union([z.array(z.enum(['TTS', 'STS', 'Flows'])), z.null()])
          .meta({
            description:
              'Sources of the generated history items, matching any of them. Cannot be combined with source.',
            examples: [['TTS', 'STS']],
          })
          .exactOptional(),
      }),
    )
    .output(GetSpeechHistoryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemId: t.procedure
    .input(
      z.object({
        history_item_id: z
          .string()
          .meta({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    )
    .output(SpeechHistoryItemResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1HistoryHistoryItemId: t.procedure
    .input(
      z.object({
        history_item_id: z
          .string()
          .meta({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    )
    .output(DeleteHistoryItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1HistoryHistoryItemIdAudio: t.procedure
    .input(
      z.object({
        history_item_id: z
          .string()
          .meta({
            description:
              'History item ID to be used, you can use GET https://api.elevenlabs.io/v1/history to receive a list of history items and their IDs.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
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
      z.object({
        output_format: z
          .union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'The text that will get converted into a sound effect.',
            examples: [
              'A large, ancient wooden door slowly opening in an eerie, abandoned castle..',
            ],
          }),
        loop: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to create a sound effect that loops smoothly.' })
          .exactOptional(),
        duration_seconds: z
          .union([z.number(), z.null()])
          .meta({
            description:
              'The duration of the sound which will be generated in seconds. Must be at least 0.5 and at most 30. If set to None we will guess the optimal duration using the prompt. Defaults to None.',
          })
          .exactOptional(),
        prompt_influence: z
          .union([z.number(), z.null()])
          .default(0.3)
          .meta({
            description:
              'A higher prompt influence makes your generation follow the prompt more closely while also making generations less variable. Must be a value between 0 and 1. Defaults to 0.3.',
          })
          .exactOptional(),
        model_id: SFXModelIdSchema.default('eleven_text_to_sound_v2')
          .meta({
            description: 'The model ID to use for the sound generation.',
            examples: ['eleven_text_to_sound_v2'],
          })
          .exactOptional(),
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
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(1000)
          .default(100)
          .meta({ description: 'How many history items to return at maximum. Defaults to 100.' })
          .exactOptional(),
        page: z
          .int()
          .min(1)
          .default(1)
          .meta({
            description:
              'Page number for search pagination (1-based). Only used when search is provided.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Optional search term used for filtering audio isolation history (title/text).',
            examples: ['podcast', 'lecture'],
          })
          .exactOptional(),
      }),
    )
    .output(GetAudioIsolationHistoryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AudioIsolationHistoryHistoryItemId: t.procedure
    .input(
      z.object({
        history_item_id: z
          .string()
          .meta({ description: 'Identifier of the audio isolation history item.' }),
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
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    )
    .output(DeleteSampleResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({
            description:
              'Sample ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id} to list all the available samples for a voice.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceId: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            deprecated: true,
          })
          .exactOptional(),
        output_format: z
          .enum([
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
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'The text that will get converted into speech.',
            examples: ['This is a test for the API of ElevenLabs.'],
          }),
        model_id: z
          .string()
          .default('eleven_multilingual_v2')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            examples: ['en'],
          })
          .exactOptional(),
        voice_settings: z
          .union([VoiceSettingsResponseModelSchema, z.null()])
          .meta({
            description:
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .union([z.array(PronunciationDictionaryVersionLocatorRequestModelSchema), z.null()])
          .meta({
            description:
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
          })
          .exactOptional(),
        seed: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            examples: [12345],
          })
          .exactOptional(),
        previous_text: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            examples: [
              'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
            ],
          })
          .exactOptional(),
        next_text: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            examples: [
              'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
            ],
          })
          .exactOptional(),
        previous_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
            examples: [['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB']],
          })
          .exactOptional(),
        next_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
            examples: [['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj']],
          })
          .exactOptional(),
        use_pvc_as_ivc: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            examples: [true],
          })
          .exactOptional(),
        apply_text_normalization: z
          .enum(['auto', 'on', 'off'])
          .default('auto')
          .meta({
            description:
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            examples: [true],
          })
          .exactOptional(),
        apply_language_text_normalization: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        audio_effects: z
          .union([EffectsSpecInputSchema, z.null()])
          .meta({
            description:
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdWithTimestamps: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            deprecated: true,
          })
          .exactOptional(),
        output_format: z
          .enum([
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
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'The text that will get converted into speech.',
            examples: ['This is a test for the API of ElevenLabs.'],
          }),
        model_id: z
          .string()
          .default('eleven_multilingual_v2')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            examples: ['en'],
          })
          .exactOptional(),
        voice_settings: z
          .union([VoiceSettingsResponseModelSchema, z.null()])
          .meta({
            description:
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .array(PronunciationDictionaryVersionLocatorRequestModelSchema)
          .meta({
            description:
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
          })
          .exactOptional(),
        seed: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            examples: [12345],
          })
          .exactOptional(),
        previous_text: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            examples: [
              'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
            ],
          })
          .exactOptional(),
        next_text: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            examples: [
              'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
            ],
          })
          .exactOptional(),
        previous_request_ids: z
          .array(z.string())
          .meta({
            description:
              "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
            examples: [['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB']],
          })
          .exactOptional(),
        next_request_ids: z
          .array(z.string())
          .meta({
            description:
              "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
            examples: [['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj']],
          })
          .exactOptional(),
        use_pvc_as_ivc: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            examples: [true],
          })
          .exactOptional(),
        apply_text_normalization: z
          .enum(['auto', 'on', 'off'])
          .default('auto')
          .meta({
            description:
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            examples: [true],
          })
          .exactOptional(),
        apply_language_text_normalization: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        audio_effects: z
          .union([EffectsSpecInputSchema, z.null()])
          .meta({
            description:
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          })
          .exactOptional(),
      }),
    )
    .output(AudioWithTimestampsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStream: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            deprecated: true,
          })
          .exactOptional(),
        output_format: z
          .enum([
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
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'The text that will get converted into speech.',
            examples: ['This is a test for the API of ElevenLabs.'],
          }),
        model_id: z
          .string()
          .default('eleven_multilingual_v2')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            examples: ['en'],
          })
          .exactOptional(),
        voice_settings: z
          .union([VoiceSettingsResponseModelSchema, z.null()])
          .meta({
            description:
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .union([z.array(PronunciationDictionaryVersionLocatorRequestModelSchema), z.null()])
          .meta({
            description:
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
          })
          .exactOptional(),
        seed: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            examples: [12345],
          })
          .exactOptional(),
        previous_text: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            examples: [
              'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
            ],
          })
          .exactOptional(),
        next_text: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            examples: [
              'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
            ],
          })
          .exactOptional(),
        previous_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
            examples: [['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB']],
          })
          .exactOptional(),
        next_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
            examples: [['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj']],
          })
          .exactOptional(),
        use_pvc_as_ivc: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            examples: [true],
          })
          .exactOptional(),
        apply_text_normalization: z
          .enum(['auto', 'on', 'off'])
          .default('auto')
          .meta({
            description:
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            examples: [true],
          })
          .exactOptional(),
        apply_language_text_normalization: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        audio_effects: z
          .union([EffectsSpecInputSchema, z.null()])
          .meta({
            description:
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToSpeechVoiceIdStreamWithTimestamps: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            deprecated: true,
          })
          .exactOptional(),
        output_format: z
          .enum([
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
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description: 'The text that will get converted into speech.',
            examples: ['This is a test for the API of ElevenLabs.'],
          }),
        model_id: z
          .string()
          .default('eleven_multilingual_v2')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            examples: ['en'],
          })
          .exactOptional(),
        voice_settings: z
          .union([VoiceSettingsResponseModelSchema, z.null()])
          .meta({
            description:
              'Voice settings overriding stored settings for the given voice. They are applied only on the given request.',
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .union([z.array(PronunciationDictionaryVersionLocatorRequestModelSchema), z.null()])
          .meta({
            description:
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
          })
          .exactOptional(),
        seed: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            examples: [12345],
          })
          .exactOptional(),
        previous_text: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The text that came before the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            examples: [
              'In the heart of a lush valley surrounded by towering mountains lies the quaint village of Willowbrook.',
            ],
          })
          .exactOptional(),
        next_text: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The text that comes after the text of the current request. Can be used to improve the speech's continuity when concatenating together multiple generations or to influence the speech's continuity in the current generation.",
            examples: [
              'The Willowbrook Festival, held every spring, celebrates the blossoming of the wild bluebells that carpet the nearby forest floors, creating a breathtaking sea of blue under the canopy of fresh green leaves.',
            ],
          })
          .exactOptional(),
        previous_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "A list of request_id of the samples that were generated before this generation. Can be used to improve the speech's continuity when splitting up a large task into multiple requests. The results will be best when the same model is used across the generations. In case both previous_text and previous_request_ids is send, previous_text will be ignored. A maximum of 3 request_ids can be sent.",
            examples: [['09bOJkdYVjKy2oOiiVtR', '0p2uKqOnZyce22SPZ9d5', '1KYvY8WZAKmcjCJ1mvVB']],
          })
          .exactOptional(),
        next_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "A list of request_id of the samples that come after this generation. next_request_ids is especially useful for maintaining the speech's continuity when regenerating a sample that has had some audio quality issues. For example, if you have generated 3 speech clips, and you want to improve clip 2, passing the request id of clip 3 as a next_request_id (and that of clip 1 as a previous_request_id) will help maintain natural flow in the combined speech. The results will be best when the same model is used across the generations. In case both next_text and next_request_ids is send, next_text will be ignored. A maximum of 3 request_ids can be sent.",
            examples: [['3tPgBrD1UdW3snUkGw1K', '4D1jAxiRFkolBNUGzXkU', '4c8Z4aWliVR2oipYRXhj']],
          })
          .exactOptional(),
        use_pvc_as_ivc: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            examples: [true],
          })
          .exactOptional(),
        apply_text_normalization: z
          .enum(['auto', 'on', 'off'])
          .default('auto')
          .meta({
            description:
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            examples: [true],
          })
          .exactOptional(),
        apply_language_text_normalization: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This parameter controls language text normalization. This helps with proper pronunciation of text in some supported languages. WARNING: This parameter can heavily increase the latency of the request. Currently only supported for Japanese.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        audio_effects: z
          .union([EffectsSpecInputSchema, z.null()])
          .meta({
            description:
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          })
          .exactOptional(),
      }),
    )
    .output(StreamingAudioChunkWithTimestampsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogue: t.procedure
    .input(
      z.object({
        output_format: z
          .union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        inputs: z.array(DialogueInputSchema).meta({
          description:
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          examples: [
            [
              { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
              { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
            ],
          ],
        }),
        model_id: z
          .string()
          .default('eleven_v3')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            examples: ['en'],
          })
          .exactOptional(),
        settings: z
          .union([ToDialogueSettingsResponseModelSchema, z.null()])
          .meta({
            description: 'Settings controlling the dialogue generation.',
            examples: [{ stability: 0.5 }],
          })
          .exactOptional(),
        previous_text: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          })
          .exactOptional(),
        future_text: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .union([z.array(PronunciationDictionaryVersionLocatorRequestModelSchema), z.null()])
          .meta({
            description:
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
          })
          .exactOptional(),
        seed: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            examples: [12345],
          })
          .exactOptional(),
        apply_text_normalization: z
          .enum(['auto', 'on', 'off'])
          .default('auto')
          .meta({
            description:
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            examples: [true],
          })
          .exactOptional(),
        use_pvc_as_ivc: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        previous_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
          })
          .exactOptional(),
        next_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
          })
          .exactOptional(),
        audio_effects: z
          .union([EffectsSpecInputSchema, z.null()])
          .meta({
            description:
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueStream: t.procedure
    .input(
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        inputs: z.array(DialogueInputSchema).meta({
          description:
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          examples: [
            [
              { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
              { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
            ],
          ],
        }),
        model_id: z
          .string()
          .default('eleven_v3')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            examples: ['en'],
          })
          .exactOptional(),
        settings: z
          .union([ToDialogueSettingsResponseModelSchema, z.null()])
          .meta({
            description: 'Settings controlling the dialogue generation.',
            examples: [{ stability: 0.5 }],
          })
          .exactOptional(),
        previous_text: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          })
          .exactOptional(),
        future_text: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .union([z.array(PronunciationDictionaryVersionLocatorRequestModelSchema), z.null()])
          .meta({
            description:
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
          })
          .exactOptional(),
        seed: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            examples: [12345],
          })
          .exactOptional(),
        apply_text_normalization: z
          .enum(['auto', 'on', 'off'])
          .default('auto')
          .meta({
            description:
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            examples: [true],
          })
          .exactOptional(),
        use_pvc_as_ivc: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        previous_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
          })
          .exactOptional(),
        next_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
          })
          .exactOptional(),
        audio_effects: z
          .union([EffectsSpecInputSchema, z.null()])
          .meta({
            description:
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueStreamWithTimestamps: t.procedure
    .input(
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        inputs: z.array(DialogueInputSchema).meta({
          description:
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          examples: [
            [
              { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
              { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
            ],
          ],
        }),
        model_id: z
          .string()
          .default('eleven_v3')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            examples: ['en'],
          })
          .exactOptional(),
        settings: z
          .union([ToDialogueSettingsResponseModelSchema, z.null()])
          .meta({
            description: 'Settings controlling the dialogue generation.',
            examples: [{ stability: 0.5 }],
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .union([z.array(PronunciationDictionaryVersionLocatorRequestModelSchema), z.null()])
          .meta({
            description:
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
          })
          .exactOptional(),
        seed: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            examples: [12345],
          })
          .exactOptional(),
        apply_text_normalization: z
          .enum(['auto', 'on', 'off'])
          .default('auto')
          .meta({
            description:
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            examples: [true],
          })
          .exactOptional(),
        use_pvc_as_ivc: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        previous_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
          })
          .exactOptional(),
        next_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
          })
          .exactOptional(),
        previous_text: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          })
          .exactOptional(),
        future_text: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          })
          .exactOptional(),
        audio_effects: z
          .union([EffectsSpecInputSchema, z.null()])
          .meta({
            description:
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          })
          .exactOptional(),
      }),
    )
    .output(StreamingAudioChunkWithTimestampsAndVoiceSegmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToDialogueWithTimestamps: t.procedure
    .input(
      z.object({
        output_format: z
          .union([NonStreamingOutputFormatsSchema, AllowedOutputFormatsSchema])
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        inputs: z.array(DialogueInputSchema).meta({
          description:
            'A list of dialogue inputs, each containing text and a voice ID which will be converted into speech. The maximum number of unique voice IDs is 10. For reliable generation, keep the total character count across all `inputs[].text` values at or below 2,000 characters per request. Longer requests can terminate early in streaming responses or return a validation error.',
          examples: [
            [
              { text: 'Hello, how are you?', voice_id: 'bYTqZQo3Jz7LQtmGTgwi' },
              { text: "I'm doing well, thank you!", voice_id: '6lCwbsX1yVjD49QmpkTR' },
            ],
          ],
        }),
        model_id: z
          .string()
          .default('eleven_v3')
          .meta({
            description:
              'Identifier of the model that will be used, you can query them using GET /v1/models. The model needs to have support for text to speech, you can check this using the can_do_text_to_speech property.',
          })
          .exactOptional(),
        language_code: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Language code (ISO 639-1) used to enforce a language for the model and text normalization. If the model does not support the provided language code, it will be ignored. This parameter is not supported for multilingual_v2 models.',
            examples: ['en'],
          })
          .exactOptional(),
        settings: z
          .union([ToDialogueSettingsResponseModelSchema, z.null()])
          .meta({
            description: 'Settings controlling the dialogue generation.',
            examples: [{ stability: 0.5 }],
          })
          .exactOptional(),
        pronunciation_dictionary_locators: z
          .union([z.array(PronunciationDictionaryVersionLocatorRequestModelSchema), z.null()])
          .meta({
            description:
              'A list of pronunciation dictionary locators (id, version_id) to be applied to the text. They will be applied in order. You may have up to 3 locators per request',
            examples: [[{ pronunciation_dictionary_id: 'test', version_id: 'id2' }]],
          })
          .exactOptional(),
        seed: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be integer between 0 and 4294967295.',
            examples: [12345],
          })
          .exactOptional(),
        apply_text_normalization: z
          .enum(['auto', 'on', 'off'])
          .default('auto')
          .meta({
            description:
              "This parameter controls text normalization with three modes: 'auto', 'on', and 'off'. When set to 'auto', the system will automatically decide whether to apply text normalization (e.g., spelling out numbers). With 'on', text normalization will always be applied, while with 'off', it will be skipped.",
            examples: [true],
          })
          .exactOptional(),
        use_pvc_as_ivc: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to use the IVC version of a professional voice. This may improve expressiveness and reduce latency.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
        previous_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'A list of request_ids of dialogue generations that came before this one. Used to condition the model for continuity when splitting a large task into multiple requests. A maximum of 3 request_ids can be sent. The last request_id is the audio which is closest to the current request. Not supported by every model.',
          })
          .exactOptional(),
        next_request_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'A list of request_ids of dialogue generations that come after this one. Useful for maintaining continuity when regenerating a clip in the middle of a sequence. A maximum of 3 request_ids can be sent. The first request_id is the audio which is closest to the current request. Not supported by every model.',
          })
          .exactOptional(),
        previous_text: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'The text that comes immediately before this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          })
          .exactOptional(),
        future_text: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'The text that comes immediately after this generation, used to condition the model for prosodic continuity. A maximum of 100 characters can be sent. Not supported by every model.',
          })
          .exactOptional(),
        audio_effects: z
          .union([EffectsSpecInputSchema, z.null()])
          .meta({
            description:
              "Audio effects applied to the generated audio. Unknown IDs return 404 with `param` naming the field. Reverb (`environment_id` with `send_level` above 0) and a non-zero `pan` produce stereo audio and are rejected with 400 for `ulaw_*`, `alaw_*`, and `pcm_*` output formats. Effects don't change the cost of the request.",
          })
          .exactOptional(),
      }),
    )
    .output(AudioWithTimestampsAndVoiceSegmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoiceChangerVoiceId: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            deprecated: true,
          })
          .exactOptional(),
        output_format: z
          .enum([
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
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM and WAV formats with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoiceChangerVoiceIdStream: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean history features are unavailable for this request, including request stitching. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        optimize_streaming_latency: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'You can turn on latency optimizations at some cost of quality. The best possible final latency varies by model. Possible values:\n0 - default mode (no latency optimizations)\n1 - normal latency optimizations (about 50% of possible latency improvement of option 3)\n2 - strong latency optimizations (about 75% of possible latency improvement of option 3)\n3 - max latency optimizations\n4 - max latency optimizations, but also with text normalizer turned off for even more latency savings (best latency, but can mispronounce eg numbers and dates).\n\nDefaults to None.\n',
            deprecated: true,
          })
          .exactOptional(),
        output_format: z
          .enum([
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
          .default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceCreatePreviews: t.procedure
    .input(
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_192')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        voice_description: z
          .string()
          .min(20)
          .max(1000)
          .meta({
            description: 'Description to use for the created voice.',
            examples: ['A sassy squeaky mouse'],
          }),
        text: z
          .union([z.string().min(100).max(1000), z.null()])
          .meta({
            description: 'Text to generate, text length has to be between 100 and 1000.',
            examples: [
              'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
            ],
          })
          .exactOptional(),
        auto_generate_text: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to automatically generate a text suitable for the voice description.',
          })
          .exactOptional(),
        loudness: z
          .number()
          .min(-1)
          .max(1)
          .default(0.5)
          .meta({
            description:
              'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
            examples: [0.5],
          })
          .exactOptional(),
        quality: z
          .number()
          .min(-1)
          .max(1)
          .default(0.9)
          .meta({
            description: 'Higher quality results in better voice output but less variety.',
            examples: [0.9],
          })
          .exactOptional(),
        seed: z
          .union([z.int().min(0).max(2147483647), z.null()])
          .meta({
            description:
              'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
            examples: [11],
          })
          .exactOptional(),
        guidance_scale: z
          .number()
          .min(0)
          .max(100)
          .default(5)
          .meta({
            description:
              'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
            examples: [5],
          })
          .exactOptional(),
        should_enhance: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
            examples: [true],
          })
          .exactOptional(),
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
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_192')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        voice_description: z
          .string()
          .min(20)
          .max(1000)
          .meta({
            description: 'Description to use for the created voice.',
            examples: ['A sassy squeaky mouse'],
          }),
        model_id: z
          .enum(['eleven_multilingual_ttv_v2', 'eleven_ttv_v3'])
          .default('eleven_multilingual_ttv_v2')
          .meta({
            description:
              'Model to use for the voice generation. Possible values: eleven_multilingual_ttv_v2, eleven_ttv_v3.',
            examples: ['eleven_multilingual_ttv_v2'],
          })
          .exactOptional(),
        text: z
          .union([z.string().min(100).max(1000), z.null()])
          .meta({
            description: 'Text to generate, text length has to be between 100 and 1000.',
            examples: [
              'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
            ],
          })
          .exactOptional(),
        auto_generate_text: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to automatically generate a text suitable for the voice description.',
          })
          .exactOptional(),
        loudness: z
          .number()
          .min(-1)
          .max(1)
          .default(0.5)
          .meta({
            description:
              'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
            examples: [0.5],
          })
          .exactOptional(),
        seed: z
          .union([z.int().min(0).max(2147483647), z.null()])
          .meta({
            description:
              'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
            examples: [11],
          })
          .exactOptional(),
        guidance_scale: z
          .number()
          .min(0)
          .max(100)
          .default(5)
          .meta({
            description:
              'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
            examples: [5],
          })
          .exactOptional(),
        stream_previews: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
            examples: [true],
          })
          .exactOptional(),
        should_enhance: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False',
            examples: [true],
          })
          .exactOptional(),
        remixing_session_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The remixing session id.', examples: ['123'] })
          .exactOptional(),
        remixing_session_iteration_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created.',
            examples: ['123'],
          })
          .exactOptional(),
        quality: z
          .union([z.number().min(-1).max(1), z.null()])
          .meta({
            description: 'Higher quality results in better voice output but less variety.',
            examples: [0.9],
          })
          .exactOptional(),
        reference_audio_base64: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Reference audio to use for the voice generation. The audio should be base64 encoded. Only supported when using the  eleven_ttv_v3 model.',
          })
          .exactOptional(),
        prompt_strength: z
          .union([z.number().min(0).max(1), z.null()])
          .meta({
            description:
              'Controls the balance of prompt versus reference audio when generating voice samples. 0 means almost no prompt influence, 1 means almost no reference audio influence. Only supported when using the eleven_ttv_v3 model.',
            examples: [0.25],
          })
          .exactOptional(),
      }),
    )
    .output(VoicePreviewsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TextToVoiceVoiceIdRemix: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_192')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        voice_description: z
          .string()
          .min(5)
          .max(1000)
          .meta({
            description: 'Description of the changes to make to the voice.',
            examples: ['Make the voice have a higher pitch.'],
          }),
        text: z
          .union([z.string().min(100).max(1000), z.null()])
          .meta({
            description: 'Text to generate, text length has to be between 100 and 1000.',
            examples: [
              'Every act of kindness, no matter how small, carries value and can make a difference, as no gesture of goodwill is ever wasted.',
            ],
          })
          .exactOptional(),
        auto_generate_text: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to automatically generate a text suitable for the voice description.',
          })
          .exactOptional(),
        loudness: z
          .number()
          .min(-1)
          .max(1)
          .default(0.5)
          .meta({
            description:
              'Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS.',
            examples: [0.5],
          })
          .exactOptional(),
        seed: z
          .union([z.int().min(0).max(2147483647), z.null()])
          .meta({
            description:
              'Random number that controls the voice generation. Same seed with same inputs produces same voice.',
            examples: [11],
          })
          .exactOptional(),
        guidance_scale: z
          .number()
          .min(0)
          .max(100)
          .default(2)
          .meta({
            description:
              'Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale.',
            examples: [5],
          })
          .exactOptional(),
        stream_previews: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint.',
            examples: [true],
          })
          .exactOptional(),
        remixing_session_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The remixing session id.', examples: ['123'] })
          .exactOptional(),
        remixing_session_iteration_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created.',
            examples: ['123'],
          })
          .exactOptional(),
        prompt_strength: z
          .union([z.number().min(0).max(1), z.null()])
          .meta({
            description:
              'Controls the balance of prompt versus reference audio when generating voice samples. 0 means almost no prompt influence, 1 means almost no reference audio influence. Only supported when using the eleven_ttv_v3 model.',
            examples: [0.25],
          })
          .exactOptional(),
      }),
    )
    .output(VoicePreviewsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TextToVoiceGeneratedVoiceIdStream: t.procedure
    .input(
      z.object({
        generated_voice_id: z
          .string()
          .meta({
            description: 'The generated_voice_id to stream.',
            examples: ['37HceQefKmEi3bGovXjL'],
          }),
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
    .input(z.object({ collection_id: z.string().meta({ description: 'Collection ID.' }) }))
    .output(UserVoiceCollectionResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesCollectionsCollectionId: t.procedure
    .input(z.object({ collection_id: z.string().meta({ description: 'Collection ID.' }) }))
    .output(DeleteUserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1VoicesCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collection_id: z.string().meta({ description: 'Collection ID.' }),
        title: z
          .union([z.string().max(1000), z.null()])
          .meta({ description: 'Title of the collection to create/update.' })
          .exactOptional(),
        icon: z
          .union([z.string().max(1000), z.null()])
          .meta({ description: 'Icon of the collection to create/update.' })
          .exactOptional(),
      }),
    )
    .output(UserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesCollectionsCollectionIdVoiceVoiceId: t.procedure
    .input(
      z.object({
        collection_id: z.string().meta({ description: 'Collection ID.' }),
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(AddVoiceToUserVoiceCollectionResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesCollectionsCollectionIdVoiceVoiceId: t.procedure
    .input(
      z.object({
        collection_id: z.string().meta({ description: 'Collection ID.' }),
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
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
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(VoiceSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdSettingsEdit: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        stability: z
          .union([z.number().min(0).max(1), z.null()])
          .default(0.5)
          .meta({
            description:
              'Determines how stable the voice is and the randomness between each generation. Lower values introduce broader emotional range for the voice. Higher values can result in a monotonous voice with limited emotion.',
          })
          .exactOptional(),
        use_speaker_boost: z
          .union([z.boolean(), z.null()])
          .default(true)
          .meta({
            description:
              'This setting boosts the similarity to the original speaker. Using this setting requires a slightly higher computational load, which in turn increases latency.',
          })
          .exactOptional(),
        similarity_boost: z
          .union([z.number().min(0).max(1), z.null()])
          .default(0.75)
          .meta({
            description:
              'Determines how closely the AI should adhere to the original voice when attempting to replicate it.',
          })
          .exactOptional(),
        style: z
          .union([z.number(), z.null()])
          .default(0)
          .meta({
            description:
              'Determines the style exaggeration of the voice. This setting attempts to amplify the style of the original speaker. It does consume additional computational resources and might increase latency if set to anything other than 0.',
          })
          .exactOptional(),
        speed: z
          .union([z.number(), z.null()])
          .default(1)
          .meta({
            description:
              'Adjusts the speed of the voice. A value of 1.0 is the default speed, while values less than 1.0 slow down the speech, and values greater than 1.0 speed it up.',
          })
          .exactOptional(),
        clone_strength: z
          .union([z.number().min(0).max(1), z.null()])
          .meta({
            description:
              'Controls how closely the output matches your professional voice clone samples (0–1). Lower values sound more versatile, while higher values preserve more of the original voice characteristics. We recommend 0 for most use cases, but if you do run into issues 0.5 could be a good fallback. Applies only to professional voice clones fine-tuned for the selected v4 model.',
          })
          .exactOptional(),
      }),
    )
    .output(EditVoiceSettingsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesAccents: t.procedure
    .input(
      z.object({
        language: z
          .union([z.string(), z.null()])
          .meta({
            description: 'If provided, only accents for this language code are returned.',
            examples: ['en'],
          })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'If provided, returns the accents available for this model. Defaults to the most complete accent list when omitted.',
            examples: ['eleven_v3'],
          })
          .exactOptional(),
      }),
    )
    .output(GetVoiceAccentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Voices: t.procedure
    .input(
      z.object({
        show_legacy: z
          .union([z.boolean(), z.null()])
          .default(false)
          .meta({
            description:
              'If set to true, legacy premade voices will be included in responses from /v1/voices',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(GetVoicesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesVoiceId: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        with_settings: z
          .boolean()
          .default(true)
          .meta({
            description:
              'This parameter is now deprecated. It is ignored and will be removed in a future version.',
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .output(VoiceResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesVoiceId: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(DeleteVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdEdit: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(EditVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesVoiceIdReplicateToIsolatedEnvironment: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        target_workspace_id: z
          .string()
          .meta({
            description:
              "ID of the workspace to replicate the voice into. It must belong to the same consolidated billing group as the calling workspace; the target's data residency is derived from that link.",
          }),
        preserve_voice_id: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When true (default) the replicated voice keeps the same voice ID in the target residency; set to false to assign a new voice ID.',
          })
          .exactOptional(),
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
      z.object({
        public_user_id: z
          .string()
          .meta({
            description: 'Public user ID used to publicly identify ElevenLabs users.',
            examples: ['63e06b7e7cafdc46be4d2e0b3f045940231ae058d508589653d74d1265a574ca'],
          }),
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        new_name: z
          .string()
          .meta({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
            examples: ['John Smith'],
          }),
        bookmarked: z.boolean().default(true).exactOptional(),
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
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        pronunciation_dictionary_locators: z
          .array(PronunciationDictionaryVersionLocatorDBModelSchema)
          .meta({
            description:
              'A list of pronunciation dictionary locators (pronunciation_dictionary_id, version_id) encoded as a list of JSON strings for pronunciation dictionaries to be applied to the text. A list of json encoded strings is required as adding projects may occur through formData as opposed to jsonBody. To specify multiple dictionaries use multiple --form lines in your curl, such as --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"Vmd4Zor6fplcA7WrINey\\",\\"version_id\\":\\"hRPaxjlTdR7wFMhV4w0b\\"}"\' --form \'pronunciation_dictionary_locators="{\\"pronunciation_dictionary_id\\":\\"JzWtcGQMJ6bnlWwyMo7e\\",\\"version_id\\":\\"lbmwxiLu4q6txYxgdZqn\\"}"\'.',
            examples: [
              [
                '{"pronunciation_dictionary_id": "21m00Tcm4TlvDq8ikWAM", "version_id": "BdF0s0aZ3oFoKnDYdTox"}',
              ],
            ],
          }),
        invalidate_affected_text: z
          .boolean()
          .default(true)
          .meta({
            description:
              'This will automatically mark text in this project for reconversion when the new dictionary applies or the old one no longer does.',
            examples: [false],
          })
          .exactOptional(),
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
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        share_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The share ID of the project' })
          .exactOptional(),
      }),
    )
    .output(ProjectExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        name: z
          .string()
          .meta({
            description: 'The name of the Studio project, used for identification only.',
            examples: ['Project 1'],
          }),
        default_title_voice_id: z
          .string()
          .meta({
            description: 'The voice_id that corresponds to the default voice used for new titles.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        default_paragraph_voice_id: z
          .string()
          .meta({
            description:
              'The voice_id that corresponds to the default voice used for new paragraphs.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        title: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['Romeo and Juliet'],
          })
          .exactOptional(),
        author: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'An optional name of the author of the Studio project, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['William Shakespeare'],
          })
          .exactOptional(),
        isbn_number: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'An optional ISBN number of the Studio project you want to create, this will be added as metadata to the mp3 file on Studio project or chapter download.',
            examples: ['0-306-40615-2'],
          })
          .exactOptional(),
        volume_normalization: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When the Studio project is downloaded, should the returned audio have postprocessing in order to make it compliant with audiobook normalized volume requirements',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(EditProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StudioProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(DeleteProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdContent: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(EditProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdConvert: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(ConvertProjectResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdSnapshots: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(ProjectSnapshotsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdSnapshotsProjectSnapshotId: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        project_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(ProjectSnapshotExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStream: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        project_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        convert_to_mpeg: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to convert the audio to mpeg format.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdArchive: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        project_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChapters: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(GetChaptersResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChapters: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        name: z
          .string()
          .meta({
            description: 'The name of the chapter, used for identification only.',
            examples: ['Chapter 1'],
          }),
        from_url: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.",
            examples: ['https://blog.elevenlabs.io/the_first_ai_that_can_laugh/'],
          })
          .exactOptional(),
      }),
    )
    .output(AddChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    )
    .output(ChapterWithContentResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        name: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The name of the chapter, used for identification only.',
            examples: ['Chapter 1'],
          })
          .exactOptional(),
        content: z
          .union([ChapterContentInputModelSchema, z.null()])
          .meta({ description: 'The chapter content to use.' })
          .exactOptional(),
      }),
    )
    .output(EditChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1StudioProjectsProjectIdChaptersChapterId: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    )
    .output(DeleteChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterIdConvert: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    )
    .output(ConvertChapterResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshots: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
      }),
    )
    .output(ChapterSnapshotsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotId: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        chapter_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the chapter snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(ChapterSnapshotExtendedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStream: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chapter_id: z
          .string()
          .meta({ description: 'The ID of the chapter.', examples: ['21m00Tcm4TlvDq8ikWAM'] }),
        chapter_snapshot_id: z
          .string()
          .meta({
            description: 'The ID of the chapter snapshot.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        convert_to_mpeg: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to convert the audio to mpeg format.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StudioProjectsProjectIdMutedTracks: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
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
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(GetAudioNativeProjectSettingsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AudioNativeProjectIdContent: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({
            description: 'The ID of the Studio project.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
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
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .default(20)
          .meta({
            description:
              'Number of projects per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
          })
          .exactOptional(),
        status: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Filter to projects in this status: `queued`, `preparing`, `ready`, or `failed`. Omit to return every status.',
          })
          .exactOptional(),
        sort_direction: z
          .enum(['ASCENDING', 'DESCENDING'])
          .default('DESCENDING')
          .meta({ description: 'Sort by creation time; newest first by default.' })
          .exactOptional(),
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
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project to fetch.' }),
      }),
    )
    .output(DubbingProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectId: t.procedure
    .input(
      z.object({
        project_id: z
          .string()
          .meta({ description: 'Identifier of the dubbing project to delete.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguage: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the parent dubbing project.' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Pass the `next_cursor` from a previous response to fetch the page after it. Omit for the first page.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .default(20)
          .meta({
            description:
              'Number of language targets per page. Clamped to between 1 and 100 rather than rejected, so a larger value returns a full page.',
          })
          .exactOptional(),
        status: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Filter to targets in this status: `queued`, `processing`, `completed`, `stale`, or `failed`. Omit to return every status.',
          })
          .exactOptional(),
      }),
    )
    .output(DubbingLanguageListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdLanguage: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the parent dubbing project.' }),
        target_language: z
          .string()
          .meta({
            description:
              "BCP-47 language tag to dub the project into (for example, `fr` or `es-MX`). Must be one of the [languages the project's dubbing model supports](https://elevenlabs.io/docs/help-center/product/dubbing/which-languages-are-supported-in-dubbing), and a region-qualified tag must be one of the supported dialects.",
          }),
        voice_settings: z
          .union([VoiceSettingsSchema, z.null()])
          .meta({
            description:
              'Voice settings applied to every speaker in this language. Omit to use the defaults.',
          })
          .exactOptional(),
        translations: z
          .union([z.record(z.string(), z.string()), z.null()])
          .meta({
            description:
              "Enterprise only. Optional translations to use instead of machine translation. A map from each source segment's `external_id` (or its `id`, if you supplied none) to the translated text; every source segment must be covered exactly once. At most 20,000 entries, totaling at most 4 MiB of text. See [Bring your own transcript](https://elevenlabs.io/docs/eleven-api/guides/how-to/dubbing/bring-your-own-transcript).",
          })
          .exactOptional(),
      }),
    )
    .output(DubbingLanguageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguageLanguageId: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the parent dubbing project.' }),
        language_id: z
          .string()
          .meta({ description: 'Identifier of the language target to fetch.' }),
      }),
    )
    .output(DubbingLanguageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectIdLanguageLanguageId: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the parent dubbing project.' }),
        language_id: z
          .string()
          .meta({ description: 'Identifier of the language target to delete.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdTranscript: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
      }),
    )
    .output(DubbingSourceTranscriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingProjectProjectIdTranscriptSegmentSegmentId: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        segment_id: z.string().meta({ description: 'Identifier of the segment to remove.' }),
      }),
    )
    .output(DubbingTranscriptRevisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdTranscriptSegmentSegmentId: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        segment_id: z.string().meta({ description: 'Identifier of the segment to edit.' }),
        text: z
          .union([z.string(), z.null()])
          .meta({ description: 'New text for the segment.' })
          .exactOptional(),
        speaker_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'New speaker ID for the segment.' })
          .exactOptional(),
        start_s: z
          .union([z.number(), z.null()])
          .meta({ description: 'New start time, in seconds.' })
          .exactOptional(),
        end_s: z
          .union([z.number(), z.null()])
          .meta({ description: 'New end time, in seconds.' })
          .exactOptional(),
      }),
    )
    .output(DubbingSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdTranscriptSegments: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        segments: z
          .record(z.string(), DubbingSegmentUpdateRequestSchema)
          .meta({
            description:
              'Map of segment ID to the partial update to apply to that segment. At least one entry and at most 500.',
          }),
      }),
    )
    .output(DubbingBulkSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdTranscriptSegment: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        text: z.string().meta({ description: 'The text of the new segment.' }),
        speaker_id: z.string().meta({ description: "Identifier of the segment's speaker." }),
        start_s: z.number().meta({ description: 'Start time of the segment, in seconds.' }),
        end_s: z.number().meta({ description: 'End time of the segment, in seconds.' }),
      }),
    )
    .output(DubbingSourceSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingProjectProjectIdLanguageLanguageIdTranscript: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        language_id: z.string().meta({ description: 'Identifier of the language target.' }),
      }),
    )
    .output(DubbingTargetTranscriptResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegmentSegmentId: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        language_id: z.string().meta({ description: 'Identifier of the language target.' }),
        segment_id: z.string().meta({ description: 'Identifier of the segment to edit.' }),
        translation: z
          .union([z.string(), z.null()])
          .meta({
            description: 'New translated text, or null to mark the segment for re-translation.',
          })
          .exactOptional(),
      }),
    )
    .output(DubbingTargetSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingProjectProjectIdLanguageLanguageIdTranscriptSegments: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        language_id: z.string().meta({ description: 'Identifier of the language target.' }),
        segments: z
          .record(z.string(), DubbingTargetSegmentUpdateRequestSchema)
          .meta({
            description:
              'Map of segment ID to the translation edit to apply to that segment. At least one entry and at most 500.',
          }),
      }),
    )
    .output(DubbingBulkTargetSegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingProjectProjectIdLanguageLanguageIdTranscriptRegenerate: t.procedure
    .input(
      z.object({
        project_id: z.string().meta({ description: 'Identifier of the dubbing project.' }),
        language_id: z.string().meta({ description: 'Identifier of the language target.' }),
      }),
    )
    .output(DubbingRegenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingResourceDubbingId: t.procedure
    .input(z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }))
    .output(DubbingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdLanguage: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language: z.union([z.string(), z.null()]).meta({ description: 'The Target language.' }),
      }),
    )
    .output(LanguageAddedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdSpeakerSpeakerIdSegment: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        speaker_id: z.string().meta({ description: 'ID of the speaker.' }),
        start_time: z.number(),
        end_time: z.number(),
        text: z.union([z.string(), z.null()]).exactOptional(),
        translations: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
      }),
    )
    .output(SegmentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingResourceDubbingIdSegmentSegmentIdLanguage: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        segment_id: z.string().meta({ description: 'ID of the segment' }),
        language: z.string().meta({ description: 'ID of the language.' }),
        start_time: z.union([z.number(), z.null()]).exactOptional(),
        end_time: z.union([z.number(), z.null()]).exactOptional(),
        text: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(SegmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdMigrateSegments: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        segment_ids: z.array(z.string()),
        speaker_id: z.string(),
      }),
    )
    .output(SegmentMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingResourceDubbingIdSegmentSegmentId: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        segment_id: z.string().meta({ description: 'ID of the segment' }),
      }),
    )
    .output(SegmentDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdTranscribe: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        segments: z
          .array(z.string())
          .meta({ description: 'Transcribe this specific list of segments.' }),
      }),
    )
    .output(SegmentTranscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdTranslate: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        segments: z
          .array(z.string())
          .meta({ description: 'Translate only this list of segments.' }),
        languages: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Translate only these languages for each segment.' }),
      }),
    )
    .output(SegmentTranslationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdDub: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        segments: z.array(z.string()).meta({ description: 'Dub only this list of segments.' }),
        languages: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Dub only these languages for each segment.' }),
      }),
    )
    .output(SegmentDubResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DubbingResourceDubbingIdSpeakerSpeakerId: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        speaker_id: z.string().meta({ description: 'ID of the speaker.' }),
        speaker_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Name to attribute to this speaker.' })
          .exactOptional(),
        voice_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone'].",
          })
          .exactOptional(),
        voice_stability: z
          .union([z.number(), z.null()])
          .meta({
            description:
              'For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0].',
          })
          .exactOptional(),
        voice_similarity: z
          .union([z.number(), z.null()])
          .meta({
            description:
              'For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
          })
          .exactOptional(),
        voice_style: z
          .union([z.number(), z.null()])
          .meta({
            description:
              'For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
          })
          .exactOptional(),
        languages: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Languages to apply these changes to. If empty, will apply to all languages.',
          })
          .exactOptional(),
      }),
    )
    .output(SpeakerUpdatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdSpeaker: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        speaker_name: z
          .union([z.string(), z.null()])
          .meta({ description: 'Name to attribute to this speaker.' })
          .exactOptional(),
        voice_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Either the identifier of a voice from the ElevenLabs voice library, or one of ['track-clone', 'clip-clone'].",
          })
          .exactOptional(),
        voice_stability: z
          .union([z.number(), z.null()])
          .meta({
            description:
              'For models that support it, the voice similarity value to use. This will default to 0.65, with a valid range of [0.0, 1.0].',
          })
          .exactOptional(),
        voice_similarity: z
          .union([z.number(), z.null()])
          .meta({
            description:
              'For models that support it, the voice similarity value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
          })
          .exactOptional(),
        voice_style: z
          .union([z.number(), z.null()])
          .meta({
            description:
              'For models that support it, the voice style value to use. This will default to 1.0, with a valid range of [0.0, 1.0].',
          })
          .exactOptional(),
      }),
    )
    .output(SpeakerCreatedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingResourceDubbingIdSpeakerSpeakerIdSimilarVoices: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        speaker_id: z.string().meta({ description: 'ID of the speaker.' }),
      }),
    )
    .output(SimilarVoicesForSpeakerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DubbingResourceDubbingIdRenderLanguage: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language: z
          .string()
          .meta({
            description:
              "The target language code to render, eg. 'es'. To render the source track use 'original'.",
          }),
        render_type: RenderTypeSchema.meta({
          description:
            "The type of the render. One of ['mp4', 'aac', 'mp3', 'wav', 'aaf', 'tracks_zip', 'clips_zip']",
        }),
        normalize_volume: z
          .union([z.boolean(), z.null()])
          .default(false)
          .meta({ description: 'Whether to normalize the volume of the rendered audio.' })
          .exactOptional(),
      }),
    )
    .output(DubbingRenderResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Dubbing: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(200)
          .default(100)
          .meta({
            description: 'How many dubs to return at maximum. Can not exceed 200, defaults to 100.',
          })
          .exactOptional(),
        dubbing_status: z
          .enum(['dubbing', 'dubbed', 'failed'])
          .meta({ description: 'What state the dub is currently in.' })
          .exactOptional(),
        dubbing_statuses: z
          .union([
            z.array(z.enum(['queued', 'preparing', 'dubbing', 'dubbed', 'failed'])),
            z.null(),
          ])
          .meta({ description: 'Filter by dubbing status.' })
          .exactOptional(),
        dubbing_models: z
          .union([z.array(z.enum(['dubbing_v1', 'dubbing_v2'])), z.null()])
          .meta({ description: 'Filter by dubbing model generation.' })
          .exactOptional(),
        target_language_codes: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter by target language code.' })
          .exactOptional(),
        creation_sources: z
          .union([z.array(z.enum(['flow_node', 'dubbing_ui', 'dubbing_api'])), z.null()])
          .meta({ description: 'Filter by dubbing creation source.' })
          .exactOptional(),
        filter_by_creator: z
          .enum(['personal', 'others', 'all'])
          .default('all')
          .meta({
            description:
              'Filters who created the resources being listed, whether it was the user running the request or someone else that shared the resource with them.',
            examples: ['all'],
          })
          .exactOptional(),
        order_by: z
          .enum(['created_at', 'name'])
          .default('created_at')
          .meta({ description: 'The field to use for ordering results from this query.' })
          .exactOptional(),
        order_direction: z
          .enum(['DESCENDING', 'ASCENDING'])
          .default('DESCENDING')
          .meta({ description: 'The order direction to use for results from this query.' })
          .exactOptional(),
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
    .input(z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }))
    .output(DubbingMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DubbingDubbingId: t.procedure
    .input(z.object({ dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }) }))
    .output(DeleteDubbingResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdAudioLanguageCode: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language_code: z.string().meta({ description: 'ID of the language.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdTranscriptLanguageCode: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language_code: z
          .string()
          .meta({
            description:
              "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
            examples: ['source', 'en', 'fra'],
          }),
        format_type: z
          .enum(['srt', 'webvtt', 'json'])
          .default('srt')
          .meta({
            description:
              "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
          })
          .exactOptional(),
      }),
    )
    .output(z.union([DubbingTranscriptResponseModelSchema, z.string()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DubbingDubbingIdTranscriptsLanguageCodeFormatFormatType: t.procedure
    .input(
      z.object({
        dubbing_id: z.string().meta({ description: 'ID of the dubbing project.' }),
        language_code: z
          .string()
          .meta({
            description:
              "ISO-693 language code to retrieve the transcript for. Use 'source' to fetch the transcript of the original media.",
            examples: ['source', 'en', 'fra'],
          }),
        format_type: z
          .enum(['srt', 'webvtt', 'json'])
          .meta({
            description:
              "Format to return transcript in. For subtitles use either 'srt' or 'webvtt', and for a full transcript use 'json'. The 'json' format is not yet supported for Dubbing Studio.",
            examples: ['srt', 'webvtt', 'json'],
          }),
      }),
    )
    .output(DubbingTranscriptsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Models: t.procedure.output(z.array(ModelResponseModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ContentProvenanceWatermark: t.procedure.output(WatermarkCheckSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1SimilarVoices: t.procedure
    .input(
      z.object({
        category: z
          .union([z.string(), z.null()])
          .meta({ description: 'Voice category used for filtering', examples: ['professional'] })
          .exactOptional(),
        gender: z
          .union([z.string(), z.null()])
          .meta({ description: 'Gender used for filtering', examples: ['male'] })
          .exactOptional(),
        age: z
          .union([z.string(), z.null()])
          .meta({ description: 'Age used for filtering', examples: ['young'] })
          .exactOptional(),
        use_cases: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Use-case used for filtering', examples: ['audiobook'] })
          .exactOptional(),
        min_notice_period_days: z
          .union([z.int(), z.null()])
          .meta({
            description: 'Filter voices with a minimum notice period of the given number of days.',
            examples: [30],
          })
          .exactOptional(),
        include_custom_rates: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Include/exclude voices with custom rates', examples: [true] })
          .exactOptional(),
        include_live_moderated: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Include/exclude voices that are live moderated', examples: [true] })
          .exactOptional(),
        owner_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Filter voices by public owner ID',
            examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
          })
          .exactOptional(),
      }),
    )
    .output(GetLibraryVoicesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SharedVoices: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .default(30)
          .meta({
            description:
              'How many shared voices to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        category: z
          .union([z.string(), z.null()])
          .meta({ description: 'Voice category used for filtering', examples: ['professional'] })
          .exactOptional(),
        gender: z
          .union([z.string(), z.null()])
          .meta({ description: 'Gender used for filtering', examples: ['male'] })
          .exactOptional(),
        age: z
          .union([z.string(), z.null()])
          .meta({ description: 'Age used for filtering', examples: ['young'] })
          .exactOptional(),
        accent: z
          .union([z.string(), z.null()])
          .meta({ description: 'Accent used for filtering', examples: ['american'] })
          .exactOptional(),
        language: z
          .union([z.string(), z.null()])
          .meta({ description: 'Language used for filtering', examples: ['en'] })
          .exactOptional(),
        locale: z
          .union([z.string(), z.null()])
          .meta({ description: 'Locale used for filtering', examples: ['en-US'] })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search term used for filtering', examples: ['tiktok'] })
          .exactOptional(),
        use_cases: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Use-case used for filtering', examples: ['audiobook'] })
          .exactOptional(),
        descriptives: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Search term used for filtering', examples: ['tiktok'] })
          .exactOptional(),
        featured: z
          .boolean()
          .default(false)
          .meta({ description: 'Filter featured voices', examples: [true] })
          .exactOptional(),
        min_notice_period_days: z
          .union([z.int(), z.null()])
          .meta({
            description: 'Filter voices with a minimum notice period of the given number of days.',
            examples: [30],
          })
          .exactOptional(),
        include_custom_rates: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Include/exclude voices with custom rates', examples: [true] })
          .exactOptional(),
        include_live_moderated: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Include/exclude voices that are live moderated', examples: [true] })
          .exactOptional(),
        reader_app_enabled: z
          .boolean()
          .default(false)
          .meta({
            description: 'Filter voices that are enabled for the reader app',
            examples: [true],
          })
          .exactOptional(),
        owner_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Filter voices by public owner ID',
            examples: ['7c9fab611d9a0e1fb2e7448a0c294a8804efc2bcc324b0a366a5d5232b7d1532'],
          })
          .exactOptional(),
        sort: z
          .union([z.string(), z.null()])
          .default('created_date')
          .meta({
            description:
              'Sort criteria. Must be one of: created_date, usage_character_count_1y, trending, cloned_by_count.',
            examples: ['created_date'],
          })
          .exactOptional(),
        page: z.int().default(0).exactOptional(),
      }),
    )
    .output(GetLibraryVoicesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsageCharacterStats: t.procedure
    .input(
      z.object({
        start_unix: z
          .int()
          .meta({
            description:
              'UTC Unix timestamp for the start of the usage window, in milliseconds. To include the first day of the window, the timestamp should be at 00:00:00 of that day.',
            examples: ['1685574000'],
          }),
        end_unix: z
          .int()
          .meta({
            description:
              'UTC Unix timestamp for the end of the usage window, in milliseconds. To include the last day of the window, the timestamp should be at 23:59:59 of that day.',
            examples: ['1688165999'],
          }),
        include_workspace_metrics: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether or not to include the statistics of the entire workspace.',
          })
          .exactOptional(),
        breakdown_type: BreakdownTypesSchema.default('none')
          .meta({
            description:
              'How to break down the information. Cannot be "user" if include_workspace_metrics is False.',
          })
          .exactOptional(),
        aggregation_interval: UsageAggregationIntervalSchema.default('day')
          .meta({
            description:
              'How to aggregate usage data over time. Can be "hour", "day", "week", "month", or "cumulative".',
          })
          .exactOptional(),
        aggregation_bucket_size: z
          .union([z.int(), z.null()])
          .meta({
            description: 'Aggregation bucket size in seconds. Overrides the aggregation interval.',
          })
          .exactOptional(),
        metric: MetricTypeSchema.default('credits')
          .meta({ description: 'Which metric to aggregate.' })
          .exactOptional(),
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
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(GetPronunciationDictionaryWithRulesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1PronunciationDictionariesPronunciationDictionaryId: t.procedure
    .input(
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        archived: z
          .boolean()
          .meta({
            description: 'Whether to archive the pronunciation dictionary.',
            examples: [true],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'The name of the pronunciation dictionary, used for identification only.',
            examples: ['My Dictionary'],
          })
          .exactOptional(),
      }),
    )
    .output(GetPronunciationDictionaryMetadataResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdSetRules: t.procedure
    .input(
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        rules: z
          .array(
            z.union([
              PronunciationDictionaryAliasRuleRequestModelSchema,
              PronunciationDictionaryPhonemeRuleRequestModelSchema,
            ]),
          )
          .meta({
            description:
              "List of pronunciation rules. Rule can be either:\n    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }\n    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }",
            examples: [
              "\n    [\n        {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b' },\n        {'string_to_replace': 'c', 'type': 'phoneme', 'phoneme': 'd', 'alphabet': 'ipa' }\n    ]",
            ],
          }),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdAddRules: t.procedure
    .input(
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        rules: z
          .array(
            z.union([
              PronunciationDictionaryAliasRuleRequestModelSchema,
              PronunciationDictionaryPhonemeRuleRequestModelSchema,
            ]),
          )
          .meta({
            description:
              "List of pronunciation rules. Rule can be either:\n    an alias rule: {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b', }\n    or a phoneme rule: {'string_to_replace': 'a', 'type': 'phoneme', 'phoneme': 'b', 'alphabet': 'ipa' }",
            examples: [
              "\n    [\n        {'string_to_replace': 'a', 'type': 'alias', 'alias': 'b' },\n        {'string_to_replace': 'c', 'type': 'phoneme', 'phoneme': 'd', 'alphabet': 'ipa' }\n    ]",
            ],
          }),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PronunciationDictionariesPronunciationDictionaryIdRemoveRules: t.procedure
    .input(
      z.object({
        pronunciation_dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        rule_strings: z
          .array(z.string())
          .meta({
            description: 'List of strings to remove from the pronunciation dictionary.',
            examples: ["['a', 'b']"],
          }),
      }),
    )
    .output(PronunciationDictionaryRulesResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionariesDictionaryIdVersionIdDownload: t.procedure
    .input(
      z.object({
        dictionary_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        version_id: z
          .string()
          .meta({
            description: 'The id of the pronunciation dictionary version',
            examples: ['BdF0s0aZ3oFoKnDYdTox'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PronunciationDictionaries: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many pronunciation dictionaries to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        sort: z
          .union([z.enum(['creation_time_unix', 'name']), z.null()])
          .default('creation_time_unix')
          .meta({
            description: "Which field to sort by, one of 'created_at_unix' or 'name'.",
            examples: ['creation_time_unix'],
          })
          .exactOptional(),
        sort_direction: z
          .union([z.string(), z.null()])
          .default('DESCENDING')
          .meta({
            description: "Which direction to sort the voices in. 'ascending' or 'descending'.",
            examples: ['descending'],
          })
          .exactOptional(),
        include_archived: z
          .boolean()
          .default(true)
          .meta({
            description: 'Whether to include archived pronunciation dictionaries in the response.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(GetPronunciationDictionariesMetadataResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesApiKeysDisable: t.procedure
    .input(
      z.object({
        api_key_name: z
          .string()
          .meta({
            description:
              'Must be set to `self` to disable the API key used to authenticate this request. Required as an explicit confirmation to avoid accidentally disabling the wrong key.',
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspacesApiKeysThirdPartyDisabling: t.procedure
    .input(
      BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostSchema,
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ServiceAccountsServiceAccountUserIdApiKeys: t.procedure
    .input(z.object({ service_account_user_id: z.string() }))
    .output(WorkspaceApiKeyListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsServiceAccountUserIdApiKeys: t.procedure
    .input(
      z.object({
        service_account_user_id: z.string(),
        name: z.string(),
        permissions: z
          .union([z.array(PermissionTypeSchema), z.literal('all')])
          .meta({ description: 'The permissions of the XI API.' }),
        character_limit: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit.',
          })
          .exactOptional(),
        allowed_ips: z
          .union([z.array(z.string()).min(1).max(100), z.null()])
          .meta({
            description:
              'List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. \'10.0.0.0/24\') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it.',
          })
          .exactOptional(),
        third_party_disable_allowed: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
          })
          .exactOptional(),
        tts_concurrency_limit: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers.',
          })
          .exactOptional(),
        dubbing_concurrency_limit: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.',
          })
          .exactOptional(),
        music_concurrency_limit: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Maximum concurrent music generation requests for this API key. Only available for enterprise customers.',
          })
          .exactOptional(),
        expires_at_unix: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
            examples: [1735689600],
          })
          .exactOptional(),
      }),
    )
    .output(WorkspaceCreateApiKeyResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: t.procedure
    .input(z.object({ service_account_user_id: z.string(), api_key_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyId: t.procedure
    .input(
      z.object({
        service_account_user_id: z.string(),
        api_key_id: z.string(),
        is_enabled: z
          .union([z.boolean(), z.literal('no_update')])
          .default('no_update')
          .meta({ description: 'Whether to enable or disable the API key.' })
          .exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The name of the XI API key to use (used for identification purposes only).',
            examples: ['Sneaky Fox'],
          })
          .exactOptional(),
        permissions: z
          .union([z.array(PermissionTypeSchema), z.enum(['all', 'no_update'])])
          .default('no_update')
          .meta({ description: 'The permissions of the XI API.' })
          .exactOptional(),
        character_limit: z
          .union([z.int(), z.enum(['clear', 'no_update']), z.null()])
          .default('no_update')
          .meta({
            description:
              'The character limit of the XI API key. If provided this will limit the usage of this api key to n characters per month where n is the chosen value. Requests that incur charges will fail after reaching this monthly limit.',
          })
          .exactOptional(),
        allowed_ips: z
          .union([z.array(z.string()).min(1).max(100), z.enum(['clear', 'no_update'])])
          .default('no_update')
          .meta({
            description:
              'List of IP addresses or CIDR ranges allowed to use this API key. Each entry may be a CIDR range (e.g. \'10.0.0.0/24\') or a bare IP address (normalized to /32 or /128). On create, omit or pass null to allow all IPs. On update, omit to leave the allowlist unchanged, or pass "clear" to remove it.',
          })
          .exactOptional(),
        third_party_disable_allowed: z
          .union([z.boolean(), z.enum(['clear', 'no_update'])])
          .default('no_update')
          .meta({
            description:
              'Whether the holder of this key may disable it via the self-disable endpoint. On create, omit or pass null to use the workspace\'s default (enabled for non-Enterprise plans, disabled for Enterprise plans). On update, omit to leave it unchanged, or pass "clear" to reset it to the workspace default. Only honored for workspaces with self-disable access enabled.',
          })
          .exactOptional(),
        tts_concurrency_limit: z
          .union([z.int(), z.enum(['clear', 'no_update']), z.null()])
          .default('no_update')
          .meta({
            description:
              'Maximum concurrent text-to-speech/speech-to-speech requests for this API key. Only available for enterprise customers.',
          })
          .exactOptional(),
        dubbing_concurrency_limit: z
          .union([z.int(), z.enum(['clear', 'no_update']), z.null()])
          .default('no_update')
          .meta({
            description:
              'Maximum concurrent dubbing requests for this API key. Only available for enterprise customers.',
          })
          .exactOptional(),
        music_concurrency_limit: z
          .union([z.int(), z.enum(['clear', 'no_update']), z.null()])
          .default('no_update')
          .meta({
            description:
              'Maximum concurrent music generation requests for this API key. Only available for enterprise customers.',
          })
          .exactOptional(),
        expires_at_unix: z
          .union([z.int(), z.enum(['clear', 'no_update'])])
          .default('no_update')
          .meta({
            description:
              'Unix timestamp (in seconds) after which this API key stops working. When set, it must be at least 15 minutes and at most 90 days in the future. On create, omit or pass null for a key that never expires. On update, omit to leave it unchanged, or pass "clear" to remove the expiry (never expires). A workspace may disallow never-expiring keys, or allow them only on service account API keys; creating one or clearing an expiry then fails.',
            examples: [1735689600],
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ServiceAccountsServiceAccountUserIdApiKeysApiKeyIdDisable: t.procedure
    .input(z.object({ service_account_user_id: z.string(), api_key_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceAuditLogs: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'Maximum number of entries per page' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Cursor for the next page (from previous response)' })
          .exactOptional(),
        time_from_unix_ms: z
          .union([z.int(), z.null()])
          .meta({ description: 'Only include entries at or after this time (ms since epoch)' })
          .exactOptional(),
        time_to_unix_ms: z
          .union([z.int(), z.null()])
          .meta({ description: 'Only include entries at or before this time (ms since epoch)' })
          .exactOptional(),
        actor_uid: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by actor user ID' })
          .exactOptional(),
        class_name: z
          .union([AuditClassNameSchema, z.null()])
          .meta({ description: 'Filter by OCSF event class name' })
          .exactOptional(),
        activity_name: z
          .union([AuditActivityNameSchema, z.null()])
          .meta({ description: 'Filter by audit activity name' })
          .exactOptional(),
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
      z
        .union([
          CreateOAuth2ClientCredsRequestSchema,
          CreateCustomHeaderAuthRequestSchema,
          CreateBasicAuthRequestSchema,
          CreateBearerAuthRequestSchema,
          CreateOAuth2JWTRequestSchema,
          CreatePrivateKeyJWTRequestSchema,
          CreateMTLSAuthRequestSchema,
        ])
        .meta({ description: 'Auth connection to create' }),
    )
    .output(
      z
        .xor([
          z.intersection(
            OAuth2ClientCredsResponseSchema,
            z.object({ auth_type: z.literal('oauth2_client_credentials') }),
          ),
          z.intersection(
            RefreshTokenAuthResponseSchema,
            z.object({ auth_type: z.literal('refresh_token_auth') }),
          ),
          z.intersection(BasicAuthResponseSchema, z.object({ auth_type: z.literal('basic_auth') })),
          z.intersection(
            BearerAuthResponseSchema,
            z.object({ auth_type: z.literal('bearer_auth') }),
          ),
          z.intersection(OAuth2JWTResponseSchema, z.object({ auth_type: z.literal('oauth2_jwt') })),
          z.intersection(
            PrivateKeyJWTResponseSchema,
            z.object({ auth_type: z.literal('private_key_jwt') }),
          ),
          z.intersection(MTLSAuthResponseSchema, z.object({ auth_type: z.literal('mtls') })),
          z.intersection(
            CustomHeaderAuthResponseSchema,
            z.object({ auth_type: z.literal('custom_header_auth') }),
          ),
          z.intersection(
            ApiIntegrationOAuth2AuthCodeResponseSchema,
            z.object({ auth_type: z.literal('api_integration_oauth2_auth_code') }),
          ),
          z.intersection(
            ApiIntegrationOAuth2CustomAppResponseSchema,
            z.object({ auth_type: z.literal('api_integration_oauth2_custom_app') }),
          ),
          z.intersection(
            WhatsAppAuthResponseSchema,
            z.object({ auth_type: z.literal('whatsapp_auth') }),
          ),
          z.intersection(
            SlackBotAuthResponseSchema,
            z.object({ auth_type: z.literal('slack_bot_auth') }),
          ),
          z.intersection(
            UrlSecretAuthResponseSchema,
            z.object({ auth_type: z.literal('url_secret') }),
          ),
        ])
        .meta({ description: 'The type of auth connection config' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkspaceAuthConnectionsAuthConnectionId: t.procedure
    .input(z.object({ auth_connection_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspaceAuthConnectionsAuthConnectionId: t.procedure
    .input(
      z.object({
        auth_connection_id: z.string(),
        body: z
          .union([
            UpdateOAuth2ClientCredsRequestSchema,
            UpdateBasicAuthRequestSchema,
            UpdateBearerAuthRequestSchema,
            UpdateOAuth2JWTRequestSchema,
          ])
          .meta({ description: 'Updated auth connection fields' }),
      }),
    )
    .output(
      z
        .xor([
          z.intersection(
            OAuth2ClientCredsResponseSchema,
            z.object({ auth_type: z.literal('oauth2_client_credentials') }),
          ),
          z.intersection(
            RefreshTokenAuthResponseSchema,
            z.object({ auth_type: z.literal('refresh_token_auth') }),
          ),
          z.intersection(BasicAuthResponseSchema, z.object({ auth_type: z.literal('basic_auth') })),
          z.intersection(
            BearerAuthResponseSchema,
            z.object({ auth_type: z.literal('bearer_auth') }),
          ),
          z.intersection(OAuth2JWTResponseSchema, z.object({ auth_type: z.literal('oauth2_jwt') })),
          z.intersection(
            PrivateKeyJWTResponseSchema,
            z.object({ auth_type: z.literal('private_key_jwt') }),
          ),
          z.intersection(MTLSAuthResponseSchema, z.object({ auth_type: z.literal('mtls') })),
          z.intersection(
            CustomHeaderAuthResponseSchema,
            z.object({ auth_type: z.literal('custom_header_auth') }),
          ),
          z.intersection(
            ApiIntegrationOAuth2AuthCodeResponseSchema,
            z.object({ auth_type: z.literal('api_integration_oauth2_auth_code') }),
          ),
          z.intersection(
            ApiIntegrationOAuth2CustomAppResponseSchema,
            z.object({ auth_type: z.literal('api_integration_oauth2_custom_app') }),
          ),
          z.intersection(
            WhatsAppAuthResponseSchema,
            z.object({ auth_type: z.literal('whatsapp_auth') }),
          ),
          z.intersection(
            SlackBotAuthResponseSchema,
            z.object({ auth_type: z.literal('slack_bot_auth') }),
          ),
          z.intersection(
            UrlSecretAuthResponseSchema,
            z.object({ auth_type: z.literal('url_secret') }),
          ),
        ])
        .meta({ description: 'The type of auth connection config' }),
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
    .output(z.record(z.string(), WorkspaceGroupResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceGroupsSearch: t.procedure
    .input(z.object({ name: z.string().meta({ description: 'Name of the target group.' }) }))
    .output(z.array(WorkspaceGroupByNameResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkspaceGroupsGroupIdUsageLimit: t.procedure
    .input(
      z.object({
        group_id: z.string().meta({ description: 'The ID of the target group.' }),
        usage_limit: z
          .union([z.int().min(0), z.literal('unlimited')])
          .meta({
            description:
              'Monthly credit usage limit shared by the billing group. Use `unlimited` to remove the limit.',
          }),
      }),
    )
    .output(UpdateWorkspaceGroupUsageLimitResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceGroupsGroupIdMembersRemove: t.procedure
    .input(
      z.object({
        group_id: z.string().meta({ description: 'The ID of the target group.' }),
        email: z.string().meta({ description: 'The email of the target workspace member.' }),
      }),
    )
    .output(DeleteWorkspaceGroupMemberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceGroupsGroupIdMembers: t.procedure
    .input(
      z.object({
        group_id: z.string().meta({ description: 'The ID of the target group.' }),
        email: z.string().meta({ description: 'The email of the target workspace member.' }),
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
    .output(z.array(WorkspaceMemberResponseModelSchema))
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
    .input(z.object({ user_id: z.string().meta({ description: 'User ID of the target user.' }) }))
    .output(GetMemberUsageLimitResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkspaceMembersUserIdUsageLimit: t.procedure
    .input(
      z.object({
        user_id: z.string().meta({ description: 'User ID of the target user.' }),
        usage_limit: z
          .union([z.int().min(0), z.null()])
          .meta({
            description:
              'Monthly credit usage limit for the member. Set to null to remove the limit.',
          }),
      }),
    )
    .output(UpdateMemberUsageLimitResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceResourcesResourceId: t.procedure
    .input(
      z.object({
        resource_id: z.string().meta({ description: 'The ID of the target resource.' }),
        resource_type: WorkspaceResourceTypeSchema.meta({
          description: 'Resource type of the target resource.',
        }),
      }),
    )
    .output(ResourceMetadataResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceResourcesResourceIdShare: t.procedure
    .input(
      z.object({
        resource_id: z.string().meta({ description: 'The ID of the target resource.' }),
        role: z
          .enum(['admin', 'editor', 'commenter', 'viewer'])
          .meta({
            description:
              "Role to grant to the target: one of 'admin', 'editor', 'commenter', or 'viewer'.",
          }),
        resource_type: WorkspaceResourceTypeSchema.meta({
          description: 'Resource type of the target resource.',
        }),
        user_email: z
          .union([z.string(), z.null()])
          .meta({ description: 'The email of the user or service account.' })
          .exactOptional(),
        group_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key.",
          })
          .exactOptional(),
        workspace_api_key_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts.",
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceResourcesResourceIdUnshare: t.procedure
    .input(
      z.object({
        resource_id: z.string().meta({ description: 'The ID of the target resource.' }),
        resource_type: WorkspaceResourceTypeSchema.meta({
          description: 'Resource type of the target resource.',
        }),
        user_email: z
          .union([z.string(), z.null()])
          .meta({ description: 'The email of the user or service account.' })
          .exactOptional(),
        group_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The ID of the target group. Use 'default' to set the resource's baseline role — every workspace member receives this role unless they hold a higher one through a direct user grant, group membership, or workspace (service account) API key.",
          })
          .exactOptional(),
        workspace_api_key_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The ID of the target workspace (service account) API key. This is not the API key string itself that you pass in the header for authentication — it is the key's ID, which workspace admins can find under Developers → Service Accounts.",
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkspaceWebhooks: t.procedure
    .input(
      z.object({
        include_usages: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to include active usages of the webhook, only usable by admins',
            examples: [false],
          })
          .exactOptional(),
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
      z.object({
        webhook_id: z
          .string()
          .meta({
            description: 'The unique ID for the webhook',
            examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
          }),
      }),
    )
    .output(DeleteWorkspaceWebhookResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkspaceWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z
          .string()
          .meta({
            description: 'The unique ID for the webhook',
            examples: ['G007vmtq9uWYl7SUW9zGS8GZZa1K'],
          }),
        is_disabled: z
          .boolean()
          .meta({ description: 'Whether to disable or enable the webhook', examples: [true] }),
        name: z
          .string()
          .meta({
            description: 'The display name of the webhook (used for display purposes only).',
            examples: ['My Callback Webhook'],
          }),
        retry_enabled: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to enable automatic retries for transient failures (5xx, 429, timeout)',
            examples: [true],
          })
          .exactOptional(),
        request_headers: z
          .union([z.record(z.string(), z.string()), z.null()])
          .meta({
            description:
              'A list of request headers to include with the webhook delivery (optional)',
          })
          .exactOptional(),
        events: z
          .union([z.array(WorkspaceWebhookEventTypeSchema), z.null()])
          .meta({
            description:
              'The complete set of workspace-level events this webhook should be subscribed to. The webhook is added to the events in the list and removed from any not in the list. Omit to leave the current event subscriptions unchanged.',
            examples: [['voice_library_removal_notice', 'speech_to_text']],
          })
          .exactOptional(),
        log_redacted_fields: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Field names whose values the delivery log hides when it shows the request payload, matched at any depth, ignoring case and punctuation such as _ or -. Fields with secret-looking names, such as tokens and passwords, are always hidden. The stored log and redeliveries keep the original values. At most 50 names, each 1 to 128 characters, with no whitespace, dots or wildcards.',
            examples: [['email', 'phone_number']],
          })
          .exactOptional(),
      }),
    )
    .output(PatchWorkspaceWebhookResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicVideoToMusic: t.procedure
    .input(
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechToText: t.procedure
    .input(
      z.object({
        token: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients.',
          })
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. This will mean log and transcript storage features are unavailable for this request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([SpeechToTextChunkResponseModelSchema, MultichannelSpeechToTextResponseModelSchema]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechToTextTranscriptsTranscriptionId: t.procedure
    .input(
      z.object({
        transcription_id: z
          .string()
          .meta({ description: 'The unique ID of the transcript to retrieve' }),
      }),
    )
    .output(
      z.xor([SpeechToTextChunkResponseModelSchema, MultichannelSpeechToTextResponseModelSchema]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpeechToTextTranscriptsTranscriptionId: t.procedure
    .input(
      z.object({
        transcription_id: z
          .string()
          .meta({ description: 'The unique ID of the transcript to delete' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SingleUseTokenTokenType: t.procedure
    .input(
      z.object({
        token_type: SingleUseTokenTypeSchema,
        max_session_duration_seconds: z
          .union([z.int().gt(0), z.null()])
          .meta({
            description:
              'Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens.',
          })
          .exactOptional(),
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
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        include_conversation_id: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The ID of the branch to use' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The ID of the version to use' })
          .exactOptional(),
        environment: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          })
          .exactOptional(),
        debug_events_request: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          })
          .exactOptional(),
      }),
    )
    .output(ConversationSignedUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationGetSignedUrl: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        include_conversation_id: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to include a conversation_id with the response. If included, the conversation_signature cannot be used again.',
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The ID of the branch to use' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The ID of the version to use' })
          .exactOptional(),
        environment: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          })
          .exactOptional(),
        debug_events_request: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          })
          .exactOptional(),
      }),
    )
    .output(ConversationSignedUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationToken: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        participant_name: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Optional custom participant name. If not provided, user ID will be used',
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The ID of the branch to use' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'The ID of the version to use' })
          .exactOptional(),
        environment: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to 'production'.",
          })
          .exactOptional(),
        debug_events_request: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to enable debug events. Only available for users with editor access to the agent.',
          })
          .exactOptional(),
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
      z.object({
        enable_versioning: z
          .boolean()
          .default(true)
          .meta({
            description: 'Deprecated: all agents are versioned. This parameter is ignored.',
            deprecated: true,
          })
          .exactOptional(),
        conversation_config: ConversationalConfigAPIModelInputSchema.meta({
          description: 'Conversation configuration for an agent',
        }),
        platform_settings: z
          .union([AgentPlatformSettingsRequestModelSchema, z.null()])
          .meta({
            description:
              "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
          })
          .exactOptional(),
        workflow: AgentWorkflowRequestModelSchema.meta({
          description:
            'Workflow for the agent. This is used to define the flow of the conversation and how the agent interacts with tools.',
        }).exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'A name to make the agent easier to find', examples: ['My agent'] })
          .exactOptional(),
        tags: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'Tags to help classify and filter the agent',
            examples: [['Customer Support', 'Technical Help', 'Eleven']],
          })
          .exactOptional(),
      }),
    )
    .output(CreateAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsSummaries: t.procedure
    .input(
      z.object({
        agent_ids: z
          .array(z.string())
          .meta({
            description: 'List of agent IDs to fetch summaries for',
            examples: ['J3Pbu5gP6NNKBscdCdwB', 'K4Qcu6hQ7OOLCtdeDeXC'],
          }),
      }),
    )
    .output(
      z.record(
        z.string(),
        z.xor([
          z.intersection(
            AgentSummaryBatchSuccessfulResponseModelSchema,
            z.object({ status: z.literal('success') }),
          ),
          z.intersection(
            BatchFailureResponseModelSchema,
            z.object({ status: z.literal('failure') }),
          ),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        version_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The ID of the agent version to use',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
        include_procedure_generated_workflow_elements: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          })
          .exactOptional(),
      }),
    )
    .output(GetAgentResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the agent is deleted even if other agents use it as a subagent, and it is removed from those agents and their branches.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        enable_versioning_if_not_enabled: z
          .boolean()
          .default(true)
          .meta({
            description: 'Deprecated: all agents are versioned. This parameter is ignored.',
            deprecated: true,
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
        include_procedure_generated_workflow_elements: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          })
          .exactOptional(),
        conversation_config: z
          .union([z.any(), z.null()])
          .meta({ description: 'Conversation configuration for an agent' })
          .exactOptional(),
        platform_settings: z
          .union([z.any(), z.null()])
          .meta({
            description:
              "Platform settings for the agent are all settings that aren't related to the conversation orchestration and content.",
          })
          .exactOptional(),
        workflow: AgentWorkflowRequestModelSchema.meta({
          description:
            'Workflow for the agent. This is used to define the flow of the conversation and how the agent interacts with tools.',
        }).exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'A name to make the agent easier to find', examples: ['My agent'] })
          .exactOptional(),
        tags: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'Tags to help classify and filter the agent',
            examples: [['Customer Support', 'Technical Help', 'Eleven']],
          })
          .exactOptional(),
        version_description: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Description for this version when publishing changes (only applicable for versioned agents)',
          })
          .exactOptional(),
        procedures: z
          .union([z.record(z.string(), ProcedureVersionRefSchema), z.null()])
          .meta({
            description:
              "Procedure versions to publish, keyed by procedure_id. When provided, this map replaces the procedures from the current draft or branch tip. When omitted or null, unpublished procedure edits are used if present; otherwise, the branch tip's procedures are retained. Pass an empty object to remove all procedures.",
          })
          .exactOptional(),
      }),
    )
    .output(GetAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdSubagentDependents: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetAgentSubagentDependentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdWidget: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        conversation_signature: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint',
          })
          .exactOptional(),
      }),
    )
    .output(GetAgentEmbedResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdLink: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    )
    .output(GetAgentLinkResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdAvatar: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    )
    .output(PostAgentAvatarResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdHoldAudio: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    )
    .output(PostAgentHoldAudioResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdHoldAudio: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    )
    .output(DeleteAgentHoldAudioResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgents: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many Agents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search by agents name.' })
          .exactOptional(),
        archived: z
          .union([z.boolean(), z.null()])
          .default(false)
          .meta({ description: 'Filter agents by archived status', examples: [false] })
          .exactOptional(),
        show_only_owned_agents: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the endpoint will omit any agents that were shared with you by someone else and include only the ones you own. Deprecated: use created_by_user_id instead.',
            deprecated: true,
          })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter agents by creator user ID. When set, only agents created by this user are returned. Takes precedence over show_only_owned_agents. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
        tags: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'Filter agents by tag. Repeat the parameter to match any of several tags.',
            examples: [['Customer Support']],
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        sort_by: z
          .union([AgentSortBySchema, z.null()])
          .meta({ description: 'The field to sort the results by' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetAgentsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentAgentIdKnowledgeBaseSize: t.procedure
    .input(z.object({ agent_id: z.string() }))
    .output(GetAgentKnowledgebaseSizeResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentAgentIdLlmUsageCalculate: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        prompt_length: z
          .union([z.int(), z.null()])
          .meta({ description: 'Length of the prompt in characters.' })
          .exactOptional(),
        number_of_pages: z
          .union([z.int(), z.null()])
          .meta({
            description: "Pages of content in pdf documents OR urls in agent's Knowledge Base.",
          })
          .exactOptional(),
        rag_enabled: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Whether RAG is enabled.' })
          .exactOptional(),
        service_tier: z
          .union([LLMServiceTierSchema, z.null()])
          .meta({
            description:
              'Service tier to price against. Only affects models that offer the tier; others fall back to their standard price.',
          })
          .exactOptional(),
      }),
    )
    .output(LLMUsageCalculatorResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDuplicate: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'A name to make the agent easier to find', examples: ['My agent'] })
          .exactOptional(),
      }),
    )
    .output(CreateAgentResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdSimulateConversation: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        simulation_specification: ConversationSimulationSpecificationSchema.meta({
          description: 'A specification detailing how the conversation should be simulated',
        }),
        extra_evaluation_criteria: z
          .union([z.array(PromptEvaluationCriteriaSchema), z.null()])
          .meta({ description: 'A list of evaluation criteria to test' })
          .exactOptional(),
        new_turns_limit: z
          .int()
          .max(100)
          .default(100)
          .meta({
            description: 'Maximum number of new turns to generate in the conversation simulation',
          })
          .exactOptional(),
      }),
    )
    .output(AgentSimulatedChatTestResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdSimulateConversationStream: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        simulation_specification: ConversationSimulationSpecificationSchema.meta({
          description: 'A specification detailing how the conversation should be simulated',
        }),
        extra_evaluation_criteria: z
          .union([z.array(PromptEvaluationCriteriaSchema), z.null()])
          .meta({ description: 'A list of evaluation criteria to test' })
          .exactOptional(),
        new_turns_limit: z
          .int()
          .max(100)
          .default(100)
          .meta({
            description: 'Maximum number of new turns to generate in the conversation simulation',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingCreate: t.procedure
    .input(
      z
        .union([
          CreateResponseUnitTestRequestSchema,
          CreateToolCallUnitTestRequestSchema,
          CreateSimulationTestRequestSchema,
        ])
        .meta({ description: 'Create Chat Response Test Request Information' }),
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
      z.object({
        folder_id: z
          .string()
          .meta({ description: 'The folder ID.', examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
      }),
    )
    .output(GetAgentTestFolderResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      z.object({
        folder_id: z
          .string()
          .meta({ description: 'The folder ID.', examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
        force: z
          .boolean()
          .default(false)
          .meta({ description: 'Force delete. Required for deleting non-empty folders.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentTestingFoldersFolderId: t.procedure
    .input(
      z.object({
        folder_id: z
          .string()
          .meta({ description: 'The folder ID.', examples: ['tfld_7301khxdkycse5f88fzjdtrterzm'] }),
        name: z.string().meta({ description: 'The new name for the folder' }),
      }),
    )
    .output(GetAgentTestFolderResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentTestingBulkMove: t.procedure
    .input(BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostSchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentTestingTestId: t.procedure
    .input(
      z.object({
        test_id: z
          .string()
          .meta({
            description: 'The id of a chat response test. This is returned on test creation.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          GetResponseUnitTestResponseModelSchema,
          z.object({ type: z.literal('llm') }),
        ),
        z.intersection(
          GetToolCallUnitTestResponseModelSchema,
          z.object({ type: z.literal('tool') }),
        ),
        z.intersection(
          GetSimulationTestResponseModelSchema,
          z.object({ type: z.literal('simulation') }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiAgentTestingTestId: t.procedure
    .input(
      z.object({
        test_id: z
          .string()
          .meta({
            description: 'The id of a chat response test. This is returned on test creation.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
        body: z
          .union([
            UpdateResponseUnitTestRequestSchema,
            UpdateToolCallUnitTestRequestSchema,
            UpdateSimulationTestRequestSchema,
          ])
          .meta({ description: 'Agent test to update' }),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          GetResponseUnitTestResponseModelSchema,
          z.object({ type: z.literal('llm') }),
        ),
        z.intersection(
          GetToolCallUnitTestResponseModelSchema,
          z.object({ type: z.literal('tool') }),
        ),
        z.intersection(
          GetSimulationTestResponseModelSchema,
          z.object({ type: z.literal('simulation') }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentTestingTestId: t.procedure
    .input(
      z.object({
        test_id: z
          .string()
          .meta({
            description: 'The id of a chat response test. This is returned on test creation.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    )
    .output(z.any())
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
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description: 'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search query to filter tests and folders by name.' })
          .exactOptional(),
        parent_folder_id: z
          .union([z.string(), z.null()])
          .meta({
            description: "Filter by parent folder ID. Use 'root' to get items in the root folder.",
          })
          .exactOptional(),
        types: z
          .union([z.array(TestTypeSchema), z.null()])
          .meta({
            description:
              'If present, the endpoint will return only tests/folders of the given types.',
          })
          .exactOptional(),
        include_folders: z
          .union([z.boolean(), z.null()])
          .meta({
            description: 'Deprecated. Use the `types` query param and include `folder` instead.',
            deprecated: true,
          })
          .exactOptional(),
        sort_mode: z
          .enum(['default', 'folders_first'])
          .default('default')
          .meta({
            description:
              "Sort mode for listing tests. Use 'folders_first' to place folders before tests.",
          })
          .exactOptional(),
        sharing_mode: TestSharingModeSchema.default('all')
          .meta({
            description:
              'Filter test visibility. Use `shared_with_me` to return only tests/folders shared with the current user that they did not create.',
          })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter tests and folders by creator user ID. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
      }),
    )
    .output(GetTestsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTestInvocations: t.procedure
    .input(
      z.object({
        agent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by agent ID' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by branch ID' })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by test run creator user ID' })
          .exactOptional(),
        test_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter to invocations that include a run of this test id' })
          .exactOptional(),
        start_time: z
          .union([z.int(), z.null()])
          .meta({ description: 'Inclusive lower bound on created_at, in unix seconds' })
          .exactOptional(),
        end_time: z
          .union([z.int(), z.null()])
          .meta({ description: 'Inclusive upper bound on created_at, in unix seconds' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by the agent version the tests ran against' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description: 'How many Tests to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search query to filter tests and folders by name.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetTestInvocationsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdRunTests: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        name: z
          .union([z.string().min(1).max(256), z.null()])
          .meta({ description: 'Optional name for the test invocation.' })
          .exactOptional(),
        tests: z
          .array(SingleTestRunRequestModelSchema)
          .min(1)
          .max(5000)
          .meta({ description: 'List of tests to run on the agent' }),
        agent_config_override: z
          .union([AdhocAgentConfigOverrideForTestRequestModelSchema, z.null()])
          .meta({
            description:
              "Configuration overrides to use for testing. If not provided, the agent's default configuration will be used.",
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch.",
          })
          .exactOptional(),
        repeat_count: z
          .int()
          .min(1)
          .max(50)
          .default(1)
          .meta({
            description:
              'Number of times to run each test. When greater than 1, results are grouped and summarized.',
          })
          .exactOptional(),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTestInvocationsTestInvocationId: t.procedure
    .input(
      z.object({
        test_invocation_id: z
          .string()
          .meta({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTestInvocationsTestInvocationId: t.procedure
    .input(
      z.object({
        test_invocation_id: z
          .string()
          .meta({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
        name: z
          .union([z.string().min(1).max(256), z.null()])
          .meta({
            description:
              'New name for the test invocation. Set to null to restore the generated title.',
          }),
      }),
    )
    .output(GetTestSuiteInvocationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTestInvocationsTestInvocationIdCancel: t.procedure
    .input(
      z.object({
        test_invocation_id: z
          .string()
          .meta({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTestInvocationsTestInvocationIdResubmit: t.procedure
    .input(
      z.object({
        test_invocation_id: z
          .string()
          .meta({
            description: 'The id of a test invocation. This is returned when tests are run.',
          }),
        test_run_ids: z
          .array(z.string())
          .min(1)
          .max(5000)
          .meta({ description: 'List of test run IDs to resubmit' }),
        agent_config_override: z
          .union([AdhocAgentConfigOverrideForTestRequestModelSchema, z.null()])
          .meta({
            description:
              "Configuration overrides to use for testing. If not provided, the agent's default configuration will be used.",
          })
          .exactOptional(),
        agent_id: z.string().meta({ description: 'Agent ID to resubmit tests for' }),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "ID of the branch to run the tests on. If not provided, the tests will be run on the agent's main branch.",
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversations: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          })
          .exactOptional(),
        visited_agent_ids: z
          .union([z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'Filter conversations where any of these agents participated. Can not exceed 50 values.',
          })
          .exactOptional(),
        visited_agent_branch_ids: z
          .union([z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
          })
          .exactOptional(),
        triggered_procedure_ids: z
          .union([z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
          })
          .exactOptional(),
        call_successful: z
          .union([EvaluationResultFilterSchema, z.null()])
          .meta({ description: 'The result of the success evaluation', examples: ['success'] })
          .exactOptional(),
        call_start_before_unix: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
          })
          .exactOptional(),
        call_start_after_unix: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
          })
          .exactOptional(),
        call_duration_min_secs: z
          .union([z.int(), z.null()])
          .meta({ description: 'Minimum call duration in seconds.' })
          .exactOptional(),
        call_duration_max_secs: z
          .union([z.int(), z.null()])
          .meta({ description: 'Maximum call duration in seconds.' })
          .exactOptional(),
        rating_max: z
          .union([z.int().min(1).max(5), z.null()])
          .meta({ description: 'Maximum overall rating (1-5).' })
          .exactOptional(),
        rating_min: z
          .union([z.int().min(1).max(5), z.null()])
          .meta({ description: 'Minimum overall rating (1-5).' })
          .exactOptional(),
        has_feedback_comment: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Filter conversations with user feedback comments.' })
          .exactOptional(),
        user_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations by the user ID who initiated them.' })
          .exactOptional(),
        evaluation_params: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
          })
          .exactOptional(),
        data_collection_params: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
          })
          .exactOptional(),
        dynamic_variable_params: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
          })
          .exactOptional(),
        data_collection_filter: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'A single data collection filter, for callers that can only send one scalar value per query param. Same format as data_collection_params (id:op:value); combined with it when both are given.',
          })
          .exactOptional(),
        dynamic_variable_filter: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'A single dynamic variable filter, for callers that can only send one scalar value per query param. Same format as dynamic_variable_params (name:op:value); combined with it when both are given.',
          })
          .exactOptional(),
        data_collection_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Data collection field IDs to include in each conversation summary. Repeat param. When omitted, data_collection_results is not returned.',
          })
          .exactOptional(),
        evaluation_criteria_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Evaluation criteria IDs to include in each conversation summary. Repeat param. When omitted, evaluation_criteria_results is not returned.',
          })
          .exactOptional(),
        tool_names: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by tool names used during the call.' })
          .exactOptional(),
        tool_names_successful: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by tool names that had successful calls.' })
          .exactOptional(),
        tool_names_errored: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by tool names that had errored calls.' })
          .exactOptional(),
        tool_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
          })
          .exactOptional(),
        tool_ids_successful: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by IDs of tools that had successful calls.' })
          .exactOptional(),
        tool_ids_errored: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by IDs of tools that had errored calls.' })
          .exactOptional(),
        include_invalid_tool_calls: z
          .boolean()
          .default(false)
          .meta({ description: 'Also match tool calls that never ran.' })
          .exactOptional(),
        main_languages: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by detected main language (language code).' })
          .exactOptional(),
        phone_number_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by agent phone number IDs.' })
          .exactOptional(),
        whatsapp_phone_number_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by agent WhatsApp number IDs.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many conversations to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        summary_mode: z
          .enum(['exclude', 'include'])
          .default('exclude')
          .meta({ description: 'Whether to include transcript summaries in the response.' })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Full-text or fuzzy search over transcript messages',
            deprecated: true,
          })
          .exactOptional(),
        conversation_initiation_source: z
          .union([ConversationInitiationSourceSchema, z.null()])
          .exactOptional(),
        text_only: z.union([z.boolean(), z.null()]).exactOptional(),
        conversation_product_type: z
          .union([ConversationProductSchema, z.null()])
          .meta({ description: 'Restrict results to a single conversation product surface.' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations by branch ID.' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations by version ID.' })
          .exactOptional(),
        parent_conversation_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Filter conversations by parent conversation ID for subagent conversations.',
          })
          .exactOptional(),
        topic_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'Filter conversations by topic IDs assigned during topic discovery.',
          })
          .exactOptional(),
        exclude_statuses: z
          .union([
            z.array(z.enum(['initiated', 'in-progress', 'processing', 'done', 'failed'])),
            z.null(),
          ])
          .meta({
            description:
              'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
          })
          .exactOptional(),
        tag_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Filter conversations by conversation tag IDs assigned via the conversation-tags endpoints.',
          })
          .exactOptional(),
        workflow_node_entered_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations to only those that entered the given node.' })
          .exactOptional(),
        termination_reasons: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
          })
          .exactOptional(),
        guardrail_types: z
          .union([z.array(GuardrailTypeSchema), z.null()])
          .meta({
            description:
              'Filter to conversations where a guardrail of any of these types triggered (metadata.triggered_guardrails.guardrail_type). Repeat param to match any of several.',
          })
          .exactOptional(),
        custom_guardrail_names: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Filter to conversations where a custom guardrail with any of these names triggered (metadata.triggered_guardrails.guardrail_name). Only custom guardrails carry a name. Repeat param to match any of several.',
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({
            description:
              'The direction to sort conversations by call start time. Defaults to descending (newest first).',
          })
          .exactOptional(),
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
      z.object({
        agent_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations by branch ID.' })
          .exactOptional(),
        call_start_before_unix: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
          })
          .exactOptional(),
        call_start_after_unix: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search/filter by user ID (exact match).' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({ description: 'How many users to return at maximum. Defaults to 30.' })
          .exactOptional(),
        sort_by: UsersSortBySchema.default('last_contact_unix_secs')
          .meta({
            description: 'The field to sort the results by. Defaults to last_contact_unix_secs.',
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetConversationUsersPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsResolve: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        reference: z
          .string()
          .meta({
            description: 'A Slack message URL or a Zendesk ticket URL.',
            examples: [
              'https://your-domain.zendesk.com/agent/tickets/12345',
              'https://your-team.slack.com/archives/C0123ABCD/p1700000000123456',
            ],
          }),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationId: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        format: z
          .enum(['json', 'opentelemetry'])
          .default('json')
          .meta({
            description:
              "Response format. Defaults to 'json'. Set to 'opentelemetry' for an OTLP-compatible trace payload using the same structure as the post-call webhook.",
          })
          .exactOptional(),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationId: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdSummary: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        max_messages: z
          .int()
          .min(1)
          .max(200)
          .default(40)
          .meta({
            description:
              'Maximum number of chat message turns to include inline. When the conversation has more than this, the messages are omitted and messages_omitted is set.',
          })
          .exactOptional(),
      }),
    )
    .output(GetConversationSummaryResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdSipMessages: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        page_size: z.int().min(1).max(20).default(20).exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetSIPLogMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdAudio: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdFilesFileId: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        file_id: z.string().meta({ description: 'The file ID returned when it was uploaded.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationIdFilesFileId: t.procedure
    .input(z.object({ file_id: z.string(), conversation_id: z.string() }))
    .output(ConvAIFileUploadResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdFeedback: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: "The id of the conversation you're taking the action on.",
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        feedback: z
          .union([UserFeedbackScoreSchema, z.null()])
          .meta({
            description:
              "Either 'like' or 'dislike' to indicate the feedback for the conversation.",
            examples: ['like'],
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsMessagesTextSearch: t.procedure
    .input(
      z.object({
        text_query: z
          .string()
          .meta({ description: 'The search query text for full-text and fuzzy matching' }),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          })
          .exactOptional(),
        visited_agent_ids: z
          .union([z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'Filter conversations where any of these agents participated. Can not exceed 50 values.',
          })
          .exactOptional(),
        visited_agent_branch_ids: z
          .union([z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'Filter conversations where any of these agent branches participated. Can not exceed 50 values.',
          })
          .exactOptional(),
        triggered_procedure_ids: z
          .union([z.array(z.string()).max(50), z.null()])
          .meta({
            description:
              'Filter conversations where any of these procedures were triggered. Can not exceed 50 values.',
          })
          .exactOptional(),
        call_successful: z
          .union([EvaluationResultFilterSchema, z.null()])
          .meta({ description: 'The result of the success evaluation', examples: ['success'] })
          .exactOptional(),
        call_start_before_unix: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Unix timestamp (in seconds) to filter conversations up to this start date.',
          })
          .exactOptional(),
        call_start_after_unix: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Unix timestamp (in seconds) to filter conversations after to this start date.',
          })
          .exactOptional(),
        call_duration_min_secs: z
          .union([z.int(), z.null()])
          .meta({ description: 'Minimum call duration in seconds.' })
          .exactOptional(),
        call_duration_max_secs: z
          .union([z.int(), z.null()])
          .meta({ description: 'Maximum call duration in seconds.' })
          .exactOptional(),
        rating_max: z
          .union([z.int().min(1).max(5), z.null()])
          .meta({ description: 'Maximum overall rating (1-5).' })
          .exactOptional(),
        rating_min: z
          .union([z.int().min(1).max(5), z.null()])
          .meta({ description: 'Minimum overall rating (1-5).' })
          .exactOptional(),
        has_feedback_comment: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Filter conversations with user feedback comments.' })
          .exactOptional(),
        user_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations by the user ID who initiated them.' })
          .exactOptional(),
        evaluation_params: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Evaluation filters. Repeat param. Format: criteria_id:result where result is one of success|failure|unknown. Example: eval=value_framing:success',
          })
          .exactOptional(),
        data_collection_params: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Data collection filters. Repeat param. Format: id:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the field was not collected (id:eq:), and neq with an empty value matches where it was (id:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value.',
          })
          .exactOptional(),
        dynamic_variable_params: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "Dynamic variable filters. Repeat param. Format: name:op:value where op is one of eq|neq|gt|gte|lt|lte|in. For in, pipe-delimit values. An empty value matches conversations where the variable was not set (name:eq:), and neq with an empty value matches where it was (name:neq:). eq is exact equality. gt|gte|lt|lte require a numeric value. Names containing ':' cannot be expressed.",
          })
          .exactOptional(),
        tool_names: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by tool names used during the call.' })
          .exactOptional(),
        tool_names_successful: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by tool names that had successful calls.' })
          .exactOptional(),
        tool_names_errored: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by tool names that had errored calls.' })
          .exactOptional(),
        tool_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              "Filter conversations by IDs of tools used during the call. Use '__system_<tool_name>' for system tools. Unlike tool_names, distinguishes between tools that share a name.",
          })
          .exactOptional(),
        tool_ids_successful: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by IDs of tools that had successful calls.' })
          .exactOptional(),
        tool_ids_errored: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by IDs of tools that had errored calls.' })
          .exactOptional(),
        include_invalid_tool_calls: z
          .boolean()
          .default(false)
          .meta({ description: 'Also match tool calls that never ran.' })
          .exactOptional(),
        main_languages: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by detected main language (language code).' })
          .exactOptional(),
        phone_number_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by agent phone number IDs.' })
          .exactOptional(),
        whatsapp_phone_number_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Filter conversations by agent WhatsApp number IDs.' })
          .exactOptional(),
        exclude_statuses: z
          .union([
            z.array(z.enum(['initiated', 'in-progress', 'processing', 'done', 'failed'])),
            z.null(),
          ])
          .meta({
            description:
              'Exclude conversations with the given statuses. Useful for hiding in-progress / processing conversations from list views.',
          })
          .exactOptional(),
        termination_reasons: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Filter conversations by their stored termination_reason (metadata.termination_reason). Repeat param to match any of several.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(50)
          .default(20)
          .meta({ description: 'Number of results per page. Max 50.' })
          .exactOptional(),
        summary_mode: z
          .enum(['exclude', 'include'])
          .default('exclude')
          .meta({ description: 'Whether to include transcript summaries in the response.' })
          .exactOptional(),
        conversation_initiation_source: z
          .union([ConversationInitiationSourceSchema, z.null()])
          .exactOptional(),
        text_only: z.union([z.boolean(), z.null()]).exactOptional(),
        conversation_product_type: z
          .union([ConversationProductSchema, z.null()])
          .meta({ description: 'Restrict results to a single conversation product surface.' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations by branch ID.' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations by version ID.' })
          .exactOptional(),
        topic_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'Filter conversations by topic IDs assigned during topic discovery.',
          })
          .exactOptional(),
        sort_by: MessageSearchSortBySchema.default('search_score')
          .meta({
            description:
              "Sort order for search results. 'search_score' sorts by search score, 'created_at' sorts by conversation start time.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(MessagesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsMessagesSmartSearch: t.procedure
    .input(
      z.object({
        text_query: z
          .string()
          .meta({ description: 'The search query text for semantic similarity matching' }),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Agent id (agent_…) or speech engine external id (seng_), resolved to the same underlying resource.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz', 'seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter conversations by branch ID.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(50)
          .default(20)
          .meta({ description: 'Number of results per page. Max 50.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(MessagesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdTags: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        tag_ids: z
          .array(z.string())
          .min(1)
          .max(50)
          .meta({
            description:
              'Tag IDs to add to the conversation. Re-assigning an existing tag is a no-op.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiConversationsConversationIdTagsTagId: t.procedure
    .input(z.object({ conversation_id: z.string(), tag_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTags: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'How many conversation tags to return. Can not exceed 100.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetConversationTagsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTags: t.procedure
    .input(
      CreateConversationTagRequestModelSchema.meta({ description: 'Conversation tag to create.' }),
    )
    .output(ConversationTagResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTagsTagId: t.procedure
    .input(z.object({ tag_id: z.string() }))
    .output(ConversationTagResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiTagsTagId: t.procedure.input(z.object({ tag_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1ConvaiTagsTagId: t.procedure
    .input(
      z.object({
        tag_id: z.string(),
        title: z
          .union([z.string().min(1).max(120), z.null()])
          .meta({ description: 'If provided, replaces the tag title. Omit to leave unchanged.' })
          .exactOptional(),
        description: z
          .union([z.string().max(1000), z.null()])
          .meta({
            description: 'If provided, replaces the tag description. Omit to leave unchanged.',
          })
          .exactOptional(),
      }),
    )
    .output(ConversationTagResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTriageTickets: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'How many agent issues to return. Can not exceed 100.' })
          .exactOptional(),
        conversation_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter agent issues by conversation id.' })
          .exactOptional(),
        status: z
          .union([AgentConversationTicketStatusSchema, z.null()])
          .meta({ description: 'Filter agent issues by status.' })
          .exactOptional(),
        sources: z
          .union([z.array(AgentConversationTicketSourceSchema), z.null()])
          .meta({
            description:
              'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
          })
          .exactOptional(),
        priorities: z
          .union([z.array(AgentConversationTicketPrioritySchema), z.null()])
          .meta({
            description:
              'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
          })
          .exactOptional(),
        sort_by: AgentConversationTicketSortBySchema.default('created_at')
          .meta({
            description:
              'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
          })
          .exactOptional(),
        owner_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
          })
          .exactOptional(),
        assignee_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
          })
          .exactOptional(),
        label: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter agent issues by an exact label.' })
          .exactOptional(),
        merged_into_ticket_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter agent issues merged into this issue.' })
          .exactOptional(),
        search: z
          .union([z.string().max(200), z.null()])
          .meta({
            description:
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetAgentConversationTicketsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdTriageTickets: t.procedure
    .input(
      z.object({
        agent_id: z.string(),
        title: z
          .union([z.string().min(1).max(120), z.null()])
          .meta({
            description:
              'One-line headline shown in the issues list. Defaults to one derived from qa_comment.',
          })
          .exactOptional(),
        qa_comment: z
          .string()
          .min(1)
          .max(10000)
          .meta({
            description: 'What the agent issue is about, e.g. a follow-up task for the agent.',
          }),
        priority: z
          .union([AgentConversationTicketPrioritySchema, z.null()])
          .meta({ description: 'How urgently the agent issue needs attention.' })
          .exactOptional(),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTriageTickets: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'How many agent issues to return. Can not exceed 100.' })
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Only issues for this agent.' })
          .exactOptional(),
        status: z
          .union([AgentConversationTicketStatusSchema, z.null()])
          .meta({ description: 'Filter agent issues by status.' })
          .exactOptional(),
        sources: z
          .union([z.array(AgentConversationTicketSourceSchema), z.null()])
          .meta({
            description:
              'Filter agent issues by how they were raised (qa, agent, manual). Repeat the parameter to filter by multiple sources.',
          })
          .exactOptional(),
        priorities: z
          .union([z.array(AgentConversationTicketPrioritySchema), z.null()])
          .meta({
            description:
              'Filter agent issues by priority. Repeat the parameter to filter by multiple priorities.',
          })
          .exactOptional(),
        sort_by: AgentConversationTicketSortBySchema.default('created_at')
          .meta({
            description:
              'Order by most recently created, by priority (most urgent first, then most recently created), by most recently reported (the newest report merged into the agent issue, else its creation), or by report count (most reports merged into the agent issue first, then most recently created).',
          })
          .exactOptional(),
        owner_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description: "Filter agent issues by creator. Use 'agent' for agent-raised issues.",
          })
          .exactOptional(),
        assignee_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter agent issues by assignee. Use 'unassigned' for issues with no assignee.",
          })
          .exactOptional(),
        label: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter agent issues by an exact label.' })
          .exactOptional(),
        merged_into_ticket_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter agent issues merged into this issue.' })
          .exactOptional(),
        search: z
          .union([z.string().max(200), z.null()])
          .meta({
            description:
              "Case-insensitive free-text search across the agent issue's title, description, comments, and turn comments.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetAgentConversationTicketsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTickets: t.procedure
    .input(
      CreateAgentConversationTicketRequestModelSchema.meta({
        description: 'Agent issue to create.',
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTriageTicketsAssignableUsers: t.procedure
    .input(z.object({ agent_id: z.string() }))
    .output(z.array(AssignableUserResponseModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(z.object({ agentqa_ticket_id: z.string() }))
    .output(AgentConversationTicketResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(z.object({ agentqa_ticket_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiTriageTicketsAgentqaTicketId: t.procedure
    .input(
      z.object({
        agentqa_ticket_id: z.string(),
        title: z
          .union([z.string().min(1).max(120), z.null()])
          .meta({
            description: "If provided, updates the agent issue's title. Omit to leave unchanged.",
          })
          .exactOptional(),
        qa_comment: z
          .union([z.string().min(1).max(10000), z.null()])
          .meta({
            description:
              "If provided, updates the agent issue's description. Omit to leave unchanged.",
          })
          .exactOptional(),
        status: z
          .union([AgentConversationTicketStatusSchema, z.null()])
          .meta({
            description: "If provided, updates the agent issue's status. Omit to leave unchanged.",
          })
          .exactOptional(),
        assignee_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'If provided, updates who is responsible for resolving this agent issue. Must be a workspace member with at least viewer access to the agent. Pass null to unassign. Omit to leave unchanged.',
          })
          .exactOptional(),
        priority: z
          .union([AgentConversationTicketPrioritySchema, z.null()])
          .meta({
            description:
              'If provided, updates how urgently the agent issue needs attention. Pass null to clear it. Omit to leave unchanged.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdComments: t.procedure
    .input(
      z.object({
        agentqa_ticket_id: z.string(),
        comment: z
          .string()
          .min(1)
          .max(10000)
          .meta({ description: 'A comment discussing how to resolve the agent issue.' }),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdMerge: t.procedure
    .input(
      z.object({
        agentqa_ticket_id: z.string(),
        source_ticket_ids: z
          .array(z.string())
          .min(1)
          .max(50)
          .meta({
            description:
              "Open issues of the same agent to fold into this one. They are kept with status 'merged', pointing at this issue.",
          }),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTriageTicketsAgentqaTicketIdTurnComments: t.procedure
    .input(
      z.object({
        agentqa_ticket_id: z.string(),
        turn_index: z
          .int()
          .min(0)
          .meta({ description: 'Zero-based index of the transcript turn this comment refers to.' }),
        comment: z
          .string()
          .min(1)
          .max(10000)
          .meta({ description: 'What went wrong at this turn.' }),
      }),
    )
    .output(AgentConversationTicketResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbers: t.procedure
    .input(
      z.object({
        provider: z
          .union([TelephonyProviderSchema, z.null()])
          .meta({ description: 'Filter by telephony provider' })
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by assigned agent ID' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by assigned branch ID' })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.xor([
          z.intersection(
            GetPhoneNumberTwilioResponseModelSchema,
            z.object({ provider: z.literal('twilio') }),
          ),
          z.intersection(
            GetPhoneNumberExotelResponseModelSchema,
            z.object({ provider: z.literal('exotel') }),
          ),
          z.intersection(
            GetPhoneNumberSIPTrunkResponseModelSchema,
            z.object({ provider: z.literal('sip_trunk') }),
          ),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiPhoneNumbers: t.procedure
    .input(
      z
        .union([
          CreateTwilioPhoneNumberRequestSchema,
          CreateExotelPhoneNumberRequestSchema,
          CreateSIPTrunkPhoneNumberRequestV2Schema,
        ])
        .meta({ description: 'Create Phone Request Information' }),
    )
    .output(CreatePhoneNumberResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      z.object({
        phone_number_id: z
          .string()
          .meta({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          GetPhoneNumberTwilioResponseModelSchema,
          z.object({ provider: z.literal('twilio') }),
        ),
        z.intersection(
          GetPhoneNumberExotelResponseModelSchema,
          z.object({ provider: z.literal('exotel') }),
        ),
        z.intersection(
          GetPhoneNumberSIPTrunkResponseModelSchema,
          z.object({ provider: z.literal('sip_trunk') }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      z.object({
        phone_number_id: z
          .string()
          .meta({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiPhoneNumbersPhoneNumberId: t.procedure
    .input(
      z.object({
        phone_number_id: z
          .string()
          .meta({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
        agent_id: z.union([z.string(), z.null()]).exactOptional(),
        label: z.union([z.string(), z.null()]).exactOptional(),
        inbound_trunk_config: z
          .union([InboundSIPTrunkConfigRequestModelSchema, z.null()])
          .exactOptional(),
        outbound_trunk_config: z
          .union([OutboundSIPTrunkConfigRequestModelSchema, z.null()])
          .exactOptional(),
        livekit_stack: z.union([LivekitStackTypeSchema, z.null()]).exactOptional(),
        store_sip_messages: z.union([z.boolean(), z.null()]).exactOptional(),
        environment: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Environment to use for resolving environment variables on calls to this number.',
          })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Agent branch to use for calls to this number.' })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          GetPhoneNumberTwilioResponseModelSchema,
          z.object({ provider: z.literal('twilio') }),
        ),
        z.intersection(
          GetPhoneNumberExotelResponseModelSchema,
          z.object({ provider: z.literal('exotel') }),
        ),
        z.intersection(
          GetPhoneNumberSIPTrunkResponseModelSchema,
          z.object({ provider: z.literal('sip_trunk') }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiV2PhoneNumbers: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(1000)
          .default(100)
          .meta({ description: 'Number of phone numbers per page' })
          .exactOptional(),
        search: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'Filter by phone number ID, label, or phone number. A phone number ID must match exactly; label and phone number matching is a case-insensitive substring.',
          })
          .exactOptional(),
        label: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'Filter by label. Matching is a case-insensitive substring.' })
          .exactOptional(),
        phone_number: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'Filter by phone number' })
          .exactOptional(),
        provider: z
          .union([TelephonyProviderSchema, z.null()])
          .meta({ description: 'Filter by telephony provider' })
          .exactOptional(),
        supports_outbound: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Filter by whether the phone number can place outbound calls' })
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by assigned agent ID' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by assigned branch ID' })
          .exactOptional(),
        sort_by: z
          .union([PhoneNumberSortBySchema, z.null()])
          .meta({ description: 'The field to sort the results by' })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('asc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetPhoneNumbersPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiPhoneNumbersPhoneNumberIdSipMessages: t.procedure
    .input(
      z.object({
        phone_number_id: z
          .string()
          .meta({
            description: 'The phone number ID. This is returned when a phone number is imported.',
            examples: ['TeaqRRdTcIfIu2i7BYfT'],
          }),
        page_size: z.int().min(1).max(20).default(20).exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
    .input(z.object({ conversation_id: z.string() }))
    .output(ConvAIFileUploadResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalyticsLiveCount: t.procedure
    .input(
      z.object({
        agent_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The id of an agent to restrict the analytics to.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          })
          .exactOptional(),
        agent_ids: z
          .union([z.array(z.string()).max(25), z.null()])
          .meta({
            description:
              'Restrict analytics to the union of the given agents. Takes precedence over `agent_id` when both are supplied.',
            examples: [['21m00Tcm4TlvDq8ikWAM']],
          })
          .exactOptional(),
      }),
    )
    .output(GetLiveCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseSummaries: t.procedure
    .input(
      z.object({
        document_ids: z
          .array(z.string())
          .min(1)
          .max(100)
          .meta({
            description: 'The ids of knowledge base documents.',
            examples: [['21m00Tcm4TlvDq8ikWAM', '31n11Udm5UmwEr9jkXBN']],
          }),
      }),
    )
    .output(
      z.record(
        z.string(),
        z.xor([
          z.intersection(
            KnowledgeBaseSummaryBatchSuccessfulResponseModelSchema,
            z.object({ status: z.literal('success') }),
          ),
          z.intersection(
            BatchFailureResponseModelSchema,
            z.object({ status: z.literal('failure') }),
          ),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBase: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'If specified, the endpoint returns only such knowledge base documents whose names start with this string.',
          })
          .exactOptional(),
        show_only_owned_documents: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the endpoint will return only documents owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
            deprecated: true,
          })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter documents by creator user ID. When set, only documents created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
        types: z
          .union([z.array(KnowledgeBaseDocumentTypeSchema), z.null()])
          .meta({
            description: 'If present, the endpoint will return only documents of the given types.',
          })
          .exactOptional(),
        parent_folder_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'If set, the endpoint will return only documents that are direct children of the given folder.',
          })
          .exactOptional(),
        ancestor_folder_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'If set, the endpoint will return only documents that are descendants of the given folder.',
          })
          .exactOptional(),
        folders_first: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether folders should be returned first in the list of documents.',
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        sort_by: z
          .union([KnowledgeBaseSortBySchema, z.null()])
          .meta({ description: 'The field to sort the results by' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetKnowledgeBaseListResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBase: t.procedure
    .input(z.object({ agent_id: z.string().default('').exactOptional() }))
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
      z.object({
        include_job_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Ids of additional crawl jobs to retrieve' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
      z.object({
        crawl_job_id: z.string().meta({ description: 'The id of the crawl job to retrieve' }),
      }),
    )
    .output(GetCrawlJobResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseCrawlCrawlJobIdCancel: t.procedure
    .input(
      z.object({
        crawl_job_id: z.string().meta({ description: 'The id of the crawl job to retrieve' }),
      }),
    )
    .output(z.any())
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
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        agent_id: z.string().default('').exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          GetKnowledgeBaseURLResponseModelSchema,
          z.object({ type: z.literal('url') }),
        ),
        z.intersection(
          GetKnowledgeBaseFileResponseModelSchema,
          z.object({ type: z.literal('file') }),
        ),
        z.intersection(
          GetKnowledgeBaseTextResponseModelSchema,
          z.object({ type: z.literal('text') }),
        ),
        z.intersection(
          GetKnowledgeBaseFolderResponseModelSchema,
          z.object({ type: z.literal('folder') }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the document or folder will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents. For non-empty folders, this will also delete all child documents and folders.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationId: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        name: z
          .union([z.string().min(1), z.null()])
          .meta({ description: 'A custom, human-readable name for the document.' })
          .exactOptional(),
        content: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Updated content for the document. Only supported for text documents, URL documents with auto-sync disabled, and file documents that are not synced from an external source.',
          })
          .exactOptional(),
        enable_auto_sync: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether the document or folder is refreshed automatically. Only applicable to URL documents, folders, and externally-synced files. Leave unset to keep the current value.',
          })
          .exactOptional(),
        auto_remove: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'Whether to automatically remove the document once its source is no longer available. Only applicable when auto-sync is enabled. Leave unset to keep the current value.',
          })
          .exactOptional(),
        minimum_frequency_days: z
          .union([z.int().min(1).max(180), z.null()])
          .meta({
            description:
              'Minimum frequency (in days) at which the document is refreshed. The actual interval may be shorter, never longer. Only applicable when auto-sync is enabled. Leave unset to keep the current value.',
          })
          .exactOptional(),
        tighten_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Folders only. When true, items already in the folder are only tightened to stay at least as strict as the folder, and keep any setting that is stricter than the folder's. When false, they are set to exactly the folder's auto-sync settings. Ignored for externally synced folders, whose contents always follow the folder's schedule.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          GetKnowledgeBaseURLResponseModelSchema,
          z.object({ type: z.literal('url') }),
        ),
        z.intersection(
          GetKnowledgeBaseFileResponseModelSchema,
          z.object({ type: z.literal('file') }),
        ),
        z.intersection(
          GetKnowledgeBaseTextResponseModelSchema,
          z.object({ type: z.literal('text') }),
        ),
        z.intersection(
          GetKnowledgeBaseFolderResponseModelSchema,
          z.object({ type: z.literal('folder') }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(GetDocumentChunkingOverrideResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationIdChunkingOverride: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chunking_override: z
          .union([ChunkingOverrideRequestModelSchema, z.null()])
          .meta({
            description:
              'RAG chunking override for a document or folder. Null clears the override so ancestors and embedding model defaults apply.',
          }),
      }),
    )
    .output(UpdateDocumentChunkingOverrideResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiKnowledgeBaseDocumentationIdUpdateFile: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          GetKnowledgeBaseURLResponseModelSchema,
          z.object({ type: z.literal('url') }),
        ),
        z.intersection(
          GetKnowledgeBaseFileResponseModelSchema,
          z.object({ type: z.literal('file') }),
        ),
        z.intersection(
          GetKnowledgeBaseTextResponseModelSchema,
          z.object({ type: z.literal('text') }),
        ),
        z.intersection(
          GetKnowledgeBaseFolderResponseModelSchema,
          z.object({ type: z.literal('folder') }),
        ),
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
      z.record(
        z.string(),
        z.xor([
          z.intersection(
            RAGIndexBatchSuccessfulResponseModelSchema,
            z.object({ status: z.literal('success') }),
          ),
          z.intersection(
            BatchFailureResponseModelSchema,
            z.object({ status: z.literal('failure') }),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentationIdRefresh: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          GetKnowledgeBaseURLResponseModelSchema,
          z.object({ type: z.literal('url') }),
        ),
        z.intersection(
          GetKnowledgeBaseFileResponseModelSchema,
          z.object({ type: z.literal('file') }),
        ),
        z.intersection(
          GetKnowledgeBaseTextResponseModelSchema,
          z.object({ type: z.literal('text') }),
        ),
        z.intersection(
          GetKnowledgeBaseFolderResponseModelSchema,
          z.object({ type: z.literal('folder') }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdRagIndex: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(RAGDocumentIndexesResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentationIdRagIndex: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        model: EmbeddingModelEnumSchema,
      }),
    )
    .output(RAGDocumentIndexResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiKnowledgeBaseDocumentationIdRagIndexRagIndexId: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        rag_index_id: z
          .string()
          .meta({
            description: 'The id of RAG index of document from the knowledge base.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(RAGDocumentIndexResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseSearch: t.procedure
    .input(
      z.object({
        query: z.string().meta({ description: 'The search query text' }),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        types: z
          .union([z.array(KnowledgeBaseDocumentTypeSchema), z.null()])
          .meta({
            description: 'If present, the endpoint will return only documents of the given types.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(KnowledgeBaseContentSearchResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdKnowledgeBaseRagQuery: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The ID of the branch to use',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
        strategy: SearchStrategySchema.default('semantic')
          .meta({
            description:
              "Retrieval strategy to run, as in the agent's knowledge_base tool: semantic or keyword search for a query, cat to read one document in full, or ls to list the entries of a folder. Any strategy runs, whether or not the agent has it enabled.",
          })
          .exactOptional(),
        query: z
          .union([z.string().min(1), z.null()])
          .meta({
            description:
              'Query to search the knowledge base for. Required for the semantic and keyword strategies.',
            examples: ['How do I reset my password?'],
          })
          .exactOptional(),
        documents: z
          .union([z.array(z.string().min(1)).max(100), z.null()])
          .meta({
            description:
              'IDs or names of knowledge base documents or folders. Semantic and keyword search only search these entries; cat reads the single document given; ls lists the single folder given, or the top level of the knowledge base when omitted.',
            examples: [['Account FAQ']],
          })
          .exactOptional(),
        use_agent_defaults: z
          .boolean()
          .default(true)
          .meta({
            description:
              "When true (the default), retrieval uses the agent's own RAG settings, reproducing exactly what the agent would retrieve. Set to false to retrieve with neutral default RAG settings instead (the agent's embedding model is always kept, since it determines which vector index exists). Useful for auditing the knowledge base independently of how a particular agent is tuned.",
          })
          .exactOptional(),
        max_documents_length: z
          .union([z.int().gt(0).max(50000), z.null()])
          .meta({
            description:
              'Optional maximum total character length of document chunks returned. Overrides the selected RAG settings for this query only.',
          })
          .exactOptional(),
        max_retrieved_rag_chunks_count: z
          .union([z.int().gt(0).max(20), z.null()])
          .meta({
            description:
              'Optional maximum number of document chunks retrieved. Overrides the selected RAG settings for this query only.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentKnowledgeBaseRagQueryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdDependentAgents: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        dependent_type: KnowledgeBaseDependentTypeSchema.default('all')
          .meta({ description: 'Type of dependent agents to return.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetKnowledgeBaseDependentAgentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDependentAgents: t.procedure
    .input(
      z.object({
        dependent_type: KnowledgeBaseDependentTypeSchema.default('all')
          .meta({ description: 'Type of dependent agents to return.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        document_ids: z
          .array(z.string())
          .min(1)
          .max(20)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'The ids of documents or folders from the knowledge base.',
            examples: [['21m00Tcm4TlvDq8ikWAM', '31m00Tcm4TlvDq8ikWBM']],
          }),
      }),
    )
    .output(GetKnowledgeBaseDependentAgentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdContent: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdSourceFileUrl: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(KnowledgeBaseSourceFileUrlResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunkChunkId: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        chunk_id: z
          .string()
          .meta({
            description: 'The id of a document RAG chunk from the knowledge base.',
            examples: [1],
          }),
        embedding_model: z
          .union([EmbeddingModelEnumSchema, z.null()])
          .meta({
            description: 'The embedding model used to retrieve the chunk.',
            examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
          })
          .exactOptional(),
      }),
    )
    .output(KnowledgeBaseDocumentChunkResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiKnowledgeBaseDocumentationIdChunks: t.procedure
    .input(
      z.object({
        documentation_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        embedding_model: EmbeddingModelEnumSchema.meta({
          description: 'The embedding model used to retrieve the chunk.',
          examples: ['e5_mistral_7b_instruct', 'multilingual_e5_large_instruct'],
        }),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(KnowledgeBaseDocumentChunksResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiKnowledgeBaseDocumentIdMove: t.procedure
    .input(
      z.object({
        document_id: z
          .string()
          .meta({
            description:
              'The id of a document from the knowledge base. This is returned on document addition.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        move_to: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The folder to move the entities to. If not set, the entities will be moved to the root folder.',
          })
          .exactOptional(),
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
      z.record(
        z.string(),
        z.xor([
          z.intersection(
            KnowledgeBaseBulkDeleteSuccessfulResponseModelSchema,
            z.object({ status: z.literal('success') }),
          ),
          z.intersection(
            BatchFailureResponseModelSchema,
            z.object({ status: z.literal('failure') }),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdTopics: t.procedure
    .input(
      z.object({
        agent_id: z.string().meta({ description: 'ID of the agent' }),
        page_size: z
          .union([z.int().min(1).max(100), z.null()])
          .meta({ description: 'Number of top-level topic groups to return.' })
          .exactOptional(),
        sort_by: TopicSortBySchema.default('conversations')
          .meta({
            description:
              'Column to rank topics by. Use conversations for volume, sentiment with sort_direction=asc for the most negative topics, and frustration with sort_direction=desc for the most frustrated ones. Topics with no score are always ranked last.',
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'Direction to sort topics.' })
          .exactOptional(),
        from_unix_secs: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Start of the window to view topics for. When set with to_unix_secs, the completed daily topic-discovery runs in the range are aggregated together, so the window scopes the metrics as well as the topic set. Floored to the start of its UTC day because runs cover whole UTC days; aggregated_run_count reports how many runs were summed. Omit both bounds to get the single latest run.',
          })
          .exactOptional(),
        to_unix_secs: z
          .union([z.int(), z.null()])
          .meta({ description: 'End of the window to view topics for.' })
          .exactOptional(),
        include_evaluation_criteria: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Include the per-criteria evaluation breakdown on each topic's metrics. Pass false to drop it: it dominates the payload and the weighted success_rate is returned either way.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetAgentTopicsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiTools: t.procedure
    .input(
      z.object({
        search: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'If specified, the endpoint returns only tools whose names start with this string.',
          })
          .exactOptional(),
        page_size: z
          .union([z.int().min(1).max(100), z.null()])
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        show_only_owned_documents: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the endpoint will return only tools owned by you (and not shared from somebody else). Deprecated: use created_by_user_id instead.',
            deprecated: true,
          })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter tools by creator user ID. When set, only tools created by this user are returned. Takes precedence over show_only_owned_documents. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
        types: z
          .union([z.array(ToolTypeFilterSchema), z.null()])
          .meta({
            description: 'If present, the endpoint will return only tools of the given types.',
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        sort_by: z
          .union([ToolSortBySchema, z.null()])
          .meta({ description: 'The field to sort the results by' })
          .exactOptional(),
        used_by_agent_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Filter to tools referenced by this agent's main branch: tools attached to the agent, tools on authored workflow nodes, and tools referenced by procedures.",
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(ToolsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiTools: t.procedure
    .input(ToolRequestModelSchema.meta({ description: 'A tool that an agent can provide to LLM.' }))
    .output(ToolResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolId: t.procedure
    .input(
      z.object({
        tool_id: z.string().meta({ description: 'ID of the requested tool.' }),
        environment: z
          .string()
          .default('production')
          .meta({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          })
          .exactOptional(),
      }),
    )
    .output(ToolResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiToolsToolId: t.procedure
    .input(
      z.object({
        tool_id: z.string().meta({ description: 'ID of the requested tool.' }),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the tool will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiToolsToolId: t.procedure
    .input(
      z.object({
        tool_id: z.string().meta({ description: 'ID of the requested tool.' }),
        tool_config: z
          .xor([
            z.intersection(WebhookToolConfigInputSchema, z.object({ type: z.literal('webhook') })),
            z.intersection(ClientToolConfigInputSchema, z.object({ type: z.literal('client') })),
            z.intersection(SystemToolConfigInputSchema, z.object({ type: z.literal('system') })),
            z.intersection(MCPToolConfigInputSchema, z.object({ type: z.literal('mcp') })),
          ])
          .meta({ description: 'Configuration for the tool' }),
        response_mocks: z
          .union([z.array(ToolResponseMockConfigInputSchema), z.null()])
          .meta({
            description:
              'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
          })
          .exactOptional(),
      }),
    )
    .output(ToolResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolIdDependentAgents: t.procedure
    .input(
      z.object({
        tool_id: z.string().meta({ description: 'ID of the requested tool.' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
      }),
    )
    .output(GetToolDependentAgentsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiToolsToolIdExecutions: t.procedure
    .input(
      z.object({
        tool_id: z.string().meta({ description: 'ID of the requested tool.' }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        is_error: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Filter by error status. If not provided, returns all executions.' })
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by agent ID.' })
          .exactOptional(),
        branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by agent branch ID.' })
          .exactOptional(),
        start_time: z
          .union([z.number(), z.null()])
          .meta({ description: 'Filter executions from this Unix timestamp (inclusive).' })
          .exactOptional(),
        end_time: z
          .union([z.number(), z.null()])
          .meta({ description: 'Filter executions until this Unix timestamp (inclusive).' })
          .exactOptional(),
      }),
    )
    .output(GetToolExecutionsPageResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItems: t.procedure
    .input(
      z.object({
        search: z
          .union([z.string().max(100), z.null()])
          .meta({
            description:
              'If specified, only analysis items whose names start with this string are returned, ordered by relevance rather than sort_direction.',
          })
          .exactOptional(),
        page_size: z
          .union([z.int().min(1).max(100), z.null()])
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        kind: z
          .union([AnalysisItemKindSchema, z.null()])
          .meta({ description: 'If specified, only analysis items of this kind are returned.' })
          .exactOptional(),
        analysis_item_ids: z
          .union([z.array(z.string()).min(1).max(100), z.null()])
          .meta({ description: 'If specified, only analysis items with these IDs are returned.' })
          .exactOptional(),
        created_by_user_id: z
          .union([z.string(), z.null()])
          .meta({
            description: "Filter by creator user ID. Use '@me' to refer to the authenticated user.",
          })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(AnalysisItemsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAnalysisItems: t.procedure
    .input(
      z
        .union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema])
        .meta({ description: 'Definition of the analysis item (evaluation or data collection).' }),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAnalysisItemsAnalysisItemIdAttachments: t.procedure
    .input(
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
        source: AnalysisItemSourceSchema,
        attach: z.array(AnalysisItemAttachmentDestinationSchema).exactOptional(),
        detach: z.array(AnalysisItemAttachmentDestinationSchema).exactOptional(),
      }),
    )
    .output(UpdateAnalysisItemAttachmentsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    )
    .output(AnalysisItemResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set to true, the analysis item will be deleted regardless of whether it is used by any agents and it will be removed from the dependent agents and branches.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAnalysisItemsAnalysisItemId: t.procedure
    .input(
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
        body: z
          .union([UserEvaluationAnalysisItemSchema, UserDataCollectionAnalysisItemInputSchema])
          .meta({
            description: 'Definition of the analysis item (evaluation or data collection).',
          }),
      }),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemIdVersions: t.procedure
    .input(
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(AnalysisItemVersionsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAnalysisItemsAnalysisItemIdCopy: t.procedure
    .input(
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
      }),
    )
    .output(AnalysisItemResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAnalysisItemsAnalysisItemIdDependentAgents: t.procedure
    .input(
      z.object({
        analysis_item_id: z.string().meta({ description: 'ID of the requested analysis item.' }),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
    .input(PatchConvAISettingsRequestSchema.meta({ description: 'Convai settings to update' }))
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
      PatchConvAIDashboardSettingsRequestSchema.meta({
        description: 'Convai dashboard settings to update',
      }),
    )
    .output(GetConvAIDashboardSettingsResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecrets: t.procedure
    .input(
      z.object({
        page_size: z
          .union([z.int().min(1).max(100), z.null()])
          .meta({
            description:
              'How many documents to return at maximum. Can not exceed 100. If not provided, returns all secrets.',
          })
          .exactOptional(),
        dependency_limit: z
          .union([z.int().min(1).max(100), z.null()])
          .meta({
            description:
              'Maximum number of dependent resources (tools, agents, phone numbers) to return per secret. Can not exceed 100.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({
            description: 'If specified, returns only secrets whose names start with this string.',
          })
          .exactOptional(),
        include_dependencies: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether to return the resources that use each secret. If false, used_by is empty and the list returns much faster for workspaces with many secrets.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(GetWorkspaceSecretsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiSecrets: t.procedure
    .input(PostWorkspaceSecretRequestSchema.meta({ description: 'Secret to create' }))
    .output(PostWorkspaceSecretResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecretsSecretId: t.procedure
    .input(z.object({ secret_id: z.string() }))
    .output(ConvAIWorkspaceStoredSecretConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiSecretsSecretId: t.procedure
    .input(z.object({ secret_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiSecretsSecretId: t.procedure
    .input(
      z.object({
        secret_id: z.string(),
        type: z.literal('update'),
        name: z.string(),
        value: z.string(),
      }),
    )
    .output(PostWorkspaceSecretResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiSecretsSecretIdDependenciesResourceType: t.procedure
    .input(
      z.object({
        secret_id: z.string(),
        resource_type: SecretDependencyResourceTypeSchema,
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'How many dependency items to return per page.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
      z.object({
        limit: z.int().default(100).exactOptional(),
        last_doc: z.union([z.string(), z.null()]).exactOptional(),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter batch calls to a single agent.' })
          .exactOptional(),
      }),
    )
    .output(WorkspaceBatchCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingBatchId: t.procedure
    .input(z.object({ batch_id: z.string() }))
    .output(BatchCallDetailedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiBatchCallingBatchId: t.procedure
    .input(z.object({ batch_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingBatchIdCancel: t.procedure
    .input(z.object({ batch_id: z.string() }))
    .output(BatchCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiBatchCallingBatchIdRetry: t.procedure
    .input(z.object({ batch_id: z.string() }))
    .output(BatchCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiBatchCallingBatchIdExport: t.procedure
    .input(
      z.object({
        batch_id: z.string(),
        limit: z
          .union([z.int().min(1), z.null()])
          .meta({
            description:
              'Only export the first N recipients; used to preview the columns. Omit to export every recipient.',
          })
          .exactOptional(),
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
    .input(MCPServerRequestModelSchema.meta({ description: 'Configuration for an MCP Server.' }))
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerId: t.procedure
    .input(z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }))
    .output(MCPServerResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerId: t.procedure
    .input(z.object({ mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }) }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerId: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        approval_policy: z
          .union([MCPApprovalPolicySchema, z.null()])
          .meta({ description: 'The approval mode to set for the MCP server' })
          .exactOptional(),
        force_pre_tool_speech: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
            deprecated: true,
          })
          .exactOptional(),
        pre_tool_speech: z
          .union([PreToolSpeechModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's pre_tool_speech setting for this tool.",
          })
          .exactOptional(),
        disable_interruptions: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
            deprecated: true,
          })
          .exactOptional(),
        interruption_mode: z
          .union([ToolInterruptionModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's interruption_mode setting for this tool.",
          })
          .exactOptional(),
        tool_call_sound: z
          .union([ToolCallSoundTypeSchema, z.null()])
          .meta({
            description:
              'Predefined tool call sound type to play during tool execution for all tools from this MCP server',
          })
          .exactOptional(),
        tool_call_sound_behavior: z
          .union([ToolCallSoundBehaviorSchema, z.null()])
          .meta({
            description:
              'Determines when the tool call sound should play for all tools from this MCP server',
          })
          .exactOptional(),
        execution_mode: z
          .union([ToolExecutionModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's execution_mode setting for this tool",
          })
          .exactOptional(),
        response_timeout_secs: z
          .union([z.int().min(5).max(300), z.null()])
          .meta({
            description: 'The maximum time in seconds to wait for each MCP tool call to complete.',
          })
          .exactOptional(),
        request_headers: z
          .union([
            z.record(
              z.string(),
              z.union([
                z.string(),
                ConvAISecretLocatorSchema,
                ConvAIDynamicVariableSchema,
                ConvAIEnvVarLocatorSchema,
              ]),
            ),
            z.null(),
          ])
          .meta({ description: 'The headers to include in requests to the MCP server' })
          .exactOptional(),
        request_meta: z
          .union([
            z.record(
              z.string(),
              z.union([
                z.string(),
                z.int(),
                z.number(),
                z.boolean(),
                ConvAISecretLocatorSchema,
                ConvAIDynamicVariableSchema,
                ConvAIEnvVarLocatorSchema,
              ]),
            ),
            z.null(),
          ])
          .meta({
            description:
              'Entries sent in the MCP `_meta` field of tools/call requests. Values may be JSON scalars, or references to a workspace secret, dynamic variable, or environment variable resolved per call.',
          })
          .exactOptional(),
        disable_compression: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Whether to disable HTTP compression for this MCP server' })
          .exactOptional(),
        secret_token: z
          .union([ConvAISecretLocatorSchema, z.null()])
          .meta({ description: 'Optional secret token for authentication with this MCP server' })
          .exactOptional(),
        auth_connection: z
          .union([AuthConnectionLocatorSchema, EnvironmentAuthConnectionLocatorSchema, z.null()])
          .meta({
            description: 'Optional auth connection to use for authentication with this MCP server',
          })
          .exactOptional(),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerIdTools: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        environment: z
          .string()
          .default('production')
          .meta({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          })
          .exactOptional(),
      }),
    )
    .output(ListMCPToolsResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerIdApprovalPolicy: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        approval_policy: MCPApprovalPolicySchema.meta({
          description: 'The approval mode to set for the MCP server',
        }),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServersMcpServerIdToolApprovals: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z.string().meta({ description: 'The name of the MCP tool' }),
        tool_description: z.string().meta({ description: 'The description of the MCP tool' }),
        input_schema: z
          .any()
          .meta({
            description:
              'The input schema of the MCP tool (the schema defined on the MCP server before ElevenLabs does any extra processing)',
          })
          .exactOptional(),
        approval_policy: MCPToolApprovalPolicySchema.default('requires_approval')
          .meta({ description: 'The tool-level approval policy' })
          .exactOptional(),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerIdToolApprovalsToolName: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z.string().meta({ description: 'Name of the MCP tool to remove approval for.' }),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiMcpServersMcpServerIdToolConfigs: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        environment: z
          .string()
          .default('production')
          .meta({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          })
          .exactOptional(),
        force_pre_tool_speech: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
            deprecated: true,
          })
          .exactOptional(),
        pre_tool_speech: z
          .union([PreToolSpeechModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's pre_tool_speech setting for this tool.",
          })
          .exactOptional(),
        disable_interruptions: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
            deprecated: true,
          })
          .exactOptional(),
        interruption_mode: z
          .union([ToolInterruptionModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's interruption_mode setting for this tool.",
          })
          .exactOptional(),
        tool_call_sound: z
          .union([ToolCallSoundTypeSchema, z.literal('off'), z.null()])
          .meta({
            description:
              "Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).",
          })
          .exactOptional(),
        tool_call_sound_behavior: z
          .union([ToolCallSoundBehaviorSchema, z.null()])
          .meta({
            description:
              "If set, overrides the server's tool_call_sound_behavior setting for this tool",
          })
          .exactOptional(),
        execution_mode: z
          .union([ToolExecutionModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's execution_mode setting for this tool",
          })
          .exactOptional(),
        response_timeout_secs: z
          .union([z.int().min(5).max(300), z.null()])
          .meta({
            description: "If set, overrides the server's response timeout for this MCP tool.",
          })
          .exactOptional(),
        assignments: z
          .union([z.array(DynamicVariableAssignmentSchema), z.null()])
          .meta({ description: 'Dynamic variable assignments for this MCP tool' })
          .exactOptional(),
        input_overrides: z
          .union([
            z.record(
              z.string(),
              z.xor([
                z.intersection(
                  ConstantSchemaOverrideSchema,
                  z.object({ source: z.literal('constant') }),
                ),
                z.intersection(
                  DynamicVariableSchemaOverrideSchema,
                  z.object({ source: z.literal('dynamic_variable') }),
                ),
                z.intersection(LLMSchemaOverrideSchema, z.object({ source: z.literal('llm') })),
                z.intersection(OmitSchemaOverrideSchema, z.object({ source: z.literal('omit') })),
              ]),
            ),
            z.null(),
          ])
          .meta({ description: 'Mapping of json path to input override configuration' })
          .exactOptional(),
        response_mocks: z
          .union([z.array(ToolResponseMockConfigInputSchema), z.null()])
          .meta({
            description:
              'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
          })
          .exactOptional(),
        tool_name: z.string().meta({ description: 'The name of the MCP tool' }),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z
          .string()
          .meta({ description: 'Name of the MCP tool to retrieve config overrides for.' }),
      }),
    )
    .output(MCPToolConfigOverrideOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z
          .string()
          .meta({ description: 'Name of the MCP tool to remove config overrides for.' }),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiMcpServersMcpServerIdToolConfigsToolName: t.procedure
    .input(
      z.object({
        mcp_server_id: z.string().meta({ description: 'ID of the MCP Server.' }),
        tool_name: z
          .string()
          .meta({ description: 'Name of the MCP tool to update config overrides for.' }),
        environment: z
          .string()
          .default('production')
          .meta({
            description:
              'Environment whose values are used when the MCP server URL, headers, or auth connection reference environment variables. Mirrors the environment a conversation would run in; defaults to production.',
          })
          .exactOptional(),
        force_pre_tool_speech: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              "DEPRECATED: use `pre_tool_speech` instead. If set, overrides the server's force_pre_tool_speech setting for this tool.",
            deprecated: true,
          })
          .exactOptional(),
        pre_tool_speech: z
          .union([PreToolSpeechModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's pre_tool_speech setting for this tool.",
          })
          .exactOptional(),
        disable_interruptions: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              "DEPRECATED: use `interruption_mode` instead. If set, overrides the server's disable_interruptions setting for this tool.",
            deprecated: true,
          })
          .exactOptional(),
        interruption_mode: z
          .union([ToolInterruptionModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's interruption_mode setting for this tool.",
          })
          .exactOptional(),
        tool_call_sound: z
          .union([ToolCallSoundTypeSchema, z.literal('off'), z.null()])
          .meta({
            description:
              "Overrides the server's tool_call_sound setting for this tool. A sound name plays that sound; 'off' overrides to no sound (silence); null means do not override (inherit the server default).",
          })
          .exactOptional(),
        tool_call_sound_behavior: z
          .union([ToolCallSoundBehaviorSchema, z.null()])
          .meta({
            description:
              "If set, overrides the server's tool_call_sound_behavior setting for this tool",
          })
          .exactOptional(),
        execution_mode: z
          .union([ToolExecutionModeSchema, z.null()])
          .meta({
            description: "If set, overrides the server's execution_mode setting for this tool",
          })
          .exactOptional(),
        response_timeout_secs: z
          .union([z.int().min(5).max(300), z.null()])
          .meta({
            description: "If set, overrides the server's response timeout for this MCP tool.",
          })
          .exactOptional(),
        assignments: z
          .union([z.array(DynamicVariableAssignmentSchema), z.null()])
          .meta({ description: 'Dynamic variable assignments for this MCP tool' })
          .exactOptional(),
        input_overrides: z
          .union([
            z.record(
              z.string(),
              z.xor([
                z.intersection(
                  ConstantSchemaOverrideSchema,
                  z.object({ source: z.literal('constant') }),
                ),
                z.intersection(
                  DynamicVariableSchemaOverrideSchema,
                  z.object({ source: z.literal('dynamic_variable') }),
                ),
                z.intersection(LLMSchemaOverrideSchema, z.object({ source: z.literal('llm') })),
                z.intersection(OmitSchemaOverrideSchema, z.object({ source: z.literal('omit') })),
              ]),
            ),
            z.null(),
          ])
          .meta({ description: 'Mapping of json path to input override configuration' })
          .exactOptional(),
        response_mocks: z
          .union([z.array(ToolResponseMockConfigInputSchema), z.null()])
          .meta({
            description:
              'Mock responses with optional parameter conditions. Evaluated top-to-bottom; first match wins.',
          })
          .exactOptional(),
      }),
    )
    .output(MCPServerResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(z.object({ phone_number_id: z.string() }))
    .output(GetWhatsAppAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(z.object({ phone_number_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiWhatsappAccountsPhoneNumberId: t.procedure
    .input(
      z.object({
        phone_number_id: z.string(),
        assigned_agent_id: z.union([z.string(), z.null()]).exactOptional(),
        enable_messaging: z.union([z.boolean(), z.null()]).exactOptional(),
        enable_audio_message_response: z.union([z.boolean(), z.null()]).exactOptional(),
        enable_typing_indicator: z.union([z.boolean(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiWhatsappAccounts: t.procedure
    .input(
      z.object({
        agent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by assigned agent ID' })
          .exactOptional(),
      }),
    )
    .output(ListWhatsAppAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranches: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        include_archived: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether archived branches should be included' })
          .exactOptional(),
        limit: z
          .int()
          .gt(1)
          .max(100)
          .default(100)
          .meta({ description: 'How many results at most should be returned' })
          .exactOptional(),
        page: z
          .int()
          .min(1)
          .max(1000000)
          .default(1)
          .meta({
            description:
              'Page number, starting at 1. Each page holds up to `limit` branches, and `meta.total` in the response is the number of branches across all pages.',
          })
          .exactOptional(),
        include_commit_status: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to compute how far each branch has diverged from its base branch: the branch it was created from, or the branch it is kept in sync with while `auto_rebase` is on (commits_ahead/commits_behind). This walks the version DAG of every branch, so it is slow on agents with long histories and is off by default, leaving those fields null.',
          })
          .exactOptional(),
      }),
    )
    .output(ListResponseAgentBranchSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranches: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        parent_version_id: z.string().meta({ description: 'ID of the version to branch from' }),
        name: z
          .string()
          .max(140)
          .meta({ description: 'Name of the branch. It is unique within the agent.' }),
        description: z.string().max(4096).meta({ description: 'Description for the branch' }),
        conversation_config: z
          .union([z.any(), z.null()])
          .meta({ description: 'Changes to apply to conversation config' })
          .exactOptional(),
        platform_settings: z
          .union([z.any(), z.null()])
          .meta({ description: 'Changes to apply to platform settings' })
          .exactOptional(),
        workflow: z
          .union([AgentWorkflowRequestModelSchema, z.null()])
          .meta({ description: 'Updated workflow definition' })
          .exactOptional(),
        include_draft: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When true, the new branch uses the caller's draft procedure set instead of the branch tip. Requires parent_version_id to be the branch tip.",
          })
          .exactOptional(),
      }),
    )
    .output(CreateAgentBranchResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the branch.',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    )
    .output(AgentBranchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the branch.',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        name: z
          .union([z.string().min(1).max(140), z.null()])
          .meta({ description: 'New name for the branch. Must be unique within the agent.' })
          .exactOptional(),
        description: z
          .union([z.string().max(4096), z.null()])
          .meta({
            description: 'New description for the branch. Pass an empty string to clear it.',
          })
          .exactOptional(),
        is_archived: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Whether the branch should be archived' })
          .exactOptional(),
        protection_status: z
          .union([BranchProtectionStatusSchema, z.null()])
          .meta({ description: 'The protection level for the branch' })
          .exactOptional(),
        auto_rebase: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              'When true, rebase this branch automatically after each new version of the branch it is kept in sync with (`sync_branch_id`, main by default). Cannot be enabled on the main branch, or while this branch is more protected than a non-main branch it is kept in sync with.',
          })
          .exactOptional(),
        sync_branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "ID of the branch to keep this branch in sync with: while `auto_rebase` is on, its new versions are pulled in automatically and commit counts compare against it. Pass the main branch's ID to sync with main again. Must be the main branch or the active branch this branch was created from (`parent_branch_id`). At most 10 branches can be kept in sync with one another in a row. Cannot be set on the main branch.",
          })
          .exactOptional(),
      }),
    )
    .output(AgentBranchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdVersionsVersionId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        version_id: z
          .string()
          .meta({
            description: 'Unique identifier for the version.',
            examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    )
    .output(AgentVersionMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesSourceBranchIdMergePreview: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        source_branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the source branch to merge from.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        target_branch_id: z
          .string()
          .meta({
            description: 'The ID of the target branch to merge into.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When true, the preview keeps the source branch's value for every conflict, as a merge with `force` does. Without it, a merge with conflicts needs `conflict_resolutions`.",
          })
          .exactOptional(),
        include_procedure_generated_workflow_elements: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          })
          .exactOptional(),
      }),
    )
    .output(MergePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesSourceBranchIdMerge: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        source_branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the source branch to merge from.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        target_branch_id: z
          .string()
          .meta({
            description: 'The ID of the target branch to merge into.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        archive_source_branch: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to archive the source branch after merging' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Keep the source branch's value for every conflict instead of sending `conflict_resolutions`",
          })
          .exactOptional(),
        conflict_resolutions: z
          .union([z.array(ConflictResolutionSchema), z.null()])
          .meta({
            description:
              "Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead.",
            examples: [
              [{ choice: 'source', conflict_id: 'conversation_config:agent.first_message' }],
            ],
          })
          .exactOptional(),
        source_tip_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Source branch tip version the conflicts were resolved against (`source_tip_version_id` of the preview). The request fails with 409 if the branch moved since.',
            examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
        target_tip_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Target branch tip version the conflicts were resolved against (`target_tip_version_id` of the preview). The request fails with 409 if the branch moved since.',
            examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdRebasePreview: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the source branch to merge from.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        source_branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
        include_procedure_generated_workflow_elements: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether to include the workflow nodes and edges generated from structured procedures. When false, the workflow contains only authored elements.',
          })
          .exactOptional(),
      }),
    )
    .output(MergePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdRebase: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Unique identifier for the source branch to merge from.',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        source_branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The ID of the branch to pull changes from. Defaults to the agent's main branch.",
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
        conflict_resolutions: z
          .union([z.array(ConflictResolutionSchema), z.null()])
          .meta({
            description:
              "Side to keep, or custom text where the conflict accepts it, for each conflict the preview reported. A merge or rebase with conflicts is rejected unless there is one for every conflict, sent with both tip ids. On a merge it can't be combined with `force`, which lets the source win every conflict instead.",
            examples: [
              [{ choice: 'source', conflict_id: 'conversation_config:agent.first_message' }],
            ],
          })
          .exactOptional(),
        branch_tip_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Tip version of the branch being rebased (`source_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since.',
            examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
        source_tip_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Tip version of the branch the changes are pulled from (`source_branch_id`, the main branch by default; `target_tip_version_id` of the rebase preview) the conflicts were resolved against. The request fails with 409 if it moved since.',
            examples: ['agtvrsn_0901k4aafjxxfxt93gd841r7tv5t'],
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdDeployments: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        page: z
          .int()
          .min(1)
          .default(1)
          .meta({ description: 'Page number, starting at 1' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({ description: 'How many results at most should be returned' })
          .exactOptional(),
      }),
    )
    .output(ListResponseAgentDeploymentHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDeployments: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        deployment_request: AgentDeploymentRequestSchema.meta({
          description: 'Request to create a new deployment',
        }),
      }),
    )
    .output(AgentDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdDrafts: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'The ID of the agent branch to use',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        conversation_config: z.any().meta({ description: 'Conversation config for the draft' }),
        platform_settings: z.any().meta({ description: 'Platform settings for the draft' }),
        workflow: AgentWorkflowRequestModelSchema.meta({ description: 'Workflow for the draft' }),
        name: z.string().meta({ description: 'Name for the draft' }),
        tags: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description: 'Tags to help classify and filter the agent',
            examples: [['Customer Support', 'Technical Help', 'Eleven']],
          })
          .exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdDrafts: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'The ID of the agent branch to use',
            examples: ['agtbrch_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdMergeProposals: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        status: z
          .union([MergeProposalStatusSchema, z.null()])
          .meta({ description: 'Only return proposals with this status.' })
          .exactOptional(),
        source_branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Only return proposals with this source branch.' })
          .exactOptional(),
        target_branch_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Only return proposals with this target branch.' })
          .exactOptional(),
        search: z
          .union([z.string().max(140), z.null()])
          .meta({ description: 'Case-insensitive substring match over title and description.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'How many results at most should be returned' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(PaginatedResultAgentMergeProposalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposals: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        source_branch_id: z
          .string()
          .meta({ description: 'Branch whose changes should be merged.' }),
        target_branch_id: z
          .string()
          .meta({ description: 'Branch that should receive the changes.' }),
        title: z
          .string()
          .min(1)
          .max(140)
          .meta({ description: 'Short title for the merge_proposal.' }),
        description: z
          .string()
          .max(4096)
          .default('')
          .meta({ description: 'Optional longer description for reviewers.' })
          .exactOptional(),
        requested_reviewer_user_ids: z
          .union([z.array(z.string()).max(100), z.null()])
          .meta({ description: 'User IDs to request a review from.' })
          .exactOptional(),
        triage_ticket_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Issue of this agent that the merge_proposal resolves. Merging it resolves the issue if still open.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAgentMergeProposalResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdMergeProposalsMergeProposalId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        title: z
          .union([z.string().min(1).max(140), z.null()])
          .meta({ description: 'New title for the merge_proposal.' })
          .exactOptional(),
        description: z
          .union([z.string().max(4096), z.null()])
          .meta({ description: 'New description for the merge_proposal.' })
          .exactOptional(),
        requested_reviewer_user_ids: z
          .union([z.array(z.string()).max(100), z.null()])
          .meta({ description: 'Replacement list of user IDs to request a review from.' })
          .exactOptional(),
        close: z
          .boolean()
          .default(false)
          .meta({ description: 'When true, close the merge_proposal without merging.' })
          .exactOptional(),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdReviews: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        state: MergeProposalReviewStateSchema.meta({ description: 'The review verdict.' }),
        comment: z
          .string()
          .max(4096)
          .default('')
          .meta({ description: 'Optional comment to leave with the review.' })
          .exactOptional(),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdComments: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        body: z
          .string()
          .min(1)
          .max(4096)
          .meta({ description: 'The comment text. Markdown is supported.' }),
      }),
    )
    .output(AgentMergeProposalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdMergeProposalsMergeProposalIdMerge: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent. This is returned on agent creation.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        merge_proposal_id: z
          .string()
          .meta({
            description: 'Unique identifier for the merge_proposal.',
            examples: ['agtmprop_8901k4t9z5defmb8vh3e9361y7nj'],
          }),
        archive_source_branch: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to archive the source branch after merging.' })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({ description: "Keep the source branch's value for every conflict." })
          .exactOptional(),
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
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(500)
          .default(100)
          .meta({ description: 'How many items to return at most.' })
          .exactOptional(),
        status: z
          .union([z.array(CampaignStatusSchema), z.null()])
          .meta({ description: 'Only campaigns in one of these statuses.' })
          .exactOptional(),
        agent_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Only campaigns run by this agent.' })
          .exactOptional(),
        channel: z
          .union([OutboundChannelSchema, z.null()])
          .meta({ description: 'Only campaigns on this channel.' })
          .exactOptional(),
        mode: z
          .union([z.enum(['voice', 'message']), z.null()])
          .meta({ description: 'Only voice or only message campaigns.' })
          .exactOptional(),
        search: z
          .union([z.string().max(256), z.null()])
          .meta({
            description:
              'Only campaigns whose name contains this text, or whose ID is exactly this text.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
      z.object({
        campaign_id: z.string(),
        page_size: z
          .int()
          .min(1)
          .max(500)
          .default(100)
          .meta({ description: 'How many items to return at most.' })
          .exactOptional(),
        search: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'Only leads whose ID, user ID or phone number contains this text.' })
          .exactOptional(),
        status: z
          .union([z.enum(['in_progress', 'finished']), z.null()])
          .meta({
            description:
              "`in_progress` for leads still being called, `finished` for leads that won't be called again.",
          })
          .exactOptional(),
        disposition: z
          .union([z.array(TerminalDispositionSchema), z.null()])
          .meta({ description: 'Only leads that finished in one of these ways.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(CampaignLeadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdLeads: t.procedure
    .input(
      z.object({
        campaign_id: z.string(),
        recipients: z
          .array(SubmitCampaignRecipientSchema)
          .min(1)
          .max(10000)
          .meta({
            description:
              'Who to add. A recipient whose `id` the campaign already has is skipped, so retrying a request with ids is safe. Recipients without an `id` are always added.',
          }),
      }),
    )
    .output(AddLeadsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignId: t.procedure
    .input(z.object({ campaign_id: z.string() }))
    .output(CampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdProgress: t.procedure
    .input(z.object({ campaign_id: z.string() }))
    .output(CampaignProgressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdCalls: t.procedure
    .input(
      z.object({
        campaign_id: z.string(),
        page_size: z
          .int()
          .min(1)
          .max(500)
          .default(100)
          .meta({ description: 'How many items to return at most.' })
          .exactOptional(),
        lead_id: z
          .union([z.string(), z.null()])
          .meta({ description: "Only this lead's calls." })
          .exactOptional(),
        status: z
          .union([CallStatusSchema, z.null()])
          .meta({ description: 'Only calls in this status.' })
          .exactOptional(),
        call_result: z
          .union([z.array(CallResultSchema), z.null()])
          .meta({ description: 'Only calls that ended in one of these results.' })
          .exactOptional(),
        stage: z
          .union([z.enum(['queued', 'sent', 'delivered', 'read', 'replied', 'failed']), z.null()])
          .meta({ description: 'Only messages at this delivery stage. Message campaigns only.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(CampaignCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdFollowUpRequests: t.procedure
    .input(z.object({ campaign_id: z.string() }))
    .output(CampaignFollowUpRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdExport: t.procedure
    .input(
      z.object({
        campaign_id: z.string(),
        limit: z
          .union([z.int().min(1), z.null()])
          .meta({
            description:
              'Only export the first N calls; used to preview the columns. Omit to export every call.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: t.procedure
    .input(z.object({ campaign_id: z.string(), lead_id: z.string() }))
    .output(LeadDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiOutboundCampaignsCampaignsCampaignIdLeadsLeadId: t.procedure
    .input(z.object({ campaign_id: z.string(), lead_id: z.string() }))
    .output(SuppressLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdPause: t.procedure
    .input(z.object({ campaign_id: z.string() }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdResume: t.procedure
    .input(z.object({ campaign_id: z.string() }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsCampaignsCampaignIdStop: t.procedure
    .input(z.object({ campaign_id: z.string() }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiOutboundCampaignsAttention: t.procedure
    .input(
      z.object({
        campaign_id: z
          .union([z.string(), z.null()])
          .meta({ description: "Only this campaign's items." })
          .exactOptional(),
        include_resolved: z
          .boolean()
          .default(false)
          .meta({ description: 'Include items that are already resolved.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(500)
          .default(100)
          .meta({ description: 'How many items to return at most.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
      }),
    )
    .output(AttentionPageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdRetry: t.procedure
    .input(z.object({ attention_id: z.string() }))
    .output(AttentionViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiOutboundCampaignsAttentionAttentionIdResolve: t.procedure
    .input(
      z.object({
        attention_id: z.string(),
        resolution: z.string().min(1).max(1000).meta({ description: 'How the item was handled.' }),
      }),
    )
    .output(AttentionViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SpeechEngine: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .max(100)
          .default(30)
          .meta({
            description:
              'How many Speech Engines to return at maximum. Can not exceed 100, defaults to 30.',
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Search term to filter Speech Engines by name' })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
        sort_by: z
          .union([AgentSortBySchema, z.null()])
          .meta({ description: 'The field to sort the results by' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
      z.object({
        speech_engine_id: z
          .string()
          .meta({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      z.object({
        speech_engine_id: z
          .string()
          .meta({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SpeechEngineSpeechEngineId: t.procedure
    .input(
      z.object({
        speech_engine_id: z
          .string()
          .meta({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        name: z.union([z.string(), z.null()]).exactOptional(),
        speech_engine: z.union([SpeechEngineConfigSchema, z.null()]).exactOptional(),
        asr: z.union([ASRConversationalConfigSchema, z.null()]).exactOptional(),
        tts: z.union([TTSConversationalConfigInputSchema, z.null()]).exactOptional(),
        turn: z.union([BaseTurnConfigSchema, z.null()]).exactOptional(),
        vad: z.union([VADConfigSchema, z.null()]).exactOptional(),
        conversation: z.union([ConversationConfigInputSchema, z.null()]).exactOptional(),
        privacy: z.union([PrivacyConfigInputSchema, z.null()]).exactOptional(),
        call_limits: z.union([AgentCallLimitsSchema, z.null()]).exactOptional(),
        auth: z
          .union([SpeechEngineAuthConfigSchema, z.null()])
          .meta({ description: 'Who may start a conversation with this speech engine' })
          .exactOptional(),
        language: z.union([z.string(), z.null()]).exactOptional(),
        cascade_timeout_seconds: z
          .union([z.number().min(2).max(15), z.null()])
          .meta({
            description:
              'Time in seconds to wait for the upstream speech engine endpoint to respond before the attempt is abandoned and retried. Must be between 2 and 15 seconds.',
          })
          .exactOptional(),
        tags: z.union([z.array(z.string()), z.null()]).exactOptional(),
        overrides: z
          .union([SpeechEngineConversationInitiationClientDataConfigSchema, z.null()])
          .exactOptional(),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SpeechEngineSpeechEngineIdDuplicate: t.procedure
    .input(
      z.object({
        speech_engine_id: z
          .string()
          .meta({
            description: 'The speech engine ID (accepts seng_ or agent_ prefix)',
            examples: ['seng_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        body: z.union([DuplicateSpeechEngineRequestSchema, z.null()]),
      }),
    )
    .output(SpeechEngineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdMessages: t.procedure
    .input(
      z.object({
        conversation_id: z.string().meta({ description: 'The Conversation ID' }),
        input: z
          .array(
            z.xor([
              z.intersection(
                UserMessageInputItemSchema,
                z.object({ type: z.literal('user_message') }),
              ),
              z.intersection(
                ClientToolResultItemSchema,
                z.object({ type: z.literal('client_tool_result') }),
              ),
              z.intersection(
                ContextualUpdateInputItemSchema,
                z.object({ type: z.literal('contextual_update') }),
              ),
            ]),
          )
          .min(1)
          .meta({
            description:
              'Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.',
          }),
        background: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, return a 202 handle after the turn is admitted instead of waiting for generation to finish.',
          })
          .exactOptional(),
      }),
    )
    .output(ConversationTurnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdMessagesStream: t.procedure
    .input(
      z.object({
        conversation_id: z.string().meta({ description: 'The Conversation ID' }),
        input: z
          .array(
            z.xor([
              z.intersection(
                UserMessageInputItemSchema,
                z.object({ type: z.literal('user_message') }),
              ),
              z.intersection(
                ClientToolResultItemSchema,
                z.object({ type: z.literal('client_tool_result') }),
              ),
              z.intersection(
                ContextualUpdateInputItemSchema,
                z.object({ type: z.literal('contextual_update') }),
              ),
            ]),
          )
          .min(1)
          .meta({
            description:
              'Either one `user_message`, which starts a new turn, or `client_tool_result` items, which answer the `required_actions` of the waiting turn and continue it. Calls that they leave out stay pending. Client tools wait with no timeout. While calls are pending, a `user_message` is rejected. A `user_message` can come with `contextual_update` items, at most one per `context_id`. `client_tool_result` items that answer every pending call can come with `end` updates.',
          }),
      }),
    )
    .output(StreamEnvelopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdTurnsTurnId: t.procedure
    .input(
      z.object({
        conversation_id: z.string().meta({ description: 'The Conversation ID' }),
        turn_id: z
          .string()
          .regex(/^[1-9][0-9]*$/)
          .max(20)
          .meta({ description: 'The Turn ID' }),
      }),
    )
    .output(ConversationTurnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdStop: t.procedure
    .input(
      z.object({
        conversation_id: z.string().meta({ description: 'The Conversation ID' }),
        body: z.union([StopConversationTurnRequestSchema, z.null()]),
      }),
    )
    .output(ConversationTurnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiConversationsConversationIdTurnsTurnIdEvents: t.procedure
    .input(
      z.object({
        conversation_id: z.string().meta({ description: 'The Conversation ID' }),
        turn_id: z
          .string()
          .regex(/^[1-9][0-9]*$/)
          .max(20)
          .meta({ description: 'The Turn ID' }),
      }),
    )
    .output(StreamEnvelopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        agent_version_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The agent version ID to retrieve the procedure for.',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
      }),
    )
    .output(ListProceduresResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProcedures: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        body: z.union([CreateProcedureRequestModelSchema, z.null()]),
      }),
    )
    .output(CreateProcedureResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdBranchesBranchIdProceduresCompile: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
      }),
    )
    .output(CompileProceduresResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
        version_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'The version ID to retrieve. If omitted, returns the version at branch HEAD.',
            examples: ['agtprcv_7rbqxer9o12cyxi55ckw6sgz1dl4'],
          })
          .exactOptional(),
        agent_version_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The agent version ID to retrieve the procedure for.',
            examples: ['agtvrsn_8901k4t9z5defmb8vh3e9361y7nj'],
          })
          .exactOptional(),
      }),
    )
    .output(ProcedureAtVersionResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdDraft: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
        name: z.string().max(200).meta({ description: 'Procedure name' }),
        content: z.string().max(50000).meta({ description: 'Procedure content' }),
        type: ProcedureTypeSchema.meta({ description: 'Procedure type' }),
        trigger: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'When the agent should use this procedure. Empty string means this is a sub-procedure that should only start when another procedure references it. Omit this field (or send null) to keep the stored trigger, which is empty on create. Send `""` to clear it. `description` is accepted as an alias.',
          })
          .exactOptional(),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiAgentsAgentIdBranchesBranchIdProceduresProcedureIdVisibility: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'Agent ID to get the procedure draft from',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        branch_id: z
          .string()
          .meta({
            description: 'Branch ID to get the procedure draft from',
            examples: ['agtbranch_0901k4aafjxxfxt93gd841r7tv5t'],
          }),
        procedure_id: z
          .string()
          .meta({
            description: 'The procedure ID',
            examples: ['agtprc_6qbpwdq8n01bxhk44bgjy6f10ck3'],
          }),
        visibility: z
          .union([ProcedureVisibilityInputSchema, z.null()])
          .meta({
            description:
              'The condition that controls if the procedure is visible to the agent in its procedure menu. Null clears it, so the procedure is always visible.',
          }),
      }),
    )
    .output(ProcedureDraftResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdAnalysisRun: t.procedure
    .input(
      z.object({ conversation_id: z.string().meta({ description: 'ID of the conversation' }) }),
    )
    .output(GetConversationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiConversationsConversationIdAnalysisEvaluationsRun: t.procedure
    .input(
      z.object({
        conversation_id: z.string().meta({ description: 'ID of the conversation' }),
        evaluation_id: z
          .string()
          .meta({ description: 'ID of the single evaluation criterion to rerun.' }),
        scope: AnalysisScopeSchema.default('conversation').exactOptional(),
        evaluated_agent_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'ID of the agent whose evaluation result to rerun, for conversations that transferred between agents. If omitted, a conversation-scoped evaluation reruns for the agent that started the conversation.',
          })
          .exactOptional(),
        evaluated_branch_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Branch of `evaluated_agent_id` whose evaluation result to rerun, for conversations that visited the agent on more than one branch. If omitted, the result reruns for every branch of that agent.',
          })
          .exactOptional(),
      }),
    )
    .output(GetConversationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdUserMemoryErase: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        user_id: z
          .string()
          .meta({
            description:
              'ID of the end user whose memory the agent is to erase. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity.',
          }),
        opt_out: z
          .union([z.boolean(), z.null()])
          .meta({
            description:
              "True turns the agent's memory off for this user in future conversations, false turns it back on. Left out, the user's current setting is kept.",
          })
          .exactOptional(),
      }),
    )
    .output(EraseUserMemoryResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdUserMemoryFactsFactId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        fact_id: z
          .string()
          .meta({
            description: 'ID of the fact, as listed by Export User Memory.',
            examples: ['umfa_01k6m3w9xq4f2c8t7n5b0r1d2e'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiAgentsAgentIdUserMemoryEntitiesEntityId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        entity_id: z
          .string()
          .meta({
            description: 'ID of the entity, as listed by Export User Memory.',
            examples: ['umen_01k6m3w9xq4f2c8t7n5b0r1d2e'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiAgentsAgentIdUserMemoryExport: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description: 'The id of an agent.',
            examples: ['agent_3701k3ttaq12ewp8b7qv5rfyszkz'],
          }),
        user_id: z
          .string()
          .meta({
            description:
              'ID of the end user whose memory the agent is to export. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity.',
          }),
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
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Pagination cursor from previous response' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'Number of items to return (1-100)' })
          .exactOptional(),
        label: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by exact label match' })
          .exactOptional(),
        environment: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Filter to only return variables that have this environment. When specified, the values dict in the response will only contain this environment.',
          })
          .exactOptional(),
        type: z
          .union([z.enum(['string', 'secret', 'auth_connection']), z.null()])
          .meta({ description: 'Filter by variable type' })
          .exactOptional(),
      }),
    )
    .output(EnvironmentVariablesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiEnvironmentVariables: t.procedure
    .input(
      z.xor([
        z.intersection(
          CreateStringEnvironmentVariableRequestSchema,
          z.object({ type: z.literal('string') }),
        ),
        z.intersection(
          CreateSecretEnvironmentVariableRequestSchema,
          z.object({ type: z.literal('secret') }),
        ),
        z.intersection(
          CreateAuthConnectionEnvironmentVariableRequestSchema,
          z.object({ type: z.literal('auth_connection') }),
        ),
      ]),
    )
    .output(EnvironmentVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(z.object({ env_var_id: z.string() }))
    .output(EnvironmentVariableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(z.object({ env_var_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiEnvironmentVariablesEnvVarId: t.procedure
    .input(
      z.object({
        env_var_id: z.string(),
        values: z
          .record(
            z.string(),
            z.union([
              z.string().min(1),
              EnvironmentVariableSecretValueRequestSchema,
              EnvironmentVariableAuthConnectionValueRequestSchema,
              z.null(),
            ]),
          )
          .meta({
            description:
              "Values to replace. Set to null to remove the value for an environment (except 'production').",
          }),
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
      z.object({
        environment: z
          .string()
          .meta({ description: "Name of the environment to delete, e.g. 'staging'." }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportRequesters: t.procedure
    .input(
      z.object({
        ids: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Only return requesters with these IDs.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'Number of requesters to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
      z.object({
        ids: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Only return ticket tags with these IDs.' })
          .exactOptional(),
        include_archived: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to include archived ticket tags.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'Number of ticket tags to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
      z.object({
        tag_id: z.string(),
        name: z.union([z.string().min(1).max(120), z.null()]).exactOptional(),
        archived: z.union([z.boolean(), z.null()]).exactOptional(),
      }),
    )
    .output(TicketTagResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportSlaPolicies: t.procedure
    .input(
      z.object({
        include_archived: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to include archived SLA policies.' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'Number of ticket SLA policies to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
    .input(z.object({ policy_id: z.string() }))
    .output(TicketSLAPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportSlaPoliciesPolicyId: t.procedure
    .input(
      z.object({
        policy_id: z.string(),
        name: z.union([z.string().min(1).max(120), z.null()]).exactOptional(),
        description: z.union([z.string().max(1000), z.null()]).exactOptional(),
        targets: z
          .union([z.array(TicketSLAPolicyTargetInputSchema).min(1), z.null()])
          .exactOptional(),
        archived: z.union([z.boolean(), z.null()]).exactOptional(),
      }),
    )
    .output(TicketSLAPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTickets: t.procedure
    .input(
      z.object({
        page_size: z.int().min(1).max(100).default(30).exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
        search: z.union([z.string().min(1).max(200), z.null()]).exactOptional(),
        status: z.union([z.array(TicketStatusSchema), z.null()]).exactOptional(),
        priority: z.union([z.array(TicketPrioritySchema), z.null()]).exactOptional(),
        sla_status: z.union([z.array(TicketSLAStatusSchema), z.null()]).exactOptional(),
        deadline_status: z.union([z.array(TicketDeadlineStatusSchema), z.null()]).exactOptional(),
        requester_user_id: z.union([z.array(z.string()), z.null()]).exactOptional(),
        assignee_id: z.union([z.array(z.string()), z.null()]).exactOptional(),
        tag_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({ description: 'Only return tickets with any of these tag IDs.' })
          .exactOptional(),
        unassigned: z.boolean().default(false).exactOptional(),
        sort_by: TicketSortBySchema.default('updated_at')
          .meta({ description: 'The field to sort the results by' })
          .exactOptional(),
        sort_direction: SortDirectionSchema.default('desc')
          .meta({ description: 'The direction to sort the results' })
          .exactOptional(),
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
      z.object({
        ticket_id: z.string(),
        author: z.xor([
          z.intersection(
            TicketRequesterAuthorRequestSchema,
            z.object({ type: z.literal('requester') }),
          ),
          z.intersection(
            TicketHumanAgentAuthorRequestSchema,
            z.object({ type: z.literal('human_agent') }),
          ),
        ]),
        body: z.string().min(1),
        visibility: TicketEventVisibilitySchema,
        status: z.union([TicketStatusSchema, z.null()]).exactOptional(),
      }),
    )
    .output(CreateTicketMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportTicketsTicketId: t.procedure
    .input(z.object({ ticket_id: z.string() }))
    .output(GetTicketResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SupportTicketsTicketId: t.procedure
    .input(z.object({ ticket_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1SupportTicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        subject: z.union([z.string(), z.null()]).exactOptional(),
        status: z.union([TicketStatusSchema, z.null()]).exactOptional(),
        priority: z.union([TicketPrioritySchema, z.null()]).exactOptional(),
        deadline_at_unix_secs: z.union([z.int(), z.null()]).exactOptional(),
        tag_ids: z.union([z.array(z.string()), z.null()]).exactOptional(),
        assignee: z
          .union([
            z.xor([
              z.intersection(
                TicketAIAgentAssigneeRequestSchema,
                z.object({ type: z.literal('ai_agent') }),
              ),
              z.intersection(
                TicketHumanAgentAssigneeRequestSchema,
                z.object({ type: z.literal('human_agent') }),
              ),
            ]),
            z.null(),
          ])
          .exactOptional(),
        secondary_assignee: z
          .union([
            z.xor([
              z.intersection(
                TicketAIAgentAssigneeRequestSchema,
                z.object({ type: z.literal('ai_agent') }),
              ),
              z.intersection(
                TicketHumanAgentAssigneeRequestSchema,
                z.object({ type: z.literal('human_agent') }),
              ),
            ]),
            z.null(),
          ])
          .exactOptional(),
        subscribers: z.union([z.array(TicketSubscriberRequestSchema), z.null()]).exactOptional(),
      }),
    )
    .output(GetTicketResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ConvaiRealtimeConversationGroups: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(100)
          .meta({ description: 'How many conversation groups to return. Can not exceed 100.' })
          .exactOptional(),
        search: z
          .union([z.string().max(64), z.null()])
          .meta({
            description:
              'If specified, only conversation groups whose title or description contains this string (case-insensitive) are returned.',
          })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Used for fetching next page. Cursor is returned in the response.' })
          .exactOptional(),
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
      z.object({
        conversation_group_id: z
          .string()
          .meta({ description: 'The id of a realtime conversation group.' }),
      }),
    )
    .output(RealtimeConversationGroupResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      z.object({
        conversation_group_id: z
          .string()
          .meta({ description: 'The id of a realtime conversation group.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ConvaiRealtimeConversationGroupsConversationGroupId: t.procedure
    .input(
      z.object({
        conversation_group_id: z
          .string()
          .meta({ description: 'The id of a realtime conversation group.' }),
        title: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Name of the conversation group. Names are unique per workspace, ignoring case and extra whitespace, and at most 64 characters.',
          })
          .exactOptional(),
        description: z
          .union([z.string().max(500), z.null()])
          .meta({ description: 'New description of the conversation group.' })
          .exactOptional(),
      }),
    )
    .output(RealtimeConversationGroupResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ConvaiRealtimeConversationsConversationIdConversationGroup: t.procedure
    .input(
      z.object({
        conversation_id: z.string().meta({ description: 'The id of a realtime conversation.' }),
        conversation_group_id: z
          .string()
          .meta({
            description:
              'The conversation group to place the conversation in. A conversation belongs to at most one group, so this moves it out of any current group.',
          }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ConvaiRealtimeConversationsConversationIdConversationGroup: t.procedure
    .input(
      z.object({
        conversation_id: z.string().meta({ description: 'The id of a realtime conversation.' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ConvaiRealtimeClientSecrets: t.procedure
    .input(z.union([CreateClientSecretRequestSchema, z.null()]))
    .output(ClientSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicPlan: t.procedure
    .input(
      z.object({
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        prompt: z
          .string()
          .max(4100)
          .meta({ description: 'A simple text prompt to compose a plan from.' }),
        music_length_ms: z
          .union([z.int().min(3000).max(600000), z.null()])
          .meta({
            description:
              'The length of the composition plan to generate in milliseconds. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
          })
          .exactOptional(),
        source_composition_plan: z
          .union([MusicPromptSchema, CompositionPlanSchema, z.null()])
          .meta({
            description:
              'An optional composition plan to use as a source for the new composition plan.',
          })
          .exactOptional(),
        model_id: MusicModelIDSchema.default('music_v1')
          .meta({ description: 'The model to use for the generation.' })
          .exactOptional(),
      }),
    )
    .output(z.union([MusicPromptSchema, CompositionPlanSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Music: t.procedure
    .input(
      z.object({
        output_format: z
          .enum([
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
          ])
          .default('auto')
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        prompt: z
          .union([z.string().max(4100), z.null()])
          .meta({
            description:
              'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
          })
          .exactOptional(),
        generation_mode: z
          .union([MusicGenerationModeSchema, z.null()])
          .meta({
            description:
              'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
          })
          .exactOptional(),
        music_prompt: z
          .union([MusicPromptSchema, z.null()])
          .meta({
            description: 'A music prompt. Deprecated. Use `composition_plan` instead.',
            deprecated: true,
          })
          .exactOptional(),
        lyrics_text: z
          .union([z.string().max(4000), z.null()])
          .meta({ description: 'The lyrics text to use for the generation.' })
          .exactOptional(),
        composition_plan: z
          .union([z.xor([MusicPromptSchema, CompositionPlanSchema]), z.null()])
          .meta({
            description:
              'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
          })
          .exactOptional(),
        music_length_ms: z
          .union([z.int().min(3000).max(600000), z.null()])
          .meta({
            description:
              'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
          })
          .exactOptional(),
        model_id: MusicModelIDSchema.default('music_v1')
          .meta({ description: 'The model to use for the generation.' })
          .exactOptional(),
        seed: z
          .union([z.int().min(0).max(2147483647), z.null()])
          .meta({
            description:
              'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
          })
          .exactOptional(),
        force_instrumental: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          })
          .exactOptional(),
        finetune_id: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'The ID of the finetune to use for the generation' })
          .exactOptional(),
        finetune_strength: z
          .number()
          .gt(0)
          .max(2)
          .default(1)
          .meta({
            description:
              'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
          })
          .exactOptional(),
        use_phonetic_names: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          })
          .exactOptional(),
        respect_sections_durations: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
          })
          .exactOptional(),
        store_for_inpainting: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to store the generated song for inpainting.' })
          .exactOptional(),
        sign_with_c2pa: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicDetailed: t.procedure
    .input(
      z.object({
        output_format: z
          .enum([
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
          ])
          .default('auto')
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        prompt: z
          .union([z.string().max(4100), z.null()])
          .meta({
            description:
              'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
          })
          .exactOptional(),
        generation_mode: z
          .union([MusicGenerationModeSchema, z.null()])
          .meta({
            description:
              'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
          })
          .exactOptional(),
        music_prompt: z
          .union([MusicPromptSchema, z.null()])
          .meta({
            description: 'A music prompt. Deprecated. Use `composition_plan` instead.',
            deprecated: true,
          })
          .exactOptional(),
        lyrics_text: z
          .union([z.string().max(4000), z.null()])
          .meta({ description: 'The lyrics text to use for the generation.' })
          .exactOptional(),
        composition_plan: z
          .union([z.xor([MusicPromptSchema, CompositionPlanSchema]), z.null()])
          .meta({
            description:
              'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
          })
          .exactOptional(),
        music_length_ms: z
          .union([z.int().min(3000).max(600000), z.null()])
          .meta({
            description:
              'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
          })
          .exactOptional(),
        model_id: MusicModelIDSchema.default('music_v1')
          .meta({ description: 'The model to use for the generation.' })
          .exactOptional(),
        seed: z
          .union([z.int().min(0).max(2147483647), z.null()])
          .meta({
            description:
              'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
          })
          .exactOptional(),
        force_instrumental: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          })
          .exactOptional(),
        finetune_id: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'The ID of the finetune to use for the generation' })
          .exactOptional(),
        finetune_strength: z
          .number()
          .gt(0)
          .max(2)
          .default(1)
          .meta({
            description:
              'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
          })
          .exactOptional(),
        use_phonetic_names: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          })
          .exactOptional(),
        respect_sections_durations: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Controls how strictly section durations in the `composition_plan` are enforced. Only used with `composition_plan` and only applies to `music_v1`; for `music_v2` and `music_v2_5` section durations are always enforced and this is ignored. When false for `music_v1`, the model may adjust individual section durations for better quality and latency, while preserving the total song duration from the plan.',
          })
          .exactOptional(),
        store_for_inpainting: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to store the generated song for inpainting.' })
          .exactOptional(),
        with_timestamps: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to return the timestamps of the words in the generated song.',
          })
          .exactOptional(),
        with_waveform_visual: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to return the visual waveform of the generated song.' })
          .exactOptional(),
        sign_with_c2pa: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to sign the generated song with C2PA. Applicable only for mp3 files.',
          })
          .exactOptional(),
        model_style_prefix: z.enum(['music', 'sfx']).default('music').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicDetailedStream: t.procedure
    .input(
      z.object({
        output_format: z
          .enum([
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
          ])
          .default('auto')
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        prompt: z
          .union([z.string().max(4100), z.null()])
          .meta({
            description:
              'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
          })
          .exactOptional(),
        generation_mode: z
          .union([MusicGenerationModeSchema, z.null()])
          .meta({
            description:
              'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
          })
          .exactOptional(),
        music_prompt: z
          .union([MusicPromptSchema, z.null()])
          .meta({
            description: 'A music prompt. Deprecated. Use `composition_plan` instead.',
            deprecated: true,
          })
          .exactOptional(),
        lyrics_text: z
          .union([z.string().max(4000), z.null()])
          .meta({ description: 'The lyrics text to use for the generation.' })
          .exactOptional(),
        composition_plan: z
          .union([z.xor([MusicPromptSchema, CompositionPlanSchema]), z.null()])
          .meta({
            description:
              'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
          })
          .exactOptional(),
        music_length_ms: z
          .union([z.int().min(3000).max(600000), z.null()])
          .meta({
            description:
              'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
          })
          .exactOptional(),
        model_id: MusicModelIDSchema.default('music_v1')
          .meta({ description: 'The model to use for the generation.' })
          .exactOptional(),
        seed: z
          .union([z.int().min(0).max(2147483647), z.null()])
          .meta({
            description:
              'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
          })
          .exactOptional(),
        force_instrumental: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          })
          .exactOptional(),
        finetune_id: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'The ID of the finetune to use for the generation' })
          .exactOptional(),
        finetune_strength: z
          .number()
          .gt(0)
          .max(2)
          .default(1)
          .meta({
            description:
              'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
          })
          .exactOptional(),
        use_phonetic_names: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          })
          .exactOptional(),
        store_for_inpainting: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to store the generated song for inpainting.' })
          .exactOptional(),
        with_timestamps: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to return the timestamps of the words in the generated song.',
          })
          .exactOptional(),
        with_waveform_visual: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to return the visual waveform of the generated song.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MusicStream: t.procedure
    .input(
      z.object({
        output_format: z
          .enum([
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
          ])
          .default('auto')
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
        prompt: z
          .union([z.string().max(4100), z.null()])
          .meta({
            description:
              'A simple text prompt to generate a song from. Cannot be used in conjunction with `composition_plan`.',
          })
          .exactOptional(),
        generation_mode: z
          .union([MusicGenerationModeSchema, z.null()])
          .meta({
            description:
              'Optional generation mode hint for prompt-based music generation. Can only be used with `prompt`.',
          })
          .exactOptional(),
        music_prompt: z
          .union([MusicPromptSchema, z.null()])
          .meta({
            description: 'A music prompt. Deprecated. Use `composition_plan` instead.',
            deprecated: true,
          })
          .exactOptional(),
        lyrics_text: z
          .union([z.string().max(4000), z.null()])
          .meta({ description: 'The lyrics text to use for the generation.' })
          .exactOptional(),
        composition_plan: z
          .union([z.xor([MusicPromptSchema, CompositionPlanSchema]), z.null()])
          .meta({
            description:
              'A detailed composition plan to guide music generation. Cannot be used in conjunction with `prompt`.',
          })
          .exactOptional(),
        music_length_ms: z
          .union([z.int().min(3000).max(600000), z.null()])
          .meta({
            description:
              'The length of the song to generate in milliseconds. Used only in conjunction with `prompt`. Must be between 3000ms and 600000ms. Optional - if not provided, the model will choose a length based on the prompt.',
          })
          .exactOptional(),
        model_id: MusicModelIDSchema.default('music_v1')
          .meta({ description: 'The model to use for the generation.' })
          .exactOptional(),
        seed: z
          .union([z.int().min(0).max(2147483647), z.null()])
          .meta({
            description:
              'Random seed to initialize the music generation process. Providing the same seed with the same parameters can help achieve more consistent results, but exact reproducibility is not guaranteed and outputs may change across system updates. Cannot be used in conjunction with prompt.',
          })
          .exactOptional(),
        force_instrumental: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, guarantees that the generated song will be instrumental. If false, the song may or may not be instrumental depending on the `prompt`. Can only be used with `prompt`.',
          })
          .exactOptional(),
        finetune_id: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'The ID of the finetune to use for the generation' })
          .exactOptional(),
        finetune_strength: z
          .number()
          .gt(0)
          .max(2)
          .default(1)
          .meta({
            description:
              'How strongly the finetune influences the generation. Defaults to 1.0 (full strength). Lower values soften the influence of the finetune, leaving more room for prompt-level steering. Only meaningful when `finetune_id` is also provided.',
          })
          .exactOptional(),
        use_phonetic_names: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, proper names in the prompt will be phonetically spelled in the lyrics for better pronunciation by the music model. The original names will be restored in word timestamps.',
          })
          .exactOptional(),
        store_for_inpainting: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to store the generated song for inpainting.' })
          .exactOptional(),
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
      z.object({
        output_format: AllowedOutputFormatsSchema.default('mp3_44100_128')
          .meta({
            description:
              'Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs.',
          })
          .exactOptional(),
        enable_logging: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When enable_logging is set to false zero retention mode will be used for the request. Zero retention mode may only be used by enterprise customers.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MusicFinetunes: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Used for fetching the next page. Cursor is returned in the response.',
          })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(150)
          .default(50)
          .meta({ description: 'How many finetunes to return. Max 150, default 50.' })
          .exactOptional(),
        visibility: z
          .union([FinetuneVisibilitySchema, z.null()])
          .meta({
            description:
              "Filter by visibility. 'private' returns private finetunes; 'workspace' returns workspace-shared finetunes; 'public' returns public finetunes, which are currently ElevenLabs curated finetunes. Omit to return all accessible finetunes.",
          })
          .exactOptional(),
        created_by: z
          .union([FinetuneCreatedBySchema, z.null()])
          .meta({
            description:
              "Filter by creator. 'self' returns finetunes you created; 'workspace' returns finetunes created by workspace teammates; 'elevenlabs' returns ElevenLabs curated finetunes. Omit to return finetunes from all creators.",
          })
          .exactOptional(),
        sort: z
          .enum(['created_at', 'name'])
          .default('created_at')
          .meta({ description: 'Sort by field (created_at or name)' })
          .exactOptional(),
        sort_direction: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: 'Sort direction (asc or desc)' })
          .exactOptional(),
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
    .input(z.object({ finetune_id: z.string() }))
    .output(MusicFinetuneResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1MusicFinetunesFinetuneId: t.procedure
    .input(z.object({ finetune_id: z.string() }))
    .output(MusicFinetuneResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1MusicFinetunesFinetuneId: t.procedure
    .input(
      z.object({
        finetune_id: z.string(),
        name: z
          .union([z.string().min(5).max(200), z.null()])
          .meta({ description: 'Updated name for the finetune.' })
          .exactOptional(),
        tags: z
          .union([z.array(z.string()).max(5), z.null()])
          .meta({ description: 'Replacement set of tags.' })
          .exactOptional(),
        primary_genre: z
          .union([z.string(), z.null()])
          .meta({ description: 'Updated primary musical genre.' })
          .exactOptional(),
        visibility: z
          .union([z.enum(['private', 'workspace']), z.null()])
          .meta({ description: "Finetune visibility. Only 'private' and 'workspace' can be set." })
          .exactOptional(),
      }),
    )
    .output(MusicFinetuneResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrders: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .max(100)
          .default(20)
          .meta({ description: 'Maximum number of orders to return per page.' })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .default(0)
          .meta({ description: 'Number of orders to skip for pagination.' })
          .exactOptional(),
        status: z
          .union([z.array(OrderStateSchema), z.null()])
          .meta({ description: 'Filter orders by one or more statuses.' })
          .exactOptional(),
        start_date: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Filter orders created on or after this date.' })
          .exactOptional(),
        end_date: z
          .union([z.iso.datetime({ offset: true }), z.null()])
          .meta({ description: 'Filter orders created on or before this date.' })
          .exactOptional(),
      }),
    )
    .output(ListOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrders: t.procedure
    .input(z.union([CreateOrderRequestSchema, z.null()]))
    .output(CreateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderId: t.procedure
    .input(z.object({ order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }) }))
    .output(OrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProductionsOrdersOrderId: t.procedure
    .input(
      z.object({
        order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }),
        request: UpdateOrderRequestSchema,
      }),
    )
    .output(UpdateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdMedia: t.procedure
    .input(
      z.object({
        order_id: OrderIdSchema.meta({
          description: 'The ID of the order to which this media will be attached.',
        }),
      }),
    )
    .output(RegisterMediaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderIdMediaMediaId: t.procedure
    .input(
      z.object({
        order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }),
        media_id: MediaIdSchema.meta({ description: 'The ID of the media file.' }),
      }),
    )
    .output(OrderMediaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdItems: t.procedure
    .input(
      z.object({
        order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }),
        request: UpsertOrderItemRequestSchema,
      }),
    )
    .output(UpsertOrderItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductionsOrdersOrderIdItemsItemId: t.procedure
    .input(
      z.object({
        order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }),
        item_id: ItemIdSchema.meta({ description: 'The ID of the order item.' }),
      }),
    )
    .output(RemoveOrderItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductionsOrdersOrderIdSubmit: t.procedure
    .input(z.object({ order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }) }))
    .output(SubmitOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersOrderIdDeliverables: t.procedure
    .input(z.object({ order_id: OrderIdSchema.meta({ description: 'The ID of the order.' }) }))
    .output(OrderDeliverablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductionsOrdersLanguagesOrderItemKind: t.procedure
    .input(
      z.object({
        order_item_kind: OrderItemKindSchema.meta({ description: 'The kind of order item.' }),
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
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        name: z
          .string()
          .max(100)
          .meta({
            description:
              'The name that identifies this voice. This will be displayed in the dropdown of the website.',
            examples: ['John Smith'],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: 'Language used in the samples.', examples: ['en'] })
          .exactOptional(),
        description: z
          .union([z.string().max(500), z.null()])
          .meta({
            description: 'Description to use for the created voice.',
            examples: [
              'An old American male voice with a slight hoarseness in his throat. Perfect for news.',
            ],
          })
          .exactOptional(),
        labels: z
          .union([z.record(z.string(), z.string()), z.null()])
          .meta({
            description: 'Labels for the voice. Keys can be language, accent, gender, or age.',
            examples: [
              '{"language": "en", "accent": "en-US", "gender": "male", "age": "middle-aged"}',
            ],
          })
          .exactOptional(),
      }),
    )
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamples: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(z.array(SampleResponseModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamplesSampleId: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        remove_background_noise: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            examples: [true],
          })
          .exactOptional(),
        selected_speaker_ids: z
          .union([z.array(z.string()), z.null()])
          .meta({
            description:
              'Speaker IDs to be used for PVC training. Make sure you send all the speaker IDs you want to use for PVC training in one request because the last request will override the previous ones.',
            examples: ['speaker_0'],
          })
          .exactOptional(),
        trim_start_time: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'The start time of the audio to be used for PVC training. Time should be in milliseconds',
            examples: [0],
          })
          .exactOptional(),
        trim_end_time: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'The end time of the audio to be used for PVC training. Time should be in milliseconds',
            examples: [10],
          })
          .exactOptional(),
        file_name: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The name of the audio file to be used for PVC training.',
            examples: ['sample.mp3'],
          })
          .exactOptional(),
      }),
    )
    .output(AddVoiceResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VoicesPvcVoiceIdSamplesSampleId: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    )
    .output(DeleteVoiceSampleResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdAudio: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        remove_background_noise: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If set will remove background noise for voice samples using our audio isolation model. If the samples do not include background noise, it can make the quality worse.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(VoiceSamplePreviewResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdWaveform: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    )
    .output(VoiceSampleVisualWaveformResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakers: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    )
    .output(SpeakerSeparationResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdSamplesSampleIdSeparateSpeakers: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
      }),
    )
    .output(StartSpeakerSeparationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdSamplesSampleIdSpeakersSpeakerIdAudio: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        sample_id: z
          .string()
          .meta({ description: 'Sample ID to be used', examples: ['VW7YKqPnjY4h39yTbx2L'] }),
        speaker_id: z
          .string()
          .meta({
            description:
              'Speaker ID to be used, you can use GET https://api.elevenlabs.io/v1/voices/{voice_id}/samples/{sample_id}/speakers to list all the available speakers for a sample.',
            examples: ['VW7YKqPnjY4h39yTbx2L'],
          }),
      }),
    )
    .output(SpeakerAudioResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1VoicesPvcVoiceIdCaptcha: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdCaptcha: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(VerifyPVCVoiceCaptchaResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdTrain: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
        model_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'The model ID to use for the conversion.',
            examples: ['eleven_turbo_v2'],
          })
          .exactOptional(),
      }),
    )
    .output(StartPVCVoiceTrainingResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VoicesPvcVoiceIdVerification: t.procedure
    .input(
      z.object({
        voice_id: z
          .string()
          .meta({
            description:
              'Voice ID to be used, you can use https://api.elevenlabs.io/v1/voices to list all the available voices.',
            examples: ['21m00Tcm4TlvDq8ikWAM'],
          }),
      }),
    )
    .output(RequestPVCManualVerificationResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsVideo: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({ description: 'How many generations to return per page.' })
          .exactOptional(),
        status: z
          .union([z.enum(['pending', 'generating', 'completed', 'failed']), z.null()])
          .meta({ description: 'Only return generations with this lifecycle status.' })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Only return generations of this model.' })
          .exactOptional(),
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
    .input(z.object({ generation_id: z.string() }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsImage: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({ description: 'How many generations to return per page.' })
          .exactOptional(),
        status: z
          .union([z.enum(['pending', 'generating', 'completed', 'failed']), z.null()])
          .meta({ description: 'Only return generations with this lifecycle status.' })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Only return generations of this model.' })
          .exactOptional(),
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
    .input(z.object({ generation_id: z.string() }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTextToSpeech: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({ description: 'How many generations to return per page.' })
          .exactOptional(),
        status: z
          .union([z.enum(['pending', 'generating', 'completed', 'failed']), z.null()])
          .meta({ description: 'Only return generations with this lifecycle status.' })
          .exactOptional(),
        model_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Only return generations of this model.' })
          .exactOptional(),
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
    .input(z.object({ generation_id: z.string() }))
    .output(MediaGenerationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateIdRuns: t.procedure
    .input(
      z.object({
        template_id: z
          .string()
          .meta({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({ description: 'How many runs to return per page.' })
          .exactOptional(),
        version_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Only return runs of this template version id.' })
          .exactOptional(),
      }),
    )
    .output(TemplateRunListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsTemplatesTemplateIdRuns: t.procedure
    .input(
      z.object({
        template_id: z
          .string()
          .meta({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
        inputs: z
          .record(z.string(), TemplateRunInputSchema)
          .meta({
            description:
              'Input values keyed by input port id. Every input port of the version being run must be given; a missing or unknown id is rejected. Pass `{}` for a template with no inputs.',
          }),
        version_id: z
          .union([z.string().min(1), z.null()])
          .meta({
            description:
              "The template snapshot to run. Pass a specific version id to pin that snapshot, or `latest` (the default when omitted) to run the template's most recently published version. Only published versions can be pinned, except by the template's owner, who may also pin an unpublished saved snapshot to try it out before publishing. The live draft is never run through this API.",
            examples: ['latest', 'ver_01hxyz'],
          })
          .exactOptional(),
        webhook: z
          .union([WebhookTargetSchema, z.null()])
          .meta({
            description:
              "Include to send the run's result to the workspace's configured flows webhooks once the run's `status` reaches `completed` or `failed`. One event for the whole run: the `flows_template_run` event's `data` matches the terminal response of `GET /v1/flows/templates/{template_id}/runs/{run_id}`.",
            examples: [{ type: 'all' }, { ids: ['Q8mVr2LpXcT4nB6yJdKw'], type: 'ids' }],
          })
          .exactOptional(),
      }),
    )
    .output(TemplateRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateIdRunsRunId: t.procedure
    .input(
      z.object({
        template_id: z
          .string()
          .meta({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
        run_id: z.string(),
      }),
    )
    .output(TemplateRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplates: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Pagination cursor: the `next_cursor` value of the previous page's response. Omit it for the first page.",
          })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(25)
          .default(10)
          .meta({
            description:
              "How many templates to return per page. Lower than the run list's ceiling because each row expands its versions' input and output schemas.",
          })
          .exactOptional(),
        versions_per_template: z
          .int()
          .min(1)
          .max(10)
          .default(3)
          .meta({
            description:
              "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
          })
          .exactOptional(),
        search: z
          .union([z.string().max(100), z.null()])
          .meta({
            description: 'Only return templates whose name or description contains this text.',
          })
          .exactOptional(),
      }),
    )
    .output(TemplateListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsTemplatesTemplateId: t.procedure
    .input(
      z.object({
        template_id: z
          .string()
          .meta({
            description:
              'The ID of the template, as shown in the ElevenLabs app or by `GET /v1/flows/templates`.',
          }),
        versions_per_template: z
          .int()
          .min(1)
          .max(10)
          .default(10)
          .meta({
            description:
              "How many of each template's published versions to return, newest first. `has_more_versions` tells you when a template has more.",
          })
          .exactOptional(),
      }),
    )
    .output(TemplateSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Assets: t.procedure
    .input(
      z.object({
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(30)
          .meta({ description: 'Number of assets to return.' })
          .exactOptional(),
        cursor: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "Token from a previous response's `next_cursor`. Omit to fetch the first page.",
          })
          .exactOptional(),
        search: z
          .union([z.string(), z.null()])
          .meta({ description: 'Optional free-text search filter over asset names.' })
          .exactOptional(),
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
      z.object({
        asset_id: z
          .string()
          .meta({ description: 'ID of the asset.', examples: ['5xM2KqOnZyce22SPZ9d4'] }),
      }),
    )
    .output(AssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AssetsAssetId: t.procedure
    .input(
      z.object({
        asset_id: z
          .string()
          .meta({ description: 'ID of the asset.', examples: ['5xM2KqOnZyce22SPZ9d4'] }),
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
      z.object({
        webhook_id: z.string().meta({ description: 'The ID of the webhook.' }),
        webhook_type: WebhookTypesSchema.meta({
          description: 'The event type to send a sample of.',
        }),
      }),
    )
    .output(WebhookSendResultResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkspaceWebhooksWebhookIdDeliveriesDeliveryIdRedeliver: t.procedure
    .input(
      z.object({
        webhook_id: z.string().meta({ description: 'The ID of the webhook.' }),
        delivery_id: z.string().meta({ description: 'The ID of the delivery to send again.' }),
      }),
    )
    .output(WebhookSendResultResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionServices: t.procedure
    .input(
      z.object({
        staff_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Only services this staff member performs.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          })
          .exactOptional(),
        asset_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Only services that book this asset.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          })
          .exactOptional(),
        is_active: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Only active (`true`) or inactive (`false`) services.' })
          .exactOptional(),
        kind: z
          .union([ReceptionServiceKindSchema, z.null()])
          .meta({ description: 'Only services of this kind.' })
          .exactOptional(),
      }),
    )
    .output(z.array(ReceptionServiceSchema))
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
      z.object({
        service_id: z
          .string()
          .meta({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(ReceptionServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionServicesServiceId: t.procedure
    .input(
      z.object({
        service_id: z
          .string()
          .meta({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        pricing_mode: PricingModeSchema.meta({
          description:
            "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
        }).exactOptional(),
        intake_questions: z
          .array(ReceptionIntakeQuestionSchema)
          .meta({
            description:
              "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
          })
          .exactOptional(),
        groups: z
          .array(ReceptionGroupMembershipSchema)
          .meta({
            description:
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          })
          .exactOptional(),
        ungrouped_rank: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
          })
          .exactOptional(),
        name: StrippedStrSchema.meta({
          description: 'Service name shown to customers and the receptionist.',
          examples: ['Haircut'],
        }).exactOptional(),
        description: StrippedStrSchema.meta({
          description:
            'Details about the service for customers and the receptionist; empty string means none.',
          examples: ['A classic cut, finished with a wash and style.'],
        }).exactOptional(),
        variants: z
          .array(ReceptionServiceVariantSchema)
          .meta({
            description:
              "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
          })
          .exactOptional(),
        kind: ReceptionServiceKindSchema.meta({
          description:
            'Classic = staff-delivered; rental = asset-based; group = multi-participant session.',
        }).exactOptional(),
        buffer_minutes: z
          .int()
          .meta({
            description:
              'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
            examples: [15],
          })
          .exactOptional(),
        service_location: ServiceLocationTypeSchema.meta({
          description:
            "Where the service is delivered. `business` = client visits the business location (default); `customer` = staff travels to the client. Only meaningful for `kind='classic'`.",
        }).exactOptional(),
        add_ons: z
          .array(ReceptionAddOnSchema)
          .meta({ description: 'Optional extras that can be added to a booking of this service.' })
          .exactOptional(),
        max_participants: z
          .union([z.int().min(2).max(200), z.null()])
          .meta({
            description:
              "Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking).",
            examples: [12],
          })
          .exactOptional(),
        capacity: z
          .union([z.int().gt(0), z.null()])
          .meta({
            description:
              'Not used to limit bookings; set `max_participants` on group services instead.',
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description: "Whether the service is offered; inactive services can't be booked.",
          })
          .exactOptional(),
        any_staff_member: z
          .boolean()
          .meta({
            description:
              'Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals.',
          })
          .exactOptional(),
        staff_ids: z
          .array(z.string())
          .meta({
            description: "Staff assigned to this service; must be empty for kind='rental'.",
            examples: [['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
          })
          .exactOptional(),
        asset_ids: z
          .array(z.string())
          .meta({
            description: 'Assets, such as rooms or equipment, this service can be booked on.',
            examples: [['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
          })
          .exactOptional(),
        advance_booking_minutes: z
          .int()
          .meta({
            description:
              'How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind.',
            examples: [10080],
          })
          .exactOptional(),
        location_ids: z
          .array(z.string())
          .meta({
            description: 'Locations where this service is offered; empty list means all locations.',
            examples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
          })
          .exactOptional(),
        display_on_booking_page: z
          .boolean()
          .meta({ description: 'Whether the service is listed on the public booking page.' })
          .exactOptional(),
        travel_minutes: z
          .int()
          .meta({
            description:
              "Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`.",
            examples: [15],
          })
          .exactOptional(),
        travel_before: z
          .boolean()
          .meta({ description: 'Add travel time before the appointment (outbound trip).' })
          .exactOptional(),
        travel_after: z
          .boolean()
          .meta({ description: 'Add travel time after the appointment (return trip).' })
          .exactOptional(),
        promotions: z
          .array(ReceptionServicePromotionSchema)
          .meta({
            description: 'Time-bound discounts applicable to this service or specific variants.',
          })
          .exactOptional(),
        duration_minutes: z
          .union([z.int().gt(0).max(43200), z.null()])
          .meta({
            description: "Sets the first variant's duration. Ignored when `variants` is sent.",
            examples: [60],
          })
          .exactOptional(),
        price: z
          .union([z.number().min(0), z.null()])
          .meta({
            description: "Sets the first variant's price. Ignored when `variants` is sent.",
            examples: [45],
          })
          .exactOptional(),
      }),
    )
    .output(ReceptionServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionServicesServiceId: t.procedure
    .input(
      z.object({
        service_id: z
          .string()
          .meta({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionServicesServiceIdConfirmUpdate: t.procedure
    .input(
      z.object({
        service_id: z
          .string()
          .meta({
            description:
              'ID of the service. Returned when you create one; list them with `GET /v1/reception/services`.',
            examples: ['service_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        reprice: z
          .boolean()
          .default(false)
          .meta({ description: "Also update the price on the service's future bookings." })
          .exactOptional(),
        pricing_mode: PricingModeSchema.meta({
          description:
            "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
        }).exactOptional(),
        intake_questions: z
          .array(ReceptionIntakeQuestionSchema)
          .meta({
            description:
              "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
          })
          .exactOptional(),
        groups: z
          .array(ReceptionGroupMembershipSchema)
          .meta({
            description:
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          })
          .exactOptional(),
        ungrouped_rank: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
          })
          .exactOptional(),
        name: StrippedStrSchema.meta({
          description: 'Service name shown to customers and the receptionist.',
          examples: ['Haircut'],
        }).exactOptional(),
        description: StrippedStrSchema.meta({
          description:
            'Details about the service for customers and the receptionist; empty string means none.',
          examples: ['A classic cut, finished with a wash and style.'],
        }).exactOptional(),
        variants: z
          .array(ReceptionServiceVariantSchema)
          .meta({
            description:
              "Bookable options for this service. Always non-empty; `variants[0]` is the default option shown when callers don't pick a specific variant. Each entry has its own duration and (optional) price, and uniqueness is keyed by duration.",
          })
          .exactOptional(),
        kind: ReceptionServiceKindSchema.meta({
          description:
            'Classic = staff-delivered; rental = asset-based; group = multi-participant session.',
        }).exactOptional(),
        buffer_minutes: z
          .int()
          .meta({
            description:
              'Turnover/cleanup time reserved after each booking. Applies to every service kind; default 0 means no buffer.',
            examples: [15],
          })
          .exactOptional(),
        service_location: ServiceLocationTypeSchema.meta({
          description:
            "Where the service is delivered. `business` = client visits the business location (default); `customer` = staff travels to the client. Only meaningful for `kind='classic'`.",
        }).exactOptional(),
        add_ons: z
          .array(ReceptionAddOnSchema)
          .meta({ description: 'Optional extras that can be added to a booking of this service.' })
          .exactOptional(),
        max_participants: z
          .union([z.int().min(2).max(200), z.null()])
          .meta({
            description:
              "Capacity for `kind='group'`: how many seats a single session can sell across all registrations. Must be null for classic and rental services (those are always exclusive to one client per booking).",
            examples: [12],
          })
          .exactOptional(),
        capacity: z
          .union([z.int().gt(0), z.null()])
          .meta({
            description:
              'Not used to limit bookings; set `max_participants` on group services instead.',
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description: "Whether the service is offered; inactive services can't be booked.",
          })
          .exactOptional(),
        any_staff_member: z
          .boolean()
          .meta({
            description:
              'Whether any staff member can deliver the service. When false, only the staff in `staff_ids` can. Ignored for rentals.',
          })
          .exactOptional(),
        staff_ids: z
          .array(z.string())
          .meta({
            description: "Staff assigned to this service; must be empty for kind='rental'.",
            examples: [['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
          })
          .exactOptional(),
        asset_ids: z
          .array(z.string())
          .meta({
            description: 'Assets, such as rooms or equipment, this service can be booked on.',
            examples: [['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
          })
          .exactOptional(),
        advance_booking_minutes: z
          .int()
          .meta({
            description:
              'How far into the future customer-facing channels (public booking page, voice agent) may book this service. Applies to every kind.',
            examples: [10080],
          })
          .exactOptional(),
        location_ids: z
          .array(z.string())
          .meta({
            description: 'Locations where this service is offered; empty list means all locations.',
            examples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
          })
          .exactOptional(),
        display_on_booking_page: z
          .boolean()
          .meta({ description: 'Whether the service is listed on the public booking page.' })
          .exactOptional(),
        travel_minutes: z
          .int()
          .meta({
            description:
              "Travel time in minutes added before/after appointments for customer-location services. Blocks the staff member's calendar but is not visible to the customer. Ignored when `service_location='business'`.",
            examples: [15],
          })
          .exactOptional(),
        travel_before: z
          .boolean()
          .meta({ description: 'Add travel time before the appointment (outbound trip).' })
          .exactOptional(),
        travel_after: z
          .boolean()
          .meta({ description: 'Add travel time after the appointment (return trip).' })
          .exactOptional(),
        promotions: z
          .array(ReceptionServicePromotionSchema)
          .meta({
            description: 'Time-bound discounts applicable to this service or specific variants.',
          })
          .exactOptional(),
        duration_minutes: z
          .union([z.int().gt(0).max(43200), z.null()])
          .meta({
            description: "Sets the first variant's duration. Ignored when `variants` is sent.",
            examples: [60],
          })
          .exactOptional(),
        price: z
          .union([z.number().min(0), z.null()])
          .meta({
            description: "Sets the first variant's price. Ignored when `variants` is sent.",
            examples: [45],
          })
          .exactOptional(),
      }),
    )
    .output(ReceptionServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionAssets: t.procedure.output(z.array(ReceptionAssetResourceSchema)).query(() => {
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
      z.object({
        asset_id: z
          .string()
          .meta({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(ReceptionAssetResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionAssetsAssetId: t.procedure
    .input(
      z.object({
        asset_id: z
          .string()
          .meta({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        groups: z
          .array(ReceptionGroupMembershipSchema)
          .meta({
            description:
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          })
          .exactOptional(),
        ungrouped_rank: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
          })
          .exactOptional(),
        name: StrippedStrSchema.meta({
          description:
            'Internal/admin name of the asset, shown in the dashboard and owner notifications.',
        }).exactOptional(),
        description: StrippedStrSchema.meta({
          description: 'Description of the asset.',
        }).exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Whether the asset can be booked. Inactive assets keep their booking history.',
          })
          .exactOptional(),
        available_hours: z
          .union([WorkingHoursSchema, z.null()])
          .meta({
            description:
              "Custom availability hours for this asset. Null means follow the assigned location's operating_hours (requires location_id).",
          })
          .exactOptional(),
        photo_url: z
          .union([z.url().min(1).max(2083), z.null()])
          .meta({
            description: 'URL of a photo of the asset.',
            examples: ['https://example.com/photos/court-1.jpg'],
          })
          .exactOptional(),
        location_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Location this asset belongs to; empty means available at all locations.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          })
          .exactOptional(),
        customer_facing_name: StrippedStrSchema.meta({
          description:
            'Optional public-facing label. When empty, `name` is shown to customers too. `name` stays the internal/admin label used in the dashboard and business-owner notifications.',
        }).exactOptional(),
      }),
    )
    .output(ReceptionAssetResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionAssetsAssetId: t.procedure
    .input(
      z.object({
        asset_id: z
          .string()
          .meta({
            description:
              'ID of the asset. Returned when you create one; list them with `GET /v1/reception/assets`.',
            examples: ['asset_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionProducts: t.procedure
    .input(
      z.object({
        group: z
          .union([z.string(), z.null()])
          .meta({
            description: 'Only products filed under the group with this label.',
            examples: ['Drinks'],
          })
          .exactOptional(),
        is_active: z
          .union([z.boolean(), z.null()])
          .meta({ description: 'Only active (`true`) or inactive (`false`) products.' })
          .exactOptional(),
      }),
    )
    .output(z.array(ReceptionProductSchema))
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
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(ReceptionProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionProductsProductId: t.procedure
    .input(
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        pricing_mode: PricingModeSchema.meta({
          description:
            "'fixed' (default): the item has a known price the agent can quote, and customers can book or order it directly. 'quote': the price depends on the job (renovation, catering, custom work), so no price or slot is offered; the agent collects the intake_questions and files a quote request instead. Takes effect only while quotes are enabled for the business. Group services cannot use 'quote'.",
        }).exactOptional(),
        intake_questions: z
          .array(ReceptionIntakeQuestionSchema)
          .meta({
            description:
              "Questions the agent asks before booking or ordering this item. Required for a useful `pricing_mode='quote'` item -- without them a quote request arrives with nothing to price -- but also valid on fixed-price items that need extra detail (current hair color before a dye job, allergies before a treatment).",
          })
          .exactOptional(),
        groups: z
          .array(ReceptionGroupMembershipSchema)
          .meta({
            description:
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          })
          .exactOptional(),
        ungrouped_rank: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
          })
          .exactOptional(),
        name: StrippedStrSchema.meta({ description: 'Name of the product.' }).exactOptional(),
        description: StrippedStrSchema.meta({
          description: 'Description of the product.',
        }).exactOptional(),
        price: z
          .union([z.number().min(0), z.null()])
          .meta({ description: 'Price of the product; null for no listed price.', examples: [4.5] })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({ description: 'False hides the product without deleting it.' })
          .exactOptional(),
        orderable: z
          .boolean()
          .meta({
            description:
              'False keeps the product listed (callers can ask about it) but not orderable.',
          })
          .exactOptional(),
        allowed_fulfillment_types: z
          .array(OrderFulfillmentTypeSchema)
          .meta({
            description: 'Fulfillment options customers may choose when ordering this product.',
          })
          .exactOptional(),
        location_ids: z
          .array(z.string())
          .meta({
            description: 'Locations where this product is sold; empty list means all locations.',
            examples: [['location_4801jx8k3m5n7p9q2r4s6t8v0w2y']],
          })
          .exactOptional(),
        track_quantity: z
          .boolean()
          .meta({
            description:
              'Whether this product is counted. Switching it only changes the mode: turning it on keeps whatever is already on hand, turning it off drops the counts. Use the stock endpoints to change the amounts themselves.',
          })
          .exactOptional(),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionProductsProductId: t.procedure
    .input(
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionProductsProductIdStock: t.procedure
    .input(
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        location_id: z
          .string()
          .meta({
            description: 'Location whose count is set.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        on_hand: z
          .int()
          .min(0)
          .meta({ description: 'The new on-hand quantity.', examples: [24] }),
        expected_on_hand: z
          .int()
          .min(0)
          .meta({
            description:
              'On-hand value the caller last saw. The write is rejected with a 409 if it no longer matches, so a sale made while the caller was editing is never overwritten.',
            examples: [25],
          }),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionProductsProductIdStockAdjust: t.procedure
    .input(
      z.object({
        product_id: z
          .string()
          .meta({
            description:
              'ID of the product. Returned when you create one; list them with `GET /v1/reception/products`.',
            examples: ['product_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        location_id: z
          .string()
          .meta({
            description: 'Location whose count changes.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        delta: z
          .int()
          .meta({
            description:
              "Signed change to apply to on-hand. Prefer this over an absolute write whenever the intent is 'a few more/fewer'.",
            examples: [-2],
          }),
      }),
    )
    .output(ReceptionProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionStaff: t.procedure.output(z.array(ReceptionStaffResourceSchema)).query(() => {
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
      z.object({
        staff_id: z
          .string()
          .meta({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(ReceptionStaffResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionStaffStaffId: t.procedure
    .input(
      z.object({
        staff_id: z
          .string()
          .meta({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        groups: z
          .array(ReceptionGroupMembershipSchema)
          .meta({
            description:
              "Group memberships for this item. Each entry carries the group label and the item's 0-based rank within that group.",
          })
          .exactOptional(),
        ungrouped_rank: z
          .union([z.int(), z.null()])
          .meta({
            description:
              'Display position among items with no group; `null` sorts last. Change it with the reorder endpoint.',
          })
          .exactOptional(),
        name: StrippedStrSchema.meta({
          description:
            'Internal/admin name of the staff member, shown in the dashboard and owner notifications.',
        }).exactOptional(),
        description: StrippedStrSchema.meta({
          description: 'Description or bio of the staff member.',
        }).exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description:
              'Whether the staff member can be booked. Inactive staff keep their booking history.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'Email address of the staff member.',
            examples: ['jane@example.com'],
          })
          .exactOptional(),
        phone: PhoneNumberOptionalSchema.meta({
          description:
            'Phone number of the staff member. Without a country code, +1 (US) is assumed.',
        }).exactOptional(),
        sms_notifications_opted_in: z
          .boolean()
          .meta({
            description:
              'Whether this staff member currently receives SMS booking notifications. Defaults to opted out — a staff member must be explicitly opted in; flipped to False automatically when they reply STOP to the workspace number.',
          })
          .exactOptional(),
        photo_url: z
          .union([z.url().min(1).max(2083), z.null()])
          .meta({
            description: 'URL of a photo of the staff member.',
            examples: ['https://example.com/photos/jane.jpg'],
          })
          .exactOptional(),
        location_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Location this staff member is assigned to; empty means available at all locations.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          })
          .exactOptional(),
        working_hours: z
          .union([WorkingHoursSchema, z.null()])
          .meta({
            description:
              "Custom working hours for this staff member. Null means follow the assigned location's operating_hours (requires location_id).",
          })
          .exactOptional(),
        display_on_booking_page: z
          .boolean()
          .meta({
            description:
              'Whether customers can see and pick this staff member by name on the booking page. False keeps them bookable, just not shown by name.',
          })
          .exactOptional(),
        customer_facing_name: StrippedStrSchema.meta({
          description:
            'Optional public-facing label. When empty, `name` is shown to customers too. `name` stays the internal/admin label used in the dashboard and business-owner notifications.',
        }).exactOptional(),
      }),
    )
    .output(ReceptionStaffResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionStaffStaffId: t.procedure
    .input(
      z.object({
        staff_id: z
          .string()
          .meta({
            description:
              'ID of the staff member. Returned when you create one; list them with `GET /v1/reception/staff`.',
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionCustomerFacingAgents: t.procedure
    .output(z.array(ReceptionCustomerFacingAgentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionCustomerFacingAgentsAgentId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        config: z
          .union([ReceptionCustomerFacingConfigPatchSchema, z.null()])
          .meta({
            description: 'Receptionist settings to change; omitted settings keep their value.',
          })
          .exactOptional(),
        name: z
          .union([z.string(), z.null()])
          .meta({ description: 'New display name for the receptionist.', examples: ['Front Desk'] })
          .exactOptional(),
        widget: z
          .union([ReceptionWidgetAppearanceSchema, z.null()])
          .meta({ description: 'New website widget appearance.' })
          .exactOptional(),
      }),
    )
    .output(ReceptionCustomerFacingAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdActivate: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(ReceptionCustomerFacingAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdRules: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        title: StrippedStrSchema.meta({ description: 'Title of the rule.' }),
        description: StrippedStrSchema.meta({
          description: 'What the agent should do, in detail.',
        }),
        priority: RulePrioritySchema.default('strict')
          .meta({
            description: 'strict: the agent must always follow the rule; suggestion: a guideline.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        rule_id: z
          .string()
          .meta({
            description:
              "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
            examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        title: StrippedStrSchema.meta({ description: 'Title of the rule.' }),
        description: StrippedStrSchema.meta({
          description: 'What the agent should do, in detail.',
        }),
        priority: RulePrioritySchema.default('strict')
          .meta({
            description: 'strict: the agent must always follow the rule; suggestion: a guideline.',
          })
          .exactOptional(),
      }),
    )
    .output(AgentRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdRulesRuleId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        rule_id: z
          .string()
          .meta({
            description:
              "ID of the rule. Returned when you add one, and listed in the receptionist's `config.agent_rules`.",
            examples: ['rule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionCustomerFacingAgentsAgentIdProcedures: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.array(ReceptionProcedureResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdProcedures: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        name: StrippedStrSchema.meta({ description: 'Name of the procedure.' }),
        trigger: StrippedStrSchema.meta({
          description:
            "When the receptionist should run the procedure, in natural language. The receptionist matches caller requests against it, e.g. 'When the caller wants to book an appointment'.",
        }),
        body: z
          .string()
          .max(40000)
          .default('')
          .meta({
            description: 'Step-by-step instructions, as markdown.',
            examples: [
              "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
            ],
          })
          .exactOptional(),
      }),
    )
    .output(ReceptionProcedureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        procedure_id: z
          .string()
          .meta({
            description:
              'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
            examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        name: StrippedStrSchema.meta({ description: 'Name of the procedure.' }),
        trigger: StrippedStrSchema.meta({
          description:
            "When the receptionist should run the procedure, in natural language. The receptionist matches caller requests against it, e.g. 'When the caller wants to book an appointment'.",
        }),
        body: z
          .string()
          .max(40000)
          .default('')
          .meta({
            description: 'Step-by-step instructions, as markdown.',
            examples: [
              "1. Ask for the caller's name and order number.\n2. Look up the order and read back its status.",
            ],
          })
          .exactOptional(),
      }),
    )
    .output(ReceptionProcedureSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdProceduresProcedureId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        procedure_id: z
          .string()
          .meta({
            description:
              'ID of the procedure. Returned when you add one; list them with `GET /v1/reception/customer-facing-agents/{agent_id}/procedures`.',
            examples: ['agtprc_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionCustomerFacingAgentsAgentIdTransferRules: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        label: StrippedStrSchema.meta({
          description: "Name of the transfer destination, e.g. 'Alvin' or 'Billing team'.",
        }),
        phone_number: PhoneNumberSchema.meta({
          description:
            "Number to transfer to. Without a country code it is dialed locally in the business's country, so include the country code for a number abroad.",
        }),
        condition: StrippedStrSchema.meta({
          description:
            "What the caller does that triggers the transfer, e.g. 'The caller asks to speak to a human or to Alvin'. Describe only the trigger; do not restate the phone number or the word 'transfer'.",
        }),
        post_dial_digits: z
          .union([
            z
              .string()
              .regex(/^[0-9*#wW]*$/)
              .min(1)
              .max(50),
            z.null(),
          ])
          .meta({
            description:
              "DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only.",
            examples: ['www1234'],
          })
          .exactOptional(),
      }),
    )
    .output(ReceptionTransferRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        rule_id: z
          .string()
          .meta({
            description:
              "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
            examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        label: StrippedStrSchema.meta({
          description: "Name of the transfer destination, e.g. 'Alvin' or 'Billing team'.",
        }),
        phone_number: PhoneNumberSchema.meta({
          description:
            "Number to transfer to. Without a country code it is dialed locally in the business's country, so include the country code for a number abroad.",
        }),
        condition: StrippedStrSchema.meta({
          description:
            "What the caller does that triggers the transfer, e.g. 'The caller asks to speak to a human or to Alvin'. Describe only the trigger; do not restate the phone number or the word 'transfer'.",
        }),
        post_dial_digits: z
          .union([
            z
              .string()
              .regex(/^[0-9*#wW]*$/)
              .min(1)
              .max(50),
            z.null(),
          ])
          .meta({
            description:
              "DTMF digits automatically played after the transfer destination picks up (e.g. '1' to answer a 'press 1 to accept' screen, or 'www1234' to key an extension after a pause). Valid characters are 0-9, *, #, w (0.5s pause) and W (1s pause). Twilio transfers only.",
            examples: ['www1234'],
          })
          .exactOptional(),
      }),
    )
    .output(ReceptionTransferRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionCustomerFacingAgentsAgentIdTransferRulesRuleId: t.procedure
    .input(
      z.object({
        agent_id: z
          .string()
          .meta({
            description:
              'ID of the receptionist. List them with `GET /v1/reception/customer-facing-agents`.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        rule_id: z
          .string()
          .meta({
            description:
              "ID of the transfer rule. Returned when you add one, and listed in the receptionist's `config.transfer_rules`.",
            examples: ['transferrule_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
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
    .output(z.array(ReceptionPhoneAssignmentSchema))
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
      z.object({
        phone_assignment_id: z
          .string()
          .meta({
            description:
              'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
            examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionPhoneNumbersAssignmentsPhoneAssignmentId: t.procedure
    .input(
      z.object({
        phone_assignment_id: z
          .string()
          .meta({
            description:
              'ID of the phone number assignment. Returned when you assign a number; list them with `GET /v1/reception/phone-numbers/assignments`.',
            examples: ['phone_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        customer_facing_agent_id: z
          .string()
          .meta({
            description: 'The receptionist that answers calls to the number from now on.',
            examples: ['agent_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(ReceptionPhoneAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionHolidays: t.procedure
    .input(
      z.object({
        start_unix: z
          .union([z.int(), z.null()])
          .meta({ description: 'Filter entries overlapping from this timestamp' })
          .exactOptional(),
        end_unix: z
          .union([z.int(), z.null()])
          .meta({ description: 'Filter entries overlapping before this timestamp' })
          .exactOptional(),
        time_off_type: z
          .union([TimeOffTypeSchema, z.null()])
          .meta({ description: 'Filter by type: location, staff, or asset' })
          .exactOptional(),
        resource_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by associated resource ID (staff/asset)' })
          .exactOptional(),
        location_id: z
          .union([z.string(), z.null()])
          .meta({ description: 'Filter by location ID' })
          .exactOptional(),
      }),
    )
    .output(z.array(HolidayResponseModelSchema))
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
      z.object({
        holiday_id: z
          .string()
          .meta({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(HolidayResponseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      z.object({
        holiday_id: z
          .string()
          .meta({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        name: z
          .string()
          .meta({
            description: 'Display name of the closure or time off.',
            examples: ['Christmas Eve'],
          })
          .exactOptional(),
        start_date: DateModelSchema.meta({
          description: 'First day of the closure or time off, inclusive.',
          examples: [{ day: 24, month: 12, year: 2026 }],
        }).exactOptional(),
        end_date: DateModelSchema.meta({
          description: 'Last day of the closure or time off, inclusive.',
          examples: [{ day: 26, month: 12, year: 2026 }],
        }).exactOptional(),
        holiday_type: HolidayTypeSchema.meta({
          description:
            "'closed' for no availability, or 'override' to use override_hours instead of the regular hours.",
        }).exactOptional(),
        override_hours: z
          .union([z.array(TimeRangeModelSchema), z.null()])
          .meta({ description: "Replacement working hours when holiday_type is 'override'." })
          .exactOptional(),
        time_off_type: TimeOffTypeSchema.meta({
          description: 'What the entry applies to: a location, a staff member, or an asset.',
        }).exactOptional(),
        resource_id: z
          .union([z.string(), z.null()])
          .meta({
            description:
              "The staff member or asset ID; required when time_off_type is 'staff' or 'asset'.",
            examples: ['staff_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          })
          .exactOptional(),
        location_id: z
          .union([z.string(), z.null()])
          .meta({
            description: 'For LOCATION type: the location this closure applies to.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          })
          .exactOptional(),
        reason: z
          .union([z.string(), z.null()])
          .meta({
            description:
              'Optional note on why the closure or time off happens, up to 500 characters.',
            examples: ['Closed for the holidays'],
          })
          .exactOptional(),
      }),
    )
    .output(HolidayResponseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionHolidaysHolidayId: t.procedure
    .input(
      z.object({
        holiday_id: z
          .string()
          .meta({
            description:
              'ID of the holiday or time-off entry. Returned when you create one; list them with `GET /v1/reception/holidays`.',
            examples: ['holiday_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionLocations: t.procedure
    .output(z.array(ReceptionLocationResponseSchema))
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
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(ReceptionLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ReceptionLocationsLocationId: t.procedure
    .input(
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
        name: StrippedStrSchema.meta({
          description:
            "Internal name, e.g. 'Main Office' or 'Downtown Branch', shown in the dashboard and owner notifications.",
        }).exactOptional(),
        address: StrippedStrSchema.meta({ description: 'Street address.' }).exactOptional(),
        notes: StrippedStrSchema.meta({
          description:
            "Directions or other notes for customers, e.g. 'Free parking behind the building'.",
        }).exactOptional(),
        operating_hours: z
          .union([WorkingHoursSchema, z.null()])
          .meta({
            description:
              'Per-location operating hours. On create, omit to have the server prefill from the most recently added active location.',
          })
          .exactOptional(),
        customer_facing_name: StrippedStrSchema.meta({
          description: 'Name shown to customers; empty reuses name.',
        }).exactOptional(),
        max_concurrent_appointments: z
          .int()
          .meta({
            description:
              'Maximum number of appointments that may overlap at this location at a single instant. Only enforced while the booking page setting concurrent_limit_enabled is on.',
            examples: [3],
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({
            description: 'Whether the location is active. Inactive locations take no bookings.',
          })
          .exactOptional(),
      }),
    )
    .output(ReceptionLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionLocationsLocationId: t.procedure
    .input(
      z.object({
        location_id: z
          .string()
          .meta({
            description:
              'ID of the location. Returned when you create one; list them with `GET /v1/reception/locations`.',
            examples: ['location_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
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
    .output(z.array(ReceptionKnowledgeSourceSchema))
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
      z.object({
        source_id: z
          .string()
          .meta({
            description:
              'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
            examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(ReceptionKnowledgeSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionKnowledgeSourcesSourceId: t.procedure
    .input(
      z.object({
        source_id: z
          .string()
          .meta({
            description:
              'ID of the knowledge source. Returned when you add one; list them with `GET /v1/reception/knowledge-sources`.',
            examples: ['ksource_4801jx8k3m5n7p9q2r4s6t8v0w2y'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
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
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Pagination cursor from previous response' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(50)
          .meta({ description: 'Number of workspaces per page' })
          .exactOptional(),
        search: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'Case-insensitive substring of the business name' })
          .exactOptional(),
        sort: ResellerWorkspaceSortSchema.default('newest')
          .meta({ description: 'Order of the workspaces, newest first by default' })
          .exactOptional(),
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
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
        metadata: z
          .record(z.string(), z.string().max(500))
          .meta({
            description:
              "Replaces the workspace's whole metadata map; send `{}` to clear it. Omitted leaves it unchanged.",
          })
          .exactOptional(),
      }),
    )
    .output(ResellerWorkspaceSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdCompleteOnboarding: t.procedure
    .input(
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    )
    .output(ResellerWorkspaceOnboardingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
        tier_id: z.string(),
        billing_period: z
          .enum(['monthly_period', 'annual_period'])
          .default('monthly_period')
          .exactOptional(),
        idempotency_key: z
          .union([z.string().max(255), z.null()])
          .meta({
            description:
              'Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key.',
            examples: ['3c1d2b7e-8f4a-4e5b-9c6d-1a2b3c4d5e6f'],
          })
          .exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionResellerWorkspacesWorkspaceIdSubscription: t.procedure
    .input(
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
        tier_id: z.string(),
        billing_period: z
          .enum(['monthly_period', 'annual_period'])
          .default('monthly_period')
          .exactOptional(),
        idempotency_key: z
          .union([z.string().max(255), z.null()])
          .meta({
            description:
              'Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key.',
            examples: ['3c1d2b7e-8f4a-4e5b-9c6d-1a2b3c4d5e6f'],
          })
          .exactOptional(),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionRestore: t.procedure
    .input(
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionResellerWorkspacesWorkspaceIdSubscriptionCancelDowngrade: t.procedure
    .input(
      z.object({
        workspace_id: z
          .string()
          .meta({
            description:
              'ID of the customer workspace. Returned when you provision one; list them with `GET /v1/reception/reseller/workspaces`.',
            examples: ['3f2c9a7e1b4d4c8e9a6f0b2d5e7c1a93'],
          }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerTierLadder: t.procedure
    .output(z.array(ResellerTierResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingInvoices: t.procedure
    .input(
      z.object({
        cursor: z
          .union([z.string(), z.null()])
          .meta({ description: 'Pagination cursor from previous response' })
          .exactOptional(),
        page_size: z
          .int()
          .min(1)
          .max(100)
          .default(25)
          .meta({ description: 'Number of invoices per page' })
          .exactOptional(),
      }),
    )
    .output(ResellerInvoicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionResellerBillingInvoicesInvoiceId: t.procedure
    .input(
      z.object({
        invoice_id: z
          .string()
          .meta({
            description:
              'ID of the invoice. List them with `GET /v1/reception/reseller/billing/invoices`.',
            examples: ['in_1QzX8vLkdIwHu7ix3Bv0Wy2d'],
          }),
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
    .output(z.array(ReceptionTeamMemberResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReceptionTeamInvites: t.procedure
    .output(z.array(ReceptionTeamInviteResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReceptionTeamInvites: t.procedure
    .input(CreateTeamInviteRequestSchema)
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionTeamInvites: t.procedure
    .input(BodySmbCancelTeamInviteSchema)
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ReceptionTeamMembersUserId: t.procedure
    .input(
      z.object({ user_id: z.string().meta({ description: 'User ID of the member to remove' }) }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ReceptionTeamMembersUserId: t.procedure
    .input(
      z.object({
        user_id: z.string().meta({ description: 'User ID of the member to update' }),
        role: z
          .enum(['workspace_admin', 'workspace_member'])
          .meta({ description: "The member's new role." }),
      }),
    )
    .output(z.record(z.string(), z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
